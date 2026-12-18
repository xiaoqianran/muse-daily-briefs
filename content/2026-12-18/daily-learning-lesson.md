# 学习线每日一课 · 2026-12-18

## 今晚一小步：MIT 6.5940 Lecture 6——一把尺子量全层，为什么能把精度打到 0.1%

昨晚检查题你还没回，不催，答案直接揭晓当热身，然后进下一节：激活 99% 在 [−1, 1]、极少数冲到 100，对称 per-tensor INT8 的格距 S ≈ 100/127 ≈ **0.787**，普通激活的范围宽度只有 2，2 ÷ 0.787 ≈ 2.5 个格距——也就是说绝大多数激活只能落到约 **3 个格子**（−0.787、0、0.787）上，信息基本被抹平。今晚这一课就是讲怎么救：**换粒度**（per-channel / per-group），以及为什么权重和激活的粒度待遇完全不同。

### 为什么还是这门课

- MIT 6.5940 TinyML and Efficient Deep Learning Computing（宋韩，Fall 2024 完整公开版，CSDIY 机器学习系统方向收录），Lecture 6《Quantization (Part II)》：官方课程页（日程、讲义、录像、Lab 2 量化实验都在这）https://hanlab.mit.edu/courses/2024-fall-65940 ；CSDIY 页 https://csdiy.wiki/en/%E6%9C%BA%E5%99%A0%E5%AD%A6%E4%B9%A0%E7%B3%BB%E7%BB%9F/EML/
- 选它的理由和昨晚一样：横跨你的 tiny ML、T4 W8A8 引擎、vLLM/SGLang 量化追踪三条线。今晚只取 Lecture 6 的第一个主题「粒度」，clipping 和 QAT 留到后面两晚，一次一步。

### ① 具体材料与机制（先看图）

```
per-tensor：一把尺子量全层
  通道A 权重范围 ±6.0 ──┐
  通道B 权重范围 ±0.06 ─┴─▶ S = 6.0/127 ≈ 0.047
                              通道B 全部权重 |w|≤0.06，
                              只占到 q ∈ {-1, 0, 1} 三个格子 → 通道B 被抹掉

per-channel：每个输出通道一把尺子
  通道A ─▶ S_A = 6.0/127  ≈ 0.047    （127 个正格，够用）
  通道B ─▶ S_B = 0.06/127 ≈ 0.00047  （同样 127 个正格，够用）
```

- 机制一句话：**格子总数是死的（INT8 只有 255 个），粒度决定这些格子分给谁**。per-tensor 时范围大的通道独占格距，范围小的通道被压成三值；per-channel 让每个通道都独享完整的 255 格，代价只是多存几个 scale（每通道一个浮点数，相对于权重矩阵可以忽略）。
- 真实数字（讲义引用的 Krishnamoorthi 2018 量化白皮书，MobileNetV1 / ImageNet，权重+激活都量化到 8-bit，激活 per-layer）：浮点基线 **70.9%**；权重 per-tensor 非对称 PTQ → **0.1%**（直接崩成随机猜）；权重 per-channel 对称 PTQ → **59.1%**；权重 per-channel 非对称 PTQ → **70.3%**。原文：https://ar5iv.labs.arxiv.org/html/1806.08342 （Table 3）
- **更正昨晚的预告**：昨晚我说「per-channel + QAT 拉回 70.7%」，数字没错（那是 QAT 对称 per-channel 的结果），但漏了更关键的一行——**光靠 per-channel 非对称 PTQ、不重训，就已经 70.3%**，离浮点只差 0.6 个百分点。粒度选对，QAT 都不一定需要。还有一个读表陷阱：59.1%→70.3% 这一步同时改了对称→非对称，所以不能把全部功劳记在粒度头上；0.1%→70.3% 才是同为非对称、只改粒度的干净对照。
- 为什么 MobileNet 崩得这么惨而 ResNet 没事（同表 ResNet-v1-50 per-tensor 还有 75.0%，基线 75.2%）：白皮书的解释是 **BatchNorm 折叠**。推理时 BN 的 γ/σ 被折进权重，每个通道被乘上不同的倍数，通道间范围差被拉大到数量级；MobileNet 参数少、没有冗余，小通道一被抹掉整层就废了，大模型靠冗余硬扛。讲义里还提到 MobileNetV2 的 depthwise 层通道范围差超过 100 倍。
- **为什么权重能 per-channel、激活通常不能**（这是今晚最值钱的一点，直接连你的 T4）：权重 per-channel 的 scale 只在 GEMM 算完之后乘一次——输出的每个通道乘自己的 S_w，就是你 scaling epilogue 里那个向量乘法，便宜。激活如果按输入通道 per-channel，scale 夹在求和的每一项里：`y = Σ_k (S_x[k]·q_x[k])·(S_w·q_w[k])`，S_x[k] 没法提出求和号，INT8 点积就退化成逐项浮点乘，Tensor Core 白买了。所以经典配方是**权重 per-channel + 激活 per-tensor（per-layer）**；LLM 时代的 per-token / per-group 激活量化，本质都是在找「scale 能提出求和号」的切法（per-token 是对每个 token 的整行一个 scale，能提出；per-group 是把 K 维切块、块内提出、块间浮点累加）。

### ② 思考框架（一句话套用）

**「先问 scale 在求和号里面还是外面」**：看到任何量化方案，先定位每个 scale 的位置——在点积求和号外面的（权重 per-output-channel、激活 per-token），epilogue 一次乘法搞定，硬件友好；在求和号里面的（激活 per-input-channel），要么改算法绕开（SmoothQuant 把激活的离群通道提前除掉、乘进权重，就是把 scale 从号里搬到号外），要么付逐项浮点的代价。这一问能判掉大半量化方案的硬件可行性。

### ③ 检查问题（回一句就过关）

问题：某层两个输出通道，权重范围分别是 ±6.0 和 ±0.06。用对称 per-tensor INT8 时，小通道的权重最多能占几个格子？改 per-channel 后小通道的 S 是多少？

过关句式，照着填：**「per-tensor 时 S≈___，小通道只占约 ___ 个格子；per-channel 后 S_小≈___，因为 ___。」**（提示：图里已经给了两个数，第三空用一句话说清为什么小通道恢复了精度。）

### ④ 答完之后下一小步

Lecture 6 的第二个主题 **clipping（范围截断）**：粒度解决「格子分给谁」，clipping 解决「尺子量多长」——主动把离群值截掉、让 S 变小，用极少数值的饱和误差换全体值的格距变细，校准集上用 MSE / KL 散度选截断点。再往后是 QAT 与 STE（直通估计器：前向假量化、反向把梯度直通），然后跳到 Lecture 12–13 的 SmoothQuant / AWQ——到那时你会发现 SmoothQuant 干的事，正是今晚框架里说的「把 scale 从求和号里搬到号外」。

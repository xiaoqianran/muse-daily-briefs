# 学习线每日一课 · 2026-12-21

## 今晚一小步：MIT 6.5940 Lecture 13 —— SmoothQuant：离群通道删不掉，就把难度搬家给权重

昨晚检查题还没回，不催，答案揭晓当热身：三个权重全取最近格 ŵ=[1,1,1]，输出 3.0、误差 **1.2**（每个 +0.4 同号叠加）；两上一下 ŵ=[1,1,0]，输出 2.0、误差 **0.2**——单个权重误差变大了，整层反而准了，因为误差反号抵消。这就是昨晚那句「别问单个权重离格子多近，要问整层输出偏了多少」。

先更正昨晚预告的一个编号：Lecture 12 是 Transformer/LLM 本身，**Lecture 13 才是 LLM 部署（量化/稀疏/服务）**，SmoothQuant 和 AWQ 都在 13。今晚只走 SmoothQuant 这一小步，AWQ 留明晚。

### 为什么还是这门课

- MIT 6.5940 TinyML and Efficient Deep Learning Computing（宋韩，Fall 2024 完整公开版：讲义、录像、Lab 0–5 齐全），CSDIY 机器学习系统方向收录（标 50 小时、难度四星，前置计算机体系结构+深度学习）。官方课程页 https://hanlab.mit.edu/courses/2024-fall-65940 ；CSDIY 页 https://csdiy.wiki/en/%E6%9C%BA%E5%99%A0%E5%AD%A0%E4%B9%A0%E7%B3%BB%E7%BB%9F/EML/
- 今晚一手材料是讲义作者自己的原论文：Xiao et al., *SmoothQuant: Accurate and Efficient Post-Training Quantization for Large Language Models*, ICML 2023，https://ar5iv.labs.arxiv.org/html/2211.10438 ，代码 https://github.com/mit-han-lab/smoothquant 。下面数字全出自这篇，口径逐条标注。
- 和你线的关系最直接的一条：你的 T4 就是 **W8A8**。SmoothQuant 回答的正是「W8A8 为什么在 LLM 上会崩、又怎么救回来」——而且它救的方法（离线等价变换）决定了你的 scaling epilogue 里哪些 scale 能折、哪些不能折，见下面最后一段。

### ① 具体材料与机制（先看图）

前四晚的零件今晚装配：格距 s（L5）、粒度（L6 上）、clipping（L6 中）、rounding（L6 下）。LLM 的新麻烦是**激活离群通道**：模型超过约 6.7B 后，少数固定通道的激活幅度系统性地比普通通道大 ~100 倍（原论文 §3），而且每个 token 都大、位置固定。per-tensor INT8 时格距被离群值撑大，普通通道只剩 2–3 个有效格子——就是 12-17 那晚你算过的 S≈0.787、普通激活约 3 格的翻版，只是这次离群不是偶然极值、是结构性的，clipping 截掉它精度就崩（离群通道恰恰重要）。

那为什么不给激活也 per-channel？因为 GEMM 的维度不允许。Y = X·W 里，激活的输入通道是**内维 K**（求和号里面），scale 放在 K 维上没法在 INT8 GEMM 之后统一折回——tensor core 的 MMA 序列里插不进逐 K 通道的缩放。能折的只有外维：激活的 token 维、权重的输出通道维（原论文 Eq.2）。这正是 12-18 那句「scale 在求和号里面还是外面」的硬件版。

SmoothQuant 的招：不量化时硬扛，**离线先做等价变换**。每个输入通道 j 除以一个系数 s_j，对应权重行乘回 s_j，乘积不变：

```
Y = X·W = (X·diag(s)⁻¹)·(diag(s)·W) = X̂·Ŵ
           └─ 激活被压平 ─┘  └─ 权重吸收 ─┘

s_j = max|X_j|^α / max|W_j|^(1−α)     α = 迁移强度，0~1
```

手算一遍（我算的，格距按对称 INT8、max/127）：某离群通道 max|X|=100、对应权重行 max|W|=1，普通通道两者都是 1。

```
变换前：per-tensor 格距 = 100/127 ≈ 0.79
        普通激活通道（幅度 1）只有约 2×1/0.79 ≈ 2.5 个格子 → 糊成一团
α=0.5： s = √100 / √1 = 10
        X̂ 离群通道 max = 100/10 = 10，Ŵ 该行 max = 1×10 = 10
        两边 max 相等（这正是 α=0.5 的设计：难度对半分）
变换后：格距 = 10/127 ≈ 0.079，普通通道约 25 个格子 → 细了 10 倍
        代价：权重那一行幅度涨到 10，权重侧变难——但权重原本很平，
        涨 10 倍后仍和激活同量级，两边都「够用」
```

α 就是搬多少：α 太小（<0.4）激活还是难量化，α 太大权重被离群污染（原论文 Fig.10 消融，OPT-175B/LAMBADA）。OPT、BLOOM 用 α=0.5，离群更狠的 GLM-130B（约 30% 离群通道）用 0.75，LLaMA 用 0.8。s_j 用 512 句 Pile 校准集离线估一次，折进前一层参数，推理时零额外开销。

效果（原论文 Table 3，OPT-175B，7 个 zero-shot 任务平均 / WikiText 困惑度）：

| 方法 | 平均精度 | WikiText PPL |
|---|---|---|
| FP16 | 66.9% | 10.99 |
| 裸 W8A8（per-tensor） | 35.5% | 93,080（直接崩） |
| LLM.int8()（离群留 FP16 混合精度） | 66.7% | 11.10 |
| **SmoothQuant-O3**（最激进：权重 per-tensor、激活 per-tensor 静态） | **66.8%** | **11.17** |

注意 O3 的口径：连 per-token 动态 scale 都不用了，纯 per-tensor 静态——这是对硬件最友好的形态，精度只掉 0.1 个百分点。系统侧 FasterTransformer 集成后最高 1.56× 加速、显存减半（原论文摘要口径）。

挂回你的 T4：你的 scaling epilogue 能折的 scale 必须在外维（per-token 激活 scale、per-output-channel 权重 scale，GEMM 后乘回）；如果哪天 Hy-MT 的激活出现固定离群通道、per-token 也救不回来，SmoothQuant 的答案不是在 kernel 里加逐 K 通道缩放（那会打断 INT8 MMA 流水），而是离线把 s 折进权重和前一层，让 kernel 形态不变。**变换在离线、kernel 不变**，这是它和 LLM.int8() 混合精度路线（精度同级、但 kernel 难写且慢）的根本区别。

### ② 思考框架（一句话套用）

**「难度不会消失，只会搬家——先找等价变换，把难度从硬件不容忍的位置搬到容忍的位置，再量化。」** 判断一个量化方案先问三件事：离群在哪一侧（激活还是权重）、scale 在求和号里面还是外面、变换能不能离线折掉。AWQ、GPTQ、后面的 QuaRot（旋转变换）都是这句话的不同搬法。

### ③ 检查问题（回一句就过关）

问题：某通道 max|X|=36、对应权重行 max|W|=4，取 α=0.5。s 是多少？变换后 X̂ 和 Ŵ 的 max 各是多少？为什么说这时两边「难度相等」？

过关句式，照着填：**「s = ___；X̂ 的 max = ___，Ŵ 的 max = ___；两者相等，所以 per-tensor 量化时 ___（提示：格距由谁决定、谁吃亏）。」**

### ④ 答完之后下一小步

明晚 Lecture 13 后半的 **AWQ**：场景换成 W4A16（只量化权重、激活留 FP16，decode 访存瓶颈的打法）。它的发现是只有约 1% 的权重通道真正重要、且重要性由**激活幅度**而非权重幅度决定；保护方法还是今晚这招——按通道放大重要权重再量化（等价变换），外加 clipping 那晚的 MSE 选截断点搬到权重上做 grid search。Lab 4 就是亲手在 OPT-1.3B 上复现 AWQ，到那时你会看到四晚的零件全部复用。之后 Lecture 13 的服务部分（PagedAttention、投机解码）正对你每天看的 vLLM/SGLang 简报。

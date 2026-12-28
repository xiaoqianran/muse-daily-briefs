# 学习线每日一课 · 2026-12-28

## 先收昨晚的尾巴（CS336 Lecture 2 资源核算检查题）

昨晚的题没回，不催，答案放这里热身：7B 模型按讲义 12 字节/参数口径，显存账是 7×10⁹×12 = **84GB，单卡 80GB 装不下**（还没算激活值）；10B token 训练计算账 6ND = 6×7×10⁹×10¹⁰ = **4.2×10²⁰ FLOPs**。一句话：装不装得下看字节账，跑多久看 FLOPs 账，两本账别混。

今晚按昨晚预告，推进 **CS336 Lecture 3**。

## 为什么是这门课、这一节

- **哪所大学、哪一年**：Stanford CS336 *Language Modeling from Scratch*，我们用 **Spring 2025** 归档版。Lecture 3 是 Tatsu Hashimoto 讲 *Architectures, Hyperparameters*（架构与超参数），课程页排期为 2025-04-08。课程页：https://cs336.stanford.edu/spring2025/
- **CSDIY 是否推荐**：推荐，前两晚已核——CSDIY 深度生成模型路线图点名 CS336。https://csdiy.wiki/en/%E6%B7%B1%E5%BA%A6%E7%94%9F%E6%88%90%E6%A8%A1%E5%9E%8B/roadmap/
- **公开材料齐不齐**：齐。这一节是 PPT 型讲义，官方 PDF 公开：https://raw.githubusercontent.com/stanford-cs336/lectures/8b59b50730766695c2ffedd1a79c50cd09b9eb91/lecture_03.pdf ；讲义仓库：https://github.com/stanford-cs336/spring2025-lectures 。下面所有比例数字都出自这份讲义，手算的会标明。
- **和你现有线的关系**：你天天在 vLLM/SGLang 里跑的 Qwen4-35B-A3B、以前跑的 LLaMA 系模型，长什么样、为什么长这样，今晚一次说清；其中 GQA 省 KV cache 那段，直接接你 12-24 学的 continuous batching——batch 能开多大，一半是 KV cache 说了算。下一节 Lecture 4 讲 MoE，正好接 35B 总参 / 3B 激活。

## 今晚一小步：Lecture 3 —— 现代 Transformer 块长什么样，参数都花在哪

先看图。2017 年原版 Transformer 和今天主流模型，骨架没变，零件换了四处：

```
原版 (2017)                     现代主流 (LLaMA 系, 2023 后)
─────────────────────────────  ─────────────────────────────
x ──► Attention ──► + ──► Norm  x ──► Norm ──► Attention ──► +
      (正弦位置编码)   残差              (RoPE 旋转位置)    残差
x ──► FFN(ReLU) ──► + ──► Norm  x ──► Norm ──► FFN(SwiGLU) ──► +
      有 bias                    无 bias, RMSNorm
      post-norm: Norm 在残差后    pre-norm: Norm 在子层前, 不碰残差主干
```

讲义的结论很直白：**共识度低，唯独 pre-norm 几乎人人同意**（讲义原话大意：2024 年大家唯一达成一致的事；BERT 是 post-norm 的著名例外）。其余是趋势而非定律：RMSNorm 代替 LayerNorm、SwiGLU 代替 ReLU、RoPE 代替正弦/绝对位置编码、去掉 bias。为什么？逐个看机制，不背名词：

**① pre-norm：别让 Norm 碰残差主干。** 残差连接是一条直通高速公路，梯度靠它无衰减地流回浅层。post-norm 把 Norm 放在残差相加之后，等于在高速公路每个路口设收费站——深层网络梯度衰减、训练要 warmup 才稳（讲义引 Xiong 2020 的梯度衰减与 Salazar & Nguyen 的梯度尖峰）。pre-norm 把 Norm 挪进支路，高速公路全程畅通，所以能用更大学习率、训练更稳。

**② RMSNorm：少算一步，省的是搬运不是 FLOPs。** LayerNorm 要算均值和方差再归一化；RMSNorm 不减均值、没有 bias 参数，只按均方根缩放。讲义特意点了一句对你很关键的话：**FLOPS are not runtime**（FLOPs 不是运行时间）。Norm 的 FLOPs 占比小到可忽略，但它要把整块激活读进写出，卡在数据搬运上；少算均值、少存 bias，省的是墙钟时间。这和你昨晚学的 arithmetic intensity、T4 上 epilogue 为什么重要，是同一件事：**小算子拼的不是计算量，是搬运量**。

**③ SwiGLU：给 FFN 加一个门。** 普通 FFN 是 `FFN(x) = σ(xW₁)W₂`，升维、激活、降维。GLU 系多一条支路当门控：`FFN(x) = (σ(xW₁) ⊗ xV)W₂`，⊗ 是逐元素相乘——一条支路决定每个维度放行多少。讲义引 Shazeer 2020 等证据：增益相当一致，2023 年后主流模型基本都用 SwiGLU 或 GeGLU。代价是多一个矩阵 V，所以要把中间维度 d_ff 缩到原来的 2/3 补回来——这正是下面参数账的关键。

**④ RoPE：位置靠旋转，不靠相加。** 正弦/绝对位置编码是把位置向量加到词向量上，attention 内积里会混出「词×位置」的交叉项，相对距离不干净。RoPE 把 Q、K 按位置角度旋转，内积只依赖相对距离 (i−j)（讲义公式：⟨f(x,i), f(y,j)⟩ = g(x,y,i−j)）。直觉：两个指针各自转了多少不重要，夹角差才重要。

### 参数账：每层约 12d²，三分之一在 attention，三分之二在 FFN

这是今晚最值得带走的手算。设模型宽度 d = d_model（讲义超参共识）：

```
Attention: Q,K,V,O 四个 d×d 矩阵            = 4d²
FFN (ReLU): d_ff = 4d, 两个矩阵 d×4d        = 8d²
FFN (SwiGLU): d_ff = (8/3)d ≈ 2.66d, 三个矩阵 = 3 × d × (8/3)d = 8d²  ← 一样!
─────────────────────────────────────────────────
每层合计                                     ≈ 12d²
```

看懂了吗：**SwiGLU 的 2.66 倍不是拍脑袋，是为了让参数账和 ReLU 的 4 倍对齐**——门多花一个矩阵，宽度就缩到 2/3，总价不变。讲义给的真实模型比例验证了这条线：LLaMA 70B 的 d_ff/d_model = 2.68、Qwen 14B = 2.67、DeepSeek 67B = 2.68，都贴着 8/3≈2.66；Mistral 7B 和 LLaMA-2 70B 是 3.5，略大方；例外是 T5-11B，d_ff=65,536、d_model=1,024，比值 **64 倍**，讲义评价这种激进设置大概率次优（T5 v1.1 就改回 2.5）。

代入数字感受一下（手算）：d=4,096 时 d²=16,777,216，每层 12d² = **201,326,592，约 2.01 亿参数**，其中 attention 6,711 万、FFN 1.34 亿。32 层就是约 **64.4 亿**，再加 embedding——这就是 7B 级模型的来历，你以后看到任何模型的 config，先算 12d²×层数，就知道参数大头在哪。

另外两个讲义共识，一句话带过：**head 维度**：num_heads × head_dim = d_model 几乎是铁律（如 GPT-3：96 头 × 128 = 12,288；T5 是 16 倍的著名例外）；**宽深比** d_model/n_layer 的甜点在 100–200（GPT-3/OPT/Mistral/Qwen 都是 128，LLaMA 是 102），太深难并行、延迟高。词表：单语 30k–50k，多语/生产系统 100k–250k——接你 Lecture 1 那笔 embedding 账。

### GQA：为什么推理时 KV cache 能省几倍

讲义最后一段接回你的服务线。生成时每步都要读全部历史 token 的 K、V（KV cache），这一步的 arithmetic intensity 很差，卡在搬运。MQA 的想法粗暴有效：Q 头照旧，**K、V 只留一组**，所有 Q 头共享——要搬的数据直接除以头数。GQA 是折中：K、V 留几组。讲义引 Shazeer 2019（MQA 有小幅困惑度损失）和 Ainslie 2023（GQA 损失低到可忽略）。

手算一笔（估算口径：bf16、d=4,096、32 层、head_dim=128）：每 token 的 KV cache = 2(K和V) × KV头数 × 128 × 2字节 × 32层。MHA（32 个 KV 头）是 **512KB/token**，8K 上下文一条序列就 **4GB**；GQA（8 个 KV 头）是 **128KB/token**，同样 8K 只要 **1GB**。这就是为什么 vLLM 里 max_num_seqs 和上下文长度互相挤——省下的 cache 直接换成更大的 batch，也就是 12-24 continuous batching 的利用率。

## 思考框架（一句话套用）

**看任何 Transformer config，先算三笔账：每层 12d² 定参数大头（FFN 占 2/3），d_ff/d_model ≈ 2.66 说明是 GLU 且没多花参数，KV 头数定推理 cache 大小——架构名词是表象，参数与搬运的账才是本体。**

## 检查问题（回一句就批改）

一个模型 d_model=4,096、32 层、head_dim=128、KV 头数=8、bf16。上下文 16,384 时，单条序列的 KV cache 是多少 GB？如果它用的是 MHA（32 个 KV 头），又是多少？

过关句式直接套：**「GQA 版每 token ___KB，16K 上下文共 ___GB；MHA 版是它的 ___ 倍，共 ___GB，因为 cache 大小正比于 ___。」**

## 答完之后下一小步

Lecture 4：Attention 变体与 **MoE（混合专家）**——把 FFN 换成一排专家、每 token 只激活几个，这正是你 Qwen4-35B-A3B「总参 35B、激活 3B」的来历；今晚 FFN 占每层 2/3 参数这笔账，到那时就是理解 MoE 为什么划算的钥匙。

## 一手链接

- 课程页（Spring 2025 归档）：https://cs336.stanford.edu/spring2025/
- Lecture 3 官方讲义 PDF：https://raw.githubusercontent.com/stanford-cs336/lectures/8b59b50730766695c2ffedd1a79c50cd09b9eb91/lecture_03.pdf
- 讲义仓库：https://github.com/stanford-cs336/spring2025-lectures
- CSDIY 路线图：https://csdiy.wiki/en/%E6%B7%B1%E5%BA%A6%E7%94%9F%E6%88%90%E6%A8%A1%E5%9E%8B/roadmap/

# 学习线每日一课 · 2026-12-29

## 先揭晓昨晚的题（不催，新课照常）

昨晚问：d=4096、32 层、head_dim=128、KV 头 8 个、bf16、16K 上下文，单条序列的 KV cache 多大？

答案：每 token = 2（K 和 V）× 32 层 × 8 头 × 128 × 2 字节 = **128KB**；16K token 共 **2GB**。若是 MHA（KV 头 32 个），正好 4 倍：每 token 512KB、共 8GB。一句话记住：**KV cache 正比于 KV 头数**，这就是 GQA 省显存的全部道理。

## 今晚一小步：CS336 Lecture 4 —— MoE，把「总参数」和「每 token 计算」拆开

为什么是这门：Stanford CS336（Language Modeling from Scratch，Spring 2025，Percy Liang / Tatsunori Hashimoto），CSDIY 路线图推荐，19 节课 5 个作业全公开，讲义是可执行 Python。昨晚 Lecture 3 讲了 dense Transformer 的参数账（每层约 12d²），今晚 Lecture 4 正好回答你这几天一直在问的问题：**Qwen4-35B-A3B 名字里的 35B 和 A3B 到底各管什么？**

材料（一手）：
- 课程主页：https://cs336.stanford.edu/spring2025/
- Lecture 4 讲义 PDF（官方仓库）：https://raw.githubusercontent.com/stanford-cs336/spring2025-lectures/master/nonexecutable/2025%20Lecture%204%20-%20MoEs.pdf
- 讲义仓库：https://github.com/stanford-cs336/spring2025-lectures

### 先看图

```
dense 层（昨晚学的）              MoE 层（今晚）

 token ──► [ 一个大 FFN ] ──►     token ──► router（小打分器）
          每个 token 过全部权重                    │ 选 top-k
                                                  ▼
                                   [专家1][专家2]...[专家N]
                                    只过被选中的 k 个
```

做法就一句话：把每层的 FFN 复制成 N 份（每份叫一个 expert，专家），再加一个很小的 router（路由器，就是一个线性层，给每个专家打分），每个 token 只走分数最高的 k 个专家。讲义原话：*Replace big feedforward with (many) big feedforward networks and a selector layer*，以及关键一句 *You can increase the # experts without affecting FLOPs*（加专家数不增加每 token 的计算量）。

### 两本账，从此分开算

设一个专家有 Pe 个参数：

- **显存账（总参数）** = N × Pe —— 所有专家都得装进显存，哪怕这个 token 用不到。
- **计算账（激活参数）** = k × Pe —— 每 token 只乘过 k 个专家，FLOPs 约 2 × k × Pe。

讲义里的真实模型表（routed 专家数 / 每 token 激活数 / shared 共享专家数）：

| 模型 | 专家 N | 激活 k | shared |
|---|---|---|---|
| Mixtral | 8 | 2 | 0 |
| DBRX | 16 | 4 | 0 |
| Qwen1.5-MoE | 60 | 4 | 4 |
| DeepSeek V3 | 256 | 8 | 1 |
| OLMoE | 64 | 8 | 0 |
| Llama 4 Maverick | 128 | 1 | 1 |

两个新词顺手说清：**fine-grained（细粒度）**是把专家切小、切多（DeepSeek V3 的专家只有 dense FFN 的约 1/14 大小，但有 256 个，组合更灵活）；**shared expert（共享专家）**是永远开着的那一个，管所有 token 都要的通用知识，routed 专家管分工。讲义的消融结论：专家切细、多加，普遍有收益；shared expert 收益有争议（DeepSeek 说好，OLMoE 说没测出来）。

### 挂回你的栈：Qwen4-35B-A3B

现在名字能自己读了：**35B 是显存账**（bf16 约 70GB，量化后才塞得进单卡），**A3B 是计算账**（每 token 只算约 3B 参数的量）。这解释了你这几天看到的现象：

1. 为什么它单卡 decode 能跑到几百 tok/s：decode 每步主要成本是把激活权重从显存搬一遍（Lecture 2 的 arithmetic intensity，m=1 时约 1 FLOP/字节），搬的是 3B 不是 35B。
2. 为什么量化对它收益大：NVFP4 把显存账压到约 1/4，35B 才装得下；计算账本来就不大。
3. 代价在哪：router 选专家这一步不可导，训练要加 load-balancing loss（负载均衡损失）防「所有 token 挤去同几个专家、其余专家饿死」的路由坍塌；推理时专家分布不均还会让某些卡/某些专家成为瓶颈。这是 MoE 换来的全部麻烦，讲义后半节就讲这个。

### 思考框架（一句话套用）

**看到「XB-AYB」先拆两本账：X 决定装不装得下（显存），Y 决定跑多快（每 token 计算）；稀疏比 Y/X 越小，越是拿显存换速度。**

## 检查问题（回一句就过关）

一个 MoE 模型：非专家部分（attention、embedding 等）2B 参数；每层专家合计是全模型口径——简化成全模型共有 64 个专家、每个专家 100M（0.1B）参数，每 token 激活 k=4 个。bf16 存权重。

套这个句式回我：

> 「总参数 = 2 + ___ = ___B，bf16 权重占 ___GB；激活参数 = 2 + ___ = ___B，每 token 计算约 ___ GFLOPs（按 2×激活参数估算）；所以选卡先看 ___ 账，估速度先看 ___ 账。」

## 答完之后下一小步

Lecture 5：GPU 编程入门——显存层次、为什么矩阵乘要分块（tiling），直接接你的 T4 kernel 和 Assignment 2 的 Triton。MoE 的 load-balancing 和 capacity（专家座位上限）留作 Lecture 4 的下半场，之后穿插讲。

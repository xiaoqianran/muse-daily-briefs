# 学习线每日一课 · 2026-12-24

## 今晚一小步：MIT 6.5940 Lecture 13 服务系统段 —— Continuous Batching：调度粒度从「一个请求」细到「一个 token」

昨晚 PagedAttention 检查题还没回，不催，答案揭晓当热身：block=16，A 长 100 → ⌈100/16⌉ = **7 块**（112 槽位，浪费 12）；B 长 20 → **2 块**（32 槽位，浪费 12）；分页合计浪费 **24** 个槽位。旧做法按 4096 预留：合计浪费 (4096−100)+(4096−20) = **8072** 个槽位。分页把浪费上限从「最大长度−实际长度」压到了「不到一块」。

今晚接下一段 continuous batching。它正好接上你今天白天刚学的 Prefill/Decode：Decode 每步都要把全部权重从显存搬一遍、只算出每请求 1 个 token——搬运费是固定的，batch 里塞的人越多，每人摊到的搬运费越低。问题只剩一个：**怎么让 batch 一直满员**。

### 为什么还是这门课、为什么是这个点

- MIT 6.5940 TinyML and Efficient Deep Learning Computing（宋韩，Fall 2024 公开版，讲义/录像/Lab 齐全），CSDIY 机器学习系统方向收录。课程页 https://hanlab.mit.edu/courses/2024-fall-65940 ；CSDIY 页 https://csdiy.wiki/en/%E6%9C%BA%E5%99%A0%E5%AD%A0%E4%B9%A0%E7%B3%BB%E7%BB%9F/EML/
- 今晚的机制一手出处不是讲义、是原论文：Yu et al.（首尔大学，后来成为 FriendliAI），*Orca: A Distributed Serving System for Transformer-Based Generative Models*，OSDI 2022。USENIX 官方页 https://www.usenix.org/conference/osdi22/presentation/yu 。论文里它叫 **iteration-level scheduling（迭代级调度）**；「continuous batching」是后来 vLLM/TGI 推广开的名字，TensorRT-LLM 叫 in-flight batching——三个名字、同一件事，简报里见到别当新东西。
- 和你线的关系：昨晚 PagedAttention 管「KV 怎么装」，今晚管「谁在跑」。两个合起来就是 vLLM/SGLang 服务端的地基。边界照旧先说清：这是多请求并发服务的招；你 Modal 上单请求跑 H3/ComfyUI 时 batch=1，用不上——但理解它能解释你那个双实例问题为什么难（见下面挂栈处）。

### ① 具体材料与机制（先看图）

旧做法叫静态 batch（request-level）：凑齐一批请求，一起开跑，**全批跑完才散、才接下一批**。但每个请求要生成多少 token 事先不知道，长短差几十倍是常态。于是两个浪费同时发生：短请求生成完 EOS（结束符）了不能走，陪长请求空转到最后；新请求到了也不能进，在门外等整批结束。

```
静态 batch（3 个请求同批，长度 10 / 10 / 100 步）：
步:    1        10 11                          100
A:    ██████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  陪等 90 步
B:    ██████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  陪等 90 步
C:    ████████████████████████████████████████████
新请求 D：第 1 步就到了，也得等到第 101 步才能进

Continuous batching（每步重组 batch）：
步:    1        10 11                          100
A:    ██████████ → 第 10 步结束立刻返回，位置空出
D:               ████████████████…  第 11 步就顶进来
B:    ██████████ → 同理换 E 进来
C:    ████████████████████████████████████████████
```

Orca 的改法一句话：**调度器每次只让引擎跑一步（一个 iteration，每请求出 1 个 token），步与步之间重组 batch**——跑完的立刻返回结果并离队，排队的立刻顶进空位。batch 不再是一个固定名单，而是「这一步正在跑的人」。

但立刻撞上一个形状问题：同一步里，有人刚进来在做 Prefill（一次处理几百个 prompt token），有人在做 Decode（1 个 token），各人已生成的长度也各不相同，拼不成整齐的 `[batch, 长度, hidden]` 张量。Orca 的第二招 **selective batching（选择性批处理）**：

```
所有请求的 token 摊平成一张表 [总 token 数, hidden]
  → Linear / LayerNorm / MLP：整表一起算（这些运算逐 token 独立，
    不关心 token 属于谁，权重只读一遍、全员共享）← 摊薄搬运费的地方
  → Attention：按请求拆开各算各的（每人读自己的 KV cache；
    attention 本身没有权重，合批也省不了搬运）
```

记住这个分工，它就是今天 Prefill/Decode 那课的系统版答案：**有重的运算合批摊薄权重搬运，没重的运算（attention）拆开各读各的 KV**。

数字（原论文口径）：GPT-3 175B、同等延迟下，Orca 吞吐是当时 NVIDIA FasterTransformer 的 **36.9 倍**。读这个数字要带两个限定：一是同延迟口径、不是延迟也快 36.9 倍；二是赢的全是调度——论文自己测过，同一批请求只比引擎不比调度，Orca 甚至略慢（attention 拆开算的代价）。负载里请求长短越参差，静态 batch 陪等越惨，这个倍数越大；所有请求等长时差距大幅缩小。36.9 是「参差负载下调度浪费有多大」的量尺，不是 kernel 加速比。

挂回你的栈两点。一，你 ComfyUI 双实例那个问题（生成图片时视频任务堵住）本质是同一个病：单实例队列是 request-level 调度，一个长任务占满。但解法搬不过去——扩散模型没有「每步出一个 token、随时可进出」的迭代结构，一次生成是整张计算图跑几步采样，中途插入新任务要重做显存与权重驻留的账，所以你的现实选项仍是双实例/双容器，而不是 continuous batching。二，vLLM/SGLang 简报里以后见到 chunked prefill、max_num_seqs、preemption，都是今晚这个调度器在长新零件：chunked prefill 是把长 prompt 的 Prefill 切片、别让它一步堵住所有人的 Decode；preemption 是 KV 显存不够时把低优先级请求踢回等待队列（靠的正是昨晚的分页，踢出去不用搬一整块连续显存）。

### ② 思考框架（一句话套用）

**「成员完成时间参差不齐时，不要按整批调度，按最小可中断的步调度——每步重组名单，完的走、等的进；合批只合有共享成本的那部分运算。」** 判断任何推理/任务系统先问三件事：调度粒度是整个请求还是一个步、短任务要不要陪长任务等到最后、新任务最坏要等多久才能进场。操作系统的时间片轮转、Orca 的迭代级调度是同一个直觉：**粒度越细，陪等越少，代价是每步重组的开销**——细到什么程度划算，取决于一步本身有多贵（LLM 一步要搬几十 GB 权重，重组名单的开销可忽略，所以细到一步最划算）。

### ③ 检查问题 + 过关句式

A、B、C 三个请求同批开跑，分别需要生成 100、10、10 步（每步每请求出 1 个 token，batch 上限 3）。问：静态 batch 要跑多少步才散批？B、C 各空转陪等多少步？槽位利用率（真正出 token 的槽位 ÷ 总槽位）是多少？换 continuous batching，且门外一直有新请求排队，第 11 步时 batch 里应该是谁？

过关句式，照填回一句即可：「静态 batch 跑 ___ 步，B、C 各陪等 ___ 步，利用率 ___；continuous 下第 11 步 batch 里是 C 加 ___，因为 ___。」

### ④ 答完之后下一小步

下一课还是 Lecture 13 服务段最后一招：投机解码（speculative decoding）——小模型先猜几个 token、大模型一次并行验收，猜对白赚、猜错也不亏正确性。它和今晚这课是两种完全不同的加速思路对照：continuous batching 是「一步多塞人」，投机解码是「一人一步多出词」；看完你就能把 vLLM/SGLang 简报里的吞吐招数分成这两类。之后 Lecture 13 收尾，我们换线去 CS336 或 Kaggle solutions 方法论穿插一课，你到时选。

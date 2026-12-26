# 学习线每日一课 · 2026-12-26

## 先收昨晚的尾巴（投机解码检查题）

昨晚的题没回，不催，答案放这里热身：接受率 α=0.5、草稿长度 γ=4、草稿相对成本 c=0.05 时，期望产出 = 1+0.5+0.25+0.125+0.0625 ≈ **1.94 个 token/轮**，耗时 = 1+4×0.05 = **1.2 步**，加速 ≈ 1.94/1.2 ≈ **1.6 倍**。α 每低一点，伤害按幂次放大——这就是投机解码吃接受率的原因。MIT 6.5940 Lecture 13 服务段（PagedAttention、continuous batching、投机解码）到此收尾。

昨晚给了二选一、没回默认走 A，所以今晚开新线：**Stanford CS336**。

## 为什么是这门课

- **哪所大学、哪一年**：Stanford CS336 *Language Modeling from Scratch*，Percy Liang 与 Tatsunori Hashimoto 主讲。我们用 **Spring 2025** 的归档版——材料最全、最稳：19 节课、5 个作业全部公开。课程页：https://cs336.stanford.edu/spring2025/
- **CSDIY 是否推荐**：推荐。CSDIY 的深度生成模型路线图里专门点名 CS336，说它从 tokenizer、模型架构、训练优化器、低层算子、数据清洗到后训练全都从零手写，每个作业有 40–50 页的 PDF handout，想搞懂 LLM 每个底层细节就选它。https://csdiy.wiki/en/%E6%B7%B1%E5%BA%A6%E7%94%9F%E6%88%90%E6%A8%A1%E5%9E%8B/roadmap/
- **公开材料齐不齐**：齐。课程表、每节课的可执行讲义代码（`lecture_01.py` 这种真能跑的 Python，不是 PPT 截图）、5 个作业仓库都在官方 GitHub 组织下：https://github.com/stanford-cs336/spring2025-lectures 。官方明说这是 5 学分、实现量比普通 AI 课大一个数量级的课——所以我们不整门吞，一次只推一小步。
- **和你现有线的关系**：6.5940 讲的是「模型已经有了，怎么压、怎么服务」；CS336 补的是另一头——「模型从字节到权重是怎么长出来的」。Assignment 2 的 Triton FlashAttention、分布式训练直接接你的 T4 和 Modal；Assignment 1 的手写 Transformer 接你正在学的 LLM 架构线。两条线在这里合流。

## 今晚一小步：Lecture 1 —— 分词（tokenization），模型吃的第一口饭

Lecture 1（2025-04-01，Percy）就两件事：课程总览 + 分词。今晚只啃分词这一个点，15 分钟。

先看图。文本进模型之前，先被切成一串整数 id：

```
"low lower newest"          ← 原始文本（字节）
      │  tokenizer 切分
      ▼
[low] [er] [new] [est]      ← token（词表里的条目）
      │  查表
      ▼
[ 512,  87, 1024, 233 ]     ← 整数 id，模型真正吃的东西
      │  embedding 查表
      ▼
每个 id → 一个 d 维向量      ← 从这里开始才是 Transformer 的活
```

三个极端切法，各有死穴：

| 切法 | 词表大小 | 序列长度 | 死穴 |
|---|---|---|---|
| 按词切 | 几十万~上百万 | 短 | 没见过的词直接没法表示（OOV）；稀有词的向量训不动 |
| 按字节切 | 256 | 很长 | 序列长 → attention 是 O(L²)、KV cache 按 token 涨（前几课的账全回来） |
| **BPE（中间路线）** | 3 万~13 万常见 | 中 | 要先在语料上「学」出词表 |

BPE 的学法一句话：**从字节出发，反复把语料里最常相邻出现的一对 token 合并成一个新 token，直到词表长到目标大小。**

手算一遍。语料就一句：`ababab cdcdab`（空格先不管）。初始全是单字节：

```
a b a b a b c d c d a b
相邻对计数：ab=4, ba=2, cd=2, bc=1, dc=1, da=1
```

最常出现的是 `ab`（4 次），合并成新 token `[ab]`，词表 +1：

```
[ab] [ab] [ab] c d c d [ab]
相邻对计数：[ab][ab]=2, cd=2, 其余各 1
```

再合并一轮（比如 `cd`），序列继续变短。每一轮合并 = 词表多一个条目、常见片段少占几个位置。CS336 的 Assignment 1 第一个任务就是亲手实现这个 byte-level BPE 训练器，在 TinyStories 上训一个词表——不是调库，是自己写合并循环。

### 这笔账为什么值得算：词表大小是个真金白银的旋钮

embedding 表的参数量 = 词表大小 × d_model。拿 d_model=4096 算（真实算术，不是估算）：

- 词表 32,768 → 32,768 × 4,096 ≈ **1.34 亿参数**
- 词表 131,072 → 131,072 × 4,096 ≈ **5.37 亿参数**

词表翻 4 倍，光 embedding 就多吃约 4 亿参数——这些参数在每一步 decode 时都要参与最后的词表投影（logits 计算），正是你 LLM 架构线里「输出层」那块的成本。换来的是序列变短：attention 计算量按 L² 缩，KV cache 按 L 缩。**分词不是预处理小事，它在训练开始前就定死了序列长度、embedding 大小和每 token 的服务成本。** 这也是为什么不同模型的 tokenizer 不能混用——id 的含义是词表私有的，换词表等于换语言。

## 思考框架（一句话套用）

**看到任何 tokenizer，先问两个数：词表多大、同一段文本切出几个 token——前者定 embedding 和 logits 的账，后者定 attention 和 KV cache 的账。**

以后看新模型发布，词表从 32k 涨到 128k，先套这句：embedding 涨了多少、序列短了多少、值不值。

## 检查问题（回一句就过关）

某模型把词表从 65,536 扩到 131,072，d_model=4,096；同一段文本的 token 数从 1,000 降到 800。问：embedding 多了多少参数？attention 的两两配对量变成原来的几分之几？

过关句式，填空即可：

> embedding 多了 ___ 个参数（约 ___ 亿）；attention 配对量变成原来的 ___（因为 ___）；所以这次扩词表是用 ___ 换 ___。

（提示：第一个空是 65,536×4,096；第二个空注意是平方关系。）

## 答完之后下一小步

Lecture 2：PyTorch 与资源核算（resource accounting）——FLOPs、显存、arithmetic intensity 怎么手算。这一节和你的 T4 优化、Modal 选卡是同一本账：先学会在纸上算「这层要多少算力、搬多少字节」，再谈 kernel 快不快。路线往后：Lecture 3 架构与超参 → Assignment 1 手写 BPE+Transformer → Assignment 2 Triton FlashAttention（接 T4）。

材料再贴一次：课程页 https://cs336.stanford.edu/spring2025/ ；讲义代码 https://github.com/stanford-cs336/spring2025-lectures ；CSDIY 路线图 https://csdiy.wiki/en/%E6%B7%B1%E5%BA%A6%E7%94%9F%E6%88%90%E6%A8%A1%E5%9E%8B/roadmap/

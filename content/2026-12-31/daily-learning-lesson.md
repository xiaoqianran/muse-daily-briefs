# 学习线每日一课 · 2026-12-31

## 先揭晓昨晚的答案

N=8192、T=256：朴素版每个元素从 HBM 读 **8192 次**，tiling 后读 **32 次**，降为 **1/256**。130 个 tile、108 个 SM：要跑 **2 波**，最后一波只有 **22 个** SM 有活干——这就是 wave quantization 尾巴的浪费。

## 今晚一小步：CS336 Lecture 5 下半场——FlashAttention

为什么还是这门课：Stanford CS336 Spring 2025（CSDIY 路线图推荐，讲义、视频、作业公开），昨晚讲了 tiling 的前半，今晚把后半收尾。官方讲义：https://raw.githubusercontent.com/stanford-cs336/lectures/main/lecture_05.pdf ；课程页：https://cs336.stanford.edu/spring2025 。讲义 Part 3 标题就叫 "Putting it all together – unpacking FlashAttention"。

### 问题长什么样

Attention 三步：`S = QK^T` → `P = softmax(S)` → `O = PV`。麻烦在中间那张 S：N×N。

手算一笔账：N=8192、bf16，S 有 8192² = 6710 万个元素，**128 MiB**——这还只是**一个 head、一层**。朴素实现要把 S 写进 HBM、读回来算 softmax、把 P 写回去、再读出来乘 V，光中间结果来回搬就是约 4×128 = **512 MiB** 的 HBM 流量。输出 O 只有 N×d 那么大，搬的却是一张没人想要的临时大表。

昨晚的 tiling 能救矩阵乘，但 softmax 卡住：softmax 每一行要除以整行的指数和，还要先减整行最大值防溢出。只看一个 tile，你不知道整行的 max 和分母。讲义原话问的就是："But what do we do about the softmax?"

### 钥匙：online softmax——边看边改账本

每行只记三个数：目前见过的最大值 `m`、指数和 `l`、未除分母的输出累加器 `acc`。新 tile 来了、max 变大了，就把旧账乘一个修正系数 `e^(m旧 − m新)`，换算到新基准上，再加新 tile 的贡献。

手算一遍，分数先来 [1, 2]，后到 [5]：

```
第一块: m=2,  l = e^(1-2) + e^(2-2) = 0.368 + 1 = 1.368
第二块: 新 max=5, 修正系数 e^(2-5) = 0.0498
        l = 1.368 × 0.0498 + e^(5-5) = 0.068 + 1 = 1.068
验算（整行一次算）: e^(1-5) + e^(2-5) + e^(5-5)
                  = 0.018 + 0.050 + 1 = 1.068  ✓ 一模一样
```

`acc` 做同样的修正，最后才除以 `l`。所以 FlashAttention 是**精确计算、不是近似**——只是换了计算顺序，S 和 P 从头到尾不落 HBM，只在 SRAM 里以 tile 形态活过一瞬间。原论文（Dao et al. 2022）的账：HBM 访问从 Θ(Nd + N²) 降到 Θ(N²d²/M)（M 是 SRAM 大小），额外显存从 O(N²) 降到 O(N)，实测快 2–4 倍。注意 FLOPs 没变少、甚至略多——赢的全是少搬运，这正是昨晚 memory wall 那课的实战版。

和你的栈接一下：你在 Modal 上跑的 vLLM/SGLang、ComfyUI 里的 attention，默认走的就是这条路（PyTorch SDPA 背后）；T4 那个 INT8 GEMM 也是同一句话——先问数据搬几趟，再问算多少次。

### 思考框架（一句话套用）

**中间结果太大时，先问：它能不能边算边折叠进一个小账本，永远不落盘？** 能折叠（有可增量更新的统计量，如 max+指数和），就融合进一个 kernel；不能，才老老实实写 HBM。

### 检查问题

某行第一块分数的 max=3，此时 l=2.0。第二块来了，分数是 [4, 4]。

请套这个句式回一句就过关：

> 「修正系数是 e^(___) = ___，新的 l = 2.0 × ___ + ___ + ___ ≈ ___；FlashAttention 不是近似，因为旧账乘修正系数只是把 ___ 换到新基准，分子分母同乘一个数、比值不变。」

（提示：第二块两个分数都等于新 max，各贡献 e^0。）

### 答完之后下一小步

Lecture 6：Triton——把今晚的 tiling + online softmax 亲手写成一个 kernel（CS336 Assignment 2 的核心），正好接你的 T4 epilogue 经验：block 怎么切、program_id 怎么映射到 tile。

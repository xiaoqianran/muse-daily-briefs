# 学习线每日一课 · 2027-01-01

## 先揭晓昨晚的题

第一块 max=3、l=2.0，第二块 [4, 4]：新 max=4，旧账乘修正系数 e^(3−4)=e^−1≈0.368，新 l=2.0×0.368+1+1≈2.736。不是近似，因为修正只是把旧的每一项同乘一个常数，代数上恒等——FlashAttention 的精确性就靠这一步。

## 今晚一小步：CS336 Lecture 6 —— 一行 GELU 为什么慢 11 倍

为什么是这门：Stanford CS336（Language Modeling from Scratch）Spring 2025，CSDIY 路线图推荐；讲义是可执行 Python，官方 trace 里带 H100 实测的 profiler 表。昨晚的 FlashAttention 是「tiling+online softmax 把中间矩阵留在片上」，今晚是同一思想的最小版：kernel fusion（把一串逐元素运算塞进一个 kernel，只读一次、写一次）。这正是 Assignment 2 写 Triton 的入口，也直接对着你的 T4 epilogue 和 ComfyUI 节点链。

一手材料：

- 官方讲义 trace（Lecture 6 全文+实测表）：https://cs336.stanford.edu/spring2025-lectures/?trace=var/traces/lecture_06.json
- 课程页：https://cs336.stanford.edu/spring2025
- 讲义仓库：https://github.com/stanford-cs336/spring2025-lectures

### 图：同一条公式，两种搬运

```text
手写版 manual_gelu（一行 Python，9 个 kernel）：
  x ─读→[乘]─写→ 临时1 ─读→[乘]─写→ 临时2 ─读→[乘]─写→ ... ─读→[tanh]─写→ ... ─→ y
       每一步都回 HBM（显存）存一趟、再取一趟

融合版（1 个 kernel）：
  x ─读一次→ [寄存器里把整条公式算完] ─写一次→ y
```

讲义原式（`manual_gelu`）：

```python
return 0.5 * x * (1 + torch.tanh(0.79788456 * (x + 0.044715 * x * x * x)))
```

### 真实数字（讲义 H100 80GB HBM3 实测，16384×16384 fp32，一张量 1.07 GB）

先数搬运趟数，这是今晚的核心动作：9 个算子（6 乘、2 加、1 tanh）= 9 个 kernel；逐个算读/写张量数，合计读 13 趟、写 9 趟，共 **22 趟**，流量 22×1.07≈23.6 GB。融合版读 1 写 1，共 **2 趟**，2.15 GB。流量比正好 11 倍。

profiler 实测对得上：手写版 CUDA 总时间 7.669 ms，PyTorch 内置融合版 0.702 ms，比值 10.9 倍；两边反推带宽都是约 3.1 TB/s（23.6 GB÷7.669 ms≈3.08，2.15 GB÷0.702 ms≈3.06）。带宽没变、时间按流量比例缩——这就是 memory-bound（卡在搬运）的铁证：算得再快没用，趟数决定时间。墙钟 benchmark 是 8.15 ms 对 1.13 ms，比值小一些，因为墙钟还含 kernel 启动等固定开销。

自己写 Triton 融合版，profiler 是 705 µs，几乎追平 PyTorch 内置的 702 µs。核心就四行（BLOCK_SIZE=1024，一个 program 处理一块）：

```python
offsets = block_start + tl.arange(0, BLOCK_SIZE)
x = tl.load(x_ptr + offsets, mask=mask)          # 读一次
a = 0.79788456 * (x + 0.044715 * x * x * x)
exp = tl.exp(2 * a); tanh = (exp - 1) / (exp + 1)
tl.store(y_ptr + offsets, 0.5 * x * (1 + tanh), mask=mask)  # 写一次
```

一个提醒，顺手练你的查证习惯：讲义正文写「Triton 版比朴素 CUDA 版慢」，但它自己的 profiler 表里朴素 CUDA 是 1.664 ms、Triton 是 705 µs，明明 Triton 快 2.4 倍——正文那句是旧稿没更新，以数字为准。朴素 CUDA 慢的原因从讲义贴的 PTX 能看到：Triton 编译器自动做了向量化加载（`ld.global.v4`，一次读 4 个 float），手写版一个线程读一个元素。CUDA 按线程想、Triton 按块想，编译器替你管合并访存和 shared memory——这是讲义给 Triton 的定位。

挂到你的栈上：T4 的 standalone scaling epilogue 本质就是多一趟读+写输出矩阵，融进 GEMM epilogue 省的正是这两趟；ComfyUI 里一串逐元素节点同理，每个节点都回 HBM 一趟，这也是 `torch.compile` 能白捡加速的地方（它自动把这类链融合，讲义后半段就讲这个）。讲义开头还有一条你已经在用的纪律：benchmark 先 warmup、计时前后 `torch.cuda.synchronize()`，不然量到的是启动开销不是 kernel。

### 思考框架（一句套用）

**逐元素运算链先数趟数：流量 Q=(读趟数+写趟数)×元素数×每元素字节，融合的加速上限≈融合前后趟数比；profiler 时间比≈流量比且反推带宽不变，就是 memory-bound，优化只剩减趟数。**

### 检查问题

x、b、c 都是 8192×8192 的 fp32 张量（各 256 MiB）。手写链 `t1=x+b; t2=t1*c; y=tanh(t2)` 和一个融合 kernel（读 x、b、c 各一次，写 y 一次）比：

「手写版 __ 个 kernel、共 __ 趟、流量 __ MiB；融合版 __ 趟、__ MiB；若 memory-bound，融合版时间约为手写版的 __ 分之一，因为 __。」

回这一句我就批改。

### 答完之后下一小步

Lecture 6 下半场：Triton 写 fused softmax——一行数据装进一个 block 时怎么做归约（max、sum 都在片上），再往后是 `torch.compile` 和 tiled matmul，最后落到 Assignment 2 的 FlashAttention kernel。今晚的「数趟数」会变成那时的「一行读几趟」。

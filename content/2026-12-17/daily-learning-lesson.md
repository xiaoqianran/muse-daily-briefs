# 学习线每日一课 · 2026-12-17

## 今晚一小步：MIT 6.5940 量化第一讲——为什么你的 T4 W8A8 里必须有 scale

先说清今天的切换：上午试跑推的是旧方向的 Kaggle Titanic 小练习，你下午改了方向（优先 MIT 等大学公开课 + CSDIY 推荐、Kaggle 看 solutions 整体），所以今晚不重发 Titanic，正式按新方向开第一课。Titanic 那道题作废，不用回。

### 为什么选这门课

- **MIT 6.5940 TinyML and Efficient Deep Learning Computing**，宋韩（Song Han）主讲，CSDIY 机器学习系统方向收录推荐：难度四星、约 50 小时、先修计算机体系结构 + 深度学习，视频（YouTube/B站）、讲义、5 个 lab 全公开。CSDIY 页：https://csdiy.wiki/en/%E6%9C%BA%E5%99%A8%E5%AD%A6%E4%B9%A0%E7%B3%BB%E7%BB%9F/EML/
- 官方课程页（Fall 2024 完整版，讲义与日程都在这）：https://hanlab.mit.edu/courses/2024-fall-65940
- 和你现有线的关系：它正好横跨你三条线——tiny ML（端侧小模型）、T4 优化（Hy-MT3 W8A8 引擎，你天天在和 INT8 GEMM、scaling epilogue 打交道）、Modal/ComfyUI 的 INT8 模型。后面还会讲到 SmoothQuant、AWQ 这些 LLM 量化，正是你 vLLM/SGLang 追踪里反复出现的东西。不另起炉灶，是给已有实战补原理。

今晚只取 Lecture 5《Quantization I》的一个核心点，15 分钟量：**线性量化公式 r = S(q − Z)**。其余（K-means 量化、数值格式）先放着。

### ① 具体材料与机制（先看图）

```
浮点世界                    INT8 世界                    浮点世界
  w = 0.234 ──量化──▶  q = 23 (只存这个整数) ──反量化──▶ ŵ = 0.23
                          ▲                          ▲
                    S = 0.01 (格距)              误差 0.004 ≤ S/2
```

- 量化就是把连续浮点数**钉到一排等距的格子上**，只存格子编号 q。格距叫 scale（S），零点偏移叫 zero-point（Z）：`r = S(q − Z)`，反过来 `q = round(r/S) + Z`。
- 手算一遍：权重范围 [−1.27, 1.27]，对称 INT8 有 127 个正格，S = 1.27/127 = **0.01**。w=0.234 → q=round(23.4)=23 → 还原 0.23，误差 0.004，不超过半格 S/2。**误差上限由格距决定，格距由范围决定**——这是整节课最重要的一句。
- 为什么值得：讲义引 Horowitz ISSCC 2014 的 45nm 数据，8-bit 整数加法能耗约为 32-bit 浮点加法的 **1/30**；存储也从 4 字节变 1 字节。你 T4 上跑 W8A8，本质就是在吃这个便宜。
- 坑在哪：只要混进一个离群值，比如某通道最大值 12.7 而其余都在 ±1.27，S 被迫放大 10 倍到 0.1，所有小权重只剩约 25 个格子可用，精度直接崩。这就是为什么真实系统要 **per-channel scale**（每通道一把尺子），也是下一讲的主题。
- 和你代码的对应：INT8 GEMM 算完得到 INT32 累加值，必须乘上 `S_w × S_x` 才能变回浮点——你 T4 项目里那个 standalone tiled scaling epilogue（实测约 1.12x 于融合路径），干的正是这一步。公式不是课本装饰，是你 epilogue 里那次乘法。

### ② 思考框架（一句话套用）

**「先问范围，再问格距，最后问谁在撑大范围」**：看到任何量化方案（INT8/FP8/AWQ/SmoothQuant），依次问——数值范围多大？S 多大、误差上限 S/2 多大？离群值在权重侧还是激活侧、用什么粒度（per-tensor/per-channel/per-group）隔离它？三问答完，方案好坏基本就判完了。

### ③ 检查问题（回一句就过关）

问题：某层激活 99% 在 [−1, 1]，但有极少数通道冲到 100。用 per-tensor INT8 量化会发生什么、为什么？

过关句式，照着填：**「S 会被撑大到约 ___，普通激活只剩约 ___ 个格子可用，所以要改用 ___，因为 ___。」**（提示：S ≈ 100/127，普通激活范围 2 除以 S 就是格子数。）

### ④ 答完之后下一小步

进 Lecture 6《Quantization II》：per-channel/per-group 粒度、clipping（主动截断离群值换精度）、PTQ vs QAT。讲义里有个现成震撼数字预告：MobileNetV1 per-tensor INT8 PTQ 精度掉到 0.1%，per-channel + QAT 拉回 70.7%（浮点基线 70.9%）——明天就拆这个 0.1% 是怎么发生的。再往后路线：Lecture 12–13 LLM 量化与部署（SmoothQuant 的 W8A8、AWQ 的 W4A16），和 Stanford CS336（CSDIY 同样强推、从零造 LLM）互为训练/推理两翼，之后穿插 Kaggle solutions 整体方法论。

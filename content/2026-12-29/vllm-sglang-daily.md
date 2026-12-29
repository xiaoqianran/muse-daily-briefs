# vLLM / SGLang 每日追踪 · 2026-12-29

扫描范围：窗口 2026-12-28 10:04–12-29 10:04（北京时间）。GitHub Search API 核对：vLLM 合并 PR 73 / 新 issue 59，入选 6 条（合并 4 + issue 2 簇）；SGLang 合并 PR 139（API 取回前 100）/ 新 issue 35，入选 6 条（合并 5 + issue 2）。两仓 release API 本次 403 限流，未核到新 release；已知最新仍为 vLLM v0.36.0 / SGLang v1.0.1，下述合并均未进正式版。今日主线：SGLang 给 RTX PRO 6000 的 Qwen4-35B-A3B 形状补了 MoE 调优表，vLLM 侧 Blackwell 上 NVFP4 KV cache 的头数上限被新 issue 钉死。

## vLLM

### 新支持的模型

**1. MiniCPM-o 5.5 原生支持（文本+图+视频+音频输入）**
- ① [PR #76852](https://github.com/vllm-project/vllm/pull/76852)，2026-12-28 13:13 北京时间合并，未进正式版。
- ② 关键数字：作者口径，单卡 H100 上 7 项生成检查全过，含一条音频+图+视频混合请求；无吞吐数字。
- ③ 机制：Qwen3.5 MoE 文本骨干 + 复用 MiniCPM-V 4.7 视觉流水线（自适应下采样、canvas M-RoPE），音频编码器抽成共享 mixin，交错多模态按原媒体顺序渲染。
- ④ 与他栈关系：与 H3/Qwen-Image 扩散线无关；价值在「Qwen3.5 MoE 骨干 + 多模态塔」的接法可参考到他自己的多模态部署。cu130/cu132 约束不变。
- ⑤ 动作：忽略，等正式版顺带带入即可；除非要试 MiniCPM-o 本身，不值得单独升级。

### 新 commit 的功能更新

**2. Qwen-VL / GLM-4.1V 视觉编码器 CUDA Graph 按精确 token 预算捕获**
- ① [PR #78024](https://github.com/vllm-project/vllm/pull/78024)，窗口内合并，未进正式版。
- ② 关键数字：作者口径，旧逻辑把 5120-token 预算向上取整捕获成 10240 patches，超过视觉塔 8192 行 rotary 表直接启动崩溃；新逻辑精确切分，多余 patch 不再每次 replay 都跑。无端到端提速百分比。
- ③ 机制：捕获预算在 image slot 间精确分配（旧版两次向上取整），去掉 video layout（视觉塔已把 cu_seqlens pad 到 max_frames_per_batch），行切分上限从 rotary 表大小读。
- ④ 与他栈关系：他跑 Qwen 系多模态时 encoder CUDA graph 的启动崩溃与无效计算都中招；这是纯收益修复，不涉及 CUDA 版本与镜像选择。
- ⑤ 动作：下次升级 vLLM 时确认包含此 PR；若当前 Qwen-VL 部署开了 encoder CUDA graph 且大图启动崩，先查是不是这个 8192 行上限。

**3. MLA 在 DCP 下精度崩塌修复（GSM8K 77% → 1.5%）+ 每层 MLA KV dtype**
- ① [PR #64520](https://github.com/vllm-project/vllm/pull/64520) 与 [PR #74060](https://github.com/vllm-project/vllm/pull/74060)，窗口内合并，未进正式版。
- ② 关键数字：标题口径，RoPE + KV-cache fusion 开 DCP 时 GSM8K 从 77% 掉到 1.5%，属静默精度事故级修复；#74060 允许 MLA 各层用不同 KV dtype（如索引层低精度、主层高精度）。
- ③ 机制：#64520 修 DCP 分片下 MLA 融合路径的错误；#74060 把 KV dtype 从全模型单一配置下放到 per-layer。
- ④ 与他栈关系：单卡 PRO 6000/B300 不开 DCP 不受影响；per-layer dtype 对将来 MLA 模型（DeepSeek/GLM 系）在单卡上压 KV 显存有直接用处。
- ⑤ 动作：不用单独升级；记住「DCP+MLA 融合曾静默掉精度」，多卡 MLA 部署升级后先跑精度冒烟再信吞吐。

**4. ReplaySSM 前缀物化 persistent grid（GB300 调优）**
- ① [PR #78135](https://github.com/vllm-project/vllm/pull/78135)，窗口内合并，未进正式版。
- ② 关键数字：标题口径在 GB300 上调优，PR 摘要未给可引用的提速百分比，不编造。
- ③ 机制：Mamba/SSM 混合模型的 ReplaySSM 前缀状态物化改 persistent grid kernel，减少启动与调度开销。
- ④ 与他栈关系：B300 同属 Blackwell sm103 家族，混合 SSM 模型（如 Qwen 系 hybrid）在 B300 上的前缀缓存恢复路径受益；PRO 6000（sm120）是否同等受益未验证。
- ⑤ 动作：等正式版；若在 B300 上跑 hybrid 模型且前缀命中恢复慢，升级后 A/B 一次。

### 新提出的 issues

**5. Blackwell 上 FP8/NVFP4 KV cache 的 query/KV 头数比上限（SM12x >32、SM103 >16）**
- ① [Issue #78604](https://github.com/vllm-project/vllm/issues/78604)（2026-12-29 10:02 北京时间新开，0 评论，open）与 [Issue #78594](https://github.com/vllm-project/vllm/issues/78594)（窗口内新开，0 评论，open）。
- ② 关键数字：报告者实测，SM12x（GB10 sm_121）XQA kernel 在 query/KV 头比 >32 时编译失败（32 是最后一个能编的），fp8 与 nvfp4 KV 都中招，BF16 KV 默认路径正常；SM103（B300）侧 trtllm-gen 路径 >16 头比出现错误输出或启动失败。
- ③ 机制：FlashInfer XQA decode kernel 对头比有静态断言（须为 2 的幂且有上限），vLLM 的 backend 选择只查 head_dim 与 fp8_e5m2，不查头比，于是选了编不过的路径；关 XQA（use_trtllm_attention=False）可绕过。
- ④ 与他栈关系：直接相关——他在 PRO 6000（sm120）/B300（sm103）上若给 GQA 头比大的模型开 NVFP4/FP8 KV cache，会撞上这两条；此前 NVFP4 KV >32GiB 空白问题（#77946）之外又多一个头比门槛。
- ⑤ 动作：现在开 NVFP4 KV 前先算 query/KV 头比：sm120 ≤32、sm103 ≤16 才试；超了就用 BF16 KV 或关 XQA。等上游把头比检查加进 backend 选择再放开。

**6. NVFP4 加载/输出事故簇：GLM-5.4 NVFP4 在 B200 出乱码、Muse Glimmer 1.5 NVFP4 加载失败**
- ① [Issue #78401](https://github.com/vllm-project/vllm/issues/78401) 与 [Issue #78362](https://github.com/vllm-project/vllm/issues/78362)，窗口内新开，各 1 评论，open。
- ② 关键数字：#78401 为 4×B200 TP4 下 stray tokens 与 runaway loops（附复现脚本）；#78362 为 quant_config 未传到 VocabParallelEmbedding 导致加载期报错。
- ③ 机制：一个是 NVFP4 权重/激活路径的数值问题，一个是量化配置在 embedding 层的传递缺口——与 SGLang 同日合并的 #62327 是同一类 embedding 量化分发问题（见 SGLang 节）。
- ④ 与他栈关系：他 B300 上 NVFP4 是主线精度（RadixArk NVFP4 栈），这类「能跑但出乱码」比启动失败更危险；Muse Glimmer 1.5 也是他关注过的模型。
- ⑤ 动作：NVFP4 新模型上线前固定跑一遍短生成质量冒烟（不只看 tok/s）；GLM-5.4 NVFP4 在 vLLM 上先别用，等 #78401 有结论。

## SGLang

### 新支持的模型

**1. MAGI-2 单卡 BF16 recipe（H200 / RTX PRO 6000）+ 部署 cookbook**
- ① [PR #62575](https://github.com/sgl-project/sglang/pull/62575) 与 [PR #62569](https://github.com/sgl-project/sglang/pull/62569)，窗口内合并（文档），未进正式版；模型支持本体在 #62561。
- ② 关键数字：作者口径，H200 上 50 帧峰值 54.47 GiB（含解码），126 帧到 step 6 为 65.46 GiB；recipe 含 30 秒 720p@25fps 预设，INT4 目标是主机内存 <300 GB（规划中，未落地）。
- ③ 机制：BF16 FlashAttention + Qwen 文本编码器与 DiT 分层 offload，把原本 4 卡起步的 cookbook 降到单卡；首帧与参考图输入可组合。
- ④ 与他栈关系：SGLang Diffusion 又多一个能在 PRO 6000 单卡跑的视频模型 recipe，与 H3 线同属「单卡视频生成」对照组；54–65 GiB 峰值说明 96GB PRO 6000 有余量，但 offload 意味着速度要实测。SGLang cu134 镜像门槛不变。
- ⑤ 动作：可列入下次 SGLang Diffusion 试用清单，与 H3 同条件比画质/速度；不急于单独部署。

### 新 commit 的功能更新

**2. RTX PRO 6000 专属 Triton MoE 调优表：E=256, N=512（正是 Qwen4-35B-A3B TP1 形状）**
- ① [PR #55407](https://github.com/sgl-project/sglang/pull/55407)，窗口内合并，未进正式版。
- ② 关键数字：作者在单张 RTX PRO 6000 Blackwell Workstation（SM120）、PyTorch 2.15.0+cu132 + Triton 3.9.0 上实测：FP8 [128,128] c=1 ITL −3.5%（3.78→3.65 ms）、吞吐 +3.0%，c=32 ITL −1.5%；BF16 8K TTFT −11.9%（946→834 ms）、c=32 吞吐 +1.1%。kernel 级小 M 时 FP8 最高 1.765×（M=1），BF16 大 M 最高 1.434×（M=1024）；18/18 batch 尺寸输出 bitwise 一致。
- ③ 机制：此前该卡在 E=256,N=512 下无 Triton MoE config 表，所有 batch 都 fallback 默认 tile 并打日志；新增 triton_3_9_0 两张表（FP8 与 BF16，M=1..4096 共 18 档），收益不显著的行保留默认 tile。
- ④ 与他栈关系：直击他的 Qwen4-35B-A3B on PRO 6000 部署——此前 SGLang 档若走 Triton MoE 就是在吃默认 config。但注意调优环境是 cu132 + Triton 3.9.0，他 cu130 完整 pip 集下 Triton 版本是否命中这张表要核对；命中才有收益。
- ⑤ 动作：下次升级 SGLang 后查启动日志是否还打 `Using default MoE kernel config`；若仍打，说明 Triton 版本没对上，先解决版本再谈调优收益。不值得为 3% 单独换镜像。

**3. trtllm-gen MoE workspace 跨 NVFP4/FP8/BF16 复用（B300 实测，autotune 保留显存 −80%~−90%）**
- ① [PR #62552](https://github.com/sgl-project/sglang/pull/62552)，窗口内合并，未进正式版。
- ② 关键数字：作者在 1×B300、FlashInfer 0.7.8 上测 15 个配置（DeepSeek-V4.1-Flash、Kimi-K3.1-Pro、Qwen4-35B-A3B）：autotuning 期间 caching allocator 保留显存降 80.6%–90.1%（Qwen4 TP1 NVFP4 16k：6620→823 MiB），峰值分配 −0.1%~+2.4%，稳态延迟 −4.40%~+1.38%，15/15 输出 bitwise 一致。
- ③ 机制：把原 MXFP4 专属的预分配 workspace 泛化成共享 buffer，传给所有非 deferred 的 FlashInfer trtllm-gen MoE 调用，避免 autotune 时每种精度各留一份碎片。
- ④ 与他栈关系：B300 + Qwen4 NVFP4 正是他的目标栈；省的是启动/autotune 阶段的保留显存，Modal 上显存吃紧或多模型共卡时能减少 OOM 余量压力。依赖 FlashInfer 0.7.8。
- ⑤ 动作：等正式版带入；若 B300 部署在 autotune 阶段 OOM，可优先升到含此 PR 的版本验证。

**4. Diffusion Cache-DiT 支持 hybrid TP×SP×CFG 并行**
- ① [PR #55840](https://github.com/sgl-project/sglang/pull/55840)，2026-12-28 16:13 北京时间合并，未进正式版。
- ② 关键数字：修复前 Wan2.2 在 TP2×SP4×CFG（16 卡）下双 transformer 初始化直接崩；无加速比数字，属功能打通。
- ③ 机制：Cache-DiT 的 ParallelismConfig 按全局 rank 建 DeviceMesh，外层 CFG 分支的 rank 不在 mesh 内触发 RuntimeError；改为按本地并行组构建。
- ④ 与他栈关系：他单卡为主，TP×SP×CFG 多卡扩散暂时用不上；但 Cache-DiT 是扩散加速的通用件，多卡化时这条是前置条件。H3 的 Pika 路线不走 Cache-DiT。
- ⑤ 动作：忽略，等多卡扩散需求出现再回看。

**5. W4A16_NVFP4 embedding 分发修复**
- ① [PR #62327](https://github.com/sgl-project/sglang/pull/62327)，窗口内合并，未进正式版；对应 issue [#62316](https://github.com/sgl-project/sglang/issues/62316)（Muse Glimmer 1.5 NVFP4 embedding 以未量化方式加载）。
- ② 关键数字：无性能数字；修复前 embedding 层静默按未量化加载，显存与数值都偏离预期。
- ③ 机制：modelopt 量化分发漏了 VocabParallelEmbedding 的 W4A16_NVFP4 分支，补齐 dispatch。
- ④ 与他栈关系：与 vLLM #78362 同一类问题两边同日出现，说明 NVFP4 embedding 是当前量化栈的共同盲区；他试 NVFP4 新模型时 embedding 是否真量化值得查日志/显存。
- ⑤ 动作：升级后顺带确认；自查口径：NVFP4 模型实际显存明显高于估算时，先怀疑 embedding 没量化。

### 新提出的 issues

**6. chunked_prefill_size 16384 在 mem-fraction 0.90 下 OOM；投机解码 draft tree KV 串扰**
- ① [Issue #62636](https://github.com/sgl-project/sglang/issues/62636) 与 [Issue #62646](https://github.com/sgl-project/sglang/issues/62646)，窗口内新开，0–1 评论，open。
- ② 关键数字：#62636 中 MoE intermediate_cache3 单项 1.69 GiB，超过 KV pool 分配后剩余显存，chunked prefill 16384 + mem-fraction 0.90 组合直接 OOM；#62646 为 draft tree 分支被另一分支的 draft KV 扩展，属正确性 bug。
- ③ 机制：前者是显存预算没给 MoE 中间缓存留份；后者是投机解码树形 draft 的 KV 索引串扰。
- ④ 与他栈关系：他在 PRO 6000 上调 mem-fraction 与 chunked prefill 时正是这个组合面；投机解码（MTP/EAGLE）是他 Qwen4 提速主线，draft KV 串扰若命中会静默掉质量。
- ⑤ 动作：mem-fraction 开到 0.90 时 chunked_prefill_size 先别上 16384，或预留 ≥2 GiB 给 MoE 中间缓存；投机解码升级后跑一遍输出一致性冒烟。

---

一句话总结：今天最值得记的是 SGLang #55407——PRO 6000 跑 Qwen4-35B-A3B 的 MoE 默认 config 坑被填上了（FP8 单并发 +3%、BF16 长上下文 TTFT −11.9%，作者实测），但要 Triton 3.9.0 才命中；vLLM 侧则要记住 NVFP4 KV cache 在 sm120/sm103 的头比上限（32/16），开之前先算头比。

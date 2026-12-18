# vLLM / SGLang 每日追踪 · 2026-12-18

扫描范围：2026-12-17 10:04–12-18 10:04（北京时间，GitHub API 实查）。vLLM（vllm-project/vllm）145 个 commit、49 个新 issue，入选 10 条；SGLang（sgl-project/sglang）105 个 commit、39 个新 issue，入选 10 条。两仓窗口内均无新 release（vLLM 最新仍 v0.35.0，SGLang 最新仍 v1.0.0）；cu130 唯一完整 pip 集、SGLang cu134 只有镜像、vLLM cu132 只有 nightly 的约束本期无变化证据。昨日试跑已报的 SGLang #58172 auto-residency、#55808 扩散任务推断本期不重复。

## vLLM

### 新支持的模型 / 量化

1. **MLA 密集注意力新增 NVFP4 KV cache（FlashInfer Cake decode）** — [PR #63203](https://github.com/vllm-project/vllm/pull/63203)，2026-12-17 14:00 北京时间合并入 main，未随正式版发布。数字：commit 标题未给倍数/显存数（作者口径缺失，不编造）；NVFP4 为 4-bit KV，理论上约为 FP8 KV 一半字节数，但实际收益取决于 scale 元数据开销。机制：KV cache 层新增 nvfp4 dtype，decode 走 FlashInfer Cake kernel，而非通用 Triton 路径。与你栈关系：这是昨日 #75012（DSV4.1 NVFP4/FP4 KV 在 SM120 被门控、KV 膨胀近 10 倍）的相邻进展——密集 MLA 先通，DSV4.1 的稀疏 MLA 路径是否解门控本期无证据，PRO 6000 上仍别用 vLLM 跑 DSV4.1 长上下文。动作：等正式版；若试，只在 nightly 上拿小 MLA 模型验 KV 占用与精度，别直接上生产权重。
2. **ModelOpt PRQ1/PRQ2/PRQ3 随机种子权重支持 B12X（SM12x）** — [PR #72782](https://github.com/vllm-project/vllm/pull/72782)，2026-12-17 22:01 合并。数字：无性能数字，属权重格式/加载支持。机制：量化层 ModelOpt 路径接受 PRQ 系列 checkpoint 并在 SM12x（PRO 6000 的 sm120 同族）上实例化。与你栈关系：PRO 6000/B300 上多一种可加载的低比特权重来源，但 PRQ 是随机种子压缩格式，生态权重少。动作：忽略，除非你拿到 PRQ 格式的 Qwen 系权重再试。
3. **INTELLECT-4 前端渲染/解析、Qwen3.8-Flash-Next CPU 后端** — [PR #73587](https://github.com/vllm-project/vllm/pull/73587)（12-17 15:50 合并）、[PR #57294](https://github.com/vllm-project/vllm/pull/57294)（12-17 18:03 合并）。数字：无。机制：前者是 chat template 与输出解析层，后者是 CPU 执行后端，均非新 GPU 架构支持。与你栈关系：与 Modal GPU 部署无关。动作：忽略。本期 vLLM 无全新模型架构合并，以上即模型节全部增量，不凑数。

### 新 commit 的功能更新

4. **Mixtral FP8 W8A8 在 RTX PRO 5000 72GB Blackwell 上完成 TP1 调优配置** — [PR #74040](https://github.com/vllm-project/vllm/pull/74040)，2026-12-17 17:23 合并。数字：标题未给提升倍数。机制：为 fused MoE kernel 补该卡型/shape 的 autotune 配置表项，避免落到通用配置。与你栈关系：PRO 5000 与你的 PRO 6000 同为 Blackwell 工作站卡，配置表按卡名匹配、不会自动套用到 PRO 6000，但说明官方在补工作站 Blackwell 的 MoE 配置，你在 PRO 6000 上跑 FP8 MoE 时值得检查是否命中 tuned config 还是 fallback。动作：下次在 PRO 6000 跑 MoE 模型时看日志的 config 命中情况；未命中可考虑自己跑 tuning 脚本生成配置。
5. **Triton 依赖配置的 kernel 开启 autotuning + head_dim=512/滑窗 decode 的统一注意力优化** — [PR #59492](https://github.com/vllm-project/vllm/pull/59492)（12-17 23:04 合并）、[PR #60317](https://github.com/vllm-project/vllm/pull/60317)（12-17 14:59 合并）。数字：均未给倍数。机制：前者让原本写死配置的 Triton kernel 走 autotune 选参；后者优化大 head_dim 与滑窗场景的 Triton unified attention decode 路径。与你栈关系：autotuning 会增加冷启动编译/调参时间，Modal 冷启动敏感——首次启动变慢、稳态可能变快，需配合缓存目录持久化才划算。动作：等正式版，升级时对比冷启动时长再决定是否保留默认。
6. **投机解码 draft early exit 落地，并跳过不可达的动态 draft CUDA graph** — [PR #63030](https://github.com/vllm-project/vllm/pull/63030)（12-17 17:31 合并）、[PR #74881](https://github.com/vllm-project/vllm/pull/74881)（12-18 01:52 合并）。数字：未给接受率/吞吐数字。机制：自回归 drafter 在置信度低时提前退出草稿生成，少算注定被拒的 token；同时不再为不可达的 draft 长度捕获 CUDA graph，省显存与启动时间。与你栈关系：你若在 vLLM-Omni 侧用 MTP/DSpark 类投机解码跑文本模型，early exit 是净收益方向；图像/视频生成路径不受影响。动作：等正式版后开投机解码时默认受益，无需单独动作。
7. **Docker 镜像分层重构（CI 测试镜像 -1.7G/10.9G）+ nightly 镜像同步到 Hugging Face 容器仓库** — [PR #69985](https://github.com/vllm-project/vllm/pull/69985)（12-18 08:16 合并）、[PR #71251](https://github.com/vllm-project/vllm/pull/71251)（12-17 19:26 合并）。数字：标题口径 CI 测试镜像减少 1.7G、总 10.9G（作者口径）。机制：把 PyTorch、FlashInfer 与运行时依赖拆进 vllm-runtime-base 层，提高层缓存命中；nightly 镜像多一个 HF registry 分发点。与你栈关系：Modal 拉镜像的冷启动与层缓存直接受益，HF 镜像源也可能比 Docker Hub 更快/更稳。动作：下次更新 Modal 镜像时优先试 HF registry 的 nightly 并对比拉取时长。

### 新提出的 issues

8. **RTX PRO 6000 上 Inkling-2-Mini 高并发 DSpark 吞吐回归 36–40%** — [issue #75377](https://github.com/vllm-project/vllm/issues/75377)，2026-12-17 22:46（UTC）开，open，3 评论、1 反应。数字（报告者实测，单卡 PRO 6000 Max-Q 96GB sm120、fp8 KV）：新版 KV 容量 2.90×→6.63×（409.6K 上下文）、c=1 代码生成 271→331 tok/s（+22%），但 warm c=32 DSpark 聚合吞吐比 0.34.1rc1.dev41 跌 36–40%。机制：回归区间含 #69444 的 KV 布局改动，疑似高并发下 draft/verify 路径或 KV 访问模式变差，尚无定论。与你栈关系：正是你的卡型；结论是新版单请求与长上下文更好、高并发投机解码更差。动作：PRO 6000 上若跑高并发文本服务，先锁旧版或关 DSpark 对比，别无脑升 nightly。
9. **Qwen3.8-Flash-Next 在 b12x linear backend + MTP 下间歇输出错误 token** — [issue #75335](https://github.com/vllm-project/vllm/issues/75335)，2026-12-17 18:33（UTC）开，open，0 评论。数字：4×RTX 5090、torch 2.14.0+cu132 nightly 镜像复现，属正确性 bug 非性能。机制：b12x（SM12x）线性注意力后端与 MTP 组合路径疑似状态污染。与你栈关系：PRO 6000 同为 SM12x，若你试 Qwen3.8 系 + MTP 会踩同一组合。动作：该组合先避开，等修复合并再试。
10. **MLA 层忽略 `--kv-cache-dtype-skip-layers sliding_window`，滑窗 MLA 仍被量化** — [issue #75191](https://github.com/vllm-project/vllm/issues/75191)，2026-12-17 08:05（UTC）开，open，0 评论。数字：无性能数，属静默正确性/精度问题，无警告日志。机制：skip-layers 判定只覆盖普通注意力，MLAAttention 路径未读 sliding_window。与你栈关系：与第 1 条 NVFP4 KV 叠加看——你若用 MLA 模型 + 量化 KV 并指望滑窗层保精度，目前会被静默量化。动作：用该 flag 时手动核对每层实际 kv_cache_dtype，别信 flag 已生效。

## SGLang

### 新支持的模型 / 量化

1. **Ergo 模型新增 FlashInfer MXFP4 MoE runner（非门控 ReLU2）+ Prims-TS 后端 + 融合 kernel/序列并行 prefill** — [PR #54789](https://github.com/sgl-project/sglang/pull/54789)、[PR #54806](https://github.com/sgl-project/sglang/pull/54806)、[PR #54808](https://github.com/sgl-project/sglang/pull/54808)，2026-12-17 19:11–19:32（北京时间）合并。数字：标题未给倍数。机制：MoE 执行层新增 MXFP4（4-bit 微缩放）权重路径与两套 FlashInfer 后端，prefill 走序列并行+token caching。与你栈关系：MXFP4 是 Blackwell 原生低比特格式，PRO 6000/B300 理论受益，但目前只接 Ergo 一家模型，Qwen/H3 不沾。动作：忽略，等 MXFP4 runner 推广到 Qwen 系 MoE 再评估。
2. **DeepSeek-V4.1 LoRA 支持（attention/compressor/MoE adapter）+ Qwen4-Exp Engram 本地/远程存储** — [PR #58356](https://github.com/sgl-project/sglang/pull/58356)（12-17 13:47 合并）、[PR #47673](https://github.com/sgl-project/sglang/pull/47673)（12-17 14:32 合并）。数字：无。机制：LoRA 层补齐 DSV4.1 三类模块的 adapter 挂载；Engram 存储支持本地与 auto/manual 远程两种模式。与你栈关系：你若给 DSV4.1 挂 LoRA 微调权重现在有官方路径；Engram 与你的图像栈无关。动作：按需试用 LoRA 路径，其余忽略。
3. **扩散文档补 LTX/JoyEcho 帧取整、Pi0.5 实时分块请求说明** — [PR #59137](https://github.com/sgl-project/sglang/pull/59137)、[PR #59136](https://github.com/sgl-project/sglang/pull/59136)，2026-12-18 05:40、12-18 03:22（北京时间）合并，纯文档。数字：无。机制：说明视频帧数取整规则与动作策略模型的分块请求方式，非新模型支持。与你栈关系：LTX 是你视频管线候选，帧取整规则影响出片时长对齐；H3/Qwen-Image 本期无新支持变化，SGLang Diffusion 仍只官方支持 Hunyuan3D-2 一个 3D 模型。动作：用 SGLang 跑 LTX 前先读该文档对齐帧数。

### 新 commit 的功能更新

4. **SM103a TMA HC-mix 与 Sinkhorn decode kernel 合并，随后修复其 register_op 注册** — [PR #56577](https://github.com/sgl-project/sglang/pull/56577)（12-17 20:01 合并）、[PR #59131](https://github.com/sgl-project/sglang/pull/59131)（12-18 02:41 合并）。数字：未给倍数。机制：为 B300 的 sm103a 目标写 TMA 搬运的 mHC 混合与 Sinkhorn 归一化 decode kernel；修复 PR 把注册迁到当前 register_op API 并恢复 layernorm 导入，保留 SM103-only 能力与 JIT 目标。与你栈关系：直接对应你的 B300（sm103）——这是少数明确为 B300 写的新 kernel，说明 SGLang 在补 B300 专属路径。动作：B300 上跑 mHC 架构模型时用含此修复的 nightly 之后版本；PRO 6000（sm120）不受影响。
5. **新增 DSpine 投机解码** — [PR #47359](https://github.com/sgl-project/sglang/pull/47359)，2026-12-17 11:05（北京时间）合并。数字：标题未给接受率/加速比。机制：speculative 模块新增一种 draft 策略实现，与现有 EAGLE/DSpark 并列可选。与你栈关系：文本侧可选新策略，图像/视频生成无关。动作：等社区 benchmark 出来再试，别首日上生产。
6. **Live update 接口 + weight_cache load_diff（record_construction/export/check_install/install）** — [PR #56515](https://github.com/sgl-project/sglang/pull/56515)（12-17 16:07 合并）、[PR #51729](https://github.com/sgl-project/sglang/pull/51729)（12-17 16:13 合并）。数字：无。机制：运行时可热更新权重/配置；load_diff 把权重构造过程记录成可导出、可校验、可安装的差分包，冷启动时重放构造而非全量加载。与你栈关系：Modal 冷启动是你的痛点，权重差分缓存若能落 Volume 复用，H3 BF16 这类大权重冷启动有望明显缩短——但本期只是接口落地，无官方冷启动数字。动作：值得在 modal-vllm-sglang 上做一次小规模试：同一模型二次冷启动对比 load_diff 开/关时长，再决定是否接入。
7. **FlashInfer autotune 改写入全新托管 v2 store（关缓存复用时）** — [PR #58596](https://github.com/sgl-project/sglang/pull/58596)，2026-12-17 15:25（北京时间）合并。数字：无。机制：autotune 结果的存储层版本化，避免旧缓存污染新 kernel 配置。与你栈关系：与 vLLM 第 5 条同理，autotune 缓存能否跨 Modal 冷启动复用决定它是收益还是税。动作：升级后确认 autotune 缓存目录指向 Volume，否则每次冷启动重调。

### 新提出的 issues

8. **DeepSeek-V4.1 prefill Indexer 分数 tile 仍会在长冷 prompt 上 OOM** — [issue #59240](https://github.com/sgl-project/sglang/issues/59240)，2026-12-18 01:51（UTC）开，open，0 评论。数字（报告者生产实测，2×B200）：Indexer score tile 预算写死 2 GiB 且在 `--mem-fraction-static` 之外分配；296K token 冷 prompt 请求 976 MiB tile 时仅剩 618 MiB，整服务 OOM 退出、pod 约 14 分钟才恢复；单卡实测把预算降到 256 MiB 时峰值 1004→127 MiB、耗时 2.5→6.5 ms。机制：固定预算不随剩余显存缩放，四次修复 PR（#31704/#39095/#40967/#43376）均未合并。另本期 [PR #56180](https://github.com/sgl-project/sglang/pull/56180) 已合并降低 Torch prefill indexer 峰值显存，但 issue 指的 DeepGEMM 路径预算问题仍在。与你栈关系：B300/PRO 6000 上跑 DSV4.1 长上下文同样会撞，显存越紧越危险。动作：长上下文场景给 mem-fraction-static 留足余量（别拉满 0.93），等 per-forward 预算修复合并再放宽。
9. **扩散 apply_rotary_embedding 对非连续视图静默算错 / 多 batch CFG 切片崩溃** — [issue #59005](https://github.com/sgl-project/sglang/issues/59005)，2026-12-17 07:24（UTC）开，open，0 评论。数字：stride(-1)=2 的 bf16 输入 max_abs_diff=15.1875（连续对照仅 0.0625），属静默错误；B≥2 的 CFG 切片直接 RuntimeError。机制：Triton RoPE kernel 假设最后一维 stride=1 且 view 展平不查布局。与你栈关系：这是扩散路径的 kernel，若你的 Qwen-Image/H3 在 SGLang Diffusion 里走该 RoPE 实现且出现 CFG 多 batch，画面可能静默劣化而非报错。动作：升级前先确认你的 pipeline 是否命中该 kernel；命中则等修复或强制 contiguous 输入。
10. **多模态两条：inline MP4 视频输入在 Responses/Messages API 被拒；Qwen4 换图后文本前缀缓存全失效** — [issue #59117](https://github.com/sgl-project/sglang/issues/59117)（12-17 13:15 UTC 开，open，2 评论）、[issue #58999](https://github.com/sgl-project/sglang/issues/58999)（12-17 07:12 UTC 开，open，0 评论）。数字：前者 Chat Completions 的 video_url 可用、Responses input_video 与 Messages base64 MP4 均 HTTP 400；后者实测 5,248 token 固定系统前缀，换一张图后缓存命中 5,760→0 token。机制：前者是请求校验/转换层未接视频内容块；后者是多模态缓存命名空间按媒体身份从根派生，文本前缀被连带隔离。与你栈关系：你做图像编辑多轮对话时，换图导致整段前缀重 prefill 是实打实的延迟税；视频理解走 Responses/Messages 时 inline MP4 目前走不通。动作：多轮编辑场景评估前缀重算成本，必要时把固定系统提示与图片顺序解耦；视频输入先走 Chat Completions 的 video_url。

**本期一句话**：两仓无新版、无 CUDA 约束变化；最值得你动手的是 SGLang weight_cache load_diff 的冷启动试测（第 6 条），最值得避开的是 PRO 6000 高并发 DSpark 升 nightly（vLLM 第 8 条）与 DSV4.1 长上下文显存拉满（SGLang 第 8 条）。

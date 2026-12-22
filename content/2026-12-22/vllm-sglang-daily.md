# vLLM / SGLang 每日追踪 · 2026-12-22

扫描范围：2026-12-21 10:04 至 2026-12-22 10:04（北京时间）。vLLM（vllm-project/vllm）窗口内 commits 89、合并 PR 89、新 issue 189，入选 7 条；SGLang（sgl-project/sglang）commits 98、合并 PR 101、新 issue 51，入选 10 条。两仓窗口内均无新 GitHub release（vLLM 最新 v0.35.0，2026-12-08；SGLang 最新 v1.0.0，2026-12-04），下文「已合并」均指合入 main、未进正式版。注意 SGLang 侧多个 PR 已引用 `lmsysorg/sglang:v1.0.1` 镜像并称在其上验证，但 GitHub releases 列表仍只有 v1.0.0——镜像 tag 与 release 页不一致，引用 v1.0.1 时以镜像实测为准、不要当正式版公告。数字均为 PR/issue 作者口径或作者实测，未经我们复现。

## vLLM

### 新支持的模型

**1. Ergo 的 NVFP4 两种 checkpoint 格式同日补齐（ModelOpt + compressed-tensors）**
- 链接/日期/状态：[#74387](https://github.com/vllm-project/vllm/pull/74387) 2026-12-22 02:08 北京时间合并；[#74510](https://github.com/vllm-project/vllm/pull/74510) 2026-12-22 05:03 合并；配套 [#74257](https://github.com/vllm-project/vllm/pull/74257) 2026-12-22 03:06 合并。均已合入 main，未发布。
- 关键数字：#74510 作者实测 8×B200（TP8/EP8）权重 77.75 GiB/卡，GPQA-Diamond 0.901、MMLU-Pro 0.870、SWE-bench Verified 0.770，与官方 MXFP4/MXFP8 兄弟 checkpoint 基本持平；单卡 B300 上 toy checkpoint 困惑度 1.0001（阈值 2.0）。#74387 在 4×GB300（TP4/EP4、torch 2.14.0+cu130）验证。坑：#74510 明确建议加 `--disable-flashinfer-autotune`，否则 autotuner 对每个 MoE 层重测 shape bucket，约 7 分钟 × 63 层（B200 口径）。
- 机制：Ergo 每个专家输出后要做 RMSNorm，TRT-LLM NVFP4 kernel 此前不暴露专家 ID；#74387 把 `topk_ids` 传给 post-GEMM2 hook（modular 与 monolithic 两条路），并按逻辑专家 ID 加载打包权重。#74510 修 compressed-tensors 的加载：此前 loader 对不在白名单的量化格式会转置堆叠专家（近方形 shape 时静默算错），改为按 checkpoint 是否量化推导朝向，并接受 `experts.` 前缀寻址。#74257 把 NVFP4 linear kernel 选择从布尔 `use_a16` 改为 activation key，此前 `--quantization-config` 的 linear activation 覆盖对 NVFP4 是「接受但静默忽略」，现在 W4A4 checkpoint 可显式降为 weight-only W4A16，不支持的覆盖会直接报错而不是首个 forward 崩。
- 与你栈的关系：Ergo 不是你 models/001–008 里的模型，但这组 PR 是 NVFP4 MoE 在 Blackwell 上的完整参考路径，且验证环境正是 cu130 + B300/GB300，与你「cu130 是唯一完整 pip 集」的约束同侧，不需要换 CUDA。autotune 那个坑对 Modal 冷启动同样成立：凡 NVFP4 MoE 模型首次启动，先关 autotune 或预热缓存。
- 动作：忽略 Ergo 本身；若之后在 Modal 上试任何 NVFP4 MoE checkpoint，把 `--disable-flashinfer-autotune` 作为默认起点，等正式版或 nightly 含这三个 PR 再试。

### 新 commit 的功能更新

**2. Muse Glimmer 1.5 视觉编码峰值显存 −3.67 GiB（B300 实测）**
- 链接/日期/状态：[#76099](https://github.com/vllm-project/vllm/pull/76099)，2026-12-21 13:45 北京时间合并，已合入 main。
- 关键数字：作者在 1×B300、Glimmer-1.5-30B-NVFP4、默认编译模式下实测：峰值激活显存 8.37 → 4.70 GiB（−43.8%），KV cache 231.33 → 237.76 GiB（+288,123 tokens）；RMSNorm 微基准 3.941 ms → 0.316 ms（约 12.5×）。
- 机制：根因是 eager 多模态塔里的 RMSNorm 在默认 Inductor 模式下绕过融合 kernel、落到未融合 Python 实现，物化两块全尺寸 FP32 中间张量（视频输入下共 3.81 GiB）。该 norm 无权重，PR 直接删掉模块、改调 `F.rms_norm` 走 PyTorch 融合 kernel。
- 与你栈的关系：同日 HF 日报报的是 Glimmer 的 GGUF 量化仓，这边是引擎侧显存修复，两回事。你的 PRO 6000/B300 若跑 Glimmer 视频输入，这个峰值直接决定 KV 余量；但注意只修了 `perception_emb_norm` 一处，同类未融合 norm 是否还有残留未声明。
- 动作：等含此 PR 的 nightly/正式版再升级验证；现在用旧版跑 Glimmer 视频时，预留约 4 GiB 激活峰值或开 `enforce_eager` 绕开。

**3. Humming 线性层接通 QuantizedActivation 融合，Qwen3.5 首个端到端（SM120 未测）**
- 链接/日期/状态：[#76110](https://github.com/vllm-project/vllm/pull/76110)，2026-12-22 06:12 北京时间合并，已合入 main。
- 关键数字：作者在 2×SM100 上实测 Qwen3.8-27B 两个 MXFP8/MXFP6 checkpoint，输出吞吐 +1.2% 至 +3.9%（并发 1–64），GSM8K 在 1σ 内不变。PR 明说 SM120 硬件执行未测。
- 机制：Humming 此前总是独立做输入量化；现在通过 `QuantizedActivation` 契约让前置 norm 直接产出量化激活，新增 `ScaleLayout.ROW_MAJOR` 区分 Humming 的未 swizzle block scale 与 FlashInfer 的 128x4 swizzled scale，防止把错误布局静默喂给 kernel。Qwen3.5 的 norm 是第一个生产者，其余模型留待后续 PR。注意 SM100–SM119 默认 fallback 下 Humming NVFP4 走 W4A8，row-major NVFP4 融合只在 SM120+ 或严格量化模式下触发。
- 与你栈的关系：你的 Qwen-Image 线不受影响（这是 LLM 侧 Qwen3.5/3.8）；PRO 6000（SM120）恰是未测的那档，B300（SM103）在 SM100–119 区间内、走 W4A8 fallback 路径。
- 动作：忽略，等 SM120 实测或正式版；不要因为这条在 PRO 6000 上切 Humming 后端。

**4. MXFP4 专家 scale 压缩保留（B12X）：KV +36%，decode 慢 2%–5%**
- 链接/日期/状态：[#65233](https://github.com/vllm-project/vllm/pull/65233) 2026-12-22 03:59 合并（compact N64 形状走 prepared API，修 warmup 直接报错）；[#65240](https://github.com/vllm-project/vllm/pull/65240) 2026-12-22 05:25 合并。均已合入 main，默认关闭。
- 关键数字：作者在 GB10（SM121）双节点 TP2 跑 GLM-5.3-Flash MXFP4：权重 83.56 → 80.01 GiB/卡，KV cache 514,048 → 698,368 tokens（+36%），decode 吞吐 c1/c4/c8 分别 −2%/−4%/−5%（单次运行，作者注明基线自身波动约 1%）。
- 机制：W4A8 MXFP4 的 E8M0 scale 此前解压存放；现在以 FlashInfer b12x 的压缩 scale 格式（CSF）常驻，加载时在 GPU 上分块编码，checkpoint 不变。开启方式 `--moe-backend b12x --kernel-config '{"enable_compressed_scales": true}'`。变慢原因是每次调用前 FlashInfer 要把被路由专家的 scale 展开到共享 buffer。
- 与你栈的关系：b12x 是 SM12x 家族路径，与 PRO 6000 同族但只在 GB10（SM121、统一内存）实测，PRO 6000 独显上 KV 收益比例会小得多；B300（SM103）不走这条路。
- 动作：忽略；只有当 PRO 6000 上跑 MXFP4 MoE 且 KV 容量是瓶颈、能接受 decode 变慢时才值得试，且需自己测。

**5. fastsafetensors 加载加 fit planner：大 shard 不再 OOM，55.5 GiB 模型 52.7 s → 10.2 s**
- 链接/日期/状态：[#55985](https://github.com/vllm-project/vllm/pull/55985)，2026-12-22 09:30 北京时间合并，已合入 main；依赖下限升到 fastsafetensors ≥ 0.5。
- 关键数字：作者实测 Muse-Glimmer-30B（55.5 GiB、最大 shard 46.52 GiB）在单张 96 GB 卡上：默认 loader 52.74 s，旧 fastsafetensors 直接 OOM（要分配 46.52 GiB、只剩 38.31 GiB），本 PR 后 10.16 s（0.5.0 + ext4 NVMe 为 6.4 s）。
- 机制：旧实现按整 shard 在显存里 staging，峰值由 checkpoint 的 shard 切法决定；新实现按空闲显存算预算、跨 rank 用 all-reduce MIN 对齐计划，超预算的 shard 切子块加载，块上限为最大张量的 2 倍。
- 与你栈的关系：Modal 冷启动加载大权重正是这个场景，H3 BF16 这类大 shard 模型在 PRO 6000/B300 上用 `--load-format fastsafetensors` 此前有 OOM 风险，现在才算可用；但这是 vLLM 侧 loader，SGLang diffusion 侧不共享。
- 动作：等正式版/nightly 含此 PR 后，在 Modal 上对最大模型做一次冷启动 A/B（默认 vs fastsafetensors）再决定是否切；现在不要在旧版上开 fastsafetensors 加载大 shard。

**6. compressed-tensors MXFP8 接通 Fast Start（CUDA IPC 预加载）**
- 链接/日期/状态：[#69429](https://github.com/vllm-project/vllm/pull/69429)，2026-12-21 22:26 北京时间合并，已合入 main。
- 关键数字：作者在 B300 上用 Qwen3-0.6B-MXFP8 验证，619 个张量零拷贝 IPC 共享，普通启动、预加载、两次 `fallback=false` IPC 启动输出逐字一致；未给启动耗时数字。附带警告：CuTe-DSL 后端默认 autotune 在多次启动间输出有漂移，作者在未打补丁的 main 上同样复现，属既有行为。
- 机制：把「支持预处理权重」的能力判定下放给选中的 MXFP8 kernel，IPC 附着时复用已 swizzle 的 scale、跳过重复的 post-load 转换；不支持的 kernel 仍拒绝。
- 与你栈的关系：Fast Start 的价值在多引擎共享预加载权重、压冷启动，与你 Modal 上多模型切换的诉求同向，但目前覆盖面是逐量化格式补齐（ModelOpt MXFP8、普通 FP8 已有，今次补 compressed-tensors MXFP8），你的 H3/Qwen-Image 扩散权重不在此列。
- 动作：忽略，等覆盖到你实际用的格式再评估；记住 CuTe-DSL autotune 输出漂移这一条，复现性敏感的评测要关 autotune。

### 新提出的 issues

**7. DFlash2 接受率随 prompt 长度周期性腰斩；Qwen3-VL 启动期视频参数全请求报错；多卡 autotune 缓存反复重测**
- 链接/日期/状态：[#76585](https://github.com/vllm-project/vllm/issues/76585) 2026-12-22 08:19 北京时间开，open，2 评论 0 反应；[#76376](https://github.com/vllm-project/vllm/issues/76376) 2026-12-21 22:19 开，open，0 评论；[#76129](https://github.com/vllm-project/vllm/issues/76129) 2026-12-21 13:56 开，open，0 评论。均为新开讨论，无修复合并。
- 关键数字：#76585 报告者单卡 A40、Qwen4-35B-A3B W4A16 + DFlash2：prompt 长度每隔 2,176 tokens 出现一段接受率 61% → 约 15%、decode 约 200 → 约 90 tok/s，单请求可复现，成因未定位（周期性是事后观察）。#76129 报告者 H200 批次数据：多卡启动 71 次里 68 次重测 autotune、每次 29–70 s（中位约 54 s），约 4.8 GPU-小时花在重复调同一 op；单卡走 managed store 的 15 次只有 2 次重测。#76376 无性能数字，是确定性报错：启动参数 `--mm-processor-kwargs '{"videos_kwargs": {"max_pixels": ...}}'` 让 Qwen3-VL 所有图片/视频/ profiling 请求都抛 ValueError，逐请求传或扁平写法则正常。
- 机制：#76585 怀疑与块对齐/位置相关，未证实；#76376 已定位为 kwargs 二次合并把已折叠掉的 `max_pixels` 又塞回去；#76129 是多卡仍用 per-rank JSON 缓存且 hash 含大量与 tuner 无关的配置字段，改任何 serving flag 就换目录重测。
- 与你栈的关系：DFlash2 是你 Glimmer 线在用的草稿机制，长 prompt 场景若出现吞吐腰斩先查这个 issue；#76129 与 Modal 冷启动直接相关——多卡配置下 autotune 缓存基本存不住，冷启动预算要按每次重测算。Qwen3-VL 是 H3 的文本编码器同族，启动期传视频像素上限的写法现在会全灭。
- 动作：三条都只跟踪不行动；Qwen3-VL 相关服务避免启动期 `videos_kwargs` 嵌套写法，改逐请求传。窗口内 vLLM 新 issue 有 189 条、绝大多数是内核边界检查类批量报告（空张量/非连续 stride 静默算错），热度最高仅 6 评论，未逐条列。

## SGLang

### 新支持的模型

**1. Amazon-FAR Ora 原生支持（BF16/FP8/NVFP4 + DFlash2 共六个 checkpoint）**
- 链接/日期/状态：[#59852](https://github.com/sgl-project/sglang/pull/59852)，2026-12-22 02:34 北京时间合并，已合入 main，未发布；配套 cookbook [#59857](https://github.com/sgl-project/sglang/pull/59857) 同窗口合并。
- 关键数字：作者实测 1×RTX PRO 6000（131K ctx）Ora-FP8+DFlash2 动作延迟 p50 93.86 ms @ 29.5 GB，Ora-NVFP4+DFlash2 78.07 ms @ 27.6 GB；1×B200 上 NVFP4 版 36.03 ms。精度：NVFP4 vs BF16 在 SM120 上 greedy 一致率 61.71%（与官方公布 61% 吻合，属量化固有损失不是 bug）。
- 机制：Ora 是 Qwen3.5-9B 混合架构（24 层 Gated DeltaNet + 8 层全注意力）加 DFlash2 草稿的实时动作模型；PR 做的是混合精度权重原生加载（per-row FP8 流式展开、NVFP4 MLP 走 ModelOpt、排除层走 FP8）、选择性 KV 驱逐 + GDN 状态保留、gapped M-RoPE，全部无 monkey-patch。
- 与你栈的关系：Ora 本身是机器人动作模型、不在你管线内；价值在于它是 Qwen3.5 混合架构 + NVFP4 + DFlash2 在 PRO 6000 上的完整实测样本，数字可作你同类组合的参照。注意 SM120 上 NVFP4 精度掉得比 B200 明显（61.7% vs 94.2% greedy 一致率），跨架构不能直接搬。
- 动作：忽略模型本身；若之后在 PRO 6000 上跑 Qwen3.5 系 NVFP4，先做精度对照再谈速度。

**2. VDN-H3 新增 Ref2VA-like 图片参考模式（仅图片，无音频/视频参考）**
- 链接/日期/状态：[#57138](https://github.com/sgl-project/sglang/pull/57138)，2026-12-21 14:58 北京时间合并，已合入 main。
- 关键数字：作者实测 2×H200（Ulysses 2、8 步、1344×768、124 帧）：4 张参考图推理 54 s，2 张 40 s。无质量对照数字。
- 机制：OpenVDN 的 FL2VA 权重零额外训练、把有序图片参考按 Ref2VA 条件块打包即可跟随参考；SGLang 侧此前只差任务门控，PR 新增 `zero_shot_tasks` 钩子放行 `task="ref2va"`（仅图片参考，音频/视频参考与关键帧明确拒绝并指向官方 ref2va 变体），并新增 `reference_resize_mode="canvas"` 对齐其 768px 参考配方。
- 与你栈的关系：这是 H3 家族的另一条变体线，与你的 Pika Flex 不是同一路径，不能互相替代；但它证明「FL2VA 权重 + Ref2VA 条件打包」在 SGLang 里已是现成机制，若 Pika 路径缺参考图能力，这是可借的拼法，兼容性未验证。
- 动作：只跟踪；不要因为这条改 Pika 管线，真要试先在隔离环境验 Pika 权重 + 该打包方式的画质。

### 新 commit 的功能更新

**3. MiniMax-H3 / Wan2.2 cookbook 补 v1.0.1 单节点 BF16 扩展配方（B300 单卡 H3 仍未验证）**
- 链接/日期/状态：[#60346](https://github.com/sgl-project/sglang/pull/60346)，2026-12-22 09:21 北京时间合并，已合入 main（文档 PR）。
- 关键数字：Wan2.2-T2V-A14B 在 B200/B300 上 1/2/4/8 卡 BF16 配方均称在 `lmsysorg/sglang:v1.0.1` 镜像上完整 E2E 验证，含 `--flow-shift 12.0` 与 resident 模式（`--performance-mode speed`）；MiniMax-H3 FL2VA BF16 验证格为 B200 1/2/4/8、H200 1/2/4/8、H100/A100 2/4/8（`--tp-size 2`）。关键细节：PR 把 H3 的「自定义未验证」测试用例从 `b200 1x2` 换成了 `b300 1x2`——即 B300 上 H3 多卡仍属未验证格，B200 才是验证过的。
- 机制：纯文档与配置生成器更新，把 SemiAnalysis InferenceX 的 VideoGenX 提交配方回灌上游 cookbook，含 placement 选择器与 warmup 分辨率。
- 与你栈的关系：你的 H3 是 Pika Flex 量化路径，这份是全 BF16 base 的官方配方，两者显存与速度不可直接比；但 B300 未验证这一格与你「B300 上 H3 要自己验」的现状一致，官方没有替你验。v1.0.1 镜像存在但无对应 GitHub release（见开头）。
- 动作：可把 Wan2.2 的 B300 单卡配方当作你 B300 扩散部署的参照起点；H3 在 B300 上仍按未验证处理，上线前自己跑 E2E。

**4. 扩散注意力 SM100 FlashInfer cute-dsl 后端 + Ulysses 非均匀头分组：H3 端到端 −2.6% 至 −2.8%（仅 B200 自动启用）**
- 链接/日期/状态：[#59780](https://github.com/sgl-project/sglang/pull/59780) 2026-12-22 00:55 北京时间合并；[#59781](https://github.com/sgl-project/sglang/pull/59781) 2026-12-22 02:23 合并。均已合入 main。
- 关键数字：作者在 B200（1000W、torch 2.15.0+cu134）实测：MiniMax-H3 1×B200（1344×768×124 帧、49 步）138.33 → 134.71 s（−2.62%），4×B200 36.11 → 35.09 s（−2.80%）；Wan2.2 4×B200 −4.71%。Ulysses 分组单项再省约 0.25–0.33 s（4×B200 H3，输出 MP4 逐字节一致）。
- 机制：BF16 扩散自注意力此前走 cuDNN SDPA；新后端用 FlashInfer Blackwell cute-dsl FMHA，混合路由严格门控在 capability (10,0) 即 B200、头数 ≥4、序列 ≥1024、head_dim=128 时才自动切换，可用 `SGLANG_DIFFUSION_SM100_FLASHINFER_CUTE_DSL=0/1` 控制。Ulysses 侧支持非均匀头分组（如 14 头/卡分 (4,5,5)），解决 8 卡 H3 每卡 7 头时流水线回退串行的问题；SM90/SM80/SM103 的自动分组行为明确不变。
- 与你栈的关系：这是本期与 H3 最相关的一条，但要看清门控——自动路由只认 B200（SM100），你的 B300（SM103）和 PRO 6000（SM120）默认都吃不到，SM103 分组也未改。后端本身注册为 SM100/SM103 可用，但 B300 上强制开启的效果与正确性 PR 未测；且实测环境是 cu134，与你 cu130 约束不在同一套。
- 动作：等正式版且有 B300 实测再考虑；现在不要在 B300 上强开该环境变量当优化，收益未证、风险自担。

**5. SM100/SM103 JIT MXFP4 prefill MoE kernel（默认关）：B300 上 MoE 1.11×–1.35×，KV +15%**
- 链接/日期/状态：[#59662](https://github.com/sgl-project/sglang/pull/59662)，2026-12-22 02:31 北京时间合并，已合入 main，opt-in 环境变量 `SGLANG_USE_CUDA_MXFP4_PREFILL_MOE` 默认关。
- 关键数字：作者在 B300（sm_103a、CUDA 13.4）实测 Kimi-K3.1 形状单卡 MoE 延迟 vs FlashInfer trtllm-gen：T=1024 时 1.11×、T=4096 时 1.33×、T=8193 时 1.35×；8×B300 端到端 prefill 吞吐 +2.47%、TTFT p99 −18.3%，省下 4.73 GiB/GPU workspace 换来 KV cache +15.05%。
- 机制：自包含 JIT CUDA kernel（TCGen05 双 CTA、LPT 调度、PDL 串联），目前只特化 Kimi-K3.1 的形状（E=896、top_k=16 等），通用化在计划中；开启后跳过 FlashInfer workspace 预留与 autotune。
- 与你栈的关系：这是少数明确在 B300（SM103）上实测的 kernel，但形状特化 + cu134 环境 + 默认关，对你的 H3/Qwen-Image 扩散管线无直接关系；价值是证明 SM103 的 JIT kernel 路线在推进，cu134 镜像侧的生态在变厚。
- 动作：忽略；等通用化与正式版，且注意它不改变你 cu130 的选择——实测栈仍是 cu134。

**6. H3 online AdaLN 加固 + 扩散 FP8 dequant 缓存修复（Pika 排除状态不变）**
- 链接/日期/状态：[#59977](https://github.com/sgl-project/sglang/pull/59977) 2026-12-21 14:08 北京时间合并；[#60006](https://github.com/sgl-project/sglang/pull/60006) 2026-12-21 14:07 合并。均已合入 main。
- 关键数字：无性能数字；#59977 单元测试 148 过 29 跳。修的是三类隐患：TP all-gather 在错误投票后才分配约 47 MiB/层缓冲、单卡 OOM 可让其他 rank 死等；time_embedder 签名用求和摘要可碰撞（交换等和行不失效）；权重更新时未索引的旧 INT8 shard 排在前面会破坏合法的已索引 BF16 checkpoint 更新。
- 机制：gather 缓冲提前到 Phase 1 预分配、Phase 3 零分配；签名改分块 blake2b 全字节摘要；shard 列表与重复键优先级与权重更新器对齐（last-shard-wins）。#60006 修常驻层被误标 offloaded 导致 FP8 权重每步重复 dequant 的问题。
- 与你栈的关系：昨日已报 online AdaLN 默认开启但明确排除 PiH3/PikaH3Flex，本期加固没有改变这个排除，你的 Pika 路径仍默认吃不到省显存；但「目录里混放未索引 INT8 导出会破坏 BF16 更新」这一条对你本地权重目录管理是真实提醒。
- 动作：不升级、不强开；检查你 H3 权重目录是否混放不同精度导出文件，有则分目录。

**7. 镜像 tag 去 CUDA 后缀 + SM12x 接入 FlashInfer managed autotune store + trust-remote-code 收紧**
- 链接/日期/状态：[#60045](https://github.com/sgl-project/sglang/pull/60045) 2026-12-21 15:10 北京时间合并；[#58848](https://github.com/sgl-project/sglang/pull/58848) 2026-12-21 10:59 合并；[#60100](https://github.com/sgl-project/sglang/pull/60100) 2026-12-21 15:35 合并。均已合入 main。
- 关键数字：#60045 例：`v1.0.1` 与 `v1.0.1-cu130` 指向同一 manifest digest，今后每 tag 只发一个名字，`dev-cu13`/`latest-cu130` 不再更新、须改用 `dev`/`latest`，历史 pin 不变，镜像内容不变（同时把共享 Docker workflow 对齐到 cu134 构建）。#58848 在 RTX PRO 6000（SM120）、GB10、Thor 上验证后把 managed autotune store 扩到 SM110/SM12x；副作用是单卡 decode CUDA graph 捕获走严格 replay，冷启动会先把 store 里缺的 shape 调完再捕获。#60100 无数字：关 `--trust-remote-code` 时此前仍有四条 loader 路径会执行 checkpoint 里的 Python，现全部按配置门控；但扩散 runtime（`sglang.multimodal_gen`）里仍有几处强制 `trust_remote_code=True`，PR 明说不在本期范围。
- 机制：tag 层去重、autotune 缓存从 per-rank JSON 迁到 FlashInfer managed store、loader 信任门控补齐。
- 与你栈的关系：三条都直接碰你的部署面——Modal 镜像若 pin 的是带 `-cu130` 后缀的滚动 tag，会静默停更；PRO 6000 冷启动行为变化（先调优后捕获，首次更慢、之后靠 store）；H3/Qwen-Image 走扩散 runtime，加载不可信 checkpoint 时 trust 门控仍不完整。
- 动作：检查 Modal 配置里的 SGLang 镜像 tag，滚动 tag 改 `dev`/`latest` 或改 pin 具体版本 digest；扩散侧只加载可信来源权重。

**8. LingBot-Video 扩散优化：端到端 −16% 至 −24%、峰值显存 −8.1 GB**
- 链接/日期/状态：[#60009](https://github.com/sgl-project/sglang/pull/60009)，2026-12-22 02:22 北京时间合并，已合入 main。
- 关键数字：作者服务端 A/B：新 prompt 请求端到端 6,676 → 5,071 ms（−24.0%），峰值显存 64.94 → 56.85 GB（−8.09 GB）；缓存文本请求 −4.5%。17 帧视频与基线 PSNR 31.62 dB（非逐字节一致）。
- 机制：三处——调制量不再 expand 成每 token 全尺寸张量（kernel 15.4×）、T2V 请求不再在文本编码前误预取 56 GB DiT 权重（省 PCIe 争抢与显存叠加）、RoPE 按几何缓存。预取误触发与显存叠加的模式对所有扩散管线通用，不限 LingBot。
- 与你栈的关系：LingBot-Video 不在你管线内；可迁移的是「stage 预取看穿非内存密集 stage」这个 bug 模式，你的 H3 管线若出现文本编码阶段显存峰值异常，先查同类预取。
- 动作：忽略模型；等正式版后若 H3 显存峰值有变化，优先怀疑这类 residency/预取改动。

**9. Glimmer 1.5 在 SM12x 上 NVFP4 KV cache 可用（窗口层保持 BF16）**
- 链接/日期/状态：[#59636](https://github.com/sgl-project/sglang/pull/59636)，2026-12-21 15:28 北京时间合并，已合入 main。
- 关键数字：作者在 RTX 5090 实测：13 层全局 KV 用打包 NVFP4、39 层滑窗 + 5 层草稿保持 BF16，该池容量从 832.81 → 234.23 MiB（同容量口径）；GSM8K 前 10 题与 BF16 KV 答案与停止原因全一致。BF16 仍是默认。
- 机制：按 QAT 规格只对全局 NoPE 层用 NVFP4 KV，滑窗池与草稿池保持 BF16，读写按层实际所在池路由；此前 `--kv-cache-dtype nvfp4` 在 SM120/SM121 上启动即失败。
- 与你栈的关系：PRO 6000（SM120）上 Glimmer 的 KV 压缩路径现在通了，但省的绝对量小（约 0.6 GiB），价值在长上下文容量边际；与 vLLM 侧 #76099 的视觉峰值修复是两条独立线。
- 动作：等正式版；真要在 PRO 6000 上开 NVFP4 KV，先自己做长上下文精度对照，不要只看 GSM8K 前 10 题。

### 新提出的 issues

**10. 扩散动态 batch 取消不掉单任务；Glimmer DFlash 在 SM120 TP2 挂死；冷启动 RFC**
- 链接/日期/状态：[#60343](https://github.com/sgl-project/sglang/issues/60343) 2026-12-22 08:48 北京时间开，open，0 评论；[#60165](https://github.com/sgl-project/sglang/issues/60165) 2026-12-21 17:51 开，open，0 评论；[#60031](https://github.com/sgl-project/sglang/issues/60031) 2026-12-21 12:46 开，open，2 评论；[#60115](https://github.com/sgl-project/sglang/issues/60115) 2026-12-21 16:13 开，open，0 评论。均为讨论/请求，无合并修复。
- 关键数字：#60165 报告者 2×RTX 5060 Ti（SM120）Glimmer 1.5 NVFP4 + DFlash、TP2：四种配置全部 `/health` 永久 503，不开 DFlash 则正常；环境为 cu134 dev 版。#60031 指出 Glimmer 只有 2 个 KV 头，量化 checkpoint 的 unfused q/k/v 路径拒绝 TP>2，TP4 无法启动（BF16 路径有 KV 头复制、不受限）。#60115 是 RFC 主张：284B–2.8T 模型冷启动目标 30–65 s（作者称 DSv4 Flash 137 → 31 s、Kimi K3.1 Pro 2080 → 64 s，均为作者口径、无合并代码）。#60343 无数字：动态 batch 一旦开始，取消其中一个视频任务不省算力，除非全批取消。
- 机制：#60343 需要跨 rank 约定存活集并在步边界收缩 batch，图捕获管线可能无法安全收缩、需回退现行为；#60165 挂在 draft-verify CUDA graph 捕获阶段，成因未定位。
- 与你栈的关系：你的视频生成若做动态 batching，取消语义现在是「算完为止」，计费与排队预期要按这个算；Glimmer 在 SM120 多卡 + DFlash 的组合目前有挂死报告，PRO 6000 单卡不受 TP2 问题影响，但别急着多卡扩。冷启动 RFC 方向与你 Modal 诉求一致，但只是主张。
- 动作：全部只跟踪；Glimmer 保持单卡验证，多卡 DFlash 等 issue 有结论再说。

---

本期一句话：两仓无新正式版；对你最实的两条是 SGLang 镜像滚动 tag 去 CUDA 后缀（查 Modal pin）和 H3 扩散注意力优化只自动惠及 B200、B300/PRO 6000 默认吃不到，其余以等正式版为主。

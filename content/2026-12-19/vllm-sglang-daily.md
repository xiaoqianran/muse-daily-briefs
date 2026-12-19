# vLLM / SGLang 每日追踪 · 2026-12-19

**扫描范围**：窗口 2026-12-18 10:04–12-19 10:04（北京时间）。vLLM 看了 main 分支 63 个 commit、GitHub 日期检索 12-18–12-19 新 issue 58 条，入选 6 条；SGLang 看了 main 分支 84 个 commit、同口径新 issue 28 条，入选 6 条。两仓窗口内均无新 release（vLLM 最新仍 v0.35.0、SGLang 最新仍 v1.0.0），下面合并项都在 main、未进正式版。GitHub API 未登录限流，commit 数来自本地浅克隆 git log，issue 数来自 GitHub 网页日期检索（按日粒度，与 24 小时窗口近似）。

**一句话结论**：今天两边的主角是同一个——Mistral 5（NemoChonk Nano/Flash）vLLM 合并了模型支持、SGLang 上了 Blackwell 部署 cookbook；与你栈最直接的是 SGLang 扩散去噪优化（Wan/Hunyuan3D/LTX-2，H200 实测 -4.6%~-14.7% 中位延迟，作者口径）和 vLLM 有人正式要求发 CUDA 13.4/13.5 的 tagged release 镜像（正对你的 cu13x 约束，但只是 issue、未落地）。H3、Qwen-Image、Pika recipe 本窗口无变化。

## vLLM

### 1. 新支持模型：Mistral 5 NemoChonk Nano / Flash 合并
- 链接/状态：[PR #75326](https://github.com/vllm-project/vllm/pull/75326)，2026-12-19 01:29 北京时间合并进 main，未进 release。
- 关键数字：Nano 95B 总参 / 7B 激活、Flash 422B / 24B 激活（recipe 文件名口径）；PR 未给吞吐/延迟数字。改动 57 文件、+12,146 行，是整套新模型实现而非套壳注册。
- 机制：新增 `vllm/models/mistral/mistral_large5/` 全套 NVIDIA 路径——GDP（门控增量类）注意力、sparse MQA + FP8 KV cache、MoE、MTP 草稿层、CuTe DSL wide-residual all-reduce；带 B200/B300 的 FlashInfer CuTe-DSL MXFP4 MoE w4a8 调优配置（`device_name=NVIDIA_B300` 配置文件随 PR 入仓），并修了 packed MXFP4 专家权重更新必失败的断言。
- 与你栈关系：B300 有现成 w4a8 配置这点对你 Modal B300 部署是加分；但 95B/422B 都不是你图像/视频线的模型，价值在「Blackwell MXFP4 MoE 路径又多一个大模型验证」。
- 动作：忽略即可；真要试 Mistral 5，等进正式版或用 nightly，别为它单独维护镜像。注意新 issue [#75717](https://github.com/vllm-project/vllm/issues/75717)（12-19 开，1 评论）报 MTP 草稿层把 post-attention residual 喂给 shortcut MoE，投机解码路径可能有正确性问题，试的时候先关 MTP 对照。

### 2. Qwen4Exp 接入 DSpark/DFlash 投机解码；GLM-5.3 Hopper 专用 decode +15.3%
- 链接/状态：[PR #72364](https://github.com/vllm-project/vllm/pull/72364)（12-19 03:14 北京时间合并）、[PR #74799](https://github.com/vllm-project/vllm/pull/74799)（12-19 01:08 北京时间合并），均 main 未发布。
- 关键数字：GLM-5.3 的 +15.3% E2E 吞吐是 PR 标题的作者口径，且只在 Hopper 上启用 specialized decode——你的 PRO 6000/B300 吃不到这个数字，不要外推。Qwen4Exp PR 未在标题给加速比。
- 机制：Qwen4Exp 暴露 auxiliary hidden states，让 DSpark/DFlash 草稿模型能读目标模型的中间层状态做投机解码；另有配套 [PR #74647](https://github.com/vllm-project/vllm/pull/74647) 让 loader 跳过 Qwen4Exp MTP 的 target-only 分片，少载无用权重。
- 与你栈关系：Qwen 系是你栈主力（Qwen-Image），但这是 Qwen4Exp 文本模型的投机解码，与图像线无关；机制上「aux hidden states + 草稿」是两引擎都在铺的路。
- 动作：观察，不用动。

### 3. 构建层：源码构建要求 CUDA 12.8+，SM103 特化按架构门控
- 链接/状态：[PR #75285](https://github.com/vllm-project/vllm/pull/75285)，12-18 23:47 北京时间合并，main 未发布。
- 关键数字：源码构建最低 CUDA 12.8；PR 内提交进一步把 DeepGEMM/FlashMLA/DeepSelect 的注册对齐到 12.9 最低线、弃用 12.8。无性能数字。
- 机制：把散在各 kernel 的 CUDA 架构选择收进 `cmake/cuda_archs.cmake` 统一管理；GDN 的 SM103（B300）特化只在构建覆盖 SM103 时才编入，Inkling2 的 SM110 目标一并纳入。
- 与你栈关系：你走 pip/镜像不源码构建，直接影响小；但「SM103 特化按构建架构门控」意味着镜像若没编 sm103 目标，B300 上跑的是回退路径——以后自建镜像时 `TORCH_CUDA_ARCH_LIST` 必须显式带 10.3，这条是提醒。
- 动作：不用升级；自建镜像时核对架构列表。

### 4. Recipe：Kimi-K3.1-Pro 的 B300 PD 预设回滚到 InferenceX 版本
- 链接/状态：[PR #75066](https://github.com/vllm-project/vllm/pull/75066)，12-19 05:57 北京时间合并（commit 时间 12-18 13:57 -08:00）。
- 关键数字：单文件 recipe 从 632 行缩到约 100 行（+50/-582），恢复 SemiAnalysisAI/InferenceX#5108 的 B300 prefill/decode 分离预设；无新跑分。
- 机制：纯 recipe 配置回滚，不改引擎代码——说明之前那版预设与 InferenceX 实测配置漂移了，官方选择以可复现的外部基准为准。
- 与你栈关系：你单卡 Modal 不做 PD 分离；价值是 B300 上 Kimi-K3.1-Pro 有一份官方认账的配置可抄。
- 动作：忽略；真上 Kimi-K3.1-Pro 时抄这份 recipe，别抄旧版。

### 5. 正确性修复一组：混合 KV 前缀缓存淘汰、padded KV 页
- 链接/状态：[PR #63851](https://github.com/vllm-project/vllm/pull/63851)（12-19 08:14 北京时间合并）、[PR #75522](https://github.com/vllm-project/vllm/pull/75522)（12-19 09:38 北京时间合并）。
- 关键数字：无性能数字，都是正确性修复。
- 机制：混合模型（多 KV cache group）前缀缓存淘汰时，保证淘汰点落在每个 group 都能命中的前缀上，避免某 group 命中、另一 group 断裂；HPC 与 TurboQuant 注意力尊重 padded KV 页，不再读填充页。
- 与你栈关系：你若在 vLLM 侧跑混合架构模型（Mamba/GDN 类）+ 前缀缓存，这两个修复直接影响命中正确性；纯扩散线不受影响。
- 动作：等正式版带入即可，不值得为它切 nightly。

### 6. 新 issues：CUDA 13.4/13.5 tagged 镜像请求（对你最相关）、SM120 两个坑
- [Issue #75589](https://github.com/vllm-project/vllm/issues/75589)（12-18 开，0 评论，open）：v0.35.0 只有 CUDA 13.2 镜像（`CUDA_VERSION=13.2.1`，v0.34.0 是 13.0.2），cu134/cu135 只有浮动 nightly tag，提议每版发 `v0.36.0-cu134`/`-cu135` 这类可钉住的 release 镜像，amd64+arm64。机制上是发布矩阵问题不是代码问题。**这正是你「cu130 是唯一完整 pip 集、更高 CUDA 只有 nightly/镜像」约束的官方出口**——但目前只是请求、无维护者承诺。动作：盯着，别据此改部署计划；落地了再评估把 Modal 镜像从 nightly 钉子换成 release tag。
- [Issue #75529](https://github.com/vllm-project/vllm/issues/75529)（12-18 开，0 评论，open）：SM120 上 batch-invariant BF16 matmul 对未调优 shape 没有 generic 配置，decode 比关掉 batch-invariant 慢 2–2.7 倍（报告者口径）。你的 PRO 6000 是 SM120——若你开过 batch-invariant/确定性推理模式，这条直接命中。动作：没开就忽略；开了就先关掉对照。
- [Issue #75486](https://github.com/vllm-project/vllm/issues/75486)（12-18 开，4 评论，open）：`test_sm12x_ll_gemm_projection_and_graph` 在 RTX PRO 6000（SM120）上失败，原因是 torch.mm 参考结果随行数变化——是测试参考不稳定，不一定是 kernel 错。动作：忽略，只说明 SM120 路径的测试覆盖还在补。
- 另：[Issue #75634](https://github.com/vllm-project/vllm/issues/75634)（1 评论）Qwen3-VL 的 `language_model.lm_head` 在线量化目标被漏匹配——你若对 Qwen3-VL 做在线量化，lm_head 可能没被量化到，显存估算要留余量。

## SGLang

### 1. Mistral 5 部署 cookbook 上线（Blackwell 零参数默认）
- 链接/状态：[PR #59462](https://github.com/sgl-project/sglang/pull/59462)，12-19 02:44 北京时间合并，文档/cookbook 变更（模型支持本身不在本 PR 内新增）。
- 关键数字：Nano 95B/7B、Flash 422B/24B；1M 上下文；默认最大并发请求 128；官方 Day-0 多架构镜像 `lmsysorg/sglang:mistral5`。PR 称 GB300/B300 配方已端到端实测、零自定义环境变量（作者口径），未给吞吐数字。
- 机制：cookbook 给 Blackwell（GB300/B300/B200）零 flag 默认组合——`fp8_e4m3` KV cache + BF16 NextN 草稿 KV + FlashInfer CuTe-DSL W4A8 MoE、NextN depth-3 投机解码、Pixtral VLM、Tekken v15 工具/推理解析、HiCache/1P1D 分离，另有 SM12x `b12x` MXFP8 稠密线性路由说明。
- 与你栈关系：与 vLLM 同日动作互为印证，Mistral 5 是两引擎 Day-0 支持；SM12x 路由说明对 PRO 6000 有参考价值，但模型本身不在你的图像/视频线上。
- 动作：忽略；真要试，SGLang 这边有现成镜像和配方，比 vLLM main 自建省事。

### 2. 扩散去噪开销优化：Wan -14.7%、LTX-2 -4.6%、Hunyuan3D shape -10.3%（本期与你最相关）
- 链接/状态：[PR #59178](https://github.com/sgl-project/sglang/pull/59178)，12-19 02:23 北京时间合并，main 未发布。
- 关键数字（作者在单卡 H200、PyTorch 2.15.0+cu134 上实测，中位值）：Wan 2.1 动态 LoRA 请求延迟 -14.7%（E2E 823→701 ms），LTX-2.3 HQ -4.6%（17,179→16,396 ms），Hunyuan3D shape 去噪 -10.3%（1,839→1,649 ms，E2E 25,015→24,783 ms）；峰值显存变化 Wan +0.10 MiB、Hunyuan3D -0.03 MiB、LTX 0。Wan/LTX 输出 MP4 的 SHA-256 与优化前一致，Hunyuan3D 101 次噪声预测与网格几何逐位一致（纹理本身基线间就有差异，不宣称 GLB 逐字节一致）。
- 机制：三处都是砍 host 侧开销——Wan 复用请求内文本 K/V 给标准列并行 LoRA 投影（最多保留两个 CFG 分支）；Hunyuan3D 的 CuTeDSL norm 走已有 eager custom-op 分发、Q/K 保持 token-major 布局、shape 预测进 inference mode；LTX 复用 Triton launch 做 split RoPE、跳过未用的跨模态 norm/modulation/gate。
- 与你栈关系：这是 SGLang Diffusion 线的通用去噪开销优化，H3 不在本次三个案例里、不能直接外推到 Pika Flex；但同一套 diffusion 运行时（norm 分发、RoPE launch、文本 K/V 复用）是你 H3 路径共用的，值得在下次升级 SGLang 时实测 H3 的单步耗时有没有跟着降。注意验证环境是 cu134 镜像，与你 cu130 pip 集不是同一套。
- 动作：等正式版；升级时拿 H3 固定提示词做前后对照（同 seed、同步数），别默认吃到 14.7%。

### 3. 扩散 residency planner：分配上限 + 步数拟合 + 实测 H2D 带宽（带宽探针还没接线）
- 链接/状态：[PR #58535](https://github.com/sgl-project/sglang/pull/58535)，12-19 02:32 北京时间合并，main 未发布。
- 关键数字：无端到端加速数字；旧的 H2D 带宽常数是 pinned 24 GiB/s、pageable 8 GiB/s，PR 新增实测探针但**明确写了尚无调用方**（`measure_h2d_bandwidth` has no caller yet）。
- 机制：residency 规划报告新增冻结的分配上限（请求级+每阶段级，取剩余预算最小的阶段为绑定约束）；layer 调用与阶段时间在测过 ≥2 种步数时拟合 `a + b*N`，只有一种步数时保持旧的比例缩放且逐位一致；传输收益估算可吃实测 H2D 带宽参数。
- 与你栈关系：这是扩散模型「哪些组件驻留 GPU、哪些层式卸载」的规划器，单卡显存吃紧时决定卸载策略——你的 PRO 6000/B300 跑大扩散模型时正是它在算账。步数拟合对你固定步数生成（Pika 6 步）影响小；带宽实测接线后，Modal 这种 H2D 带宽与本地机不同的环境规划会更准。
- 动作：观察；等带宽探针真正接进运行时再评估，不用为它升级。

### 4. 模型侧小步：Step5 视觉编码器 + FP8 KV、Beam 分类头
- 链接/状态：[PR #59162](https://github.com/sgl-project/sglang/pull/59162) 与 [PR #59163](https://github.com/sgl-project/sglang/pull/59163)（均 12-18 11:39–11:41 北京时间合并）、[PR #57823](https://github.com/sgl-project/sglang/pull/57823)（12-18 10:34 北京时间合并）。
- 关键数字：Step5 稀疏注意力 KV cache 支持 `fp8_e4m3`（KV 显存约为 BF16 的一半，精度口径未给）；无吞吐数字。
- 机制：Step5 补齐 Vision Encoder（多模态入口）和 FP8 KV 两块；新增 `BeamForTokenClassification` 供 Iris Content Guard 做 token 级分类。
- 与你栈关系：都不是你的模型；Step5 的 FP8 KV 是稀疏注意力模型压 KV 的又一例，机制可借鉴、代码不用跟。
- 动作：忽略。

### 5. 视觉/多模态与 MoE 性能一组
- 链接/状态：[PR #57288](https://github.com/sgl-project/sglang/pull/57288)（Qwen3-VL 视频预处理按时间块限界）、[PR #57371](https://github.com/sgl-project/sglang/pull/57371)（视觉注意力 kernel 按 shape 实测选最快）、[PR #57302](https://github.com/sgl-project/sglang/pull/57302)（Qwen3-30B-A3B / Qwen3.6-35B-A3B FP8 decode 在 H100 上 +4%，作者口径），均 12-18–12-19 北京时间合并，main 未发布。
- 机制：Qwen3-VL 视频 GPU 预处理按时间 chunk 切分、 bound 住 token 空间占用，长视频不再一次性吃爆显存；视觉注意力改为对每个 shape 计时选 kernel；MoE FP8 decode 路径微优化。
- 与你栈关系：Qwen3-VL 视频预处理限界对你「视频理解/编辑」类负载是实打实的稳定性修复；+4% 是 H100 数字，PRO 6000/B300 需自测。
- 动作：等正式版带入；若你现在 SGLang 跑 Qwen3-VL 长视频会 OOM，这条值得提前切 nightly 验证。

### 6. 新 issues：Hopper NVFP4 KV（PR 已备、未合并）、Qwen3.5 LoRA bug
- [Issue #59325](https://github.com/sgl-project/sglang/issues/59325)（12-18 开，0 评论，open；配套 [PR #59326](https://github.com/sgl-project/sglang/pull/59326) 待审）：H100/H200 上 `--kv-cache-dtype nvfp4` 现在直接被拒（要求 Blackwell SM100/SM120），作者写了 Hopper 专用 paged NVFP4 decode kernel 并附完整实测（H200、Llama-3.1-8B，作者口径）：decode 步比 FP8 快 1.08–1.33 倍、同显存 KV 容量 3.56 倍于 BF16（1.78 倍于 FP8），GSM8K 74.0% vs FP8 的 74.2–74.7%。机制是写入时把 64-token 页重排成 wgmma 寄存器片段顺序、TMA 喂两个计算 warpgroup 在寄存器里解码。**重要附带发现**：Qwen2 系模型 layer 0 的大 key bias 会让一切低精度 K cache 崩（Qwen2.5-7B GSM8K：BF16 KV 89.5% → FP8 KV 1.7%、NVFP4 1.5%），减静态 per-channel K 均值可恢复到 87.6%——这条对你在 Blackwell 上用 FP8/NVFP4 KV 跑 Qwen 系同样适用，先查模型有没有大 key bias 再开低精度 KV。动作：你的卡是 Blackwell、本就能用 nvfp4 KV，不用等这个 PR；但 K bias  caveat 立刻可用。
- [Issue #59224](https://github.com/sgl-project/sglang/issues/59224)（12-18 开，0 评论，open）：纯文本 Qwen3.5 checkpoint 上 LoRA 直接失败，`Qwen3_5ForCausalLM` 的 `in_proj_qkvz` 没实现 `get_hidden_dim`。你若在 SGLang 上给 Qwen3.5 挂 LoRA 会撞上。动作：撞上就等修复或换 vLLM 侧跑，暂无 workaround 信息。
- 另：[Issue #59511](https://github.com/sgl-project/sglang/issues/59511)（12-18 开）PD decode worker 在 462–512 sampled rows 时采样阶段 OOM，根源是 capture 后 KV sizing 没给 sampler 留显存——你不做 PD 分离可忽略，但「KV sizing 不给 sampler 留预算」在单机大 batch 时同理要留余量。

---

**归档**：本期已写入本机 muse-daily-briefs 仓库 `content/2026-12-19/vllm-sglang-daily.md` 并更新 index.json（已校验合法 JSON、全部 path 存在）；即时推送失败——PC1 连接器连续两次返回 HTTP 530（git status/pull 阶段，未做任何远端改动），留待每晚 22:35 兜底同步。

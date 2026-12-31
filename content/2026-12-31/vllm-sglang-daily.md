# vLLM / SGLang 每日追踪 · 2026-12-31

扫描范围：2026-12-30 10:04–12-31 10:04（北京时间）。vLLM 合并 PR 97 个、新 issue 35 个，入选 7 条；SGLang 合并 PR 141 个、新 issue 17 个，入选 6 条。两仓无新 release（vLLM 仍 v0.36.0，SGLang 仍 v1.0.1），以下合并项都在 main、未进正式版；cu130 / cu134 约束本期无变化。

## vLLM

### 新支持的模型

- **GLM-5.4 原生支持合入**：[PR #77220](https://github.com/vllm-project/vllm/pull/77220)，2026-12-30 12:06 北京时间合并。关键数字：结构为 26 层 prelude + 28 层中间块循环两次 + 24 层 coda，带视觉编码器与 MTP 头；PR 正文未给吞吐/显存数字。机制：新增模型实现，含原生 MXFP8 checkpoint 加载、FlashInfer 稀疏 MLA + NVFP4 KV、专用 TP decode 路径、PCP/DCP 与流水线并行 prefill、MegaMoE（DP+EP）。与你栈关系：这是文本/视觉大模型线，不碰 H3/Qwen-Image；但 MXFP8 + NVFP4 KV 的组合与你 B300 路线同族，值得看它在 SM100/SM103 上的 kernel 选型。动作：等正式版，不为它改 Modal 镜像；真要试 GLM-5.4 先在 main 上做静态预检。
- **LLaVA-OneVision-2.5-4B 支持合入**：[PR #73708](https://github.com/vllm-project/vllm/pull/73708)，2026-12-30 21:08 合并。关键数字：作者本地 58 个测试通过（A800 80GB），修复了视频帧数估算——14 帧在 2048 token 预算下原先误算 260 个视觉 token，修正后按每帧实际 patch 数计。机制：复用 OV2 视觉塔，新增 M-RoPE patch 坐标计算、prefix-cache 命中时保留坐标、按请求帧尺寸先 profile 再定帧数。关系：4B 小视觉模型，可作 Modal 上廉价的视频理解/打标候选，与生成线无关。动作：忽略，等正式版顺带可用。

### 新 commit 的功能更新

- **SM10x 非因果 NVFP4 draft 允许完整 CUDA Graph**：[PR #79062](https://github.com/vllm-project/vllm/pull/79062)，2026-12-30 22:01 合并。关键数字（作者在 GB300 TP4 实测，合成接受率、32K 输入/1K 输出）：并发 1 时 draft 步时 5.05ms → 1.82ms，吞吐 183 → 447 tok/s；并发 4 时 564 → 1081 tok/s。机制：FlashInfer 后端此前对非因果注意力（DFlash、LiLiCorr 类 draft）降级为单 token decode 图；现在 KV 为 NVFP4、GPU 为 SM10x、paged 后端为 trtllm-gen 时报告 UNIFORM_BATCH，可捕获完整图。关系：直接对口你 B300（SM103）+ NVFP4 + 投机解码设想——Qwen4 DSpine2/DFlash 路线若走 vLLM，这条是前提件。动作：记入 B300 冒烟清单，升级到含此 PR 的版本后验证 draft 是否还打 eager 日志。
- **Qwen3.5 dense BF16 融合 TP 通信与 GEMM**：[PR #70716](https://github.com/vllm-project/vllm/pull/70716)，2026-12-30 13:38 合并。关键数字（作者实测）：8K/16K prompt、并发 1–16 吞吐 +2.90%～+4.36%，P90 TTFT −2.81%～−4.22%；512/1K 短 prompt 不触发、与基线差在 0.75% 内。机制：残差序列并行——token all-gather 与列并行 GEMM 融合、行并行 GEMM 与 reduce-scatter 融合，每 rank 填充后 ≥1024 token 才启用。关系：只对多卡 TP 的 dense BF16 有效；你单卡 PRO 6000/B300 跑 Qwen4 MoE 用不上，但说明 vLLM 在 Qwen 系 dense 上持续抠通信。动作：忽略（单卡无收益），多卡部署时再看。
- **EPLB 专家负载均衡扩到 packed MXFP4 / NVFP4**：[PR #77417](https://github.com/vllm-project/vllm/pull/77417)，2026-12-30 18:10 合并。关键数字：作者双 rank 实测专家迁移 28 次、搬运 482,725 个元素，GSM8K 准确率开/关同为 97.27%（1283/1319）。机制：此前 packed MXFP4 与 compressed-tensors NVFP4 没声明 EPLB 能力、开启即 NotImplementedError；本 PR 补上 Marlin、FlashInfer CUTLASS、Humming（SM120 auto）等后端声明，复用已有专家行迁移机制。关系：SM120（PRO 6000）NVFP4 MoE 多卡 EP 时才相关；单卡无感。动作：忽略，记下「EPLB+NVFP4 不再启动报错」这一状态变化即可。

### 新提出的 issues

- **FP8 block-wise 线性层静默算错**：[issue #78996](https://github.com/vllm-project/vllm/issues/78996)，2026-12-30 16:39 开，open，2 评论。关键数字：H100 上 K 分块数不是 4 的倍数时相对误差达 0.38–0.78、1024 列里 896 列错，且不报错；Qwen3-4B-FP8 在 TP2 下直接生成乱码。机制：`BlockWiseTorchFp8LinearKernel` 的分块缩放 mm 在尾块处理上有 bug。关系：你若在 vLLM 路线试 FP8 checkpoint 且 TP 切分后 K 不整除 512，这类静默错误最难查——输出乱码先怀疑它，别先怀疑权重。动作：避开 `linear_backend="torch"` 的 block FP8 路径，等修复合入再用。
- **int4 KV cache + 完整 CUDA Graph 出现 NaN 污染**：[issue #79101](https://github.com/vllm-project/vllm/issues/79101)，2026-12-30 22:25 开，open，1 评论。关键数字：issue 未给复现率数字，现象是 padding 行的 NaN 经 `hadacore_transform` 扩散到真实行，产出 NaN logits。机制：`int4_per_token_head` KV 与 full CUDA graph 的填充行未做 NaN 隔离。关系：与上面 #79062 同属「CUDA Graph + 低比特 KV」组合面——你 B300 上若开 NVFP4/int4 KV + full graph，先小流量验证无 NaN 再放量。动作：暂避 int4 KV + full graph 组合，等 issue 关闭。
- **Qwen4 DSpine2 投机解码跟踪 issue**：[issue #79002](https://github.com/vllm-project/vllm/issues/79002)，2026-12-30 17:00 开，open，1 评论。关键数字：无性能数字，是任务清单——NVFP4 QSA KV reader、draft CUDA Graph（PR #78282）、SM120 性能与显存验证三项待办。机制：把 DSpine2 base 正确性与后续优化拆成可跟踪项，并明确 SM120 结果不能拿 Ascend A3 数据充数。关系：直接对口你的 Qwen4 + PRO 6000（SM120）路线，SM120 验证结果出来前，DSpine2 在你卡上仍属未验证。动作：盯这个 issue，等 SM120 数字落地再决定试不试。

## SGLang

### 新支持的模型

- **FLUX.2-klein NVFP4 原生加载**：[PR #56006](https://github.com/sgl-project/sglang/pull/56006)，2026-12-30 10:30 合并。关键数字（作者实测，1024×1024）：Klein-4B 在 B300 上 BF16 236ms → NVFP4 192ms（1.23×，cutlass 后端 163ms / 1.45×），峰值显存省 4.4GB；Klein-9B 在 GB300 上 254ms → 205ms（1.24×）。但画质有代价：Klein-4B NVFP4 与 BF16 的 PSNR 18.7dB，作者自评部分 prompt 明显退化。机制：此前只有 FLUX.2-dev-NVFP4 走原生 NVFP4 pipeline，klein 四个仓库（4b/9b/base-4b/base-9b）落到 diffusers 且加载失败；本 PR 按 checkpoint 的 exclude 列表决定文本侧 QKV 精度，并按仓库名解析 base 模型。关系：你图像线是 Qwen-Image 为主，klein NVFP4 是 B300 上可跑的快速草图档，但 18.7dB 的画质损失对成品图不可接受。动作：只作速度对照候选，不进正式管线；试的话先同 seed 比画质。
- **Ling-3.3-flash 混合注意力 + 视觉语言支持**：[PR #62981](https://github.com/sgl-project/sglang/pull/62981)，2026-12-30 13:51 合并。关键数字：含 GB300 FP8 MoE 调优表（320 宽 TP4 分区），但作者明说完整 checkpoint 推理与 GB300 kernel 验证仍 pending。机制：新增模型实现与融合 SiLU 量化、packed all-gather。关系：与你栈无直接关系，且验证未完成。动作：忽略，等验证补齐再说。

### 新 commit 的功能更新

- **H3 / Wan2.2 / Qwen-Image 2.1 cookbook 配方修正 + Blackwell Online FP8 文档化**：[PR #63263](https://github.com/sgl-project/sglang/pull/63263)（2026-12-30 22:03 合并）与 [PR #63160](https://github.com/sgl-project/sglang/pull/63160)（2026-12-30 17:13 合并）。关键数字：修正前 2×/4× 消费卡 Resident 拓扑是 TP=1 + Ulysses=2/4，等于每卡复制一份 38.4 GiB pipeline；修正后 2 卡 TP=2、4 卡 TP=2+Ulysses=2。Online FP8（`--quantization fp8`）只在 B200/B300 单节点 Wan2.2-T2V-A14B 上标 verified（1/2/4/8 卡实测），其余标 soft/未验证；SM100 注意力 auto 路由在 main 上是 FlashInfer cute-dsl，v1.0.1 镜像仍是 cuDNN/FA，SM103（B300）保持 Dynamic cuDNN/FA。机制：纯文档与命令生成器修正，不改运行时。关系：直接对口你的 H3/Qwen-Image 2.1 部署参数——若你抄过 cookbook 的多卡 Resident 拓扑，检查 TP/Ulysses 是否还是旧值；B300 上别指望 cute-dsl 注意力。动作：对照你 Modal 部署参数核一遍拓扑，Online FP8 只在 Wan2.2 上可试、H3 仍 BF16。
- **MAGI-2 INT4/NVFP4 专家流式优化 + 单卡主机内存澄清**：[PR #62942](https://github.com/sgl-project/sglang/pull/62942)（2026-12-30 18:50 合并）与 [PR #63290](https://github.com/sgl-project/sglang/pull/63290)（2026-12-30 23:52 合并）。关键数字（作者实测，720p/126 帧/16 步）：2× PRO 6000 INT4 + prefetch + Sol 8m03s（相对历史 on-demand 约 2.18×），NVFP4 mixed 6m44s（约 2.74×，含精度变化）；单 PRO 6000 INT4 完整出片 1289 秒、显存峰值 68.22 GiB，cgroup 限 32GiB 主机内存下零 OOM（但有 271GiB 权重已在页缓存，32GB 物理内存机器未测）。机制：双 pinned host buffer + 双 GPU slot 重叠专家传输与计算，`--layerwise-prefetch-size experts=1` 开启、默认关；单卡时逐 expert head 流式。关系：这正是昨天记的「单 PRO 6000 MAGI-2 recipe」的后续实测——速度从「能跑」变成有数，但单卡 21 分钟/条、非商用许可不变。动作：维持静态预检候选，不下载权重；真要试先确认 Modal 卷带宽与主机内存。
- **H3 VAE 部分加载（encoder_only）**：[PR #62459](https://github.com/sgl-project/sglang/pull/62459)，2026-12-30 18:06 合并。关键数字：PR 未给显存节省数字。机制：RL rollout 等只需 VAE encoder 编码参考图/视频、不调用 decoder 时，可只加载 encoder 部分，跳过 decoder 权重。关系：你的 H3 是生成管线、decoder 必用，此项对你无直接收益；但说明 SGLang Diffusion 的组件级加载在细化，未来「只编码不生成」的预处理服务可用。动作：忽略。

### 新提出的 issues

- **文档仍在教已删除的 `--enable-dp-attention`**：[issue #63235](https://github.com/sgl-project/sglang/issues/63235)，2026-12-30 18:43 开，open，1 评论。关键数字：docs 里共 116 处出现该 flag，其中 3 处是真过期（其余是冻结在 v0.5.18 的 Ascend 页面，故意保留）。机制：SGLang 1.0 移除了该 flag，替代写法是 `--attn-dp-size > 1`，照旧文档传参会直接报错。关系：你若从旧博客/旧 cookbook 抄 SGLang 启动命令，遇到这个 flag 先换成新写法，别怀疑镜像版本。动作：记下替换关系即可，无需改现有部署（除非脚本里真有这个 flag）。

## 一句话结论

本期最值得记的三件：vLLM 的 SM10x NVFP4 draft 完整 CUDA Graph（#79062）是 B300 投机解码的前提件；SGLang cookbook 修正了 H3/Qwen-Image 多卡拓扑并把 Wan2.2 Online FP8 的 verified 范围钉死在 B200/B300；MAGI-2 单 PRO 6000 有了实测时间（约 21 分钟/条）但仍是非商用静态预检候选。两仓无新正式版，cu130/cu134 约束不变，无需升级任何镜像。

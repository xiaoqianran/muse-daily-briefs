# vLLM / SGLang 每日追踪 · 2026-12-20

扫描范围：2026-12-19 10:04–2026-12-20 10:04（北京时间）。vLLM 看了窗口内 24 个 main commit、GitHub 日期检索 2026-12-19–12-20 新 issue 39 条，入选 7 条；SGLang 看了窗口内 73 个 main commit、同口径新 issue 38 条，入选 7 条。两仓窗口内均无新 release：vLLM 最新仍 v0.35.0、SGLang 最新仍 v1.0.0（releases 页首条核对），所以下面凡标「已合并」的都只是进 main、未进正式版。GitHub API 未登录额度已用完，commit 清单来自浅克隆 git log，PR/issue 细节逐页核对原页。Muse Glimmer 1.5 模型本身昨日 AI 技术/HF 简报已报，本期只报两引擎的支持状态与坑，不重复模型介绍。

一句话结论：今天的主线是 Muse Glimmer 1.5 在两引擎都还停在「专用镜像/recipe 先行、运行时 PR 未合并」阶段，且 vLLM 侧刚爆出 DFlash-2 把 1M 上下文 KV 容量打掉约 7 倍的实测 issue——想在 PRO 6000 上试这个模型，先看下面两个 issue 再决定开不开投机解码。SGLang 侧另有两笔与你扩散栈直接相关的合并：扩散 eager 调度开销优化（B300 实测）和混合 SWA 的 KV dtype 分层开关。

## vLLM

### 1. 新支持的模型

**Muse Glimmer 1.5-30B recipe 合并，但运行时支持还没进 main**
- 链接/日期/状态：[PR #75897](https://github.com/vllm-project/vllm/pull/75897)，2026-12-20 07:16 北京时间合并进 main；只是 recipe YAML（197 行新文件），模型运行时在 [PR #75696](https://github.com/vllm-project/vllm/pull/75696)，截至本期仍未合并（issue #75912 明说「Glimmer 1.5 support isn't merged yet」）。
- 关键数字（recipe 官方口径）：29.6B 稠密多模态、1M 上下文；BF16 权重 59.55 GB、显存下限标 72 GB；NVFP4 权重 17.40 GB、下限 21 GB，是 recipe 里「Meta 推荐在 Blackwell 上用 vLLM 跑的 checkpoint」；DFlash2 drafter 每步提 15 token，recipe 命令把 `--max-num-seqs` 封在 64；4-bit KV（`nvfp4_swa_fp8`：13 个全局层 NVFP4 + 39 个滑窗层 FP8）只标 gb200/gb300/b200/b300 支持，RTX PRO 6000（sm120）不在支持名单里。
- 机制：recipe 要求 `min_vllm_version 0.36.0` + `nightly_required: true`，pip 不给装，只给专用镜像 `vllm/vllm-openai:muse-glimmer-15`（CUDA 13.0 构建）；INT4 checkpoint 明确写了 vLLM 加载不了。
- 与你栈的关系：PRO 6000 96 GB 装得下 BF16（72 GB 下限）或 NVFP4，但 4-bit KV 的官方支持名单没有 sm120，长上下文容量红利在你的卡上没有官方背书；Modal 上要用就得换这个专用镜像、且与你现有 cu130 完整 pip 集是两条线。B300 在名单内。
- 动作建议：等 #75696 合并或 0.36 正式版再进你的 modal-vllm-sglang 正式线；现在只想试，先用专用镜像在 PRO 6000 上跑 NVFP4 + `--max-num-seqs 64`，且先看下面 issue #75894/#75912 的两个坑。

**Mistral 5 NemoChonk Nano 扩到 RTX Blackwell / DGX Spark**
- 链接/日期/状态：[PR #75682](https://github.com/vllm-project/vllm/pull/75682)，2026-12-19 22:15 北京时间合并进 main，未进正式版。
- 关键数字（recipe/社区实测口径）：95B 总参/6.7B 激活、1M 上下文、MXFP4；新增 `rtx_pro_6000: supported`（注意是 supported 不是 verified，DGX Spark 是 verified）和 sm120 架构标记；PRO 6000 96 GB 上社区实测文本/图像/推理/工具调用/MTP 可用、256K prompt 召回通过，但必须 `--max-num-seqs 32`，否则默认并发下 1M KV 装不下。
- 机制：代码只删了 sparse MQA 后端里「只支持 major 9/10」的计算能力门（`supports_compute_capability`），其余是 recipe 的硬件覆盖与参数；另加一条排障：vLLM 的 CUDA 13.2 wheel 在 GB10/RTX Blackwell 上需要 R595+ 驱动（实测 620.73.04），驱动太旧会报 PTX toolchain 不支持。
- 与你栈的关系：这是昨天报的 Mistral 5 Nano 的后续——现在官方 recipe 明确把你的 PRO 6000 列进来了，单卡可跑；但 CUDA 13.2 wheel + R595 驱动门槛与你 cu130 约束冲突，Modal 镜像的驱动版本要先核。
- 动作建议：想试就先核 Modal PRO 6000 的驱动版本 ≥R595，再用 nightly + `--max-num-seqs 32` 小流量试；驱动不够就等，不值得为它单独升整条 CUDA 线。

**其余模型增量（一句带过）**：[PR #75484](https://github.com/vllm-project/vllm/pull/75484)（12-19 合并）新增 PrimeIntellect/INTELLECT-4 recipe，[PR #74504](https://github.com/vllm-project/vllm/pull/74504)（12-19 合并）支持 Cloudflare/clef-2 走 `/v1/systemone` 结构化决策接口——都与你的图像/视频栈无关，忽略即可。

### 2. 新 commit 的功能更新

**GLM-5.3-Flash 专用解码核扩到 TP8，标题口径 +32.2% E2E 吞吐**
- 链接/日期/状态：[PR #69443](https://github.com/vllm-project/vllm/pull/69443)，2026-12-19 10:15 北京时间合并进 main，未进正式版。
- 关键数字（作者标题口径，PR 正文未给完整 benchmark 表）：Blackwell 上 TP8 专用解码 E2E 吞吐 +32.2%；recipe 同步改成 TP4/TP8 在支持时默认走 CuTe DSL 专用解码、自动选择失败回退 stock，显式开启要求 FP8 KV、无 LoRA/sleep、MTP draft ≤7。
- 机制：复用 TP8 all-reduce 边界，把 dense MLP/MoE 核适配到更小的分片，grouped MoE workspace 按几何尺寸分配使 TP4/TP8 可同进程。
- 与你栈的关系：TP8 是 8 卡形态，你的 Modal 单卡 PRO 6000/B300 用不上；价值只在「专用解码默认开启+自动回退」这个策略会不会下放到单卡，暂无迹象。
- 动作建议：忽略，等单卡相关变化再看。

**安全修复：DeepStack scratch 每 batch 前清零**
- 链接/日期/状态：[PR #70083](https://github.com/vllm-project/vllm/pull/70083)，2026-12-20 01:47 北京时间合并进 main，未进正式版。
- 关键数字：改 9 个文件（含 Qwen3-VL、Qwen3-Omni-MoE-Thinker、Cohere Compass、Granite4 Vision 及 qwen4_exp 三平台），无性能数字。
- 机制：多模态 DeepStack 的 scratch 缓冲在每 batch 准备前清零，堵跨请求残留（标题标 Security，具体威胁模型 PR 页未展开，不臆测）。
- 与你栈的关系：你跑 Qwen 系多模态/图像编辑，若 vLLM-Omni 侧有同类 DeepStack 路径，升级时值得确认是否同步包含此修复；单租户 Modal 部署的实际风险低。
- 动作建议：不单独为它升级；下次升 vLLM 版本时把这条列进核对清单。

### 3. 新提出的 issues

**[Bug] DFlash-2 让 Muse Glimmer 1.5 的滑窗 KV 不再回收，1M 上下文容量 14.2x → 约 2x**
- 链接/日期/状态：[issue #75894](https://github.com/vllm-project/vllm/issues/75894)，2026-12-20 06:13 北京时间新开，open，暂无评论热度数据（列表页未显示评论数）。
- 关键数字（报告者实测，RTX PRO 6000 sm120、torch 2.14.0+cu130、NVFP4 + `nvfp4_swa_fp8`、1M 上下文）：不开 drafter 时 KV 池 14,904,018 token、最大并发 14.21x；开 DFlash-2 后只剩 2,035,762 token、1.94x；单请求实占从约 4.9 KiB/token 涨到 26–33 KiB/token，约 7 倍容量差，只差一个 flag，前缀缓存开关不影响。
- 机制（报告者推断）：drafter 把目标模型的 context KV 投影进自己的 draft 层、每步重读，使 SWA 组的 block 被钉住过 2048 窗口，`remove_skipped_blocks` 不回收；不开 drafter 时 39 个滑窗层每序列只占约 82 MB、符合设计。
- 与你栈的关系：正中你的卡和量化路线——PRO 6000 上 NVFP4 + DFlash-2 + 长上下文的容量账要按约 2x 并发算，不是 recipe 暗示的 14x；短上下文/单请求则影响小。
- 动作建议：试 Glimmer 1.5 时先不开 DFlash-2 测基线，再开 drafter 对比 KV 池日志；等 #75696 合并后看此 issue 是否被修，再决定投机解码默认开不开。

**[Bug] DFlash2 在 512 请求 warmup 时 CUDA illegal memory access（同模型第二个坑）**
- 链接/日期/状态：[issue #75912](https://github.com/vllm-project/vllm/issues/75912)，2026-12-20 09:27 北京时间新开，open。
- 关键数字（报告者实测，PRO 6000 Max-Q 96 GB、nightly + #75696 的 muse_glimmer.py 覆盖）：默认 `max_num_active_seqs` 被封到 512 后，warmup 最大 batch 的 draft pass 崩；2 和 481 请求的 batch 正常，512 必崩；`--max-num-seqs 256` 可正常启动，单流约 130 tok/s、平均接受长度约 2.3（temp 1.0）；BF16 drafter 同样崩，排除 NVFP4 drafter 本身。
- 机制：512 batch 时进 drafter 的 positions/token ids 已越界，崩在 draft attention 的 flash_attn forward。
- 与你栈的关系：recipe 给的 `--max-num-seqs 64` 本来就绕开这个雷；但说明这条线在 sm120 上还没打磨完。
- 动作建议：试跑时 `--max-num-seqs` 不超过 256（recipe 的 64 更稳），不要用默认值。

**[Feature] NemoChonk-Nano 缺 SupportsEagle3 与 chat prompt_embeds**
- 链接/日期/状态：[issue #75849](https://github.com/vllm-project/vllm/issues/75849)，2026-12-20 00:11 北京时间新开，open，列表页显示 1 条评论。
- 关键数字：报告者在单张 PRO 6000 96 GB、vLLM main（a6768a2，即上面 #75682 的合并点）上做实时语音到语音集成，被两个小缺口挡住：`extract_hidden_states` 因 `Mistral5ForCausalLM` 未实现 `SupportsEagle3` 启动即失败；`--tokenizer-mode mistral` 下 chat 占位 prompt_embeds 被拒。
- 机制：模型类缺 Eagle3 接口声明与 prompt_embeds 通路，不是权重/核问题。
- 与你栈的关系：你若想拿 NemoChonk-Nano 做多模态 agent 后端并注入外部 embedding，这条直接相关；纯文本/图像 API 用法不受影响。
- 动作建议：只观察，等接口补齐再考虑语音/embedding 注入类玩法。

## SGLang

### 1. 新支持的模型

**Muse Glimmer 1.5 cookbook 合并，运行时同样靠未合并 PR + 专用镜像**
- 链接/日期/状态：[PR #59497](https://github.com/sgl-project/sglang/pull/59497)，2026-12-19 12:48 北京时间合并进 main；运行时支持在 [PR #59492](https://github.com/sgl-project/sglang/pull/59492)（未合并，Ascend roadmap issue #59629 也把 #59492 列为未完成项），cookbook 指向专用镜像 `lmsysorg/sglang:dev-muse-glimmer-15`。
- 关键数字（PR 内验证记录，作者口径）：单 B200 上该镜像 GSM8K 200 题 low effort 得 0.990（纯文本）/0.985（带视觉塔）、0 错误；13 个单卡文本 recipe 用 10 题 GSM8K 全对验证、5 个 DFlash-2 配置有 draft 接受；但 BF16 带视觉的 PRO 6000 与 DGX Spark 配置仍标 in-progress，4-bit KV 选项被限制在 B200 原生路径、本地 GPU 上强制回 BF16 KV。
- 机制：cookbook 给 BF16/NVFP4/GGUF 三档 + DFlash-2（`--speculative-num-draft-tokens 16`），与 vLLM 侧同为「文档/镜像先行」。
- 与你栈的关系：两引擎对 Glimmer 1.5 的成熟度半斤八两；SGLang 侧 PRO 6000 视觉配置未验证完、4-bit KV 不给 sm120，和 vLLM 侧的名单限制一致——长上下文容量红利目前只在 B200/B300 级别有背书。
- 动作建议：与 vLLM 同步等运行时 PR 合并；真要先试，SGLang 专用镜像 + NVFP4 + BF16 KV 是当前证据最全的组合，但别按 1M 上下文满并发做容量规划。

**jina-ocr-v1 原生支持合并（DeepSeek-OCR + FastMTP draft 头）**
- 链接/日期/状态：[PR #49952](https://github.com/sgl-project/sglang/pull/49952)，2026-12-19 15:38 北京时间合并进 main，未进正式版；此前该模型在 SGLang 三条路都起不来，vLLM 已支持。
- 关键数字（作者实测，L4、27 页 arXiv）：FastMTP K=3 接受长度约 3.0–3.07，吞吐加速随并发 1.07x（c=1）到 1.57x（c=32），关 CUDA graph 时 1.93x；生产代码约 350 行。
- 机制：目标模型复用 `DeepseekOCRForCausalLM`，单层 dense MTP block 走现有 EAGLE 通路，不动 scheduler/ModelRunner。
- 与你栈的关系：OCR 不在你当前图像/视频生成主线，但这是「小 draft 头 + 复用 EAGLE」给文档类模型提速的现成样板；若以后做素材库的文档/字幕 OCR 批处理，可直接用。
- 动作建议：忽略，等有 OCR 批处理需求时再评估。

### 2. 新 commit 的功能更新

**扩散 eager 调度/Triton launch 开销优化，B300 与 H200 均有实测**
- 链接/日期/状态：[PR #59183](https://github.com/sgl-project/sglang/pull/59183)，2026-12-20 03:16 北京时间合并进 main，未进正式版；是昨日扩散去噪开销优化（#59178）的独立后续，不依赖它。
- 关键数字（作者实测）：H200 上 15 个 Triton wrapper 的 eager 调用时间降 25.6–55.5%，FA4 wrapper 在 64–1024 token 降 14.6–15.4%；B300（sm103、torch 2.15.0+cu134）上 one-pass RMSNorm 降 36.6–50.4%、SM103 Anima 融合 RMSNorm+RoPE 在 host-bound 形状降 10.1–20.7%，大形状基本持平；Wan 2.1 1.3B 对照 E2E 中位 831.02 → 829.93 ms，作者明说这不构成跨模型 E2E 加速证据。19 个 replay 案例与正常 launch 逐位一致。
- 机制：扩散的私有 custom-op 注册器补上 SRT 已有的 eager 直调优化；给 UMT5 bias、Ulysses QKV packing、RMSNorm、RoPE 等 wrapper 接 launch recorder（首次调用记录 launch 元数据、后续 replay，`SGLANG_DIFFUSION_TRITON_FAST_LAUNCH=0` 可关）；Anima 未合并 LoRA 时复用文本 K/V，不再每步重算固定 prompt 的 K/V。
- 与你栈的关系：直接相关——你的 H3/Qwen-Image 扩散推理在小 kernel、host-bound 阶段（尤其 B300/sm103 和 PRO 6000 这类单卡）吃的正是这类 launch 开销；但 E2E 收益未被作者证明，Wan 对照基本持平，别按 25–55% 预期整图加速。注意作者 B300 实测环境是 cu134，与你 cu130 约束不同，收益需在你的镜像上复测。
- 动作建议：下次升 SGLang 扩散线时带上，用你自己的 H3/Qwen-Image 固定 prompt 做 A/B（开关就是上面那个环境变量），E2E 无感就关掉省变量。

**混合 SWA 模型新增 `--kv-cache-dtype-skip-layers`：全注意力层 FP8、滑窗层保 BF16**
- 链接/日期/状态：[PR #58432](https://github.com/sgl-project/sglang/pull/58432)，2026-12-19 16:31 北京时间合并进 main，未进正式版；对齐 vLLM 已有的同名 flag。
- 关键数字（作者实测）：Ergo（48 滑窗层/16 全注意力层）8×B300 上混合 KV 容量是全 BF16 的 1.85x、只比全 FP8 低 7.6%，对 BF16 的平均 logprob 误差比全 FP8 低 26%（B200 上低 21%）；gpt-oss-20b 单 B300 上误差从 0.403 降到 0.292。无速度 benchmark（无核改动）。
- 机制：`SWAKVPool` 的滑窗子池可单独指定 dtype，配置器按各自元素大小计价；校验很严：只接受 `fp8_e4m3`、只 opt-in 了 SM100 的 `trtllm_mha` 后端，SM90/SM120 直接拒绝，MLA/Mamba 混合、统一内存、HiCache、PD 分离都不许组合。
- 与你栈的关系：关键限制在最后一句——PRO 6000 是 sm120，这个 flag 在你的卡上会被拒；B300（sm100 家族）可用。对 Glimmer 这类 3:1 滑窗混合模型，这是未来在 B300 上压 KV 的正道，但当前后端覆盖还窄。
- 动作建议：PRO 6000 上忽略；B300 部署混合 SWA 模型时可试，前提是 attention 后端走 trtllm_mha 且不用 HiCache/PD。

**block INT8 线性层走 CUDA group-quant 快路 + bias 融合**
- 链接/日期/状态：[PR #55880](https://github.com/sgl-project/sglang/pull/55880)，2026-12-19 21:23 北京时间合并进 main，未进正式版。
- 关键数字（作者实测）：A100 上 prefill（M=2048）0.444 → 0.389 ms（1.14x）；H100 上 Qwen2.5-7B blockwise_int8 端到端 GSM8K 精度不变（0.8696 vs 0.8698），serving 总吞吐 +14.4%–15.9%、TPOT -12.4%–13.8%。
- 机制：满足对齐/组大小的 CUDA 输入从 Triton `per_token_group_quant_int8` 切到 CUDA `sglang_per_token_group_quant_int8`，bias 加法融进 FP32 累加器 epilogue，小 M（≤32）无调优配置时用更小的默认 BLOCK_SIZE_M。
- 与你栈的关系：你的 INT8 路线主要是扩散侧 ConvRot INT8，与这条 LLM blockwise INT8 不是同一条通路；若以后在 SGLang 上跑 blockwise_int8 的 LLM（如 Qwen 系量化版），这是白捡的吞吐。Blackwell 上未测，数字是 A100/H100 口径。
- 动作建议：不单独升级；升版时顺带受益，Blackwell 上自测一次再引用数字。

**扩散 residency 事务层合并（暂无调用方）+ cache-dit 修复**
- 链接/日期/状态：[PR #58534](https://github.com/sgl-project/sglang/pull/58534) 2026-12-20 01:52 北京时间合并；[PR #55760](https://github.com/sgl-project/sglang/pull/55760)（diffusion 每请求 cache-dit 重挂载/重配置修复）同日合并。均未进正式版。
- 关键数字：无性能数字；#58534 作者明说 main 上还没有调用方、默认行为不变，planner 仍 gated off。
- 机制：给扩散组件驻留（哪层放 GPU/主机 pin/层wise offload）加 apply/commit/rollback 事务与层wise teardown，失败能恢复原布局；这是为后续 auto-residency 铺路。
- 与你栈的关系：方向对你有利——单卡 PRO 6000 上 H3/Qwen-Image 多组件（DiT/VAE/文本编码器）驻留切换正是你的显存痛点，但现在还不能用，别据此改部署。
- 动作建议：只观察，等 planner 打开并有 cookbook 开关再评估。

### 3. 新提出的 issues

**[Bug] DSA FP8 K-cache 量化核在全零/极小 tile 上把零写成 +448**
- 链接/日期/状态：[issue #59621](https://github.com/sgl-project/sglang/issues/59621)，2026-12-19 17:25 北京时间新开，open。
- 关键数字（报告者复现，H100 sm90、torch 2.10.0+cu130）：`_quantize_k_cache_fast_kernel` 在 `scale_ue8m0=False` 时不护零，`1/0=inf`、`0*inf=NaN` 被 Triton clamp 成 +448.0；全零 tile 的 128 个 FP8 槽全写 448（scale=0 还能救），但稀疏极小 tile（如含 2^-126）会把所有零槽反量化成 tile 最大量级，实打实污染 K cache；`scale_ue8m0=True` 路径有 clamp、不受影响。
- 机制：缺 y_s 的零/次正规护栏，与 UE8M0 路径的 `tl.maximum(y_s, 1e-4)` 不一致。
- 与你栈的关系：DSA 是 DeepSeek 系稀疏注意力的 K 量化通路，你的 H3/Qwen-Image 不走这条；但这是「FP8 KV 量化核边界」类 bug 的典型，若你在 SGLang 上跑 DeepSeek 系 + FP8 KV 且关了 UE8M0，要避开。
- 动作建议：与你当前栈无关则忽略；跑 DSA 模型时保持 `scale_ue8m0=True` 直到修复合并。

**[Perf] DeepGEMM JIT 挤进 FlashInfer autotune 窗口，启动时间被误记到 MLA 调优**
- 链接/日期/状态：[issue #59595](https://github.com/sgl-project/sglang/issues/59595)，2026-12-19 新开，open。
- 关键数字（报告者实测，DeepSeek-V3 FP8 TP8、8×B200、冷 DeepGEMM cache）：rank 0 在 autotune 的 dummy forward 里花约 95 s 编译 GEMM，其余 7 rank 在第一个 MLA autotune 调用里等约 100 s，而 FlashInfer MLA 调优本身每 rank 最多约 18 s。
- 机制：启动阶段两个预热/编译流程串行叠加且计时归因错误；建议预先跑 `python -m sglang.compile_deep_gemm` 或在 autotune 前完成 DeepGEMM 预编译。
- 与你栈的关系：Modal 冷启动是你的一贯痛点——若 SGLang 部署走 DeepGEMM + FlashInfer autotune，冷 cache 时启动会被这约 95 s 量级的 JIT 拖住，且日志会误导排查方向。单卡形态下 TP8 的等待放大不适用，但 JIT 本身仍在。
- 动作建议：Modal 镜像里预编译/预热 DeepGEMM cache 并随镜像或 Volume 持久化，别每次冷启动现编；排查启动慢时先分开看 JIT 与 autotune 两段。

**[RFC] SymmEP：零依赖 NVLink 对称内存 MoE EP all-to-all**
- 链接/日期/状态：[issue #59592](https://github.com/sgl-project/sglang/issues/59592)，2026-12-19 14:51 北京时间新开，open，列表页显示 1 条评论；是 RFC/原型，不是已合并功能。
- 关键数字：正文给出 4×H20（sm90、NVLink+NVLS）原型 benchmark（本期未逐项核其数字，不引用）；动机是现有零依赖 EP 路径要多次 AllGather + ReduceScatter，NCCL all_to_all 有 top_k 倍重复流量。
- 机制：用 NVLink P2P/NVLS 对称内存做 MoE expert-parallel dispatch/combine，融合 BF16→FP8 block-128 量化，目标覆盖 Hopper 与 B200/GB200 节点内 NVLink 集群。
- 与你栈的关系：多卡 EP 与你单卡 Modal 形态无关；只说明 SGLang 在 MoE 通信层继续投入，未来若上多卡 B300 节点再看。
- 动作建议：忽略。

## 与你栈相关的约束变化小结

- CUDA/镜像：本期没有改变 cu130 约束的合并；反倒是 Glimmer 1.5 两引擎都走 CUDA 13.0 专用镜像、NemoChonk-Nano 的 recipe 明确要求 CUDA 13.2 wheel + R595 驱动，SGLang 扩散优化的 B300 实测环境是 cu134——三条线的 CUDA 口径互不一致，升级前逐条核镜像，不要假设一个镜像全吃。
- Pika H3 / SGLang Diffusion 3D：本期无 H3 recipe 或 Hunyuan3D 支持范围变化；SGLang 侧 H3 相关只有 NPU（Ascend）上的 VAE 优化合并（#55070、#58724），与你的 CUDA 栈无关。
- 今天真正可行动的只有两件：试 Glimmer 1.5 前先读 vLLM #75894/#75912 并封 `--max-num-seqs`；下次升 SGLang 扩散线时用 `SGLANG_DIFFUSION_TRITON_FAST_LAUNCH` 开关对 H3/Qwen-Image 做 E2E A/B。

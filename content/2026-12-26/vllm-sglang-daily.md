# vLLM / SGLang 每日追踪 · 2026-12-26

扫描范围：2026-12-25 10:04–12-26 10:04（北京时间）。vLLM 合并 PR 50 / 新 issue 51，入选 6 条；SGLang 合并 PR 93 / 新 issue 32，入选 6 条。vLLM 有新正式版 v0.36.0；SGLang 无新版（最新 v1.0.1，12-22）。Ling-3.3-flash 模型本体今日 HF 日报已报，本期只报两引擎的支持角度。

## vLLM

### 1. v0.36.0 正式发布：默认 PyPI 已是 CUDA 13.2，cu130 只剩专用 wheel 索引
- ① [v0.36.0 release](https://github.com/vllm-project/vllm/releases/tag/v0.36.0)，2026-12-25 18:21 北京时间，已发布。
- ② 官方口径：1,055 commits / 427 贡献者。新模型含 Qwen4 MoE（NVFP4、DGX Spark recipe）、Molmo3、Ergo；NVFP4 KV cache（全注意力）+ FP8 滑动窗；Humming WNA16 1.1–3.4× E2E、GLM-5.3-Flash Hopper +11.8–12.0%。**打包变化是重点：PyPI 默认 `pip install vllm` 与默认 Docker 镜像均为 CUDA 13.2**（Python 3.14，cp311-abi3 wheel）；cu130 仍有专用 wheel 索引（下方 #77942 报告者即从 cu130 索引装的 0.36.0）。
- ③ 机制：release 流水线锁 CUDA 运行时依赖与 CI 同步、cublas 13.8.2.12 override、NCCL 2.32.3；即默认分发通道整体前移到 cu132，cu130 降为旁路索引。
- ④ 与你栈：你已知约束「cu130 是两引擎唯一完整 pip 集、vLLM cu132 只有 nightly」已被这版改写一半——vLLM cu132 转正为默认，但你的 Modal 镜像若钉 cu130/torch cu130，升级 v0.36.0 必须走 cu130 专用索引、不能裸 `pip install -U vllm`（会拉 cu132 依赖链）。SGLang 侧 cu134 仍只有镜像，两引擎 CUDA 代际差继续拉大，合并镜像时以 SGLang 为准仍成立。
- ⑤ 动作：升级前先在 Modal 镜像里显式钉 cu130 索引装 0.36.0 做冒烟（H3/Qwen-Image 各一条）；裸升级禁止。门槛：冒烟过 + NVFP4 KV 先不开（见第 6 条 issue）。

### 2. Ling-3.3-flash 支持合并：CSA 稀疏注意力 + MLA DSpark，recipe 已验 B300 TP4
- ① [#77379](https://github.com/vllm-project/vllm/pull/77379) 12-25 19:22 合并；recipe [#77850](https://github.com/vllm-project/vllm/pull/77850) 12-25 21:03 合并。均已合并、未进 v0.36.0（recipe 明说需 nightly）。
- ② 作者口径：视觉语言 MoE、block-FP8 权重、1M 上下文，DSpark 草稿 5 token（TRITON_MLA）；recipe 在 H200 TP8 与 **B300 TP4** 验证过。
- ③ 机制：新写 Ling CSA indexer（prefill/decode），复用既有 QSA cache 与 sparse MLA 基础设施；DSpark 草稿走 MLA 路径。
- ④ 与你栈：这是「新模型 day-0 就有 B300 验证」的样本，说明 B300 路径在 vLLM 已是常规验证面；但要 nightly，与你 cu130 钉版冲突——真要跑 Ling 得单独 nightly 镜像，不能进现有 001–008 镜像。
- ⑤ 动作：忽略/等正式版；除非你要拿 Ling 当文本编码器候选，否则不值得为它开 nightly 线。

### 3. Blackwell FP8 两连：SM12x DeepGEMM 降级兜底 + SM100 MoE 量化融合
- ① [#69260](https://github.com/vllm-project/vllm/pull/69260) 与 [#75835](https://github.com/vllm-project/vllm/pull/75835)，均 12-25 下午合并（北京时间 13:42 / 13:55 前后）。
- ② 作者实测：#69260 修 SM12x（RTX 50 / **RTX PRO 6000** / DGX Spark）在 nvcc 12.9 下选 DeepGEMM 后 JIT 编译直接 `#error` 导致引擎起不来——现抬高 nvcc 门槛到 13.0、自动降级 CutlassFp8BlockScaledMMKernel 并打警告（5060 Ti 验证，输出逐字节一致）。#75835 在 GB200 上 Qwen3-30B-A3B-FP8 显式 DeepGEMM+UE8M0：吞吐 +3.96%~+12.01%（128/128 档最高，第三方复测口径）。
- ③ 机制：前者是 kernel 选择层的版本门；后者把 per-token FP8 量化并入 expert scatter，无本地专家的 token 直接跳过量化，UE8M0 scale 打包同趟完成。
- ④ 与你栈：PRO 6000（sm120）上若 Modal 镜像 nvcc <13.0，block-FP8 模型此前是硬崩、现在是静默降级 Cutlass——能跑但慢，且只有一行警告。查镜像 nvcc 版本是关键：≥13.0 不受影响。#75835 是 SM100（B200/B300）路径，B300 上 MoE FP8 直接受益。
- ⑤ 动作：下次动镜像时确认 nvcc ≥13.0 并在启动日志里 grep DeepGEMM 降级警告；B300 档等含 #75835 的版本（0.36.0 之后）再吃 +4~12%。

### 4. 两个小修：NVFP4 量化 kernel 选错卡、enforce_eager 不再关 JIT 预热
- ① [#77094](https://github.com/vllm-project/vllm/pull/77094) 12-25 21:54 合并；[#77741](https://github.com/vllm-project/vllm/pull/77741) 12-25 16:25 合并。
- ② 无性能数字，均为正确性/启动行为：#77094 修 SM100+ NVFP4 量化 kernel 在 DeviceGuard 之前用当前卡查 SM 数，多卡异构时 grid 尺寸与 PDL 选择可能按错卡算；#77741 让 `enforce_eager` 不再顺带关掉 JIT kernel 预热（此前编译被推迟到首批请求、秒级卡顿）。
- ③ 机制：前者显式传 input device index；后者解耦两个独立开关，预热由 `kernel_config.enable_jit_warmup` 单独控制。
- ④ 与你栈：你单卡 PRO 6000/B300 部署，#77094 基本无感；#77741 与你「010 首任务即首加载+JIT」的慢启动直接相关——若你为排障开过 enforce_eager，旧版会把 JIT 编译摊进首请求、污染首任务计时，新版预热回到启动期，计时更干净。
- ⑤ 动作：无需单独行动，随下次升级带上；测首任务耗时时注明 vLLM 版本是否含 #77741。

### 5. 新 issue：Qwen4-35B-A3B BF16 视觉理解全错（纯色图也错），Transformers 正常
- ① [#77749](https://github.com/vllm-project/vllm/issues/77749)，12-25 13:59 开，open，4 评论。
- ② 报告者环境：BF16 原权重、TP2、CUDA 13.0 / torch 2.14.0+cu130、0.36.0rc1 两个 dev 版均复现；六张纯色图（红绿蓝黄黑白）频繁认错，同权重 Transformers 正确；无 LoRA/量化/投机解码。
- ③ 机制未定：文本连贯、视觉错位，指向 vision tower→语言模型的特征对齐或 M-RoPE 位置一层（同日合并的 [#75854](https://github.com/vllm-project/vllm/pull/75854) 刚修 Qwen3-VL 视频分块的 M-RoPE 保留，属同族风险面，但未证与本 issue 同源）。
- ④ 与你栈：你用 Qwen-Image 系做生成/编辑、Qwen VL 做理解的可能性都在；cu130 环境与你一致，说明这不是 cu132 新通道的锅。Qwen4 若进你的编码器/理解链，必须先过纯色图冒烟。
- ⑤ 动作：等修复；在此之前 Qwen4-35B 视觉链不要进生产，文本链不受此 issue 影响。

### 6. 新 issue 两条：NVFP4 KV cache 过 32 GiB 出空白、0.36.0 装不上 Muse Glimmer 1.5 NVFP4
- ① [#77946](https://github.com/vllm-project/vllm/issues/77946) 12-26 08:22 开，open，0 评论；[#77942](https://github.com/vllm-project/vllm/issues/77942) 12-25 23:46 开，open，0 评论。
- ② #77946：DGX Spark（GB10）XQA decode，NVFP4 KV cache 超过 32 GiB 后回答变空白（报告者口径，单机未复核）。#77942：PyPI 0.36.0（cu130 索引、aarch64）加载官方 Muse-Glimmer-1.5-30B-NVFP4 在 embedding 形状 6656 vs 3328 处失败，发布日专用镜像（0.36.0rc1.dev494）却能装——疑似 muse_glimmer 支持的增量没进正式版。
- ③ 机制：前者疑似 KV 地址/索引在 32 GiB 边界溢出；后者是 release 分支与 dev 镜像的代码差。
- ④ 与你栈：NVFP4 KV 是 0.36.0 的新卖点、你 B300/PRO 6000 显存都远超 32 GiB，真开 NVFP4 KV 必然跨这条线——在修复确认前不要开。Muse Glimmer 与你栈无关，但它证明 0.36.0 正式版与发布日镜像存在功能差，升级别假设「正式版 ⊇ dev 镜像」。
- ⑤ 动作：NVFP4 KV 等 #77946 有结论再试；升 0.36.0 时按第 1 条冒烟门槛走。

## SGLang

### 1. MiniMax-H3 LightVAE 解码器合并：解码段 −47%，可按请求选轻/全解码
- ① [#55084](https://github.com/sgl-project/sglang/pull/55084)，12-25 15:01 北京时间合并，已合并、未进 v1.0.1。
- ② 作者实测（8×Ascend 910B3，TP2/SP4，1344×768、5 秒、10 prompt）：解码段中位 3.9953s→2.1028s（**−47.37%**），E2E 63.31s→60.09s（**−5.09%**）；一致性 CLIP 0.9798 / SSIM 0.9225 / PSNR 37.43 dB（对原 VAE 帧）。注意是昇腾口径，CUDA 上倍数未测；同表 Taehv 解码更快（1.148s）但本 PR 未给其一致性数字。
- ③ 机制：ModelTC/LightVAE 剪枝解码器经共享 light-decoder 接口（#44018）与全 VAE 并排加载，`--light-decoder-arch lightvae --light-decoder-path ...` 启动，请求里 `vae_decoder: "light"/"full"` 逐请求选；编码器与音频 VAE 仍用原版。
- ④ 与你栈：这是 SGLang 侧 H3 解码加速的正式入口，与 ComfyUI 侧 CrispVAE（今日 ComfyUI 简报已报，解码约 2.5×、省时不省显存）是两条路线：这边 E2E 只省 5%（DiT 占大头），价值在「按请求切换、原编码器不动」。你 Pika 6 步下 DiT 更短、解码占比更高，E2E 收益比例理论上大于 5%，但 Pika recipe 与 LightVAE 的组合无人测过。权重文件 `lightvae-lite-h3-decoder.safetensors` 需另下。
- ⑤ 动作：值得在下次 SGLang 镜像更新时做同 seed A/B（full vs light，看脸/手/字幕 + 解码秒数），门槛是 SSIM/PSNR 之外肉眼无接缝；不进默认链直到 CUDA 口径数字出来。

### 2. Ling-3.3-flash cookbook 上线（GB300 TP4 实测）+ Hy4.1-flash 核心支持合并
- ① Ling cookbook [#61528](https://github.com/sgl-project/sglang/pull/61528) 12-25 20:46 合并、升级版 [#61557](https://github.com/sgl-project/sglang/pull/61557) 23:26 合并；Hy4.1-flash [#61216](https://github.com/sgl-project/sglang/pull/61216) 12-25 13:16 合并。
- ② #61557 作者口径：4×GB300 TP4、16 行 benchmark（8 负载 × 标准/DSpark），GSM8K 全量 1,319 题标准解码 96.66% vs DSpark 96.51%；明说只有 GB300 TP4 验证过，B300/B200/H200 标未验证警告，DeepGEMM 保持关闭并解释对齐要求。#61216：Hy4.1-flash 模型+IndexPool/Engram cache+融合 MLA/iHC kernel，258 个 CPU 测试过，**GPU kernel 与端到端生成未验证**（作者明说）。
- ③ 机制：Ling 是文档/部署选择器层（TP/DP-Attention/EP/HiCache/PD 分离的 Playground 约束，如 EP2@TP8 因 320 通道切 128 通道 FP8 block 被禁）；Hy4.1 是模型层，DSA IndexPool 尾部按请求跟踪并计入 KV 预算。
- ④ 与你栈：两边对 Ling 的口径对照看——vLLM 说 B300 TP4 已验、SGLang 只认 GB300 TP4 已验，你若在 B300 上试 Ling，vLLM nightly 路径证据更硬。Hy4.1 尚属「代码合并、GPU 未验」，不能当已支持用。
- ⑤ 动作：Ling 维持观察；Hy4.1 等 GPU 验证 PR/cookbook 出来再评估。

### 3. Blackwell GDN 数值修复：CuTeDSL 线性注意力长 prompt 静默 NaN
- ① [#57192](https://github.com/sgl-project/sglang/pull/57192)，12-25 11:22 合并，修 #50037。
- ② 作者实测：B200 上 `--linear-attn-backend cutedsl` 跑 8k token 真实 prompt，32/32 请求静默 NaN，Triton 后端同输入零 NaN。根因数字：BF16 Newton-Schulz 中间量冲到 1e2–1e4 再抵消，谱半径 0.28→1.94，40–64 chunk 后状态炸到 Inf。
- ③ 机制：把 16×16 对角块求逆的 3 轮 BF16 Newton-Schulz 换成 FP32 warp 前代回代；旧单测只测 seq_len≤130 且 key 不相关，所以漏了。
- ④ 与你栈：Qwen3.5 系（GDN 线性注意力）若在 B300/PRO 6000 上开 cutedsl 后端，旧版是「长 prompt 静默坏」而非报错——最难查的那种。含此修复的版本之前，cutedsl 后端不要用于 >2.5k token 的真实负载，或切 Triton。
- ⑤ 动作：随下次 SGLang 升级带上；升级前在启动参数里确认 linear-attn 后端不是 cutedsl（或明确接受风险）。

### 4. 量化两修：NVFP4_AWQ 加载必崩、UE8M0 scale 在 Triton block-FP8 被丢
- ① [#58563](https://github.com/sgl-project/sglang/pull/58563) 12-25 16:21 合并；[#54343](https://github.com/sgl-project/sglang/pull/54343) 12-25 16:05 合并。
- ② #58563：NVFP4_AWQ checkpoint 的 `pre_quant_scale` 被按输出维切分，QKV/合并列并行层 TP=1 也抛 RuntimeError，Marlin 回退路径还漏乘 AWQ 预缩放（静默精度错）；作者只跑了 CPU 单测、无 SM80–90 GPU 实测。#54343：Triton block-FP8 dispatch 丢弃 UE8M0 激活 scale，修复保留。
- ③ 机制：前者把参数类型改 RowvLLMParameter（输入维切分、其余复制）+ Marlin 分支补乘；后者在 dispatch 层透传 scale 格式。
- ④ 与你栈：你若试 ModelOpt NVFP4_AWQ 权重（H3/Qwen 系量化版常见），旧 SGLang 是装不上或装上精度错；PRO 6000/B300 走原生 FP4 路径时 Marlin 分支不触发，但加载崩与硬件无关、TP=1 也中。
- ⑤ 动作：NVFP4_AWQ 权重等含 #58563 的版本再试；普通 NVFP4 不受影响。

### 5. Qwen-VL 图像预处理缓存 4× 瘦身 + Qwen3-VL/Omni 混合专家权重漏载修复
- ① [#61137](https://github.com/sgl-project/sglang/pull/61137) 12-25 12:53 合并；[#58854](https://github.com/sgl-project/sglang/pull/58854) 12-25 21:36 合并。
- ② #61137 作者数字：1080p 图 Qwen3-VL 系 patch 张量 BF16 23.91 MiB→uint8 打包 5.98 MiB，预处理缓存 RSS 降 4×（FP32 8×）、H2D 字节降 4×、CPU 预处理快约 1.9–2.2×，且逐位无损。#58854：fused 专家张量排在编号专家之前时 down_proj 被静默漏载（只警告、照常推理），修复后两 loader 共享、净删 219 行。
- ③ 机制：前者利用单帧 RGB 经 256 项 LUT 归一化、temporal 维重复，存 uint8 原始 patch、到编码器设备上再展开；后者按 key 逐个判格式、编号专家走索引路由。
- ④ 与你栈：Qwen-Image/Qwen-VL 编辑链若开 `--mm-preprocess-cache-size-mb`，#61137 直接省主机内存与传输；#58854 是「权重没装全还照常出图」型静默错，你若在 SGLang 跑 Qwen3-VL-MoE/Omni，旧版结果要打问号。
- ⑤ 动作：随升级带上；开 mm 预处理缓存的部署优先升。

### 6. 新 issue：两条 RFC 值得记名，工具解析器 bug 成簇
- ① [RFC #61582](https://github.com/sgl-project/sglang/issues/61582) 12-26 00:10 开（SM90 MegaMoE 逐 forward 动态专家迁移，DeepGEMM+SGLang）；[RFC #61394](https://github.com/sgl-project/sglang/issues/61394) 12-25 12:14 开（looped transformer 的 PP prefill 按层工作量拆分）；均 open、0–1 评论。另有 lfm2/glm/minimax-m2 等工具解析器「字符串参数含闭合标记就丢调用」同族 bug 约 8 条同日新开。
- ② 无实测数字，属设计讨论；工具解析器簇与 vLLM 同日同类 issue 镜像出现，说明是各家 parser 共同的边界缺失而非单引擎问题。
- ③ 机制：MegaMoE RFC 想把专家权重迁移做进每次 forward；looped PP 是把循环层展开后按实际计算量切 PP 段。
- ④ 与你栈：MegaMoE 是 SM90 向、与你 Blackwell 关系弱；looped transformer 若成主流架构，PP 切分方式会影响你多卡部署，但现在只是 RFC。工具解析器簇提醒：你若经 SGLang/vLLM 给 agent 供工具调用，参数里含 `</tool_call>` 类字面量会丢调用。
- ⑤ 动作：记名观察，不行动；工具调用链加一层参数转义/校验更实际。

---

一句话总览：今天最大变量是 vLLM v0.36.0 把默认分发切到 CUDA 13.2（cu130 降旁路），你钉 cu130 的镜像升级方式必须改；SGLang 侧最值得试的是 H3 LightVAE 解码（解码段 −47%、E2E −5%，昇腾口径待 CUDA 复测）。

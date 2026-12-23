# vLLM / SGLang 每日追踪 · 2026-12-23

扫描范围：2026-12-22 10:04–12-23 10:04（北京时间），GitHub Search API 核对。vLLM 合并 PR 90、新 issue 101，入选 8 条；SGLang 合并 PR 103、新 issue 58，入选 9 条。vLLM 无新 release（最新 v0.35.0，12-08）；**SGLang v1.0.1 已正式发布**（昨日还只有镜像 tag，今天 release 页落地）——同日 AI 技术简报已报标题与 Modal 角度，本节只补引擎支持面与升级门槛。两仓新 issue 里各有一批 CPU kernel 边界检查类批量 bug（未验证输入除零/越界），与 GPU 部署无关，不逐条报。

## vLLM

### 新支持的模型

**1. EKA-1 原生支持合并（26.3B 总参 / 3.6B 激活的 Mamba-2 + MoE + MLA 混合架构）**
- 链接/状态：[PR #73742](https://github.com/vllm-project/vllm/pull/73742)，12-23 01:59 北京时间合并进 main，未进正式版（v0.35.0 之后）。
- 关键数字：作者实测单卡 H100 GSM8K 0.901（1,319 题 5-shot）；64K 上下文；架构为 23 层 Mamba-2 + 23 层 latent SwiGLU MoE + 6 层 MLA 交错（Apache 2.0，`soketlabs/EKA-1`）。
- 机制：新增 `EkaV1ForCausalLM` 原生实现（非 Transformers 后端），复用 `MambaMixer2` 与 `FusedMoEFactory`；320 宽 MLA latent 默认走 `TRITON_MLA`（FlashMLA 等内核只认 512/576 宽）；`vllm serve` 无需 `--trust-remote-code`，tool/reasoning parser 复用 glm47。
- 与他栈关系：纯文本混合架构模型，不碰 H3/Qwen-Image 扩散线；价值在「Mamba+MoE+MLA 混合架构已能原生跑」这个信号，PRO 6000/B300 未实测（作者只测 H100，CI 覆盖 H200/MI355 初始化）。
- 动作：忽略，等正式版；除非想试混合架构文本模型，否则不用为它动 Modal 镜像。

**2. Ergo NVFP4 checkpoint 进官方 recipe（只认 sm100/sm103，PRO 6000 吃不到）**
- 链接/状态：[PR #76939](https://github.com/vllm-project/vllm/pull/76939)，12-23 06:24 合并（recipe 文档，无引擎代码变更）；引擎支持本身是此前 #74510。
- 关键数字：`RedHatAI/Ergo-NVFP4` 为 compressed-tensors NVFP4 W4A4 + FP8-block attention；recipe 标 `vram_minimum_gb: 782`（TP8 每卡 75.9 GiB 实测 ×1.2）；要求 vLLM 0.36.0+（nightly 地板），12-21 前构建的 `amazon-fmr-ergo` 镜像加载不了；autotuner 每层形状预热约 7 分钟 × 63 层、新容器每次重来（recipe 建议 `--disable-flashinfer-autotune`）。
- 机制：recipe 新增 nvfp4 variant，eligible 硬件只有 gb300/gb200/b200/b300——TRT-LLM NVFP4 experts 门控在 compute-capability family 10.x（sm100/sm103）。
- 与他栈关系：**PRO 6000（sm120）不在 eligible 列表**，B300 理论可跑但要 8 卡 TP8/EP8 级别显存，单卡 Modal 场景用不上；与昨日 SGLang 侧 Ergo NVFP4 双格式是同一模型的两引擎补齐。
- 动作：忽略。记下门控口径即可：NVFP4 MoE 的 TRT-LLM 路径目前是 10.x 家族专属，sm120 别指望。

### 新 commit 的功能更新

**3. Mistral5 MoE：B300 上会挂死的 FlashInfer tactics 换掉 + B200 补调优表（serving 步快 10–33%）**
- 链接/状态：[PR #76945](https://github.com/vllm-project/vllm/pull/76945)（B300 防挂）与 [PR #76631](https://github.com/vllm-project/vllm/pull/76631)（B200 调优表），均 12-23 08:09–08:10 合并进 main，未进正式版。
- 关键数字：B300 三张表共 15 个 tactic 在 FlashInfer <0.7.8（vLLM 现钉 0.7.7）下 autotuning 时可自然挂死（GB300 已有报告）；换表后作者 B300 实测 15/15 旧 tactic 挂、0/15 新 tactic 挂，单 expert 调用 −1.6%~+1.8%、整步在 0.5% 内、输出逐位一致。B200 侧此前无表、一直跑 FlashInfer 默认 tactic，补表后 4×GB200 serving 步快 10–33%（1–64 并发），GSM8K 不变（作者实测）。
- 机制：纯 tactic 表 JSON 变更，无代码：B300 把 15 个 bucket 的 FC1 `k_steps` 4→8 移出受影响集合；B200 新增 W4A8 routed experts 的 16 个 token bucket 表。
- 与他栈关系：他 B300 上若跑 Mistral5/NemoChonk 系 MoE 且开 autotune，这是真挂死风险；H3/Qwen-Image 扩散线不走这条 MoE 路径，不受影响。
- 动作：等正式版或下次换镜像时带上；若近期在 B300 上试 Mistral5，先关 autotune 或确认镜像含此修复，别在 0.7.7 上裸跑 autotuning。

**4. SM12x（PRO 6000）MoE router GEMM 解锁 cuteDSL 路径：端到端 TPOT −0.6%~−1.3%**
- 链接/状态：[PR #75615](https://github.com/vllm-project/vllm/pull/75615)，12-22 19:20 合并进 main，未进正式版。
- 关键数字：作者在 RTX PRO 6000 上实测 GLM-4.7-Flash（46 层 MoE、FP32 2048×64 router）：并发 1/4/8/16 时 TPOT 分别 −1.0%/−1.1%/−1.3%/−0.6%，并发 32 时 +0.3%（回退 cuBLAS 的 cast 成本）；孤立 kernel BF16 M≤16 共 54/54 形状更快、总时长 508.4→179.3 µs（1.52×–6.60×）。
- 机制：此前 `GateLinear` 的 Tier 3（cuteDSL `ll_fp32w_gemm`）只对 Hopper/Blackwell 10.x 开放，SM12x 一律走 FP32 cast + cuBLAS；本 PR 对 capability family 120 开放并把 M 上限收紧到 16（BF16/FP16）/4（FP32），同时把 Tier 3 包进 custom op 修 torch.compile 冻结分支的问题。CI 无 SM12x runner，验证在 CI 外完成。
- 与他栈关系：直接惠及 PRO 6000 上跑 FP32-weight router 的 MoE 文本模型（GLM-4.5/4.7、ERNIE-4.5、MiniMax-M2、Step-3.5 等）；扩散线无此 router，不相关。收益小但零配置、随升级自动生效。
- 动作：等正式版顺带吃，不值得为它单独换镜像；并发 ≥32 的场景注意那 +0.3%。

**5. Qwen3.5 MXFP8 量化融进 FlashInfer fused all-reduce norm：2×B300 decode 步 −0.5%~−1.9%**
- 链接/状态：[PR #76590](https://github.com/vllm-project/vllm/pull/76590)，12-22 23:27 合并进 main，未进正式版。
- 关键数字：作者 2×B300、TP2、Qwen3.8-27B-MXFP8 实测 decode 步 −1.9%/−1.5%/−1.6%/−0.5%（batch 1/8/32/64），serving 吞吐约 +1.1%~+1.4%（作者自陈接近噪声）；输出与旧路径逐位一致。
- 机制：TP>1 时行并行 all-reduce 延迟到下一层 norm，MXFP8 量化此前是独立 kernel；改用 FlashInfer 0.7.7 已有的 `kARResidualRMSNormOutMXFP8Quant` 融合 pattern（trtllm/mnnvl 双后端，scale 布局按消费者选 swizzled/row-major）。Prefill 不变；动态 per-token FP8 因 scale 偏差故意不融。
- 与他栈关系：只惠及 TP>1 的 Qwen3.5 系 MXFP8 部署；他单卡 PRO 6000/B300 场景 TP=1 不触发。未在 SM120 实测。
- 动作：忽略，等正式版。

**6. CUDA Docker 镜像分层重构（5/6）：per-commit 拉取 −181M/717M（CI test 镜像口径）**
- 链接/状态：[PR #69986](https://github.com/vllm-project/vllm/pull/69986)，12-23 05:07 合并进 main；同系列 6/6（#69987，Dockerfile 五阶段整理）同日合并。
- 关键数字：标题口径 per-commit pull −181M/717M（作者基线构建对比）；把 test 镜像拆成 native/Rust/Python/source 四个 `COPY --link` 层，Python 改动不再触发编译扩展层重拉。
- 机制：构建层拆分 + 离线装 hybrid wheels + 安装后校验包版本不变；这是 CI test 镜像，不是 `vllm-openai` 发布镜像本身。
- 与他栈关系：Modal 冷启动拉镜像的直接收益要看发布镜像是否采用同分层，本 PR 未证明；只能算上游在认真压镜像拉取成本的信号。
- 动作：忽略；下次换 vLLM 镜像时留意发布镜像体积/层结构有没有跟进。

### 新提出的 issues

**7. v0.35.0 在 PRO 6000（SM120）启动即崩：ViT flash-attn PTX toolchain 不兼容（已关闭，修复版本未说明）**
- 链接/状态：[issue #76850](https://github.com/vllm-project/vllm/issues/76850)，12-22 20:16 新开、12-23 04:43 以 completed 关闭，0 评论——关闭原因与修复落点无公开说明，不能断言已修。
- 关键数字：环境为 `vllm/vllm-openai:v0.35.0`、RTX PRO 6000、driver 580.173.02、torch 2.14.0+cu132、Qwen3.6-35B-A3B；报错 `CUDA error: the provided PTX was compiled with an unsupported toolchain`，出在 ViT flash-attn 的 `_vllm_fa2_C.varlen_fwd`；v0.34.0 正常；报告者 workaround 是 `--mm-encoder-attn-backend TORCH_SDPA`。
- 机制：疑似 0.35.0 镜像内预编译 FA2 PTX 与 SM120 + 旧 driver 组合不兼容，崩在多模态 encoder 注意力而非主干。
- 与他栈关系：他的 PRO 6000 + 多模态模型正是这个组合面；若 Modal 镜像升 v0.35.0 且 driver 偏旧，可能启动即挂。cu132 镜像线与他 cu130 约束的交叉点。
- 动作：升 0.35.0 前先在 PRO 6000 上冒烟多模态路径，或预置 SDPA workaround；等官方说明修复版本再放心升。

**8. NVFP4 MoE（FlashInfer CuTeDSL 后端）层永不回收：显存泄漏到进程退出**
- 链接/状态：[issue #76920](https://github.com/vllm-project/vllm/issues/76920)，12-23 01:19 新开，open，1 评论 0 反应。
- 关键数字：报告者实测手动断环后释放 1,570 MiB allocator 显存；CPU 最小复现可稳定触发（torch 2.14.0+cu132）；真实层泄漏在 GB300 上观察到。
- 机制：quant config 存了 `w13/w2_weight_scale` 参数的 view，参数又挂着层的 bound `weight_loader`，形成 GC 看不见的引用环（view → C++ parameter → weight loader → layer）；改存 `param.data` 的 view 即可断环，报告者已给出修法。
- 与他栈关系：只影响「同进程反复卸/换模型」的用法（RL 循环、热切换）；他 Modal 单模型常驻容器基本不触发，进程退出即回收。
- 动作：忽略，记下即可；若以后做多模型同进程切换再回看。

## SGLang

### 新支持的模型

**1. v1.0.1 正式发布：PyTorch 2.15 + CUDA 13.4 成硬门槛，在线 NVFP4、扩散 GGUF/FP8 直载**
- 链接/状态：[release v1.0.1](https://github.com/sgl-project/sglang/releases/tag/v1.0.1)，12-22 13:08 北京时间发布（2,256 PR / 485 贡献者，官方口径）；昨日简报的「只有镜像 tag」到此落地。
- 关键数字：官方 highlights——`--quantization nvfp4_online` 扩到 dense 模型，BF16/FP8 checkpoint 免转换直接 NVFP4 服务，Qwen3.6-27B 单 B300 decode 1.8×、显存 51→19 GB；扩散图像/视频模型可直载社区 GGUF 与 ComfyUI FP8 文件；NVFP4 MoE 在 FlashInfer CuTe DSL/MegaMoE 后端 prefill 用上 CUDA graphs；新模型含 Qwen4-35B-A3B、Ergo、Vidu S3、MAGI-2-preview、Ideogram 4.6 等（完整表见 release 页）。
- 机制/门槛：**1.0.1 需要 PyTorch 2.15 for CUDA 13.4**，pip 安装要带 `--extra-index-url https://download.pytorch.org/whl/cu134`；Docker 布局改版——NVIDIA 仍 `lmsysorg/sglang:v1.0.1`，AMD/XPU/CPU 各自独立仓库，nightly 分离到 `lmsysorg/sglang-nightly`。昨日「滚动 tag 去 CUDA 后缀」与此是同一件事。
- 与他栈关系：**直接撞他 cu130 唯一完整 pip 集的约束**——升 1.0.1 等于整条镜像线切 cu134，vLLM 侧 cu132 只有 nightly、两引擎同镜像共存的前提被打破；扩散 GGUF/ComfyUI FP8 直载对他的 H3/Qwen-Image 社区权重场景是真便利，但要先过 cu134 这关。Pika recipe 在 SGLang 全 BF16 base 的现状 release 未提变化。
- 动作：先别升。门槛：确认 Modal 镜像能整线切 cu134 且 vLLM-Omni 侧有对应可用版本，或接受两引擎拆镜像；在此之前 1.0.1 的新功能（在线 NVFP4、GGUF 直载）都只能看不能用。

**2. ABot-World Iris 离线动作条件视频生成合并（键盘动作序列驱动，5B 级）**
- 链接/状态：[PR #56532](https://github.com/sgl-project/sglang/pull/56532)，12-22 11:18 合并进 main（在 v1.0.1 发布前合并，但是否进 1.0.1 未核，不当已发布报）。
- 关键数字：作者单卡 RTX 3090 实测 384×256、25 帧/12 FPS、BF16 + CPU offload：整请求 24.48 s（去噪 8.81 s），峰值显存 21,166 MB；与上游同权重同输入比 PSNR 39.82 dB、SSIM 0.9903；CLI 与 Python API 输出 MP4 逐字节一致。
- 机制：注册 `acvlab/ABot-World-0-5-5B-Iris`，在现有 causal Wan 管线上加 Iris action adapter、window-relative RoPE 与四步 blockwise 去噪；`action_sequence` 每项是一组按键管 12 帧（如 `["W","D"]` 出 25 帧含首帧）；仅离线 `sglang generate`/Python API，非在线 serving。
- 与他栈关系：世界模型/可交互视频方向的新增量，和他 AgentScape「一切可交互」的兴趣面同域；PRO 6000 上显存毫无压力，但分辨率/帧数是演示级，离他的短剧生产规格远。
- 动作：可试玩不生产：想摸动作条件生成时在 PRO 6000 上跑官方示例即可，不用为它改部署。

**3. Qwen-Image 2.1/Turbo 与 MiniMax-H3-Image 扩到 Ascend NPU（CUDA 路径不变）**
- 链接/状态：[PR #44056](https://github.com/sgl-project/sglang/pull/44056)（Qwen-Image 2.1，12-22 14:11 合并）与 [PR #53105](https://github.com/sgl-project/sglang/pull/53105)（MiniMax-H3-Image，12-22 23:19 合并），均已进 main、均在 v1.0.1 发布之后合并，不在 1.0.1 内。
- 关键数字：Qwen-Image 2.1 单 Ascend A3 芯片 1024×1024/40 步，融合 Q/K RMSNorm + FFN SiLU 后步时 −10.3%、请求 −5.1%，88 张图与 eager 逐字节一致（作者实测）；H3-Image 在 A3 上原生 BF16、4-NPU recipe（TP2+Ulysses2 默认），`quality="exact"` 逐位一致。
- 机制：两条都是 NPU 适配（aclnn/MindIE-SD 融合算子、laser_attn 放行、VAE 并行 tiled decode 解锁），CUDA 代码路径明确未动；Qwen-Image 2.1 的 QKV packing 仍 CUDA-only（Ascend 上 strided view 会废掉 norm 融合）。
- 与他栈关系：对他的 CUDA 部署零直接收益；信号价值在于 SGLang 扩散对 Qwen-Image 2.1 与 H3 的维护投入在加码（四种编辑形态含透明 RGBA 都做了 server case），上游不会轻易弃坑这两个模型。
- 动作：忽略，不用动镜像。

**4. Ergo ModelOpt NVFP4 routed experts 支持合并（4×B300 实测，补齐昨日双格式的另一半）**
- 链接/状态：[PR #58898](https://github.com/sgl-project/sglang/pull/58898)，12-22 10:46 合并进 main（v1.0.1 发布前合并，是否进 1.0.1 未核）。
- 关键数字：作者 4×B300 TP4/EP4 实测 `nvidia/Amazon-FMR-Ergo-NVFP4`：GSM8K 96.82%、GPQA Diamond 91.67% pass@1；4k 上下文四请求 profile 输出 287.93 tok/s、mean TPOT 10.95 ms（单 workload 绝对值，无基线对比——基线直接拒载该 checkpoint）。
- 机制：加载 ModelOpt 打包的 NVFP4 expert 权重与 block scale，经 FlashInfer TRT-LLM 暴露未合并的 route 行与 expert ID，喂 Ergo 自有的 indexed RMSNorm + 加权归约；checkpoint 声明全 routed experts NVFP4 时自动选 TRT-LLM + all-reduce EP，experts 强制 GPU 常驻（host-backed planner 会按 BF16 估大小）。
- 与他栈关系：与 vLLM 侧 #76939 同日对齐，Ergo NVFP4 两引擎都能跑了；但仍是多卡 B300 级别模型，他单卡场景用不上，价值在 NVFP4 MoE 加载路径成熟度。
- 动作：忽略。

### 新 commit 的功能更新

**5. 扩散 Ulysses 流水线 PCIe 波次下限 2→1：4×PRO 6000 上 H3-Image 去噪 −14.0%、Qwen-Image-2.1 −12.1%（2 卡）**
- 链接/状态：[PR #55621](https://github.com/sgl-project/sglang/pull/55621)，12-22 10:32 合并进 main（v1.0.1 发布前合并，是否进 1.0.1 未核）。
- 关键数字：作者 4×RTX PRO 6000（PCIe 5.0、无 NVLink）warm 中位数、5/5 输出逐字节一致：MiniMax-H3-Image 2048×2048/6 步去噪 1,370.5→1,178.6 ms（−14.00%，E2E −12.69%）；Qwen-Image-2.1 2 卡 SP2 1024×1024/40 步去噪 −12.10%（E2E −11.84%）；4 卡 SP4 2048×2048 去噪 −3.96%。显存 +40~92 MB。
- 机制：Ulysses all-to-all 与 attention 重叠的分组门槛 `_MIN_GROUP_WAVES` 此前一刀切 2 波，中等形状在 PCIe 上退回串行 NCCL；本 PR 对确认非 NVLink 的组把下限降到 1 波（PCIe DMA 慢、藏传输比 attention 尾巴更值），未知拓扑/NVML 出错时保守保持 2 波，一票否决防 rank 间不一致死锁。串行 `ncclDevKernel_SendRecv` 288.4→0 ms，P2P 拷贝-计算重叠约 89%。
- 与他栈关系：**本期与他栈最相关的一条**——正是他的 H3/Qwen-Image + PRO 6000 PCIe 形态；但收益只在多卡 Ulysses（SP2/SP4）时出现，单卡部署不触发；Qwen-Image-2.1 1024×1024 SP4 仍 0.68 波、保持串行。
- 动作：若 Modal 上开多卡 Ulysses 跑 H3/Qwen-Image，值得随下次镜像升级带上并同 seed 复测；单卡则忽略。注意它在 main、未确认进 1.0.1，且 1.0.1 有 cu134 门槛，别为它单独升版。

**6. XPress 投机解码合并：DFlash 草稿加 causal refiner，Qwen3-8B 吞吐 +24%~+25%**
- 链接/状态：[PR #46539](https://github.com/sgl-project/sglang/pull/46539)，12-23 06:50 合并进 main，未进正式版。
- 关键数字：作者 Qwen3-8B + XPress 草稿 checkpoint 实测 vs DFlash：并发 1/4/16/32 输出吞吐 +24.6%/+24.8%/+25.4%/+23.9%；GSM8K 接受长度 5.71→7.34（+28.4%），AIME 4.20→5.54（+31.9%）。硬件未在 PR 正文注明。
- 机制：在 DFlash 路径上加 causal refiner 对块内 token 做 Jacobi 精修（Triton kernel，top-C 候选或全词表），草稿进 DFlash CUDA Graph、目标验证不变；限制：仅 CUDA、TP=1、词表/dtype 需兼容、目标 LM head 须 dense，不合规启动即拒。
- 与他栈关系：文本投机解码的新增量，TP=1 限制反而合他单卡形态；但需要专门的 XPress 草稿 checkpoint，目前公开的只有 Qwen3-8B 一档，他的生产模型用不上。
- 动作：记下方向，等草稿 checkpoint 覆盖到他用的模型再试；现在不用动。

**7. SM120 GDN verify 调优：Qwen3.6-35B-A3B-FP8 + NEXTN 投机解码吞吐 +4.74%（PRO 5000 实测）**
- 链接/状态：[PR #57301](https://github.com/sgl-project/sglang/pull/57301)，12-22 20:20 合并进 main，未进正式版。
- 关键数字：作者 RTX PRO 5000（SM120，110 SM）实测 GSM8K 200 题精度不变（0.975），输出吞吐 1,546.09→1,619.43 tok/s（+4.74%）；kernel 微基准 target_verify 1.58×–2.23×；132 个单元测试逐位一致。
- 机制：SM120 此前 GDN `target_verify` 用默认 BV=32 瓦片，248–255 寄存器/线程、occupancy 仅 8 warps/SM；按 batch 改 BV=8/16 后 80 寄存器、24 warps/SM（3× occupancy）且保持精确归约；同时把 radix 前缀缓存的 track 快照与 commit 两遍 SSM 重构融成一遍。
- 与他栈关系：PRO 6000 同为 SM120 家族（188 SM，瓦片选择按 SM120 门控、非 SM 数），Qwen3.6/3.8 系混合 GDN 模型 + MTP 投机解码在他卡上应同向受益，幅度需自测；扩散线不相关。
- 动作：等正式版顺带吃；若近期在 PRO 6000 上跑 Qwen3.6 FP8 + NEXTN，升级后同配置复测吞吐确认。

### 新提出的 issues

**8. 官方开 PRO 6000（SM120）性能优化 tracking issue：P0 含 H3/FLUX.2 基准与 NVFP4 MoE 小 batch 修复**
- 链接/状态：[issue #60660](https://github.com/sgl-project/sglang/issues/60660)，12-23 06:59 新开，open，0 评论 0 反应（刚开，热度未起）。
- 关键数字：无实测数字，是任务清单：P0 含单卡 Qwen4-35B-A3B 与 8 卡 DeepSeek V4.1 Flash 可复现基准、FLUX.2 与 MiniMax-H3 固定 prompt/seed/分辨率基准、小 batch NVFP4 MoE offloaded experts 修复（#60357）、FP4 KV prefill 显存与 NVFP4 MoE 正确性 SM120 回归测试、PCIe 小消息 AllReduce 延迟（CustomAllReduceV2）；P1 含 VSA-H3 稀疏注意力、H3 high/exact preset 对比。
- 机制：把散落的 SM120 PR/issue 收进一个 tracker，按 GPU 变体（显存/PCIe 拓扑）分默认配置，明确要求报告注明卡型、卡数、PCIe 拓扑与双边 commit SHA。
- 与他栈关系：他的主力卡被官方单列优化线，H3 基准与 NVFP4 MoE 修复都直指他的形态；后续 PRO 6000 上的默认参数变化大概率从这里出。
- 动作：收藏跟踪，不用现在做任何事；下次 SGLang 升级前扫一眼 P0 关闭情况。

**9. RFC：注意力后端能力声明化 + FA3 硬件无关化（讨论稿）**
- 链接/状态：[issue #60673](https://github.com/sgl-project/sglang/issues/60673)，12-23 08:46 新开，open，1 评论，自标 Draft for discussion。
- 关键数字：无性能数字；现状举例——投机解码 top-k>1 时 EAGLE 与 NGRAM 对后端的正确性要求不同（allowlist 分别为 flashinfer/fa3/triton/intel_xpu 与 flashinfer/intel_xpu），单一 `supports_tree_attention` 标志表达不了。
- 机制：给所有 in-tree 注意力后端声明能力、OOT 插件同接口注册，SRT 按能力校验而非枚举后端名；FA3 保留公开名、把设备相关部分抽到 kernel contract 后面，编排层硬件无关。
- 与他栈关系：若落地，他在 Modal 上挂自定义注意力后端（如 H3 的 cute-dsl 路径）的接入成本会降；现阶段纯讨论，昨日 H3 cute-dsl 只惠 B200 的门控问题不在此 RFC 范围内明说。
- 动作：忽略，等有 PR 再看。

---
一句话总结：本期最大变量是 SGLang v1.0.1 把 cu134 变成硬门槛、与他 cu130 共存约束正面冲突，升版前必须先定镜像路线；其余增量里只有扩散 Ulysses PCIe 波次下限（多卡 H3/Qwen-Image 去噪 −12%~−14%）和 SM120 两条 kernel 调优与他的 PRO 6000 直接相关，都可等正式版顺带吃。

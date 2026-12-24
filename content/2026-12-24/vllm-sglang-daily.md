# vLLM / SGLang 每日追踪 · 2026-12-24

扫描范围：2026-12-23 10:04–12-24 10:04（北京时间），GitHub Search API 核对。vLLM 合并 PR 98、新 issue 92，入选 7 条；SGLang 合并 PR 116、新 issue 44，入选 7 条。两仓新 issue 里各有一批 CPU kernel 边界检查类批量 bug（未验证输入除零/越界），与 GPU 部署无关，不逐条报。release 页 API 本期被限流，未核到新 release，不当「无新版」断言；已知最新仍是昨日核过的 vLLM v0.35.0 / SGLang v1.0.1。GLM-5.4 本体同日 AI 技术简报与 HF 日报已报（MXFP8 权重 780.27GB，单张 PRO 6000 装不下），本期只报两引擎的 recipe/支持角度。

## vLLM

### 新支持的模型

**1. GLM-5.4 MXFP8 recipe 进 vLLM（Blackwell + MI350X/MI355X；recipe 文档，无引擎代码）**
- 链接/状态：[PR #77221](https://github.com/vllm-project/vllm/pull/77221)，12-23 21:43 北京时间合并进 main，未进正式版（v0.35.0 之后）。
- 关键数字：recipe 面向 Blackwell 与 AMD MI350X/MI355X 的 MXFP8 checkpoint；PR 页正文抽取到的是 Ascend overlay 评论（1M 上下文、PD 分离多机预设），Blackwell 预设的具体卡数/显存未在抽取正文中核到，不编。
- 机制：纯 recipe/YAML 层新增，不改运行时与镜像；引擎对 GLM-5.4 架构的支持在此前已落地，本 PR 补的是「怎么部署」的官方配方。
- 与他栈关系：780GB 级 MXFP8 权重，单卡 PRO 6000/B300 都装不下，多卡 PD 分离才成立；对他 Modal 单卡场景只是信号——GLM-5.4 两引擎同日补齐 recipe（SGLang 见下），生态跟进速度快。
- 动作：忽略；真要试 GLM-5.4 走 API，别为它动镜像。

**2. Lara Mini 原生支持合并（GDN + 滑窗 + NoPE 全局注意力 + 128-expert MoE）**
- 链接/状态：[PR #67978](https://github.com/vllm-project/vllm/pull/67978)，12-23 22:17 合并进 main，未进正式版。
- 关键数字：每层注意力后跟 128-expert MoE + ungated shared expert；含 LoRA 支持与 tiny-model hybrid 测试；TP1/TP2 加载权重逐位一致（作者口径）。参数量/上下文 PR 正文未给，不编。
- 机制：新增 `LaraMiniForCausalLM` 原生实现，三种层型交错（Gated DeltaNet、sliding-window、NoPE global attention——全局层不用 RoPE）；依赖 Transformers ≥5.24.0 的 `lara_mini` 注册，不走 trust_remote_code；GDN fused in_proj 拆成 Qwen3.5 的 checkpoint 命名复用映射。
- 与他栈关系：纯文本混合架构，又一个「GDN+MoE 混合层型原生可跑」的样本；不碰 H3/Qwen-Image 扩散线，PRO 6000/B300 未实测。
- 动作：忽略，等正式版。

### 新 commit 的功能更新

**3. Mistral5 SM103（GB300/B300 家族）三件套：融合 AR+RMSNorm 省 0.8–2.4 ms/step**
- 链接/状态：[PR #76066](https://github.com/vllm-project/vllm/pull/76066)，12-24 03:07 合并进 main，未进正式版。
- 关键数字：作者 GB300（SM103，torch 2.14.0+cu132）实测——routed-expert TP AllReduce+RMSNorm 融合 3.1–4.5×/call，72–92 层 MoE 合计省 0.8–2.4 ms/step，跨 rank 零分歧、max_abs_diff ≤1–2 BF16 ULP；GDP MTP verify glue 1.1–2.3×，省 0.7–0.9 ms/step，14/14 配置逐位一致；SM103 Triton 调参大 prefill 最高 1.53×，decode 零回退（尺寸门控）。
- 机制：全部收在 `vllm/models/mistral/mistral5/nvidia/` 内：TP>1 且开 allreduce_rms_fusion 时走 FlashInfer 融合核；verify 的 window slots 按 KV 组缓存 + SPLIT_KV 布局免逐层拷贝；clamped_relu2/wide_residual_rms_norm 按 SM103 与元素数门控换 launch 参数，非 SM103 与 decode 形状保持原样。
- 与他栈关系：SM103 是 B300/GB300 家族，他 B300 上跑 Mistral5 系且 TP>1 才吃满第一项；单卡只吃 Triton 调参那部分。注意实测栈是 cu132，与他 cu130 约束的交叉要等镜像线确认。扩散线无关。
- 动作：等正式版顺带吃；若近期在 B300 多卡试 Mistral5，值得确认镜像含此 PR 再测。

**4. Inkling2 SM12x expert GEMM 走原生 MXFP8（PRO 6000 的 MoE 量化路径补齐）**
- 链接/状态：[PR #70465](https://github.com/vllm-project/vllm/pull/70465)，12-24 08:20 合并进 main，未进正式版。
- 关键数字：PR 页抽取正文未含性能表（只有 commit 说明），加速倍数未核到，不编；可核的是实现口径——tile 32 用 32-row subtile、更大 tile 用 64-row subtile，小 tile 与 batch-invariant 模式保持 BF16 路径。
- 机制：SM12x 此前 Inkling2 expert GEMM 走 BF16/dequant 路径，本 PR 让 planner 选中的 SM12x 实现直接吃原生 MXFP8 MMA，MXFP8 归约在 batch 变化时保持同一算术路径（六个 planner tile 前缀逐位一致的测试随 PR）。
- 与他栈关系：直接对着 PRO 6000（SM120）的 MXFP8 MoE——昨天 SGLang 侧是 SM120 HPC-Ops（见下），今天 vLLM 侧补 Inkling2，两引擎都在给 SM120 补原生低精度 MoE 核，说明这条硬件线的软件支持在加速成熟。只惠及 Inkling2 这一个模型。
- 动作：忽略，等正式版；跑 Inkling2 时再看。

**5. CuTe-DSL MXFP8 linear 小 M（≤8）改走 FlashInfer low-latency GEMM**
- 链接/状态：[PR #73431](https://github.com/vllm-project/vllm/pull/73431)，12-24 07:43 合并进 main，未进正式版。
- 关键数字：门槛 M≤8、K≥2048、K%128==0、A 连续，且 FlashInfer autotuner 有该形状条目才走 low-latency 后端；无调优条目时该后端在多数形状反而更慢，所以 PR 同步在 autotune 阶段补调 1/2/4/8 四个 bucket。端到端收益 PR 未给数字。
- 机制：`mm_mxfp8` op 内按 per-call/per-graph 的具体 M 分发，命中缓存（进程内调优、autotune cache 文件、managed store）才切换，其余走原 cute-dsl；关 autotune 或把 mxfp8_gemm 放进跳过名单则不启用。
- 与他栈关系：decode 小 batch 的 MXFP8 linear 通用优化，PRO 6000/B300 跑 MXFP8 文本模型时零配置生效（前提是 autotune 开着且调过小 M）；扩散线不走这条。
- 动作：等正式版；注意它依赖 autotune 缓存，冷启动首请求可能先付调优成本。

### 新提出的 issues

**6. DeepSeek-V4.1-Flash 在 8×RTX 6000D（SM120）静默挂死：约每天一次，v0.34→v0.35 未修（已关闭，原因未公开）**
- 链接/状态：[issue #77140](https://github.com/vllm-project/vllm/issues/77140)，12-23 16:24 新开，4 评论，Search API 显示已 closed——关闭原因与修复落点未核到，不能断言已修。
- 关键数字：报告者实测 TP8/EP8、1M 上下文、DSpark k=5：挂死时 8 卡全 100% util 但仅约 97W（正常 245–300W），无 Xid，worker 全部回到 RPC 等待，引擎约 5 分钟 RPC 超时后自杀、重启恢复共 8–9 分钟中断；v0.34+FlashInfer 0.7.3 六天挂 11 次，升 v0.35+0.7.6 后 15.6 小时复发。已排除 CUDA Graph（eager 仍挂）、PDL、量化核、spec decode 单独因素；11/11 次挂死前都有新请求 prefill 加入在飞 decode。
- 机制：疑似 GPU 常驻 spin kernel（collective 或 sparse-attention indexer/top-k 路径），host 侧已返回所以 Python 栈全闲；SM120 上 cuda-gdb attach 损坏，报告者拿不到常驻 kernel 名，根因未定位。
- 与他栈关系：他的 PRO 6000 就是 SM120，但这是 8 卡 PCIe 无 NVLink + TP8/EP8 + 403K 长上下文的组合，他单卡 Modal 场景不触发；价值在提醒 SM120 多卡长上下文这条线的成熟度，以及「100% util + 低功耗 = spin」的判读法。
- 动作：单卡忽略；若以后在 Modal 开多卡 SM120 跑 DeepSeek 系长上下文，先看这个 issue 的后续结论再上。

**7. GLM-5.4 DFlash2/DSpark 投机解码支持请求（expanded-loop 辅助隐状态）**
- 链接/状态：[issue #77269](https://github.com/vllm-project/vllm/issues/77269)，12-24 00:16 新开，open，0 评论。
- 关键数字：无实测数字，是功能请求——要求为 GLM-5.4 的 looped 架构暴露 expanded-loop auxiliary hidden states 供 DFlash2/DSpark 草稿使用。
- 机制：投机解码草稿需要目标模型中间层隐状态，GLM-5.4 的循环层展开后辅助状态怎么取目前引擎没暴露，属接口缺口而非 bug。
- 与他栈关系：与第 1 条同源——GLM-5.4 本体 recipe 先到，投机解码生态还没跟上；他单卡装不下本体，此条纯生态信号。
- 动作：忽略。

## SGLang

### 新支持的模型

**1. GLM-5.4 cookbook 上线：81 个 recipe / 11 种硬件，B300/GB300/B200 占 57 个（MXFP8 + NVFP4）**
- 链接/状态：[PR #60943](https://github.com/sgl-project/sglang/pull/60943)，12-23 21:32 合并进 main（文档/cookbook，无引擎代码）；不在 v1.0.1 内。
- 关键数字：81 recipe 中 58 个标 Verified（含 45 个 NVIDIA）、23 个 Not Verified；CLI 导出 28 条单机 `sglang serve` 命令，其中 12 条 NVFP4；37 张 NVIDIA benchmark 卡含 17 个 NVFP4 实测（pre-release 构建口径）。checkpoint 映射：MXFP8=`zai-org/GLM-5.4`、Block-128 FP8=`zai-org/GLM-5.4-FP8`、NVFP4=`RadixArk/GLM-5.4-NVFP4`；B300 上 MXFP8 的 PD 分离走 NIXL、NVFP4 走 Mooncake。
- 机制：cookbook 选择器 + Playground + CLI 导出三处同步生成，本地 CPU 校验覆盖 81 个选择/148 条 Deployment/130 条 Playground 命令；本次验证没有真跑硬件负载，Verified 标记来自此前各 recipe 的文档化实测。
- 与他栈关系：与 vLLM 第 1 条同日对齐，GLM-5.4 两引擎 recipe 都齐了；但权重 780GB 级，PRO 6000 单卡装不下、B300 单卡也装不下，recipe 全是多卡/PD 形态。NVFP4 版显存若压到单卡可及范围才与他有关，本 PR 未给 NVFP4 总显存数字。
- 动作：忽略；记下 NVFP4 checkpoint 名 `RadixArk/GLM-5.4-NVFP4`，等有人报单卡显存再评估。

### 新 commit 的功能更新

**2. SM120 MoE 新后端 HPC-Ops：W8A8/W4A8 全覆盖，4×PRO 5000 实测比 auto 快 5.2–9.4%**
- 链接/状态：[PR #57991](https://github.com/sgl-project/sglang/pull/57991)，12-23 10:45 合并进 main，未进正式版（v1.0.1 之后合并）；opt-in，需 `--moe-runner-backend hpc_ops`，默认选择不变。
- 关键数字：作者 4×RTX PRO 5000（SM120，PCIe）实测，官方 `lmsysorg/sglang:v1.0.0-cu130` 镜像 + 本 patch——DeepSeek-V4-Flash（MXFP4 experts）TP4 比 auto（flashinfer_mxfp4）快 5.8–9.4%（8k/1k）、比 marlin 快 6.5–14.4%；Qwen3.8-Flash-Next-FP8（128-block FP8）TP4+EP4 比 auto（triton）快 6.7–8.7%、比 deep_gemm 快 7.1–12.8%；单 MoE 层 1–8192 tokens 全档最快（次快后端耗时 1.06–1.77×）；GSM8K 与其他后端在噪声内一致。main 上以 cu134 nightly 复测，吞吐与 cu130 版基本持平。
- 机制：把原 Hopper FP8 的 hpc_ops 后端扩到 SM120，走 HPC-Ops `fuse_moe_mxfp8`：激活量化到 MXFP8（per-32 UE8M0），gate/up 行 16 交织、scale swizzle 成 layout_128x4；128-block FP8 的 block scale 向上取 2 的幂并重量化（与 DeepGEMM 在 SM120 的变换相同）；覆盖 128-block FP8、MXFP8、DeepSeek-V4 FP4 experts、Mxfp4MoEMethod 四种格式，不支持的形状加载期直接报错不回退。Dockerfile 同步把 HPC-Ops pin 升到含 SM120 的版本并构建 SM_ARCH=90,120 双架构 wheel——不升 pin 官方镜像在 SM120 跑不了这个后端。
- 与他栈关系：**本期对他 PRO 6000 文本线最实在的一条**——SM120 上 MoE 量化后端此前是 triton/marlin/deep_gemm 拼凑，现在多一个全档最快的 opt-in 选项，且作者在 cu130 镜像上实测过（不撞他 cu130 约束；但正式版镜像是否带新 HPC-Ops pin 要看下个 release）。扩散线无关，H3/Qwen-Image 不走 MoE runner。
- 动作：下次换 SGLang 镜像时确认含此 PR + 新 HPC-Ops pin，在 PRO 6000 上对他实际跑的 MoE 模型 A/B `--moe-runner-backend hpc_ops` vs auto，GSM8K 或同 seed 输出对齐后再切默认；现在不用单独动。

**3. 扩散 SM120：cublasLt linear+GELU 融合 epilogue 解禁大 token 流（FFN 上投影 1.04–1.24×）**
- 链接/状态：[PR #60905](https://github.com/sgl-project/sglang/pull/60905)，12-24 09:10 合并进 main，未进正式版。
- 关键数字：作者单卡 RTX PRO 6000（SM120，torch 2.15.0+cu134）实测——M≥2048 且 M×N≥25M 时融合 epilogue 快 1.04–1.24×（Qwen-Image/FLUX 形状 4096×3072×12288 为 1.12×，Wan2.2-14B 1.08×，LTX-2 1.11×）；LTX-2 768×512×121f/40 步端到端 −1.886%（48.11→47.20s，8/8 更快）；融合版 RMS 误差是未融合的 0.535×（FP32 累加器单次舍入）。小 M（≤1024，文本流）在旧 cu130 上融合反而 0.80–0.93×，保持禁用。
- 机制：此前 `_vendor_gelu_epilogue_is_slow()` 对 SM≥12 一刀切禁用 `torch._addmm_activation(use_gelu=True)`，依据只是单个小形状；本 PR 改成形状门控——中间结果 ≥50MB 溢出 L2 时省掉 GDDR7 往返才划算。LoRA/量化守卫与 `quality="exact"` 卸载逻辑不变，SM100 以下分发不变。
- 与他栈关系：惠及 PRO 6000 上所有走 GELU FFN 的扩散 DiT（Qwen-Image、Wan、FLUX、LTX-2 等），零配置；但作者实测栈是 cu134，他 cu130 镜像上大形状是否同样收益 PR 只说跨 cu130/cu134 都 profile 过边界、小 M 的慢是 cu130 现象——大形状在 cu130 的确切倍数未单列。H3 的 FFN 是否走这条 GELU 路径 PR 未点名，不当 H3 收益报。
- 动作：随下次镜像升级带上，同 seed 复测 Qwen-Image 一张图确认无回退即可；不值得为它单独升版，更不值得为它切 cu134。

**4. Qwen-Image-2.1 gated residual+LayerNorm 全融合：每步少 64 次 launch、省 8.32 GiB HBM 流量（端到端 −0.17%~−0.52%）**
- 链接/状态：[PR #60900](https://github.com/sgl-project/sglang/pull/60900)，12-23 23:19 合并进 main，未进正式版；零 flag、bit-exact。
- 关键数字：作者单卡 RTX PRO 6000（cu134，BCG 开）ABBA 实测——Qwen-Image-2.1-Turbo 2048×2048/8 步端到端 −0.520%（8.510→8.465s），Qwen-Image-2.1 1024×1024/40 步 −0.172%（15.248→15.221s），12/12 更快且 PNG 逐字节一致；2048×2048 每步目标算子 129→65 次 launch、27.06→21.64 ms。
- 机制：把 32 个块内 + 31 个块边界 + 1 个 final 的 residual_gate_add+LayerNorm 全部融进 flux2_gated_resnorm 核（新增 ScaleOnlyKernel<4096>），顺带 BCG capture 期间暂停 Python cyclic GC 防析构卸载 Triton/CUDA 模块毁掉 graph capture；有 forward hook/Cache-DiT/offload hook/TP 双卡/torch.compile 时自动关跨块延迟，首次调用 torch.equal 校验不过自动回退 eager。
- 与他栈关系：正是他的 Qwen-Image-2.1 + PRO 6000 形态，收益小但零风险设计（bit-exact + 自动回退）；cu134 实测，cu130 上核本身是 JIT 编译的 CUDA 扩展，理论可跑但未实测。BCG capture 暂停 GC 那半对所有扩散模型的 graph capture 可靠性都 relevant。
- 动作：随镜像升级顺带吃，不单独行动；若他现在 BCG capture 偶发失败，这条是候选修复。

**5. MiniMax-H3 音频 VAE 重采样 3.08× + 双卡 decode tile 再平衡（DecodingStage −5.22% 双卡 / −1.72% 单卡）**
- 链接/状态：[PR #60907](https://github.com/sgl-project/sglang/pull/60907)，12-24 09:10 合并进 main，未进正式版；零新 flag。
- 关键数字：作者 2×H200（SM90，cu134）实测 H3 FL2VA 1344×768/124 帧——音频 VAE decode 101.85→33.09 ms（3.08×），FP64-oracle RMS 误差反而更低（0.9874×），`quality="exact"` 逐位一致；双卡 DecodingStage −5.22%（−121 ms，12/12 更快），Rank0 AllGather 等待 231.54→31.13 ms（−86.6%）；单卡 DecodingStage −1.72%（−70 ms）。视频帧 PSNR=inf（像素逐位一致）。
- 机制：两处——127 层 FP32 确定性音频 VAE 的 depthwise 12-tap 上/下采样此前走 cuDNN 通用路径（约 102 ms），换成 FP64 累加的融合 Triton 核单 pass 完成 replicate clamp+重采样+裁剪，weight_norm 参数加载期折叠；双卡 tile 计划此前每窗固定让 Rank0 多分 1 tile 给 Rank1（音频早在第 0 窗就解完，后面 6 窗纯制造不平衡），改成按 world size/时长/快慢音频缩放的 overlap 预算。
- 与他栈关系：H3 是他的主力模型，单卡那 −1.72% DecodingStage（约 −70 ms/条）直接可吃，且 exact 档逐位一致不伤画质；双卡收益要 Ulysses/多卡 decode 才有。实测在 H200/cu134，PRO 6000/cu130 未实测，Triton 核本身跨架构但倍数别照搬。Pika Flex 的 6 步调度在 DiT 侧，本 PR 改的是 VAE decode 侧，不冲突。
- 动作：值得随下次 SGLang 镜像升级带上并同 seed 复测一条 H3；不单独为它切 cu134——等镜像线决策时把这条算进收益侧。

**6. MiniMax-H3 SM100 attention 去冗余拷贝：1×B200 端到端 −1.05%，2×B200 显存 −568 MiB/卡**
- 链接/状态：[PR #60899](https://github.com/sgl-project/sglang/pull/60899)，12-23 23:16 合并进 main，未进正式版；零新 flag。
- 关键数字：作者 B200（SM100）实测 H3 FL2VA 1344×768/124 帧/49 步 BF16——1 卡端到端 134.43→133.12s（−1.05%，6/6 更快，MP4 逐字节一致），2 卡 Ulysses −0.31% 且峰值显存 87.2→86.6 GiB；消除的拷贝：strided Q/K/V 三趟 dense copy 约 1.21s/条、输出 DtoD copy 约 0.46s/条；CuTe-DSL workspace 128 MiB→0。
- 机制：QK-Norm+RoPE 改成 out-of-place 单核直接读 strided QKV 写 dense NHD（顺带把 bf16x2 PTX 向量化从 SM103/SM120 扩到 SM100），attention 后端加 zero-copy `forward_into` 写回输出缓冲，跳过尾部 padding 的死 SDPA。
- 与他栈关系：B200 是 SM100、他 B300 是 SM103、PRO 6000 是 SM120——packed PTX 那部分 SM103/SM120 此前已有，本 PR 新补的是 SM100；zero-copy forward_into 与去拷贝部分跨架构，但作者只在 B200 实测，他两张卡的实际收益未核。峰值显存 109.6 GiB（1 卡 BF16）这个数本身有用：印证 H3 BF16 单卡要 B200/B300 级显存，PRO 6000 96GB 仍需量化/offload 路线，与他 Pika INT8 的选择一致。
- 动作：随镜像升级顺带吃；别指望它改变 PRO 6000 上 H3 的显存结论。

### 新提出的 issues

**7. MiniMax-H3 不开 convrot_int8 时 warmup 崩：AdaLN cache 原地写 inference tensor（layerwise offload 组合）**
- 链接/状态：[issue #60795](https://github.com/sgl-project/sglang/issues/60795)，12-23 13:26 新开，open，1 评论。
- 关键数字：报告者 4×A100 40G、TP4、main@511e5c9（12-23）、`--performance-mode memory` + text_encoder layerwise offload——不开 `--quantization convrot_int8` 时 warmup 请求（1344×768×124f）直接 RuntimeError 启动中止；加上 convrot_int8 就正常，量化路径把 bug 掩盖了。
- 机制：崩在 `minimax_h3_adaln_cache.py` 的 `plan_timesteps[slot, :n] = timesteps`——plan_timesteps 是 inference mode 下创建的 tensor，warmup 时在 InferenceMode 外原地写被 PyTorch 拒绝；属 AdaLN plan cache 与 offload/量化路径的初始化模式不一致。
- 与他栈关系：他 H3 走 Pika Flex INT8 路线，恰好是「量化掩盖 bug」的那一侧，暂时不触发；但若哪天在 SGLang 上试 H3 BF16 base（Pika recipe 全 BF16 的现状）+ layerwise offload，这个崩法就是现成的。A100/TP4 与他 PRO 6000 单卡形态不同，是否同触发未核。
- 动作：记下即可；试 BF16 H3 + offload 前先查这个 issue 是否已修，或预置 convrot_int8 绕过。另：同窗口 [issue #61040](https://github.com/sgl-project/sglang/issues/61040)（12-24 09:24，open，0 评论）报 v1.0.1 给 Qwen3.8-Flash-Next 自动选错 reasoning parser——若他升 1.0.1 跑这个模型需手动指定 parser，一句带过。

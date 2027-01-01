# vLLM / SGLang 每日追踪 · 2027-01-01

扫描范围：2026-12-31 10:04–2027-01-01 10:04（北京时间）。vLLM 合并 PR 60 个、新 issue 38 个，入选 8 条；SGLang 合并 PR 195 个、新 issue 22 个，入选 9 条。两仓无新 release（vLLM 仍 v0.36.0，SGLang 仍 v1.0.1），以下合并项都在 main、未进正式版；cu130 / cu134 约束本期无变化。今天的主线很清楚：SGLang 把昨天报的 Qwen4 NVFP4 PLE 加载崩溃修了、把 diffusion 的 SM103/B300 门禁补齐；vLLM 本期以 KV Offload 合并潮为主，新模型架构为零。

## vLLM

### 新支持的模型

- 本期没有新模型架构合入。最接近的是 **HY4 / HY4.1 Flash 开启 iHC 序列并行**：[PR #78947](https://github.com/vllm-project/vllm/pull/78947)，2026-12-31 17:48 北京时间合并。关键数字（作者实测，Hy4.1-flash-INT4、4× SM120 TP4+EP、50K prefill）：总吞吐 8,421 → 11,095 tok/s（+31.75%），平均 TTFT −24.68%，KV cache 容量 +1.88%。机制：复用 HY4 已有的 iHC SP 机制（`VLLM_RESIDUAL_SP_MIN_TOKENS` 默认 1024），覆盖 Sandwich Norm、Attention、Latent MoE、FlashEngram 四条路径。关系：SM120 就是你的 PRO 6000 同架构，但这是 4 卡 TP+EP 的 prefill 收益，你单卡跑 Qwen4 用不上；价值在证明残差序列并行在 SM120 上收益真实。动作：忽略，等正式版。

### 新 commit 的功能更新

- **DeepSeek-V4.1 专用 decode 与自适应验证（AV）可同开**：[PR #77326](https://github.com/vllm-project/vllm/pull/77326)，2026-12-31 16:09 合并。关键数字（作者实测，4× B300、Spec-Bench）：并发 8/16/32/64 输出吞吐 +2.5%/+2.9%/+5.4%/+4.5%，并发 1 时 −1.1%；GSM8K 两边同为 0.898。机制：此前 `latency_specialized` decode 与 AV 互斥、同时设置直接拒绝启动；本 PR 让 Markov sampler 写出 AV 需要的 draft 置信度，并把 AV 的注意力元数据构建改成图回放。关系：4× B300 多卡场景与你单卡不同，但「按置信度动态决定验证几个 draft」正是投机解码在高并发下不亏的关键，和你 Qwen4 DSpine2/DFlash 路线同族。动作：记入投机解码清单，等正式版；注意作者明说本 PR 的 CI 不跑两选项同开的组合。
- **Triton GDN prefill 大批量崩溃修复**：[PR #78248](https://github.com/vllm-project/vllm/pull/78248)，2026-12-31 17:59 合并。关键数字：序列数 × value heads 达到 65536 时 main 在 warmup 直接 `Triton Error [CUDA]: invalid argument`，修复后正常；kernel 计时与 main 差在 1% 内（作者实测）。机制：`chunk_gated_delta_rule_fwd_h` 的 int32 偏移溢出，改 int64 偏移。关系：GDN 是 Qwen3.5/Qwen4 混合注意力的线性层，你若在 vLLM 路线大并发跑 Qwen 系，warmup 崩溃先怀疑这条。动作：升级到含此 PR 的版本即自动获得，无需改配置。
- **FP8 量化不再误伤 `modules_to_not_convert` 内的层**：[PR #70395](https://github.com/vllm-project/vllm/pull/70395)，2026-12-31 20:30 合并。关键数字：PR 未给性能数字，是正确性修复。机制：此前 `Fp8Config.is_ignored` 只做精确匹配，列在 `modules_to_not_convert` 里的模块（如视觉塔）内部层仍被 FP8 量化；现在按前缀匹配跳过，与 transformers 语义对齐。关系：你试 FP8 checkpoint 且模型带视觉塔/音频塔时，这类静默误量化会掉精度还查不出原因。动作：等正式版；在此之前用 FP8 多模态权重先核对被量化层清单。
- **Rubin（SM107）FlashInfer all-reduce 上限补齐**：[PR #79186](https://github.com/vllm-project/vllm/pull/79186)，2026-12-31 14:22 合并。关键数字（作者实测，Kimi-K3.1-Pro、8× Vera Rubin TP8+DSpark）：并发 32–96 输出吞吐 +5.0%～+6.0%，代价是每卡 KV cache 少 0.5 GiB。机制：给 SM107 补 all-reduce 尺寸上限表，此前 8 卡时上限只有 2 MB、约 30 个并发就被迫切回慢路径。关系：Rubin 还不是你的卡，但说明 vLLM 的多卡通信调优已按 SM 代际逐个补表，B300（SM103）同类表格值得在冒烟时核一遍。动作：忽略，仅作背景。

### 新提出的 issues

- **GLM-5.4 MTP 丢 MXFP8 量化配置、draft 校验失败**：[issue #79367](https://github.com/vllm-project/vllm/issues/79367)，2026-12-31 19:48 开，open，1 评论。关键数字：配置阶段即失败、未进 GPU 执行，无性能数字。机制：`--hf-overrides` 里的 MXFP8 `quantization_config` 没传到 MTP draft 侧。关系：昨天刚报 GLM-5.4 原生支持合入（#77220），今天 MTP 路径就爆配置传递 bug——新合入模型的投机解码路径仍不稳。动作：真要试 GLM-5.4 先避开 MTP，等 issue 关闭。
- **MiniMax-M3.1-Flash + Marlin MoE 在 Hopper 上报错**：[issue #79397](https://github.com/vllm-project/vllm/issues/79397)，2026-12-31 21:10 开，open，1 评论。关键数字：8× H100 环境，`--moe-backend marlin` 直接报「does not support per-token NVFP4 activation」。机制：Marlin 后端不支持 per-token NVFP4 激活，但启动前没做能力校验、报错不指路。关系：你的卡是 Blackwell、NVFP4 走原生路径，不受此限；但选 MoE backend 前先确认激活量化格式支持，报错信息不会帮你。动作：忽略，记下 backend 能力矩阵要自己核。
- **DGX Spark 上 Linux 内存压缩让 prefill 慢约 50%**：[issue #79460](https://github.com/vllm-project/vllm/issues/79460)，2027-01-01 06:07 开，open，0 评论。关键数字（报告者实测，GB10）：4K 请求 816ms → 压缩期间约 1,250ms，32K 请求 6.8s → 最高 10.4s；锁内存 + `vm.compact_unevictable_allowed=0` 后恢复到 819ms/6.75s。机制：统一内存架构下 Linux 内存压缩与 GPU prefill 抢内存带宽。关系：你的 Modal 是独显 B300/PRO 6000，不受影响；但若以后碰 GB10/Spark 类统一内存机器，这是现成的排查清单。动作：忽略。

## SGLang

### 新支持的模型

- **Qwen4-35B-A3B packed NVFP4 PLE 正式支持，昨天报的加载崩溃已修**：[PR #63253](https://github.com/sgl-project/sglang/pull/63253)，2026-12-31 18:15 合并，关闭 issue #62712。关键数字（作者实测，H100 PCIe、CUDA 13.0）：融合 Triton NVFP4 embedding lookup 相对 eager PyTorch，PLE decode 202.0µs → 39.9µs（5.06×）、PLE prefill 4.38×、`embed_tokens` prefill 26.36×，且与参考反量化逐位一致。机制：此前 `nvidia/Qwen4-35B-A3B-FP4-Local` 这类 ModelOpt 混合精度 checkpoint 的 PLE `ngram_embedding` 是 packed NVFP4 格式，加载器只拷 `.weight` 不拷 scale、形状对不上直接崩；本 PR 补齐 weight+scale 分片加载、pinned host offload，并把 embedding 解码换成融合 Triton kernel。关系：直接对口你的 Qwen4 + PRO 6000/B300 路线——SGLang 现在能吃 FP4-Local 的 PLE 表了，但验证只在 H100 上做过，SM120/SM103 未测。动作：列入下次 SGLang 升级的冒烟项，先静态预检再决定试不试，不为它单独换镜像。
- **MAGI-2 非专家 LoRA 支持**：[PR #63132](https://github.com/sgl-project/sglang/pull/63132)，2027-01-01 01:28 合并。关键数字：PR 未给性能数字；覆盖 MAGI-2 Base（482B）与 Preview/Refiner，明确拒绝 MoE expert/router 目标。机制：新增 `Magi2ModalityLinearWithLoRA`，支持 merged/dynamic、多 LoRA 叠加、2D PEFT 与 3D per-modality 两种格式，FP8/NPU 量化层强制 dynamic。关系：MAGI-2 仍是非商用、单卡约 21 分钟/条的静态预检候选，LoRA 支持不改变这个判断。动作：忽略，维持不下载权重。

### 新 commit 的功能更新

- **diffusion 的 SM103/B300 门禁补齐**：[PR #60613](https://github.com/sgl-project/sglang/pull/60613)，2026-12-31 22:33 合并。关键数字：作者在真 B300 SXM6（SM103、CUDA 13.4、PyTorch 2.15+cu134）上验证，相关单测 34+26 个通过；无端到端速度数字。机制：四处只认 `(10,0)`/「NVIDIA B200」的硬编码改为同时认 `(10,3)`/B300——SubBlock 稀疏注意力（此前 B300 直接抛 RuntimeError）、SANA-WM 融合 GLU、FP32 VAE 的 direct GPU mmap 加载（含 MiniMaxH3VideoVAE）、HiDream-O1 快路径。关系：这是你 B300 跑 H3/Qwen-Image 时最实在的一条：此前 B300 上 H3 VAE 走不到 mmap 快加载、稀疏注意力直接报错。动作：升级到含此 PR 的 main/正式版后，B300 上复测 H3 冷启动与注意力后端日志。
- **H3 图像编码与下一请求重叠 + prepared Sage 扩展**：[PR #63073](https://github.com/sgl-project/sglang/pull/63073)（2026-12-31 11:52 合并）与 [PR #62857](https://github.com/sgl-project/sglang/pull/62857)（2026-12-31 17:50 合并）。关键数字（作者实测，1× H200、2048×2048、并发 2）：H3-Image 吞吐 0.3414 → 0.3560 图/s（+4.27%，160/160 输出逐字节一致）；Sage 侧无速度数字，Ulysses 放宽到 2/4/8、新增 `dense_compute_mode="cake"`。机制：前者把 RGB 打包留在 CUDA 上、编码与下一请求重叠；后者把 prepared QKV 路径扩到多卡与 dense 步全块 CAKE（需 `sage_fp8` + `quantize_before_a2a`，PCIe/RDMA 还需 FlashInfer #9705）。关系：H200 数字不能直接搬到 PRO 6000/B300，但编码重叠是无 flag 的免费收益；Sage 多卡对你单卡无感。动作：等正式版顺带获得，升级后同 seed 核对输出一致性。
- **diffusion 运行时显存自适应 + OOM 降级重试**：[PR #63264](https://github.com/sgl-project/sglang/pull/63264)（2026-12-31 15:28 合并）与 [PR #63265](https://github.com/sgl-project/sglang/pull/63265)（2026-12-31 20:07 合并）。关键数字：无 GPU 实测数字，CPU 单测 688+456 个通过；OOM 后每请求最多降级重试 2 次。机制：运行时 governor 按实时空闲显存调整组件 residency、OOM 时降档重试、空闲后回滚；启动期 auto-residency 编排与两点探针已合入但开关未翻（默认行为不变，等 P8）。关系：对你 Modal 上 H3/Qwen-Image 的价值在「显存估算不准时不直接死」——但 GPU E2E 验证还 pending，默认也未开。动作：先观察，等 P8 翻开关 + GPU 验证落地再考虑开 `--performance-mode auto`。
- **SM103 融合 NVFP4 SwiGLU GEMM 减尾波**：[PR #61747](https://github.com/sgl-project/sglang/pull/61747)，2027-01-01 04:04 合并。关键数字（作者实测，GB300、CUDA graph 回放）：86 组测量中位延迟降幅 2.43%–28.84%，典型 M=384 时降 16%–28%，逐字节一致。机制：按 SM103 的 SM 数选 tile/cluster 形状，避免最后一波只有零星 CTA 的浪费。关系：这是 diffusion 侧 NVFP4 FC1 kernel，B300 跑 NVFP4 扩散模型时直接受益；PRO 6000（SM120）不在范围内。动作：等正式版，无需改配置。

### 新提出的 issues

- **Qwen4-35B-A3B 多分支 NGRAM 投机解码请求**：[issue #63694](https://github.com/sgl-project/sglang/issues/63694)，2027-01-01 02:33 开，open，0 评论。关键数字：无性能数字，是功能请求。机制：当前 Qwen4 实现在 `_prepare_ple_batch` 明确拒绝 NGRAM、投机解码限 top-k 1；多分支验证时 PLE 的 N-gram 上下文必须按祖先路径构建，连续滑窗会串分支。关系：NGRAM 不需要 draft 模型、对代码编辑/RAG 类重复文本友好，是你 Qwen4 路线除 DSpine2 外的另一条投机解码候选，但目前只是 issue。动作：盯住，等有 PR 再评估。
- **diffusion 8 卡首请求 VAE decode 慢 7.21×**：[issue #63414](https://github.com/sgl-project/sglang/issues/63414)，2026-12-31 10:47 开，open，0 评论。关键数字（报告者实测，Wan2.2-T2V-A14B、旧版 v0.5.22）：首请求 DecodingStage 4 卡 686.8ms → 8 卡 4,948.2ms，第二请求恢复到 681.4ms。机制：疑似 8 卡 VAE 并行冷启动/编译未预热，denoising 本身扩展正常。关系：你单卡为主不受影响；但「首请求慢」在 Modal 冷启动场景要分清是权重加载还是这类 stage 冷惩罚。动作：忽略，记下排查方向。
- **fp16 模型 + bf16 KV cache 静默出乱码**：[issue #63447](https://github.com/sgl-project/sglang/issues/63447)，2026-12-31 12:35 开，open，0 评论。关键数字（报告者实测，A100、v1.0.1-cu130 镜像）：GSM8K-200 准确率 0.965 → 0.020，启动无任何警告。机制：FlashInfer 注意力里 fp16 Q 配 bf16 KV 类型不一致，`configure_kv_cache_dtype` 不做校验。关系：你部署时若手写 `--dtype` 与 `--kv-cache-dtype` 组合，类型不一致就是这种静默乱码；用 `auto` 让 KV 跟随模型 dtype 最安全。动作：检查你的启动脚本有没有写死不一致的 dtype 组合。

## 一句话结论

本期最值得记的三件：SGLang 修好了 Qwen4 FP4-Local 的 NVFP4 PLE 加载（#63253，你的 Qwen4 路线少一个拦路虎，但只在 H100 验证过）；diffusion 的 SM103/B300 门禁补齐（#60613，含 H3 VAE 的 mmap 快加载）；vLLM 无新模型、GLM-5.4 的 MTP 路径刚合入就爆配置 bug（#79367），新模型先避开投机解码。两仓无新正式版，cu130/cu134 约束不变，无需升级任何镜像，等下一正式版打包带入即可。

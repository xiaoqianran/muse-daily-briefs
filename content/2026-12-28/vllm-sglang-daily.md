# vLLM / SGLang 每日追踪 · 2026-12-28

扫描范围：2026-12-27 10:04–12-28 10:04（北京时间），GitHub Search API 核对。vLLM 合并 PR 14 / 新 issue 29；SGLang 合并 PR 82 / 新 issue 26。两仓无新 release（vLLM v0.36.0、SGLang v1.0.1 仍为最新）。本期入选 vLLM 7 条、SGLang 9 条（多条同簇合并讲述）。一句话总览：vLLM 是周末小批量、以并行组重构和量化修复为主；SGLang 一次合入大量积压 PR，其中 MiniMax-H3 / Qwen-Image 扩散在 Blackwell（SM100/SM103/SM120）上的优化成簇，与你的栈直接相关——但全部在 main、未进 v1.0.1，要用需跟 main 或等下个 release，且实测环境多为 PyTorch 2.15+cu134，不改变「cu130 是唯一完整 pip 集」的约束。

## vLLM

### 新支持的模型
本期无新模型架构合并。仅一处已支持模型的救活：

- **Dots3 NOTE 修复**：[PR #78311](https://github.com/vllm-project/vllm/pull/78311)，2026-12-28 05:02 北京时间合并。①数字：此前任何并行设置下首个 forward 必崩（`use_residual_sequence_parallel` 属性缺失），修复后作者验证生成 8 tokens。②机制：`Dots3NoteModel` 继承 DeepSeek-V3.2 的 forward 却不走父类构造，补设该属性为 False；无 CI 覆盖 Dots3 forward 才漏了这么久。③与你栈：无关模型。④动作：忽略。

### 新 commit 的功能更新

- **并行组（parallelism groups）：每层可单独设 TP/PCP/DCP**：[PR #71466](https://github.com/vllm-project/vllm/pull/71466)，12-28 06:03 合并，114 条评论的大 PR。①数字（作者口径）：GLM-5.3 在 TP4（ShardQ 开）与 TP4+DCP4 下吞吐与 main 差 0.3% 以内；`-pcp.q_proj 4` 让平均 TTFT 降 13%，代价中位 ITL 升 11%、每卡多 1.2 GiB 权重。②机制：把 ShardQ、query replication、indexer-only DCP 三套各自为政的 flag 统一成组继承配置，如 `-tp 4 -dcp.indexer 4` 只切 indexer 的 KV、`-tp 4 -pcp.attention 2` 把 prefill 切到 rank 对；ShardQ 仍默认开，设了用不上的 override 会启动报错（PP>1 时降为警告）。③与你栈：你单卡 PRO 6000 / B300 部署用不到多卡并行组；但这是后续 MoE/MLA 模型并行配置的地基，升级 vLLM 时注意旧 flag（`dcp_q_replicate` 等）已走弃用警告。④动作：忽略，等正式版带入即可。
- **per-request 辅助输出窗口 + 写序列化并行化**：[PR #57736](https://github.com/vllm-project/vllm/pull/57736)（12-27 21:34 合并）与 [PR #78176](https://github.com/vllm-project/vllm/pull/78176)（12-27 22:14 合并）。①数字：作者明说无吞吐/TTFT/精度收益宣称；#78176 在 Qwen4-35B-A3B-FP8（TP=1、MTP、TP=2+sleep/wake 三套）GPU E2E 全过。②机制：请求可带 `aux_output_start/end` 只收集一段 token 的 hidden states，在 LM-head 投影、快照、D2H 之前就选行；大批量写序列化从单线程改为线程池并行（各对象写不相交的 4 KiB 对齐 MR slab 切片）。③与你栈：这是给需要中间层 hidden states 的下游（如投机解码草稿、表征提取）用的；你 Qwen4-35B-A3B 走 SGLang/Basalt，不受影响。④动作：忽略。
- **fp8_e5m2 KV cache 在 SM12x/SM90 不再错算/崩溃**：[PR #71013](https://github.com/vllm-project/vllm/pull/71013)，12-27 22:38 合并。①数字：作者在 RTX 5060 Ti（SM120）与租的 H20（SM90）、torch 2.14.0+cu132、flashinfer 0.7.6 上验证；无 SM100 机器，未测 B300。②机制：`--kv-cache-dtype fp8_e5m2` 时 FlashInfer 在 SM90/SM12x 走 XQA decode，而 XQA 读不了 e5m2 缓存，结果错或非法访存；改回原生 FlashInfer decode 并打警告，`fp8`/`fp8_e4m3` 仍走 XQA。③与你栈：PRO 6000 是 SM120——若你在 vLLM 侧试过 fp8_e5m2 KV，这正是坑；但你的量化主线是 NVFP4/FP8 e4m3，不必动。④动作：记住即可，e5m2 KV 在 Blackwell 上仍是二等公民，要 XQA 就用 e4m3。
- **humming-kernels 升 0.1.22**：[PR #77648](https://github.com/vllm-project/vllm/pull/77648)，12-28 07:57 合并。①数字（作者口径）：修 FP16 输出+8-bit 权重时累加器先窄化成 FP16 再乘 scale 溢出成 inf、E8M0 scale 超 FP16 范围静默丢输出；SM12x 新增 block-FP8 权重+token-wise FP8 输入路径。②机制：纯依赖升级，为后续「优先 Humming 而非 Marlin」（#76583）铺路。③与你栈：若 vLLM 侧跑 GPTQ/AWQ/FP8 检查点且走 Humming，这批是正确性修复；PRO 6000（SM120）受益面明确。④动作：下次升 vLLM 镜像时顺带带上，不单独折腾。

### 新提出的 issues

- **调度器在 async KV load 失败后永久停转**：[issue #78323](https://github.com/vllm-project/vllm/issues/78323)，12-28 04:41 新开，2 评论，open。①数字：CPU 调度器复现，无需 GPU；`kv_load_failure_policy="recompute"` 下失败请求的块已释放、KV 全空闲、请求还在等，但 `schedule()` 永远返回空步且不报错。②机制：失败 load 被 promote 后其 parked reservation 被刷新，挡住后续。③与你栈：你不用 KV offload/PD 分离的 async load 路径，暂不触发。④动作：忽略，但说明 KV-offload 簇本期 issue 密集（#78218/#78229/#78269/#78335 同簇），这条线还不稳，别往生产引。
- **Jais-ASR 原生支持请求**：[issue #78285](https://github.com/vllm-project/vllm/issues/78285)，12-27 23:24 新开，1 评论，open，作者自荐写 PR。①数字：IFM/Jais-ASR，Apache 2.0，阿拉伯语+19 种方言；现有 out-of-tree 插件钉死 vLLM 0.23.0。②机制：音频编码器（Qwen3OmniMoeAudioEncoder）和解码器（K2HorizonForCausalLM）都已在 vLLM 里，只差 projector 与转写接口。③与你栈：无关。④动作：忽略；仅作「新模型支持」动向记录，尚未有 PR。
- **bitsandbytes 预量化 MoE 的 FP4 被静默按 NF4 反量化**：[issue #78168](https://github.com/vllm-project/vllm/issues/78168)，12-27 10:41 新开，1 评论，open。①数字：报告者在 vLLM 0.22.0 复现；放大 10 倍专家权重时 4/4 greedy 序列全变、top-20 重叠 0–2。②机制：融合 QuantState 时把 `quant_type` 硬编码成 `"nf4"`，FP4 检查点被错解码且不报错。③与你栈：你不用 bnb 预量化 MoE；但这是「量化静默错算」类，和 SGLang 那边 FP8 scale 保真问题同型，选量化格式时值得警惕。④动作：忽略。

## SGLang

### 新支持的模型
无新模型架构；本期是已支持的扩散模型（MiniMax-H3、Qwen-Image、Wan、FLUX.2、Z-Image 等）在 Blackwell 上的性能簇，见下。注意：这些 PR 多为积压数日后在 12-27 批量合入，全部只在 main，v1.0.1 镜像里没有。

### 新 commit 的功能更新

- **MiniMax-H3 三件套（SM103 为主，SM100 部分适用）**：
  - [PR #61765](https://github.com/sgl-project/sglang/pull/61765)（12-27 14:32 合并）：H3-Image 打包图的 FA4 改走 two-CTA。数字（作者 GB300 实测）：3840×2560 画布端到端 2014.1→1964.6 ms，快 2.46%，收益随形状变。机制：Q 保持 dense、把 live K/V 长度经 device offsets 视图传给 FA4，绕开 padding 让 head-dim 128 kernel 不满足 two-CTA 资格的问题；仅 BF16 非因果、56 头、8192–32768 行。限制：SM103 专属，你的 B300（SM103）吃得到，PRO 6000（SM120）吃不到。
  - [PR #61750](https://github.com/sgl-project/sglang/pull/61750)（12-27 17:40 合并）：H3 4K 图像解码 441 个 tile 从四次 ViT forward 改为一次跑完，PNG 打包并行化。数字（作者实测，cu134、BF16、4096×4096、6 步）：端到端约 3925→3862 ms，快 1.5–1.7%；解码段 147.4→103.5 ms，代价临时显存峰值 1.47→4.40 GiB。机制：单卡 SM103、单样本、默认 tile 配置才走此路，exact quality/分布式解码保持原调度。
  - [PR #61734](https://github.com/sgl-project/sglang/pull/61734)（12-27 22:05 合并）：H3 的 SwiGLU 与 per-token NVFP4 量化融合。数字（作者 GB300 实测）：672×384、4 秒、107 帧、50 步 FL2VA，保存请求 7824.9→7656.8 ms，快 2.15%；省掉 8448 token×14336 宽时 231 MiB 的 BF16 中间张量。机制：一个 Triton launch 做完两次 BF16 舍入、per-token 归约、E2M1 打包和 E4M3 scale；派发限 SM100/SM103、宽度 7168/14336。注意这是 `--quantization nvfp4` 在线量化路径，与你 Pika Flex 的全 BF16 base recipe 不是同一条路——它证明 H3 在 SGLang 上 NVFP4 在线量化已有融合 kernel，但质量账要自己算。
  - 与你栈/动作：三件套都在 cu134 环境实测，pip 侧 cu130 能否吃到取决于你镜像的 torch/Triton 版本；值得在下次升 SGLang 镜像时把 H3 图像/视频各跑一遍同 seed 对照，门槛是端到端 ≥2% 且画面无差再留。
- **Qwen-Image ModelOpt NVFP4 的 QKV 打包**：[PR #61578](https://github.com/sgl-project/sglang/pull/61578)，12-27 17:40 合并。①数字（作者 B200/SM100 微基准）：M=128 时 QKV 投影 206.0→70.0 µs（trtllm，2.94×）/ 188.1→62.2 µs（cutlass，3.02×），宣称 100% bit-exact。②机制：Qwen-Image-2512 的 ModelOpt NVFP4 检查点此前 6 个投影各跑一次 `fp4_quantize`+GEMM，现合并成打包 QKV 单 GEMM，零拷贝 strided varlen pack，纯 Python/Triton、自动启用、无新 flag。③与你栈：你 Qwen-Image-2.1 若走 ModelOpt NVFP4 检查点直接受益；若走在线量化则不适用（那是下一条的路）。④动作：下次镜像升级后同 seed 对照一张图验证 bit-exact 宣称。
- **在线量化时组件保持 GPU 常驻（auto 模式）**：[PR #61774](https://github.com/sgl-project/sglang/pull/61774)，12-27 17:41 合并。①数字（作者 H200 实测）：FLUX.2-klein-4B `--quantization fp8`、1024×1024、4 步，文本编码器 6.00 GB 从 host pageable 改回显存后，单图约 292→201 ms（快约 31%），输出哈希不变。②机制：修 auto-tuner 的保守检查——此前只要带 `--quantization fp8/mxfp8/nvfp4/mxfp4` 就禁用 all-resident 档，哪怕 80–288 GiB 卡空着 120 GiB+ 也把文本编码器塞 CPU；现在在线量化（加载后权重变小）允许常驻，预量化格式（modelopt/gguf）和 speed 模式不变，仍要过 2× 未量化权重余量检查。③与你栈：这条对你最实用——PRO 6000/B300 大显存+在线 NVFP4/FP8 正是被误伤的组合，此前可能一直在白付 CPU offload 的搬运。④动作：升到含此 PR 的 main 后，查启动日志里 text_encoder 是 `vram` 还是 `host pageable`，是后者就说明还没吃到。
- **SM120 静态 per-tensor FP8 扩散 linear 走 FlashInfer bmm_fp8**：[PR #60979](https://github.com/sgl-project/sglang/pull/60979)，12-27 16:53 合并。①数字（作者口径）：SM120 上 Cosmos3-Super-FP8 加速 1.04–1.07×（T2I），host dispatch 108.7→69.1 µs（降 36.4%）；朴素走公开 `bmm_fp8` 反而有 +28% 回归（9.04→6.75 s 的反例在 PR 里）。②机制：仅 SM120、16 对齐、uniform-scale 的静态 per-tensor FP8（modelopt/static fp8，含 Qwen-Image、FLUX.2）改走 cuBLASLt `bmm_fp8` 直调缓存 runner，绕开 Python autotuner 的约 180 µs/次开销；SM90/SM100 路径不动。③与你栈：PRO 6000 就是 SM120，Qwen-Image 静态 FP8 检查点直接相关。④动作：与上一条一起在镜像升级时验证。
- **GB300 block-FP8 MoE 调优配置（E=256, N=512）**：[PR #61766](https://github.com/sgl-project/sglang/pull/61766)，12-27 22:05 合并。①数字：此前 GB300（SM103）+Triton 3.9.0 对该专家形状无配置、走默认 fallback；新配置保持 BLOCK_M=64/K=128，作者验证 BF16 输出与 fallback 逐 bit 一致（250/250 权重检查、36/36 端到端响应哈希一致），未宣称具体加速倍数。②机制：只加两个 Triton 配置 JSON，覆盖 batch 1–4096 共 18 档。③与你栈：点名受益模型含 Qwen3.5/3.6/4-35B-A3B FP8 TP1——正是你 Qwen4-35B-A3B 的 SGLang 档；但配置键是 `NVIDIA_GB300`，Modal B300 的 device name 是否匹配要实测，不匹配就还是 fallback。④动作：升镜像后在 B300 上查 MoE config 是否命中，别默认以为吃到了。
- **ParallelTiledVAE 多卡解码对齐专用通信组**：[PR #61660](https://github.com/sgl-project/sglang/pull/61660)，12-27 17:42 合并。①数字（作者 4×H200 实测）：HunyuanVideo-1.5 720p/121 帧，DecodingStage 7.901→4.048 s（1.95×），50 步端到端 253.9→249.9 s（快 1.59%），5 步时端到端快 11.67%，全部 byte-exact。②机制：tiled/patch 并行解码此前走错通信组，改对齐 DecodingStage 已用的 `_VAE_DECODE` 组，零新 flag。③与你栈：你单卡部署不触发；多卡扩散时 VAE 解码在少步数（蒸馏/FL2VA 类）下占比高，这条账成立。④动作：忽略，单卡无感。
- **删除已弃用的 `/get_*_info` HTTP 端点**：[PR #62110](https://github.com/sgl-project/sglang/pull/62110)，12-27 17:23 合并。①数字：无性能数字，纯破坏性变更。②机制：`/get_server_info`→`/server_info`、`/get_model_info`→`/model_info` 等，Python/Rust server 与 sgl-router 别名一并删。③与你栈：若你的 Modal 部署脚本/健康检查打了旧路径，升 main 即 404。④动作：升镜像前 grep 一遍自己的脚本。

### 新提出的 issues

- **PD decode：接近 KV 池大小的 prompt 堵死队列 5 分钟**：[issue #62240](https://github.com/sgl-project/sglang/issues/62240)，12-28 06:34 新开，0 评论，open。①数字：v1.0.1、8192 token 的 decode 池，7800 token 的 prompt 让后面 10 个短请求全等 298 秒后 504；报告者附了修复验证（修复后 1.1 秒答完）。②机制：prompt 在池大小 512 token 以内时过 intake 却永不被 admit。③与你栈：你不做 PD 分离，不触发。④动作：忽略；但说明 v1.0.1 的 PD 路径有队头阻塞，短期别上。
- **NGRAM 投机解码第 11 个并发 decode 时 OOM 退出**：[issue #62188](https://github.com/sgl-project/sglang/issues/62188)，12-27 23:06 新开，5 评论（本期 SGLang issue 热度最高），open。①数字：RTX 4080 16 GB、`--mem-fraction-static 0.88`，10 并发正常、11 并发必崩；该步需 KV 池外约 1 GiB，降到 0.5 则存活。②机制：`copy_all_layer_kv_cache_tiled` Triton kernel 首次用到时才 device-load，此时只剩 0.42 GiB 空闲；建议引擎初始化时预载。③与你栈：你不用 NGRAM；但「kernel 懒加载撞上显存打满」是通用坑，`mem-fraction-static` 拉太高时同理。④动作：忽略，留个心眼。
- **`--mem-fraction-static` 不校验 >1.0**：[issue #62193](https://github.com/sgl-project/sglang/issues/62193)，12-27 23:12 新开，0 评论，open。①数字：传 1.5（或把 90 当百分比传）不报错，KV 预算算成超过空闲显存（示例 8 GiB 空闲算出 10 GiB 预算），启动 OOM。②机制：CLI 与 `handle_gpu_memory_settings` 都无上界校验。③与你栈：配置手滑类，你脚本里写死数值的话无感。④动作：忽略。

## 本期动作汇总
1. SGLang main 这批扩散优化（#61774 常驻、#60979 SM120 FP8、#61578 Qwen-Image NVFP4 QKV、H3 三件套）值得在下次升镜像时整包验证：先查 text_encoder 是否常驻显存，再同 seed 对照 H3/Qwen-Image 出图与耗时；注意 cu134 实测口径与你 cu130 pip 约束的差距，别直接套倍数。
2. 升 SGLang 前 grep 脚本里的 `/get_server_info`、`/get_model_info` 旧路径（#62110 已删）。
3. vLLM 侧本期无须动作；fp8_e5m2 KV 在 SM120 的坑（#71013）和 bnb FP4 静默错算（#78168）记下即可。

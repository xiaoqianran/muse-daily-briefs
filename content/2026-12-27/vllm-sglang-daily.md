# vLLM / SGLang 每日追踪 · 2026-12-27

扫描范围：窗口 2026-12-26 10:04–12-27 10:04（北京时间），GitHub Search API 核对。vLLM 合并 PR 22 个、新 issue 46 个，入选 9 条；SGLang 合并 PR 96 个、新 issue 33 个，入选 9 条。两仓窗口内均无新 release（vLLM 最新 v0.36.0，2026-12-25；SGLang 最新 v1.0.1，2026-12-22）。下文「已合并」均指进 main、未进正式版；数字未注明者为 PR/issue 作者自测，非官方口径、非你的硬件实测。CUDA 约束本期无变化：cu130 仍是两引擎唯一完整 pip 集，SGLang cu134 只有镜像、vLLM cu132 只有 nightly。

## vLLM

### 新支持的模型
本期无新模型架构合并。仅 [#77814](https://github.com/vllm-project/vllm/pull/77814)（2026-12-26 合并）给 GLM-5.3-Flash recipe 加了海光 BW1100 8 卡 channel FP8 W8A8，与你的 PRO 6000/B300 无关，忽略。

### 新 commit 的功能更新

- **Rust 前端不再克隆解码后的图片** [#77964](https://github.com/vllm-project/vllm/pull/77964)（2026-12-26 13:22 北京时间合并，已合并未发版）。①数字：作者在 DGX 上测 4×4096×4096 RGB 图，峰值 RSS 从约 395 MiB 降到约 203 MiB，省 192.1 MiB，正好是一份像素缓冲/图。②机制：`preprocess_images` 原先把每张解码图深拷贝一份再送进 `spawn_blocking`，且解码跑在 async 线程上；改成把 `Arc<ImageFrame>` 句柄移进阻塞任务、借引用预处理。③与你栈：你走 vLLM-Omni 图像/视频链路，若切 Rust 前端，高分辨率参考图并发时主机内存峰值直接减半量级；Python 前端不受影响。④动作：等下个正式版顺带吃，不值得为它单独升 nightly。

- **多模态 encoder 缓存不再被整批存储拖住** [#77549](https://github.com/vllm-project/vllm/pull/77549)（2026-12-26 16:32 合并）。①数字：作者在 DGX Spark（GB10，torch cu130）用 Gemma-4-31B 维度复现，8 图一批每图约 3.0 MB、整批约 24 MB；修复前淘汰一张图并不释放整批存储。②机制：Qwen2.5-VL、Gemma4 等模型返回的是整批 embedding 的切片视图，`EncoderCache` 存视图导致兄弟切片还在时整批不释放，调度器却已把槽位算作空闲，实际显存可超 encoder cache 预算；修复为入缓存前克隆共享存储的输出。③与你栈：Qwen-Image/Qwen-VL 类多图请求正是这个形状，PRO 6000 96GB 上 encoder cache 预算失真会表现为莫名 OOM 或被迫调低利用率。④动作：下次升级 vLLM 时优先验证多图并发的显存曲线；当前版本若多图 OOM，先调小 encoder cache 预算绕过。

- **LoRA 同名换权重不再命中旧 KV** [#77789](https://github.com/vllm-project/vllm/pull/77789)（2026-12-26 18:03 合并）。①数字：作者在 GB200 上用 Qwen3-0.6B 验证，同路径换 LoRA 后首请求 0 cached tokens、第二请求命中，Python/Rust 前端一致。②机制：prefix-cache key 原先只认 adapter 名字+路径，新增可选 `lora_version` 拼进 block hash，不传则 hash 不变；限制是换权重前必须等在途请求结束，且 Rust gRPC/SageMaker 入口还不支持该字段。③与你栈：H3 LoRA 若走热替换同名 adapter，这条是正确性门槛；一次性加载不换权重则无影响。④动作：做 LoRA 热替换时传 `lora_version`；否则忽略。

- **长输出 detokenize 从平方变线性** [#69638](https://github.com/vllm-project/vllm/pull/69638)（2026-12-27 07:32 合并）。①数字：作者口径，100 万 token 输出的 detokenize 从 92 秒降到 22 秒（每步 4 token），步内 token 多时从 89 秒降到 0.09 秒；修复前 CPU-only API server 喂 100 万 token 时 `/health` 3 分钟无响应被探活杀掉。②机制：`output_text += ...` 每 token 拷贝全串，改成每步只拼一次。③与你栈：你的生成链路输出以媒体为主、文本短，直接收益小；但网关同进程跑长文本（剧本/提示词扩写）时这条防的是假死。④动作：等正式版顺带吃，无需单独动作。

- **FA2 混合 prefill/decode 拆两次调用** [#58013](https://github.com/vllm-project/vllm/pull/58013)（2026-12-26 23:42 合并）。①数字：作者在 A800（SM80，cu130）测，attention 微基准最高 2.68×，Llama-3.1-8B 离线吞吐 +10.2%（1024/256），P99 ITL −31%。②机制：FA2 无 tile scheduler，混合批里每个 decode 请求空转 `max_seqlen_q/64` 个 CTA 且走不到 `max_seqlen_q=1` 的 packed GQA+split-KV 路径；拆成 decode 一次、prefill 一次，FA3/FA4 与 DCP 不动。③与你栈：只对 SM8x 生效，PRO 6000（sm120）/B300 走 FA4/FlashInfer，不吃这条。④动作：忽略；仅当你临时用 A100/A800 档时才有意义。

### 新提出的 issues

- **Rust 前端不支持 Muse Glimmer 图片/视频输入** [#78125](https://github.com/vllm-project/vllm/issues/78125)（2026-12-27 03:56 开，open，0 评论）。①数字：无性能数字，是启动期硬报错——`VLLM_USE_RUST_FRONTEND=1` serve `meta-models/Muse-Glimmer-1.5-30B-NVFP4` 直接拒绝多模态。②机制：模型本体支持已在 #75696 合并、Rust 输出解析器已注册，缺的是 Rust 侧媒体预处理注册。③与你栈：Muse Glimmer 是你 12-26 静态核查过的候选（官方 NVFP4 17.4GB）；若上它，当前只能用 Python 前端。④动作：试 Glimmer 时钉 `VLLM_USE_RUST_FRONTEND=0`，等 issue 关闭再切。

- **Qwen4Exp 等共享专家在 cudaMallocAsync 下可能提前释放** [#78049](https://github.com/vllm-project/vllm/issues/78049)（2026-12-26 16:47 开，open，1 评论）。①数字：报告者在 H100+cu130 上用 Compute Sanitizer 复现三处 stream-ordered use-after-free。②机制：共享专家在 aux stream 产出、主 stream 消费，但没对输出 storage 做 `record_stream()`，开 `PYTORCH_ALLOC_CONF=backend:cudaMallocAsync` 时释放可能排在消费之前。③与你栈：点名 Qwen4Exp——你的 Qwen4-35B 主力走 SGLang 不受影响，但若哪天 vLLM 侧跑 Qwen4 且开了 cudaMallocAsync，这是静默错结果风险。④动作：vLLM 跑 Qwen4 时不要开 cudaMallocAsync，等修复合并。

- **FP8 MoE + `--enable-lora` 启动即崩** [#78126](https://github.com/vllm-project/vllm/issues/78126)（2026-12-27 04:16 开，open，1 评论）。①数字：main 上 H200/RTX 4080 均复现，不加载任何 adapter 也崩，死在 12-22 新增的 Triton MoE warmup，`AssertionError: Unsupported lhs dtype fp8e4nv`。②机制：warmup 给 FP8 专家喂了 LoRA 路径的 lhs dtype，Triton kernel 不接受。③与你栈：FP8 MoE+LoRA 正是 H3/Qwen 类部署的常见组合；v0.36.0 正式版是否含该 warmup 需核对，nightly 已确认中招。④动作：升 vLLM 前先在目标版本上跑 FP8 MoE+`--enable-lora` 冒烟，崩则等修复或关 LoRA。

- **DFlash/DFlash2 的 `draft_tensor_parallel_size` 被静默忽略** [#78002](https://github.com/vllm-project/vllm/issues/78002)（2026-12-26 13:12 开，open，1 评论）。①数字：无性能数字，配置层静默失效——目标 TP=4、draft 请求 TP=1，实际 draft 仍按 TP=4 切分且无警告。②机制：Model Runner V2 的 `DraftModelSpeculator` 直接用目标模型的 parallel config，从不建 draft TP 组。③与你栈：你单卡 PRO 6000 跑 DFlash2 时 TP=1=目标 TP，不受影响；多卡 B300 拼 draft 时会误判显存/延迟。④动作：单卡忽略；多卡上 DFlash 前先确认该 issue 状态。

## SGLang

### 新支持的模型

- **compressed-tensors W4A8 FP8 与混合精度 MoE** [#61214](https://github.com/sgl-project/sglang/pull/61214)（2026-12-26 22:13 合并，已合并未发版）。①数字：作者口径 77 个 CPU 测试全过（含 20 个混合精度用例），GPU 执行与吞吐明确未验证。②机制：从 Hy4.1-flash Day-0 大 PR 拆出，checkpoint 可给不同投影指定不同格式——专家组 W4A8/W4A16 与 FP8 attention 并存，INT4 打包权重带 FP8 activation 元数据加载，dense 层走 Marlin weight-only。③与你栈：这是「一种 checkpoint 里混精度」的地基，NVFP4/FP8 混排的 Qwen4/H3 量化包若采用 compressed-tensors 格式，靠它加载；当前你的 NVFP4 包不走这条。④动作：等正式版+GPU 实测再评估，不抢先试。

### 新 commit 的功能更新

- **Vidu-S3 VAE 在 PRO 6000 上 E2E −21%** [#61612](https://github.com/sgl-project/sglang/pull/61612)（2026-12-26 18:41 合并）。①数字：作者在 1×RTX PRO 6000（SM120，96GiB）严格 ABBA 对照，Vidu-S3 editing-mini（49 帧，1248×832）全 E2E 14.58s→11.52s（1.266×，峰值显存 +402MB）；avatar-mini（73 帧）仅 −3.53% 且噪声大。②机制：把 Wan VAE 的 fast-path 融合接到 Vidu-S3，tile 编码批处理+共享池 CUDA Graph 缓存，无新 CLI flag。③与你栈：硬件与你完全同档，证明 Wan 系 VAE fast path 在 sm120 上收益真实；H3 的 VAE 不直接吃这条，但同类融合是 H3 LightVAE 之外的另一条优化路线参照。④动作：若试 Vidu-S3 直接用含此 PR 的 nightly/下个正式版；对 H3 只作方法参照，不改现栈。

- **SANA AutoencoderDC 解码 1.84–1.97×** [#61669](https://github.com/sgl-project/sglang/pull/61669)（2026-12-26 18:41 合并）。①数字：作者在 H200（SM90）测 SANA1.5，1024² 解码 72.2→39.3ms、E2E −4.08%；2048² 解码 280.9→142.8ms、峰值显存 −2,146MiB，`quality="exact"` 可恢复逐位一致。②机制：融合 NHWC Triton RMSNorm(+SiLU+残差)、上采样+卷积重排、bias/SiLU 融合，`quality="lossless"`（默认）自动启用。③与你栈：SANA 不是你的主力，但「VAE 解码段占 E2E 6.6–7.9%、融合后减半」与 H3 解码优化同构；sm120 上未测，数字不可直接搬。④动作：忽略模型本身；H3 解码 A/B 时可借它的 quality-gate 思路（lossless 默认、exact 兜底）。

- **ERNIE-Image 提示词增强 4.25×，但只限 SM90** [#61628](https://github.com/sgl-project/sglang/pull/61628)（2026-12-26 11:43 合并）。①数字：作者在 H200 测，PE 阶段 6,526→1,536ms，整图 E2E −24.7%（20.32s→15.30s），静态 KV 约 386MB/4096 token。②机制：Ministral-3 3.4B 原先走 HF eager `.generate()`（约 61 tok/s），改为权重零拷贝合并+静态 KV+FA3+单 token CUDA Graph 解码。③与你栈：自动启用条件写死 Hopper SM90+`sgl_fa3`，PRO 6000/B300 不触发；价值在于提示词增强这类「图前小模型」在你的链路里同样可能是隐藏大头。④动作：不升级等它；排查 Qwen-Image/H3 链路时单独量文本编码/增强段占比。

- **VLM 高并发动态显存封顶 + 只读 shm 特征缓存** [#61148](https://github.com/sgl-project/sglang/pull/61148)（2026-12-27 08:13 合并）与 [#61144](https://github.com/sgl-project/sglang/pull/61144)（2026-12-26 18:41 合并）。①数字：作者在 96GiB PRO 6000 上用 Qwen3.6-35B-A3B FP8、96 并发 8 轮 1080p 复现——修复前 `cuda_ipc` 峰值 97,863MiB 只剩 23.7MiB 余量，修复后 91,785MiB、余量 5.96GiB；shm 缓存让多轮历史图只写一次只读段，`/flush_cache` 后 /dev/shm 从 16,257MiB 降到 1MiB。②机制：ViT 按图分块编码、cuda_ipc 接收队列硬封顶 1GiB/ rank、tokenizer 预处理并发限流；重复图特征进只读 /dev/shm 零拷贝跨 TP rank 复用。③与你栈：同卡同量级模型，多图/多轮视觉服务正是你的图像编辑形状；单请求低并发时收益不明显。④动作：视觉服务并发上来前升到含这两条的版本，并开 `--mm-preprocess-cache-size-mb` 才吃到 shm 缓存。

- **调度器去掉每步 gloo all_reduce** [#61966](https://github.com/sgl-project/sglang/pull/61966)（2026-12-27 08:49 合并）。①数字：PR 未给端到端数字，消除的是 shortest-prefill-first 年龄上限排名时每步一次 gloo `all_reduce`。②机制：把 Stage-0 leader 的 monotonic clock 塞进 RequestReceiver 帧头随请求广播，调度器直接读 `last_header.clock_s`。③与你栈：单卡部署没有 TP 广播，这条基本无感；多卡 B300 时减的是 host 侧每步同步。④动作：忽略，等正式版顺带吃。

### 新提出的 issues

- **GLM-5.4 NVFP4 在 GB300 上 decode graph 开启时 >4K 上下文乱码** [#61988](https://github.com/sgl-project/sglang/issues/61988)（2026-12-27 09:03 开，open，0 评论）。①数字：报告者 3 节点 GB300（sm_103）流水线并行，关 decode CUDA graph 后正确但单用户 58→3.8 tok/s。②机制：prefill 正确、eager decode 正确、graph decode 过约 4,096 token 乱码，指向 graph 捕获的静态缓冲/页大小（page size 64）与 DSA 后端组合。③与你栈：你 B300 是 sm103 同代，NVFP4+decode graph+长上下文正是 Qwen4 部署形状；单卡非 PP 是否复现未知。④动作：B300 上 NVFP4 长上下文冒烟必须包含 >4K 用例，乱码先关 decode graph 定位，不要直接怪量化。

- **v1.0.1 镜像的 TRITON_PTXAS_PATH 让 Triton prefill 慢至 4.9×** [#61826](https://github.com/sgl-project/sglang/issues/61826)（2026-12-26 17:04 开，open，0 评论）。①数字：报告者在 A100 上同镜像对照，32K 输入 TTFT 25,177ms（镜像默认 ptxas 13.4）对 5,168ms（取消变量用 Triton 自带 12.9），extend-attention kernel 81µs→234µs/次。②机制：镜像把 `TRITON_PTXAS_PATH` 指向 CUDA 13.4 的 ptxas，生成的 SASS 对该 kernel 明显更差；main 的 Dockerfile 仍如此。③与你栈：你的 SGLang 022 档是自装 wheel 锁（cu134）而非官方镜像，未必带这个变量；但只要镜像/环境里设了它，Triton attention 的长 prompt 就会中招，sm120 上幅度未测。④动作：检查 022 镜像与启动环境有没有 `TRITON_PTXAS_PATH`，有就删掉并同 prompt A/B TTFT——这是零成本排查。

- **Blackwell 上两个静默错结果：logit_cap 被吞、FP8 KV scale 被吞** [#61799](https://github.com/sgl-project/sglang/issues/61799)（2026-12-26 15:12 开，open，0 评论）与 [#61742](https://github.com/sgl-project/sglang/issues/61742)（2026-12-26 12:35 开，open，0 评论）。①数字：无性能数字，均为静默数值错误——前者 Gemma-2 在 SM100 默认走 TRTLLM MHA，`attn_logit_softcapping=50.0` 从不传入 kernel；后者 `TorchNativeAttnBackend` 在 FP8 KV cache 读写时都漏乘 k/v scale。②机制：后端接口没有 softcap 参数位、torch_native 路径没接量化 scale，都不报错。③与你栈：你的主力模型不用 logit_cap、也不走 torch_native，但「Blackwell 默认后端静默丢参数」是通用风险；FP8 KV 若切 torch_native 做对照会得到假结论。④动作：做后端 A/B 时先核对该后端是否完整支持模型参数，FP8 KV 对照不要用 torch_native。

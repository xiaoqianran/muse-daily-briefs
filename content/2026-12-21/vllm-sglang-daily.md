# vLLM / SGLang 每日追踪 · 2026-12-21

扫描范围：窗口 2026-12-20 10:04 – 12-21 10:04（北京时间）。vLLM：main 提交 39、合并 PR 39、新 issue 29，入选 7 条；SGLang：main 提交 53、合并 PR 57、新 issue 20，入选 8 条。两仓均无新正式版（vLLM 最新 v0.35.0，2026-12-08；SGLang 最新 v1.0.0，2026-12-04），以下「已合并」均指进 main、未进正式版，Modal 上要用须走 nightly/自建镜像。数据经 GitHub API 逐条核对（合并/创建时刻、评论数）。

先更正昨日一条：SGLang 的 Muse Glimmer 1.5 draft PR #59492 实际已于 12-19 18:53（北京时间）合并进 main，昨日简报写「运行时 PR 未合并」不准确；但正式功能 PR #59635「[Feat] Muse Glimmer 1.5」至今仍 open 未合并，所以结论不变——SGLang 侧 Glimmer 1.5 仍是 draft 先行、正式支持未落地。今天 vLLM 侧则正式合并了（见下）。

## vLLM

### 1. 新模型支持

**Muse Glimmer 1.5 运行时支持正式合并** — [PR #75696](https://github.com/vllm-project/vllm/pull/75696)，12-21 08:32 合并进 main（昨日还是待审）。关键数字：PR 正文只列两项——1.5 视觉+视频（muse-glimmer-1.5 projector）、混合 INT4 全局 / FP16 SWA KV cache（`--cache-type-k-swa` / `--cache-type-v-swa`）；无性能数字（作者口径即功能清单）。机制：模型层新增 projector 与 SWA 层 KV dtype 分离配置。叠加同日 recipe 更新 [PR #75925](https://github.com/vllm-project/vllm/pull/75925)（12-20 12:52 合并）：NVFP4 变体新增 RTX 5090（verified，DFlash2 默认开、`--max-num-seqs 8`、禁视频）与 **RTX PRO 6000（supported，非 verified，NVFP4 与 BF16 两变体、DFlash2 默认开、不禁视频）**，`--max-model-len auto` 升为全 GPU 默认（KV 够用跑满 1M 上下文）；另 [PR #75957](https://github.com/vllm-project/vllm/pull/75957) 给 NVFP4 加 RTX 4090。与你栈关系：PRO 6000 从「名单外」变成 recipe supported，但仍非 verified，且昨日实测的坑还在——DFlash-2 使 1M 上下文 KV 容量 14.21x→约 1.94x（issue #75894）、512 请求 warmup 必崩（#75912），recipe 没给 PRO 6000 设 seq 上限。动作：可试，但按昨日门槛——nightly 镜像、`--max-num-seqs 64`（至多 256）封顶、先关 drafter 测基线再开 DFlash2；等正式版再进常驻部署。

### 2. 新 commit 功能更新

**SM12x 量化 linear 默认从 Marlin 切 Humming（int4 先行，NVFP4 只到 SM121）** — [PR #65676](https://github.com/vllm-project/vllm/pull/65676)（12-20 20:47 合并）+ [PR #70823](https://github.com/vllm-project/vllm/pull/70823)（12-20 20:09 合并）+ [PR #71093](https://github.com/vllm-project/vllm/pull/71093)（gpt-oss MXFP4 MoE，SM12x）。关键数字（作者实测）：PRO 6000（SM120）int4 g128 对 Qwen3.5-4B / Qwen3.8-27B，prefill 省时 11–17%、decode 每 token 省 1.6–3.5%，GSM8K 不降（27B 还多对 15 题）；代价是 Humming 输出非逐位可复现（Marlin 是），`--linear-backend marlin` 可切回。NVFP4 W4A16 的 Humming 优先只在 SM121（GB10）生效、SM120 不变（作者只有 SM121，prefill −38~39%）。机制：mixed-precision linear 路径按 compute capability 选 kernel，Phase 2 of #65560。与你栈关系：PRO 6000 上跑 int4 checkpoint 升级 nightly 后默认变快，但注意可复现性变化会影响你对图/视频结果的 A/B 对照；NVFP4 在 PRO 6000 暂无此收益。动作：下次升 vLLM nightly 时顺带吃 int4 收益；做确定性对照实验时显式锁 `--linear-backend marlin`。

**GLM-5.2/5.3 在 B300（SM103）低延迟 BF16 GEMM 表扩容** — [PR #64504](https://github.com/vllm-project/vllm/pull/64504)，12-21 08:38 合并。关键数字（作者 B300 实测，冷 L2）：M≤4 时各投影 1.11–2.37x 于 cuBLAS（indexer wk 最高 2.37x、shared gate_up TP8 1.71–2.08x），只保留冷/热 L2 都 ≥5% 的格子，无 e2e（需 4–8 张 B300）。机制：skinny GEMM 查表路由，新增 TP4 投影、shared expert gate_up、indexer wk。与你栈关系：你 B300 是单卡跑 H3/图像，GLM 多卡 TP 场景与你无关；价值在信号——SM103 的 kernel 表在持续补齐。动作：忽略。

**多模态 encoder 数据并行补齐 Pixtral / Mistral 3+** — [PR #71968](https://github.com/vllm-project/vllm/pull/71968)，12-20 21:12 合并。机制：`run_dp_sharded_vision_items` 把变长图片按负载均衡分到各 TP rank 编码、只 gather 一次；此前 recipe 传 `--mm-encoder-tp-mode data` 会被警告回退 weights 分片。无公开性能数字（PR 称只设 flag 不分图在负载下更慢，故做真分图）。与你栈关系：单卡部署无 TP，暂用不上；Mistral 系多模态若上多卡才相关。动作：忽略，记一笔。

**KV Offload 修复簇（本窗口约 10 个 PR）** — 代表：[#75456](https://github.com/vllm-project/vllm/pull/75456) 混合 Mamba 模型 preemption offload、[#75075](https://github.com/vllm-project/vllm/pull/75075)/[#75519](https://github.com/vllm-project/vllm/pull/75519)/[#75630](https://github.com/vllm-project/vllm/pull/75630) reset/drain 时的 chunk 保护与栅栏。机制：CPU offload 层的引用计数、quarantine、异步 lookup 清理一整轮硬化。无性能数字。与你栈关系：你 Modal 单容器不跑 P/D 分离与 CPU KV offload；信号是该子系统还在快速修一致性 bug，未到可放心依赖的成熟度。动作：忽略。

### 3. 新 issues

**Muse Glimmer 两个新 bug（合并当天就报）** — [#75984](https://github.com/vllm-project/vllm/issues/75984)（12-20 20:56 开，1 评论，open）：MuseGlimmer 未声明 `embedding_fields`，EPD encoder/consumer 分离部署下每张图被 400 拒绝；[#76073](https://github.com/vllm-project/vllm/issues/76073)（12-21 09:31 开，0 评论，open）：`video_needs_metadata=False` 丢视频元数据，`Time:` 时间戳错。机制：模型元数据声明缺失，非 kernel 问题。与你栈关系：你单机直连不用 EPD 分离，#75984 不挡路；若用 Glimmer 理解视频，#76073 会污染时间定位。动作：试 Glimmer 时只用图片/文本，视频理解等修复。

**Qwen3.8-27B：`--use-replayssm` + DFlash 把并发打回 1** — [#76060](https://github.com/vllm-project/vllm/issues/76060)（12-21 06:24 开，0 评论，open）。关键数字（报告者 GB10 实测）：KV 够 33 请求、并发 8 时 Running/Waiting 卡在 1/7，输出 96.2→26.6 tok/s、TTFT p50 1.2s→66s；换 MTP 或关 replayssm 即恢复满批。机制：GDN 混合架构下 ReplaySSM 与 DFlash 草稿验证的调度交互。注：报告环境是 SM121 非你的 PRO 6000，但属调度层 bug、与架构绑定而非卡绑定。与你栈关系：若在 vLLM 上试 Qwen3.8 + DFlash，别开 `--use-replayssm`。动作：绕开该组合，等修复。

**RFC：给 KVConnector 加外部 KV 内存 backing 扩展点** — [#75953](https://github.com/vllm-project/vllm/issues/75953)（12-20 17:16 开，6 评论，本窗口最热 issue，open）。机制：提议三件套——worker 分配器回调、commit 前物理预留（拒绝不伤已有前缀）、释放通知；vLLM 保留块选择/调度/驱逐，KVCached 只是可选实现。无数字。与你栈关系：与云端素材/KV 分层的大方向同源，但你当前单卡无外部 KV 池。动作：只看讨论走向，不投入。

## SGLang

### 1. 新模型支持

**腾讯 Hy4（视觉语言）+ DFly 推测解码合并** — [PR #51672](https://github.com/sgl-project/sglang/pull/51672)，12-21 02:28 合并（48 评论，102 文件 +17,648/−509）。关键数字：公开 checkpoint `tencent/Hy4` 与 `tencent/Hy4-FP8`；功能含图/视频处理、mRoPE、FP8 量化、推理/tool parser 自动检测，DFly 为复合 draft+target CUDA graph + breakable prefill graph + overlap 调度。无 PR 内性能数字。机制：整模型接入 + 新推测解码路径。与你栈关系：新国产 VLM 多一个可部署选项，FP8 版单卡 PRO 6000 理论可跑（未见官方硬件表）；与 H3/Qwen-Image 生成线无关。动作：观察，等 cookbook/硬件表再决定试不试。

**HunyuanOCR 支持请求（仅 issue，PR 待开）** — [#59830](https://github.com/sgl-project/sglang/issues/59830)（12-20 13:42 开，0 评论，open）。腾讯 1B 端到端 OCR（文档解析/文字定位/信息抽取/翻译一体），架构 `HunYuanVLForConditionalGeneration` 未注册，报告者称原生支持已在 RTX 4090 测通、马上开 PR。与你栈关系：1B 小模型，PRO 6000/4060 都能跑，文档类活可替代大 VLM。动作：等 PR 合并后再试，现在无可装版本。

### 2. 新 commit 功能更新

**MiniMax-H3：online AdaLN 默认开启，省约 24 GiB/GPU** — [PR #59951](https://github.com/sgl-project/sglang/pull/59951)，12-21 06:19 合并。关键数字（作者口径）：未量化、非 admin 的 H3 视频部署默认开 `--minimax-h3-adaln-online`，省约 24 GiB/GPU 常驻 `adaln_proj` 权重，冷启动与稳态生成都更快，输出 bit-exact。机制：AdaLN 投影在线算而非预存常量表；安全门一长串——量化（含 VDNH3 的 Blackwell 默认 mxfp8）、LoRA、FSDP、layerwise offload、tp>8、admin key、**PiH3 与 PikaH3Flex 两个 pipeline 明确排除**，显式 `--minimax-h3-adaln-online true` 仍可强开。与你栈关系：直接相关但有保留——你 H3 走 Pika Flex，全 BF16 base 的 Pika recipe 被排除在自动开启外，默认吃不到这 24 GiB；可显式强开试，但作者把 Pika 排除说明未验证兼容性，强开前先小样本验 bit-exact/画质。动作：下次升 SGLang 扩散线时，Pika 路径先保持默认关，单独开一轮显式开启的 A/B（显存峰值+成片对照）再决定。

**MiniMax-H3：VAE tile 零拷贝拼装进 CUDA + ffmpeg 管道扩到 1 MiB** — [PR #59782](https://github.com/sgl-project/sglang/pull/59782)，12-21 06:21 合并。关键数字（作者 4×B200 实测，1344×768×124f、49 步）：DecodingStage 1.25s→0.69s（−0.56s），峰值显存 −约 588 MB，bit-exact；此前每时间窗 `torch.stack` 有 300–600 MB FP32 中间拷贝且 kernel 只给 ROCm。机制：`h3_vae_assemble_tiles` Triton kernel 解禁 CUDA + tile_order 索引表免 stack，ffmpeg stdin 管道 64 KiB→1 MiB。与你栈关系：单卡 PRO 6000/B300 同样受益于免拷贝与少唤醒，幅度未测但方向确定、无开关、bit-exact。动作：随下次升级直接吃，无需配置。

**MiniMax-H3：ComfyUI 单文件 BF16 transformer override 修纯噪声 bug** — [PR #56467](https://github.com/sgl-project/sglang/pull/56467)，12-21 06:23 合并。机制：ComfyUI 文件 fused `qkv_proj` 是 `[q,k,v]` 运行时序，override 路径却按 HF 配置做 grouped reorder，把每层 QKV 权重打乱→纯噪声；NVFP4 文件因 quant config 标记 native layout 反而正常。修复为单文件 override 时关 grouped reorder。验证：RTX 5080、turbo4 LoRA 4 步出图正常。与你栈关系：你若把 ComfyUI 的 H3 BF16 单文件（pruned 版等）塞进 SGLang 当 transformer override，此前必出噪声、现在修好；HF 目录式加载不受影响。动作：有单文件混搭需求时升到含此修复的 nightly 再试。

**Qwen-Image：Wan 布局单文件 VAE 可加载 + 文本 prefill graph 修复** — [PR #59347](https://github.com/sgl-project/sglang/pull/59347)（12-20 11:37 合并）+ [PR #59907](https://github.com/sgl-project/sglang/pull/59907)（12-21 02:35 合并）。前者机制：ComfyUI/微调的单文件 Qwen-Image VAE（如 Comfy-Tatami）用原 Wan key 布局，此前 loader 非严格、全部 tensor 报 missing/unexpected 后**静默随机初始化**——服务能起、图是坏的；现复用 Wan 官方 key remapper，diffusers 布局不变，H100 上 Tatami albedo VAE 实测加载成功。这是「带自有 VAE 的 LoRA」第一步。后者：Qwen-Image-2.1-Turbo 文本编码器单行 prefill 从 pageable CPU 内存拷 seq len 触发 CUDA error 后整程禁用 graph replay（图照出、悄悄变慢）；修复后 512×512 均值 −1.75%（作者实测，16 prompt 交替两种长度，PNG 逐字节一致）。与你栈关系：两条都直击你的 Qwen-Image 线——前者解锁 Comfy 生态 VAE/LoRA 混搭且堵住静默坏图，后者是白捡的常驻加速。动作：下次升级后验一遍你现有 Qwen-Image 服务的日志有无 missing/unexpected VAE tensor；有单文件 VAE 需求可直接试。

**Wan2.2 在线 FP8/MXFP8 下 QKV 融合补齐** — [PR #59828](https://github.com/sgl-project/sglang/pull/59828)，12-21 01:11 合并。关键数字（作者估算）：此前 `--quantization fp8/mxfp8` 时 QKV 融合只对未量化层生效，退化为 3 个 GEMM + 3 次冗余激活量化，720p（S=75,600）每视频约 22 TB 冗余 HBM 流量；另修 MXFP8 不在 ONLINE_QUANTIZATIONS、`--quantization-ignored-layers` 被静默忽略、scaled_mm bias 兼容。机制：融合路径扩展到量化 linear + 激活量化共享。与你栈关系：你视频主线是 H3 非 Wan，但若 SGLang 上跑 Wan2.2 量化版，这是实打实的流量削减（无 e2e 数字，22 TB 是作者推算）。动作：用 Wan 量化时随升级吃；不用则忽略。

**SM120 FA4 相对偏置改 ldmatrix 加载（Inkling-2-Mini）** — [PR #55118](https://github.com/sgl-project/sglang/pull/55118)，12-20 19:21 合并。关键数字：每 KV block 64 条 `LDS.U16`→8 条 `LDSM.x4`，寄存器 spill 160–432 B→0；全高 bias tile 输出逐字节一致，短 tile 最大偏差 7e-7。无 e2e 吞吐数字。机制：`fa4_sm120` bias tile 按 accumulator 布局 tiled copy。与你栈关系：PRO 6000（SM120）FA4 路径的底层硬化，但只覆盖带 rel_bias 的模型（Inkling-2-Mini），H3/Qwen-Image 不走这条。动作：忽略，记 SM120 kernel 维护活跃。

**VLM pre-forward 主机延迟砍 2.39x** — [PR #59853](https://github.com/sgl-project/sglang/pull/59853)，12-21 06:12 合并。关键数字（作者 B200 cProfile 实测）：多相机 Qwen3.5-VL 请求 pre_fwd 20.9–21.9 ms→8.74 ms（−12.13 ms）。机制：三处——全缓存关闭时跳过冗余多模态内容哈希（开缓存时批量 GPU BLAKE3 一次 launch）、Qwen-VL 家族图片 pad 直接 token-ID 展开、无预处理缓存时跳过原始字节快照。与你栈关系：若用 SGLang 伺服 Qwen-VL 做图理解/打标，高并发下每请求省约 12 ms 主机时间；生成线无关。动作：随升级自动生效，无需动作。

### 3. 新 issues

**Qwen3-VL/3.5/3.8 长视频 ViT 单次 forward OOM** — [#59950](https://github.com/sgl-project/sglang/issues/59950)（12-21 01:45 开，0 评论，open）。机制：frame-group 分帧编码只给 Qwen3VL 开、Qwen3.5/3.8 没接；且视频 embedding 能塞进 `SGLANG_VLM_CACHE_SIZE_MB` 时跳过分帧，整视频一次 ViT forward + 全像素上传，1 分钟视频在 32 GB 卡 OOM；legacy 路径还有 factor 28→32 双重 resize。与你栈关系：PRO 6000 显存大可硬扛，但用 SGLang 给长视频做理解/抽帧打标时会踩。动作：长视频理解先切段或限帧，等分帧覆盖 3.5/3.8。

**Mistral 5 Hopper 性能追踪帖（SM90，非你的卡）** — [#59973](https://github.com/sgl-project/sglang/issues/59973)（12-21 06:16 开，0 评论，open）。Flash 422B-A24B 4×H200、Nano 95B-A7B 1×H200，6 个 `SGLANG_MISTRAL5_OPT_*` 开关的优化序列对照基线与 Mistral 官方 vLLM fork。昨日 vLLM 侧 Nano recipe 已加 PRO 6000 supported；SGLang 侧优化先在 Hopper 推进，Blackwell 未提。与你栈关系：想在 PRO 6000 跑 Mistral 5 Nano，目前 vLLM 路径更靠前。动作：只观察，不投入。

**约束变化小结**：cu130 仍是两引擎唯一完整 pip 集，本窗口无 CUDA 版本相关合并；SGLang Diffusion 的 3D 仍只有 Hunyuan3D-2 官方支持，无变化；Pika recipe 仍全 BF16 base、vLLM-Omni 仍无 Pika recipe。唯一动你栈的硬变化是 H3 online AdaLN 默认开但排除 Pika——升级后别误以为已省下 24 GiB。

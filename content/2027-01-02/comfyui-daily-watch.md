# ComfyUI 与生成引擎每日追踪 · 2027-01-02

扫描范围（窗口 2027-01-01 08:03 CST 至 2027-01-02 08:03 CST）：ComfyUI 本体看了 Releases 顶部 3 版、master 开放/已关闭 PR 各前 25 条、Changelog/What's New 顶部；社区目录为 awesome-comfyui 2027-01-01 04:14 UTC 版（新增 11 项、trending 15 项全看）+ GitHub 直搜 H3/Qwen-Image/LTX/Wan 近 48 小时；LightX2V（3,137★）窗口内合入 0、新 PR 10 个（#1947–#1956）；SGLang 全仓 commit 81 条、diffusion 相关 26 条、新 issue 26 个全是文本侧；vLLM-Omni 看了 Releases 顶部 2 版、open/closed PR 与 issue 各前 25 条；WanGP 看了 README 更新序列与 Jan 1 动态。入选：本体 2 条 Partner + 1 条待合信号，社区 5 条，SGLang Diffusion 7 条合入 + 2 条 open，LightX2V 3 条，vLLM-Omni 2 条，WanGP 0 条。

一句话结论：ComfyUI 本体无新版无新原生模型；今天真正能进你栈的是 SGLang 侧三件（MAGI-2 免手拼目录、Wan 在 PRO 6000 上 −1.7~2.6%、offload planner 变聪明）和社区 AmaFloat 0.4.1 把 H3 编码器压缩落地；Sol-Attn2 进 H3 速度真、质量假，音频 PCM 0.20 决定它现在只能当草稿档。

## 一、ComfyUI 本体（官方原生 / Partner 分开）

最新 release 仍是 v0.50.0（2026-12-23，已报），Changelog 与 What's New 顶部无新块。窗口内合入只有 2 个 Partner PR（云端 API，非本地原生，无权重可下）：

1. **MAGI-2.5 Partner 节点 #18804**（bigcat88，2027-01-01 合入）https://github.com/Comfy-Org/ComfyUI/pull/18804 — PR 正文被历史 commit 淹没，节点规格/价格查不到，明说。机制：官方云端入口，与本地 MAGI-2 量化包无关。关系：不改变你单卡本地跑法，只说明 MAGI 线在 Partner 侧继续推进。动作：忽略，零改动。
2. **Hy3D UV 4.0 Partner 节点 #18794**（bigcat88，2027-01-01 合入，腾讯）https://github.com/Comfy-Org/ComfyUI/pull/18794 — 细节同样未读到。机制：云端 UV 展开。关系：与 AgentScape 3D 资产线弱相关，云端计费。动作：忽略；真要 UV 展开先比本地工具。
3. **待合信号 #18809 portable 切 cu135 + Python 3.14、去 torchaudio**（comfyanonymous，2027-01-01 开，未合并）https://github.com/Comfy-Org/ComfyUI/pull/18809 — 机制：Windows NVIDIA portable 打包升级，不是核心运行时强制升级。关系：你 Modal 镜像是 cu130 线，PC2 4060 若用 portable 需留意；方向与「B300 需 CUDA 13.1+」一致但未落地。动作：等合入再说，不预改镜像。另 #18775（LTX-2 音视频注意力 bug 修复，2026-12-30 开）未合，跑 LTX-2.5 值得等。

## 二、社区新模型与新插件

目录新增 11 项中 3 项与你栈相关，其余 7 项多为 0★ 第三方 API 网关（BeatAPI、GMI Cloud、Txpass 等），不展开。Qwen-Image/LTX/Wan 窗口内无新建高热插件仓，查不到即明说。

1. **AmaFloat amafloat-torch 0.4.1**（AmaLS367，2027-01-01 07:28 UTC 发布，目录 trending 238★/+27）https://github.com/AmaLS367/AmaFloat/releases/tag/torch-v0.4.1 — 关键数字（作者口径、你的栈未测）：H3 pruned + 32B 文本编码器共 91.7GB BF16，在 RTX 3050 4GB + 16GB RAM 上 4 步 turbo LoRA 出 5 秒 960×544 带声片约 11 分钟、无量化；BF16 无损压到约 2/3、输出 bit-identical。机制：新增 *AmaFloat Load Compressed CLIP* 节点把压缩编码器也落地（此前只有 DiT 权重）；Linux 下可从 SSD 逐层流式读、大于 RAM+swap 逐 tensor 映射。关系：PRO 6000/B300 不缺显存，价值在 BF16 无损省 1/3 给双实例/更大 batch 腾空间，或 PC2 4060 跑 H3；与 Pika 6 步兼容性未见说明，专用 loader、生态小。这是你已挂的未批准候选的实质新版。动作：值得重新决定是否同 seed 试（换 loader 一处，改动小），不批准就不动。
2. **RLD H3 Turbo**（RLDResearch，2027-01-01 发布，第三方聚合页转述，HF 原页未取到）https://neyrolearn.cloud/en/news/rldresearch--rld-h3-turbo/ — 关键数字（作者口径）：基于 pi-H3 1.5 adapter 的 3 步预设，124 帧 704×1248 热机 15.80s vs 4 步 24.72s（RTX PRO 6000 96GB 自报，约 1.56–1.76×）；9 窗口长片 1399 帧/58.29s 用 243.70s，峰值显存 42.50–42.61GiB、主机 RAM 最高 136.41GiB；静态机位设计，推拉/大角度冲突首帧 Anchor Sink。代码 MIT，权重各有商业限制且不在仓内。关系：与你卡同型有具体数字，但走 pi-H3 路线、与 Pika 6 步不可叠加，3 步是减步换速要拆开看。动作：只作 Pika 对照档候选，不替换主力。
3. **H3 Royale**（Clerveu，目录 2027-01-01 新收录，仓建 2026-12-04，3★，MIT，自称 0.9 public beta）https://github.com/Clerveu/ComfyUI-H3-Royale — 机制：H3 可视化分镜+时间线内嵌页；长片每镜独立渲染、镜间用 bridge 锁两侧真实帧衔接，改一镜只重渲该镜及相邻 bridge；另有同 seed 多参数并排对比+评分页。依赖 Fantastic H3 Prompt Builder + ffmpeg，用现有 H3 文件夹。作者示例 16 镜 2 分 34 秒、29 镜近 3 分钟（作者口径），无第三方实测。关系：对口短剧/H3 长片，同 seed 对比页适合测 Pika 6 步 vs 其他设置。动作：等成熟或小成本试装，不进主力工作流。
4. **Pixel Easel（GNM Studio）**（pixel-easel，目录新收录，仓建 2026-12-30，7★，Apache-2.0）https://github.com/pixel-easel/ComfyUI-PixelEasel — 机制：视频人脸→Google GNM 3D 头（首下 54MB、读图/视频再下 33MB）→拖拽五官或点选表情改表演→输出 3D 头视频及 depth/normal/mask/landmark 引导图，README 示例即用 H3 以头+照片生成。限制：一视频一脸、无头发身体、嘴唇只复制原视频不说新台词；算力需求未标。关系：可作 H3 表演控制参考输入。动作：观察，低星新仓。
5. **SculptForge**（islandmed，目录新收录，仓建 2026-10-22，3★，GPL-3.0）https://github.com/islandmed/ComfyUI-SculptForge — 机制：调外部 `sculptforge-cli`（CPU、无 Python 依赖）做 voxel remesh 水密化、decimate、subdivide、LOD chain，导出 GLB/FBX/USD/OBJ/STL/PLY，与核心 `MESH` 类型互通，可接 Hunyuan3D/TRELLIS 输出。关系：AgentScape 资产管线（生成 mesh→LOD/碰撞前处理）的现成一环，CPU 跑不占 PRO 6000；需另装 CLI、未验证。动作：候选存档，不装。
6. **RIL Encoder Swap**（Logical-Cube，2027-01-01，第三方转述、HF 原页未取到）https://neyrolearn.cloud/en/news/logical-cube--ril-encoder-swap/ — 机制/数字（作者口径）：ridge regression 在数千 prompt 上对齐，把 H3 的 Qwen3-VL-32B 编码器换 8B（推荐）/4B 小编码器+约 0.2GB BF16 key 文件，centered cosine 8B 0.880 / 4B 0.869，Apache-2.0；多物体场景偶丢细节。关系：与 AmaFloat 压缩编码器同赛道；你显存充足且台词线要保 32B，仅 PC2/草稿档有意义。动作：优先级低，忽略。

Trending 其余（MAGI-2 ComfyUI 152★/+22、H3 Motion Context 1658★/+12、Mie-Tela 339★/+11、Code2Video 96★/+11）为存量热度、无窗口内新版本证据，不重复报。

## 三、同类生成引擎

### SGLang Diffusion（合入 main，非 release；最新 release 仍 v1.0.1，2026-12-22。要用需跟 main 或等下个版本；文本 LLM 动态归 10:04 简报）

1. **#63541 Sol-Attn2 可选接入 MAGI-2 与 MiniMax-H3**（niehen6174，2027-01-01 11:12 CST 合入，+274/−31）https://github.com/sgl-project/sglang/pull/63541 — 关键数字（作者自报，4×B300、Ulysses 4、seed 42、单次计时）：H3 FL2VA 5s T2VA（1344×768、124 帧、50 步、无缓存无量化）35.40s→23.36s（1.52×），但相对 BF16 参考 RGB PSNR 仅 14.70 dB、音频 PCM 余弦 0.2023，画面元素移位、音频大幅偏离，10 步稠密也只回 18.14 dB / 0.2710；MAGI-2 侧 FP8 experts + Cache-DiT S5 固定时快 1.57×/1.69×，PSNR 同样明显下滑。机制：`--attention-backend sol_attn` 加 `"version":2`；4-bit 块稀疏注意力换速度，不是减步数，精度代价就在数字里；MAGI-2 音频/文本/图像锚点仍走 BF16 FA。关系：只在 B300（SM103）测过，SM120（PRO 6000）与 H3 参考图输入未验证；音频 PCM 0.20 对短剧/台词是硬伤，Pika 6 步更不能叠。动作：等成熟暂不装；4×B300 MAGI-2 草稿档可用，H3 正式出片维持 BF16 FA。改动本身一个配置项，成本在质量验证。
2. **#63853 MAGI-2 refiner 注意力上 B300 paged FA4**（niehen6174，2027-01-02 00:42 合入）https://github.com/sgl-project/sglang/pull/63853 — 数字（作者自报，4×B300、10s 1080p、seed 42、含 FP8 experts+Sol-Attn2+5 步 CFG、含解码不含加载）：refiner 注意力 67.71→21.09ms/次，refiner 37.46→24.39s，整管线 52.82→39.73s；质量对 FlexAttention PSNR 55.47 dB、LPIPS 0.00094、PCM 完全一致——近无损，与 Sol 不是一回事。机制：视频块用 16-token FA4 页表索引 K/V，仅 BF16+SM103+head_dim 128+页对齐时自动启用，无新 flag，其余回退。关系：纯 SM103，PRO 6000 吃不到；不改变单 B300 显存结论，只让多卡/B300 档 refiner 段便宜约三分之一。动作：跟 main 自动生效，不必为它单独升级。
3. **#63622 MAGI-2 直连 NVLink EP + Blackwell refiner/VAE 快路径**（BBuf，2027-01-02 00:16 合入，+1,982/−290）https://github.com/sgl-project/sglang/pull/63622 — 无端到端加速数字（不编造），四块优化都声明 exact/lossless、零新环境变量。机制：专家并行推广到单机全 NVLink EP2/4/8（SM90/SM100/SM103，拓扑不一致集体回退 NCCL）；MoE scratch 跨层复用 bit-exact；Cache-DiT Split-KV+0-ULP Triton LSE 合并；refiner JIT 融合核解锁 Blackwell（含 SM120）、TurboVAE 折叠上采样在 CUDA 启用。关系：EP 是多卡的你用不上，但第④块让单 PRO 6000 跑 MAGI-2 能吃到 refiner/VAE 快路径；单卡 NVFP4 路线没被放弃。动作：无需动作；下次 MAGI-2 静态预检把「refiner/VAE 已解锁 SM120」记进基线。
4. **#63736 MAGI-2 直接从 HF repo ID 启动、伴随 codec 自动解析**（mickqian，2027-01-01 19:44 合入）https://github.com/sgl-project/sglang/pull/63736 — 无速度数字，省手工步骤：以前手拼目录+六条 `hf download`，现在 `--model-path` 直接给 `sand-ai/MAGI-2`、`RadixArk/MAGI-2-INT4` 或 `mesmertech/MAGI-2-NVFP4`，文本编码器、TurboVAE、Wan VAE、EAR VAE 等自动从官方 companion repo 解析，`--component-paths.*` 覆盖也修好。机制：新增 checkpoint 解析模块，跳过 samples/examples、多 rank filelock 串行化、断点续下，离线目录兼容。关系：直接降你 MAGI-2 预检/试跑准备成本，Modal 挂 Volume 可指本地路径、其余自动补。动作：下次预检按新 cookbook 命令写，改动量为零。
5. **#63734 Wan SM120 CuTe-DSL 持久 BF16 GEMM + Linear+GELU 融合**（mickqian，2027-01-01 16:22 合入）https://github.com/sgl-project/sglang/pull/63734 — 数字（作者在 RTX PRO 6000、SM120、CUDA 13.0、BF16 实测，正是你的卡）：Wan2.1-T2V-1.3B 50 步，832×480 49 帧 38.24→37.24s（−2.62%），81 帧 81.21→79.85s（−1.67%），峰值显存 +0 MB，A/A 噪声 0.18%/0.07%。同 50 步同精度，不是减步数。机制：quack CuTe-DSL 持久 GEMM 替换 Wan 各尺寸实测赢的投影形状，FFN 入口 Linear+GELU(tanh) 融合；严格门控 SM120 188 SM+装了 quack+`quality="lossless"`，exact/LoRA/量化/TP>1/compile 时自动回退，零新 flag。关系：PRO 6000 上 Wan 系直接受益，前提镜像有 quack，没有也不报错。动作：下次更新 SGLang 镜像顺手确认 quack 在不在依赖里；在就白赚，不值得为 2% 单独改镜像。
6. **#63789 residency planner 新增 snapshot-offload 与重叠计分**（mickqian，2027-01-02 02:38 合入，+2,702/−218）https://github.com/sgl-project/sglang/pull/63789 — 无端到端基准；layerwise 流式层 H2D 按与逐层计算重叠打折，残差下限系数 0.20。机制：新增 pinned host snapshot 候选——权重常驻 pinned 内存，换入只付单程 H2D、零 D2H 回写，planner 按 host pin 预算与过渡 scratch 计价，component/snapshot/layerwise/resident 四档可事务性切换回滚；顺带修紧显存误回滚与基线漂移外推爆炸。场景：Wan2.2-A14B 双 DiT 或大 DiT+编码器在 80/24/32GB 卡放不下。关系：PC2 4060 与 PRO 6000 跑双 DiT、Modal 紧显存自动 offload 都直接利好。动作：跟版本自动生效；手动指定过 offload 策略的可放回 auto 对比一轮。
7. **#61740 SM103 解锁 SubBlock 稀疏注意力并修 ragged KV tile NaN**（BBuf，2027-01-01 15:03 合入）https://github.com/sgl-project/sglang/pull/61740 — 数字（作者单 GB300、BF16、CUDA graph）：SubBlock（16 头、head_dim 128、75% 稀疏含路由）单算子 8,192 tokens 0.308→0.212ms（1.45×）、37,760 tokens 6.21→2.87ms（2.16×），对比臂是自家稠密 FA、两臂看的 key 不同，是稀疏换速度；端到端 H3 FL2VA NVFP4+SubBlock（sparsity 0.75、前 10 步稠密）在 GB300 跑出 672×384 MP4，此前 SM103 直接被拒。机制：SM103 改走 FlashInfer 0.7.7 SM100 家族 blk64，部分 tile 对 K/V 零填充修 NaN；SANA-WM、HiDream、Kandinsky 6 SR 的 BF16 路径一并扩到 SM103；稀疏仍 opt-in。关系：B300 上 H3 多一个官方稀疏选项，但无端到端 PSNR/PCM 对照，不能默认开。动作：记为 B300 备选；真试先同 seed 对 BF16 FA 做音频 PCM 对照。
8. **Open 两条信号**：#63997 B200（SM100）Sol-Attn2 树内 JIT 核（weiyan-creatify，2027-01-02 07:17 提交，作者自报单 B200 H3 FL2VA BF16 50 步快 1.74×/2.32×，同样承认输出漂移）https://github.com/sgl-project/sglang/pull/63997 ，你的卡用不上，只印证各 Blackwell 型号在快速补齐；#63735 Wan2.2 T2V A14B RTX 5090 固定 tile JIT（mickqian，2027-01-01 提交，作者单 5090 BF16 40 步 exact 实测 832×480×81 帧 725.47→665.90s 即 −8.2%、1280×720×81 帧 −5.2%，MP4 逐字节一致，真·同计算加速；机制是钉死 cuBLASLt 13.1.1 的 256×128 tile）https://github.com/sgl-project/sglang/pull/63735 ，但门控写死 RTX 5090+cuBLASLt 13.1.1，PRO 6000 同为 SM120 不在门内。动作：等合入看门控是否放宽，放宽则 Wan2.2 A14B 在你卡白赚约 5–8%。

略报：Hopper（SM90）向占大头——Qwen-Image FA3 单图化 #61617、Nomas FA3 #61808、Qwen-Image-Layered #61655、Hy-Nomas VAE #61821，你的卡不是 Hopper；另 Anima SM100+ 融合 #61566、图像编辑编码器省 logits #63819、Ideogram 序列分片 #63662 等。无新模型支持落地。

### LightX2V（无合入、无新 release，最新仍 2026-11-09 的 0.6.1；动静全在 open PR，大半是昇腾 NPU）

1. **#1947 WorldMirror 视频采样 off-by-one 帧错位修复**（chsu-amd，2027-01-01 13:29 提交，open，+27/−1）https://github.com/ModelTC/LightX2V/pull/1947 — 数字（作者 Windows+OpenCV 4.11 复现）：16fps 片段标为第 3 帧（0.1875s）的图实际是第 4 帧（0.25s），静默错位不报错；修复后回归 0/11、7/11→11/11，时间戳误差 62.5ms→0；未测其他解码后端与变帧率。机制：清晰度 pass 重开视频时游标从 −1 起多跳一帧，改从 0 起。关系：你的 H3 前端+WorldMirror 2.0 方案正吃帧采样，错位直接污染位姿对应；LightX2V 带 WorldMirror 采样代码本身也值得知道。动作：等合入；先行 MVP 自己采样避开该写法或 cherry-pick 这 27 行，改动极小。
2. **#1936 双 RTX 5090 D 跑 MAGI-2 社区实测文档**（kuangrenaigc-stack，2026-12-31 提交、2027-01-01 20:02 更新，open，仅文档）https://github.com/ModelTC/LightX2V/pull/1936 — 数字（作者本地改版运行时：RBA NVFP4、W4A16 专家投影、SageAttention 3、双 5090 D+96GB 内存）：专家按 EP rank 分盘、双 NVMe 并发读，前 3 步 247.76→203.84s（−17.72%，仅前 3 步）；整头预读让第 3–4 步均时 −18.9%；分块 QKV 省峰值显存约 735MiB/卡；有界 host cache 设备读 −6.05%（5 步 720p）；各组基线不同、两个显存优化没测出明确加速（作者明说）；720p 15s 双图、20s 纯文本各过一步，30s 双图首个 MoE 层 OOM。机制：把专家流式读取瓶颈从单盘带宽和 QKV 峰值挪开，方法已先合入 DAGroup-PKU/RBA-MAGI-2。关系：双 5090 D 不是你的形态，但专家分盘并发读+分块 QKV 对 Modal 单 PRO 6000 流式 MAGI-2 的 Volume 带宽问题同构，735MiB 峰值节省紧显存时可能决定 OOM 与否。动作：参考数据存档不装；预检时把双盘/预读列入 I/O 假设。
3. **#1950 MAGI-2 分块 BF16 QKV 直写序列并行缓冲**（kuangrenaigc-stack，2027-01-01 20:09 提交，draft）https://github.com/ModelTC/LightX2V/pull/1950 — 无硬件实测，作者明说峰值与耗时待测、不宣称加速；验证只有 CPU Triton 解释器 6 例逐位一致+SM120 离线编译。机制：长序列不再让完整 QKV 投影全程存活，按 token 分块直写发送缓冲，交换一次后释放；思路借 RBA 的 PRO 6000 实现。关系：方向对单卡大模型峰值有意义，但未测。动作：忽略，等多卡实测。另 #1955 H3 昇腾 NPU fused AdaLN（liangkw16，2027-01-02 00:20）及同作者 7 个 NPU Triton 后端 PR（#1948–#1956）与 CUDA 栈零关系，忽略；4 条 2026 年 10 月 ROCm 旧 PR/issue 窗口内关闭、无合入。

### vLLM-Omni（无新 release，最新 v0.36.0 为 2026-12-31 发布、窗口外不重复；增量全是 Jan 1 PR/issue）

1. **#13530 MAGI-2 路由专家混合 NVFP4/W4A16 已合并**（tiffany940107，2026-12-31 开、2027-01-01 合入）https://github.com/vllm-project/vllm-omni/pull/13530 — 数字（作者自报、你的栈未测）：8×B200、720p、25fps、16 步、102 帧、seed 42、batch 1、无 Cache-DiT，生成到解码 BF16 31.100s→混合 28.041s（约快 9.8%），每卡峰值 158.22→110.97 GiB，但第二套权重布局比全 token NVFP4 多占约 30.38 GiB/卡；质量相对 BF16 luma PSNR 19.93 dB、SSIM 0.7407，作者明说不构成质量等价，且无全 token NVFP4 对照组拆不出保护收益；验证是 release 镜像 backport 测试，当前源码树未在 GPU 计时。机制：视频前缀走 W4A4（NVFP4 激活），音频/文本后缀保留 BF16 激活走 W4A16，靠序列传前缀长度切分，默认关（`MAGI2_NVFP4_PROTECT_NONVIDEO=1` + `--moe-backend flashinfer_cutedsl` 才开）；降精度换速度/显存，同 16 步未减步。关系：只支持 SM100/SM103，B300 在列但这是八卡设计单卡用不上；PRO 6000 是 SM120 被明确排除。动作：忽略；将来多卡 B300 跑 MAGI-2 再回看且先补对照。配套 #13573 是 CI 清单登记，纯流程。
2. **#13574 MAGI-2 adapter-only 权重热重载+fail-closed 守卫**（MarkGaox，2027-01-01 开，未合并）https://github.com/vllm-project/vllm-omni/pull/13574 — 无性能数字；验证为 CPU 单测+2×L4 tiny TP=2 fixture 跨进程 CUDA IPC（换 adapter A→B、dense 传输被拒、sleep level 1 唤醒后输出逐位一致）。机制：`supports_weight_reload=True` 但 `supports_dense_weight_reload=False`，只允许经 `omni_lora_ipc` 热换合并 LoRA，拒绝 dense 权重块、非 none cache backend 与丢权重的 sleep level；为 verl-omni 的 MAGI-2 RL rollout 铺路。关系：训练侧能力，你的推理栈用不上。动作：忽略，只说明 MAGI-2 在 vLLM-Omni 从「能跑」往「可训练 rollout」推进。一笔带过：#13588/#13587 MAGI-2 attention SM80 kernel 融合、#13595 采样参数 bugfix、Jan 1 新开 4 条 issue 全是 MiniCPM-o 5.5，与生成栈无关。

### WanGP

窗口内无值得报的增量：README 最新仍是 2026-12-31 的 v24.20（MAGI-2 Full 482B 上 12GB 显存等，属昨期窗口），Jan 1–2 无新版本、无新 release，检索未见 Jan 1 新开 issue/PR（能查到最新 issue 仍 2026-12-30 的 #2861；不带版本号的小 commit 搜索索引确认不了）。https://github.com/deepbeepmeep/WanGP

## 今日动作清单

1. 不用升级 ComfyUI（无新版）；cu135 portable 等合入再看。
2. AmaFloat 0.4.1 重新摆上桌面：同 seed 试不试由你定，不批准不动。
3. SGLang 下次更新镜像顺手确认 quack（Wan −1.7~2.6% 白赚）；MAGI-2 预检按 #63736 新命令写、基线记 SM120 refiner/VAE 已解锁。
4. Sol-Attn2 / SubBlock 只记 B300 草稿档备选，H3 正式出片不碰（音频 PCM 0.20）。
5. LightX2V #1947 记进 WorldMirror MVP 注意事项；H3 Royale、SculptForge 存档观察。

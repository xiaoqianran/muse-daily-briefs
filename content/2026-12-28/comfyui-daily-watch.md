# ComfyUI 每日新模型与社区插件 · 2026-12-28

官方无新版：最新仍 v0.50.0（2026-12-23），[docs.comfy.org/changelog](https://docs.comfy.org/changelog) 顶部仍是 Muse-Glimmer-1.5-30B / Kandinsky ImageSR 2.0 / Forecast Cache 那一块（12-24、12-25 已报完），无新原生模型、无新 Partner 节点。只有一个前端小版 ComfyUI Frontend v1.62.4（12-27，HSV 滑杆修复等，不影响你的无头链）。今天增量全在社区，目录依据 awesome-comfyui 2026-12-27 04:11 UTC 版（北京时间 12-27 12:11，昨日简报之后出）+ GitHub/HF 直搜补漏。

## 社区插件与模型

### 1. Banzhang-All v2.2.9——LiveVAE 终于有了 ComfyUI 节点，外加 H3 Spectral Tracing 频域加速

- 链接/作者/日期：[github.com/banzhangcaptain/ComfyUI-Banzhang-All](https://github.com/banzhangcaptain/ComfyUI-Banzhang-All)，banzhangcaptain，v2.2.9 于 2026-12-27 发布，GPL-3.0，仓库约 269★（12-23 口径）。LiveVAE 模型本身 12-24 已在 AI 技术/HF 两条报过（MeiGen-AI 权重、解码快 3.0–3.3× 作者口径），今天报的是它在 ComfyUI 里的节点落地，角度不同。
- 关键数字（作者口径，你的栈未测）：LiveVAE 节点称编码最高快 6.5×、解码快 1.5–3.1×（H3/Wan2.2），Windows 零编译自适应后端，另有 O(1) FrameSink 流式进视频合成与 RelayVSR。第三方实测可作旁证：有人在 RTX 5090 上测 Wan2.2 LiveVAE 解码快 6.8×、显存不到三分之一（独立 Python 口径，非此节点），并提醒 ComfyUI 存的 Wan latent 是去归一化的 raw latent、直接喂会糊——节点有没有处理这一步未核。Spectral Tracing 无公开加速倍数。
- 机制：① LiveVAE 流式 VAE 节点化——此前要用它得自己改 decode 段，现在是现成节点，且流式输出可直进合成/超分，不必等全片解完。② H3 Spectral Tracing：2D-DCT 由粗到细的频域加速，宣称零音频漂移，重绘/mask/首尾帧/ControlNet 场景自动直通不加速。③ UltraVSR/ReCaVSR 更新、Omni Model Loader 加全自动显存守卫与 GGUF 路由。
- 与你栈的关系：LiveVAE 是你候选清单里挂着的一项（此前结论：预览档可用、成片档脸保真存疑），现在接入成本从「自己写节点」降到「装包试」。但 Banzhang 是大而全的中文包（Director Studio、三采、Tela 引擎都绑在一起），进 010 等于引入一整套依赖；Spectral Tracing 与 Pika 6 步固定 re-noising 是否相冲作者未说，6 步本就没多少可跳的空间。Modal 是 Linux，你要的是它的 Linux 路径，作者主推 Windows 零编译，Linux 表现未核。
- 动作建议：不整包进 010。值得单独验一件事：把它的 LiveVAE 节点单独摘出来（或照它实现抄 decode 接法），同 latent 与官方 VAE 比脸/字幕小字/耗时（约半天，GPU 先静态预检）。Spectral Tracing 记名，等有人给 Pika 6 步口径的数据再说。

### 2. TARA-H3 目录新收录——参考视频按时间对齐注意力，动作迁移不用 guide latent 硬抄

- 链接/作者/日期：[github.com/alisson-anjos/TARA-H3](https://github.com/alisson-anjos/TARA-H3)，alisson-anjos（昨日报的 ComfyUI-MFM 同作者），awesome-comfyui 12-27 版新收录，目录记 14★、约 7 小时前（目录时刻）有推送；同批节点也以 BFS 前缀 ID 存在于 ComfyUI-BFSNodes。配套 LoRA 在 [huggingface.co/Alissonerdx/Minimax-H3-ComfyUI](https://huggingface.co/Alissonerdx/Minimax-H3-ComfyUI)（Motion Transfer v2.0 / TARA v1.0 126MB）。
- 关键数字：无加速倍数（控制层）。作者参数口径：strength 2.0、window 0.2s、falloff 0.25s、max_penalty 6.0（训练默认值）；建议片段贴近训练长度约 4.5 秒，超了漂移；guide 与输出须同为 24fps 时间网格。kernel 按 GPU 架构下载（几 MB），Linux 支持 SM80/86/89/90/100/120——PRO 6000 的 SM120 在列，B300 的 SM103 不在列。
- 机制：两件事——① 把参考视频的时间 RoPE 坐标平移到生成视频的时钟上，参考第 t 帧与输出第 t 帧共用同一时间坐标；② 生成视频 query 注意参考视频 key 时加一个随时间距离增长的有界软惩罚。参考视频仍走 H3 原生 reference conditioning，不塞 guide latent，所以不像 Add Guide 那样逐帧硬抄、身份泄漏少；默认 redistribute 模式不需要专用 LoRA，content 模式才需要同契约训练的 LoRA。包里还有 Universal Video Swap（Qwen3-VL 抽换人角色+OWLv2/V-JEPA 2 定位+SuperSAM mask 桥）、Reference Token Drop（丢参考视频可预测 token 省算力）等节点。
- 与你栈的关系：这是「真人演一遍、角色复刻表演」的第二条路线（第一条是昨天的 MFM mesh guide）。TARA 不改采样步数、只改注意力坐标与偏置，理论上与 Pika 6 步不冲突，但作者示例链是常规步数，6 步下偏置够不够劲未测；竖版未见实测。你的现流程没有真人表演素材，引入等于改生产方式。
- 动作建议：收藏，不装。与 MFM 放一起，等你真有表演迁移需求时同素材对照两条路线（约半天到 1 天）；现在零改动。

### 3. H3 Vanish Anything——一句话删视频里的人/物/烟雪，不用画 mask 的 Ref2VA LoRA

- 链接/作者/日期：[huggingface.co/subash/H3-Vanish-Anything](https://huggingface.co/subash/H3-Vanish-Anything)，subash，2026-12-27 发布，gated 下载（须接受 MiniMax H3 Community License，含地域限制）；另有 HF Space 演示。r/comfyui 同日有帖，评论里有人质疑原版 H3 本就能删、LoRA 增量在哪，也有人报 1056×658 五秒片跑了近 19 分钟（社区口径，硬件未明）。
- 关键数字（作者口径，你的栈未测）：rank-64 LoRA 约 620MB，971 对真实片段训练（原片+合成加物版，学「撤销添加」），约 5,992 步、单张 96GB 卡约 32 小时。推荐 strength 1.6（浓烟/雪上 2.0，但可能多删）、试跑 12 步成片 25 步、画幅 672×384 到 1024×576（再大出现点阵纹）、长度 39 或 73 帧；只测过 96GB 卡，小卡未测。工作流用 pruned BF16 Ref2VA + NVFP4 AWQ 文本编码器 + VideoHelperSuite，原音频回贴、丢生成音轨。
- 机制：双路条件——片段既作 reference video 进 Qwen3-VL，又经 MiniMaxH3AddGuide 把帧 VAE 编码钉在目标时钟上；LoRA 学的是按一句话定位并移除、背景由模型现编（不是真实背景）。与传统 mask+inpaint 的差：省掉逐帧 mask，但删后背景是幻觉，适合烟/雪/绳索这类「删了看不出」的东西，不适合删人后要露出真实场景。
- 与你栈的关系：短剧后期偶尔要清掉穿帮道具/路人，这类工具对口；但它要 12–25 步、与 Pika 6 步配方不是一回事，等于单独开一条 Ref2VA 修复链；竖版画幅不在推荐区间（横版 1024×576 上限），你的竖版片要裁切或降分辨率试。PRO 6000 显存够，96GB 测试口径对你不是门槛。
- 动作建议：记名观察，不下。等真有要清的镜头时，拿一条废片在 1024×576 内试 strength 1.6（约 1 小时）；先确认 gated 条款你能接受。

### 4. 更正补报：AmaFloat 的 H3 权重其实 12-25 就有了——pruned BF16 无损压到 27.9GB

- 链接/作者/日期：[huggingface.co/AmaLS367/MiniMax-H3-Pruned-AmaFloat](https://huggingface.co/AmaLS367/MiniMax-H3-Pruned-AmaFloat)，AmaLS367，2026-12-25 发布。12-26 期我说「无 H3 权重」是错的——那天只查了插件仓库没查 HF 权重仓，今天更正。另有完整版 [MiniMax-H3-AmaFloat](https://huggingface.co/AmaLS367/MiniMax-H3-AmaFloat) 46.0GB（小 30.6%）。
- 关键数字（作者口径，你的栈未测）：FL2VA/Ref2VA pruned BF16 各 40.2GB→27.9GB（−30.6%），作者称每个张量解码后与 Comfy-Org pruned BF16 逐位一致；四条样片在 L40S 上限显存 32,607MiB（模拟 5090 容量）跑完、压缩权重全程驻留显存。完整版峰值显存 56.8GB（VAE 也在卡上时，A100 80GB 口径）；显存低于 48GB 时权重驻内存流式上卡，24GB A10 上 19.1s/步与 BF16 持平（作者口径）。
- 机制：BF16 无损 Huffman 压缩驻留显存，逐层运行前解压回精确 BF16——省的是显存占用与下载体积，不是计算量；必须用 AmaFloat 专用 loader 节点，原生 loader 读不了。注意对照目标是 pruned 版而非完整 H3，pruning 本身的画质差不在这条的保证内；逐位一致是权重级验证，不是画质验证（权重一致则输出应一致，前提是解压路径无 bug）。
- 与你栈的关系：你偏好 BF16，PRO 6000/B300 显存本就够装完整 BF16，AmaFloat 对你主链的价值不在「装得下」，在冷启动下载体积与多模型同卡共存（双实例一边出图一边跑视频时，H3 少占约 12GB）。代价是引入专用 loader 与解压路径，Pika 6 步链上每步解压开销作者未给 6 步口径数据。
- 动作建议：不进 010。等双实例方案定下来、显存真的成为约束时再同 seed 对照（装节点+下 27.9GB+对照约半天）；现在只更正记录。

### 5. H3 MultiTrack ContinuumEZ Pack v2.2——120 镜多轨剪辑包换上 RelayVSR 超分

- 链接/作者/日期：[github.com/ein95charly/ComfyUI-H3-MultiTrack-ContinuumEZ-Pack](https://github.com/ein95charly/ComfyUI-H3-MultiTrack-ContinuumEZ-Pack)，ein95charly，v2.2 于 2026-12-27 发布，6★。
- 关键数字：无作者耗时/质量测量数据。超分档位 720p→1080p（默认 1.5×）或 1440p，detail 默认 0.55；宣称 120 镜编排、Director Deep Lock 90 帧。
- 机制：把多轨 NLE 式编排（分镜表、音乐视频工作流）与超分做进一个包；v2.2 核心变化是弃用二采 latent 放大（作者称 720p 二采发糊发蜡），换 RelayVSR 1 步扩散+Flash Decoder 或 NVIDIA RTX VSR Ultra，分块防 OOM，一个总开关管全部超分依赖。
- 与你栈的关系：编排层与 PM GOAT Director、Nexus、Continuity Studio 同赛道，你已有候选队列；RelayVSR 这条超分路线在 Banzhang 包里也出现，说明它在社区扩散，但 RTX VSR 是 Windows 驱动侧能力，Modal Linux 用不上，RelayVSR 本体的 Linux 可用性未核。
- 动作建议：忽略编排包本身；RelayVSR 记名，等超分选型时与 ImageSR 2.0、SeedVR2 一起比。

## 次要一笔带过

- 目录 12-27 版新收录其余：[Jopa](https://github.com/Vovala14/Jopa) 8★（给 ComfyUI 加表单式工作室页面，API 工作流选输入项排队，无节点无模型——给非技术同事用的壳，你用不上）、GNM · 3D Head & Performance (T8star) 3★（GNM v4 头部重建 16 节点，与 MFM 同方向的又一实现）、[Forge Pack](https://github.com/huchukato/ComfyUI-ForgePack) 1★（SAM3 检测脸/眼/手局部重绘的 detailer）、ComfyUI Cosmos3 0★ 与 ComfyUI GLM-Image 0★（SUSSYEATING，NVIDIA Cosmos3 / GLM-Image 的社区节点，ConvRot INT8/INT6/INT4，零热度先记名）、CLōD / Imagera 0★（又是一批云端 API 转发，忽略）。
- 热度延续不重复展开：H3 Motion Context 目录记 1614★/+24、ComfyUI-MFM 78★/+16、ComfyUI-Mie-Tela 286★/+15（均已报）。
- [weingeist/Qwen3-VL-32B-Ultra-Heretic-H3-INT8-ConvRot-AdaRound](https://huggingface.co/weingeist/Qwen3-VL-32B-Ultra-Heretic-H3-INT8-ConvRot-AdaRound)（12-27）：H3 的 32B 文本编码器 INT8 ConvRot+AdaRound 量化版（底座是 uncensored heretic 版）——你保留 32B 编码器是为台词准确，这类去审查量化与你的需求方向相反，记名即可。
- [lifeidle 的 5090 Laptop 24GB 实测页](https://github.com/lifeidle/comfyui-5090-laptop-24gb-minimax-h3-qwen-image-wan2.2)（36★，12-27 更新）：单机实测 Qwen-Image 2.1 Omni INT8、H3、LTX-2.5、Wan2.2 等在 24GB 上的耗时表（作者口径）——数据对 PC2 4060 档有参考价值，对 PRO 6000 主链无直接意义。
- Qwen-Image / LTX / Wan 方向近 48 小时直搜无值得单独报的新插件或新权重；r/comfyui 热点即 Vanish Anything 一条，已在正文。

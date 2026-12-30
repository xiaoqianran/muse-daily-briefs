# ComfyUI 每日新模型与社区插件 · 2026-12-30

官方无新稳定版：最新仍 v0.50.0（2026-12-23），[docs.comfy.org/whats-new](https://docs.comfy.org/whats-new) 顶部仍是 12-20 至 12-26 那一周，无新原生模型。今天增量在社区，且有一条主线：MAGI-2 开源权重 12-28 落地后，12-28 下午到 12-29 已出现三个单卡 ComfyUI 封装（模型本身与同日 AI 技术/HF 简报去重，本期只报 ComfyUI 节点落地这一角度）。目录依据 awesome-comfyui 2026-12-29 04:11 UTC 版（北京时间 12-29 12:11）+ GitHub 直搜补漏。

## 官方原生支持（master，未进稳定版，漏报补回）

### 1. RAVU 2× 放大进核心——零下载的边缘自适应滤波，下个稳定版才有

- 链接/作者/日期：[github.com/Comfy-Org/ComfyUI/releases](https://github.com/Comfy-Org/ComfyUI/releases)（最新仍 v0.50.0）；RAVU 为 PR #18674，comfyanonymous 于 2026-12-25 合入 master，前几期漏报本期补回。算法作者 Bin Jin，源自 mpv 的 RAVU（Rapid and Accurate Video Upscaling）着色器。
- 关键数字：专用节点 `Upscale Image/Mask (RAVU 2x)`，radius 2–4（默认 3），宽高各翻倍；另有 6 个 stock resize 节点新增 `ravu` 方法选项。随包三张查找表合计约 75KB，无权重下载。第三方实测口径（你的栈未测）：Apple Silicon CPU 上 384×336→768×672 约 0.04s（radius 3）。
- 机制：边缘定向滤波，不是修复模型——锐化线条与边缘，不凭空补细节，和 SeedVR2 那类扩散超分不是一回事；mask/alpha 走 luma 滤波。PR 评审留了一个坑：共享 worker 显存受限时，RAVU 中间分配可能失败并连带驱逐其他任务的模型。
- 与你栈的关系：PRO 6000/B300 上成本可忽略，Modal Linux 无门槛；但它在 master、不在 v0.50.0，你的 010 若锁稳定版就暂时拿不到。短剧成片放大仍应走现有超分链，RAVU 只适合预览/中间帧的廉价 2×。
- 动作建议：不单独追 master。等下个稳定版随版带入后，在预览支路把 resize 方法切 `ravu` 对比一次即可（改动量约 10 分钟）。

### Partner 节点（云端 API，与本地原生分开）

- Nano Banana 全家迁 Comfy Router（PR #18644，2026-12-28 合入 master，第三方报道口径）：Nano Banana 2/2 Lite/2.1/Pro/3 统一走 Router，3 有生成、SVG、Upscale（2K/4K/8K 重绘式放大）三个专用节点。云端计费、需 Comfy 账号，与你的本地 H3 链无关；Upscale 是重绘，小字/细纹会漂。动作：忽略，只记「Partner 节点在往 Router 收拢」这个趋势。

## 社区插件与模型

### 2. MAGI-2 单卡 ComfyUI 封装三连——482B 从「8×240GB」压到单卡流式，代价是磁盘与分钟级耗时

- 链接/作者/日期：[github.com/alisson-anjos/MAGI-2-ComfyUI](https://github.com/alisson-anjos/MAGI-2-ComfyUI)（alisson-anjos，Hourglass/MFM 同作者，2026-12-28 18:09 UTC 建仓，12-29 上午记 45★）；[github.com/mesmerlord/ComfyUI-MAGI2Wrapper](https://github.com/mesmerlord/ComfyUI-MAGI2Wrapper)（mesmerlord，2026-12-28 17:01 UTC 建仓，12-29 上午记 33★）；第三个 ComfyUI-MAGI2-Mamad 于 12-29 出现（v2.1.1，作者口径见下）。MAGI-2 本体 Sand AI 482B MoE 音视频模型，官方 BF16 权重约 965GB、官方口径需 8 张约 240GB 卡；权重走 MAGI Model Community License，仅非商业。
- 关键数字（全部作者口径，你的栈未测）：mesmerlord 路线量化文件 244.85GB（INT4）至约 272–275GB（NVFP4/W4A8），整套约需 290GB 空闲 NVMe；RTX PRO 6000 96GB 上 848×480、12.5fps、16 步、5.2 秒片 NVFP4 用 8 分 47 秒，10 秒片 13 分 29 秒；RTX 4090 上同规格 21 分 13 秒，一条片从盘读约 3.9TB。alisson 路线压得更狠：QTIP 2-bit 版 128GiB、QTIP-1.5-Mix 105GiB、W4A8 版 256GiB（transformer 文件 256.09GiB，量化平均相对 L2 误差作者报 7.3%）；First-Block Residual Cache 的 Fast 档称 32GB 显存整渲 29.0→11.5 分钟，10 条 640×352 批量 48.5 分钟（4.8 分钟/条，峰值 27.65GiB）；其 DMD2 4 步蒸馏 LoRA 预览版已被作者因灰面/金属色带问题临时撤下。Mamad 路线平均约 1.6-bit、文件约 318GB，作者报 4090 上 3 分 45 秒、5090 上 2 分 11 秒，但 720p 快速转身 12 条里错一半。
- 机制：三家都是「量化 + NVMe 流式」——权重不进显存常驻，每步把需要的 MoE 层/expert 从 SSD 读进来，靠系统内存与显存缓存摊薄重读。差别在压缩强度与缓存策略：mesmerlord 保真优先（4-bit 为主），alisson 用 QTIP/ternary 极低比特换体积加残差缓存跳层，Mamad 比特最低、速度最快、质量风险也最高。这与你 12-29 问的「单 B300 NVFP4 能否常驻」是同一问题的另一解：常驻不行（约 298GB > 288GB），流式可以，但瓶颈从显存变成磁盘带宽与缓存命中。
- 与你栈的关系：PRO 6000 96GB 是 mesmerlord 已实测的卡型，Modal 上真正的门槛是 Volume 要塞 128–290GB 权重且每步重读——Modal 的网络卷带宽未测，大概率比本地 NVMe 慢一个量级，分钟级耗时还会再涨。B300 同理，算力不是瓶颈。非商业许可证也决定了它只能当对照/实验，不能进短剧生产链。H3 BF16 + Pika 6 步的现有链不受影响。
- 动作建议：先不下载任何一版。等你决定要不要做 MAGI-2 静态预检时，把「alisson QTIP 128GiB 版在 Modal 卷上的流式带宽」列为第一个要测的数（预检约半天，不烧 GPU 先算账）；三家里优先看 alisson（体积最小、作者在 H3 侧已有 Hourglass 的实测信誉），Mamad 只记名。

### 3. PixRenderer——目录新收录第一名（297★）：Wan2.2 5B 去掉 VAE，结构视频流式渲染成片

- 链接/作者/日期：[github.com/Enderfga/PixRenderer](https://github.com/Enderfga/PixRenderer)，Enderfga 等（NUS Show Lab 等机构），2026-12-25 建仓、权重同日上 HF，目录 12-29 版新收录时 297★，Apache-2.0（代码与权重均是）。论文 arXiv:2612.41443（12-24）。
- 关键数字（作者口径，你的栈未测）：5B 模型基于 Wan2.2-TI2V-5B，streaming transformer 10.2GB + 结构编码器 11MB（5.5M 参数）+ readout 107MB（26.7M 参数）；1280×704、24fps、每 12 帧一块、4 步；流式版需 24GB 显存，离线版 32GB，4K refiner 出 3840×2112 且需 36GB 系统内存。论文口径：同质量下单卡吞吐约 2.1×、峰值显存少约 46%（对带 3D VAE 的同构模型）；25.65 FPS 是双工作站卡 + 8-bit 的数字，且该引擎明确不在本次开源里。
- 机制：推理时完全不跑 3D VAE——输入端用一个随机色相增广训的小因果编码器读结构视频（灰盒、语义图、深度、线稿、点云、骨骼、body mesh 都行），只认形状不认颜色，避免参考色污染；输出端用 2D 卷积 readout 把 transformer 隐藏状态直译像素。结构边到边渲，常数显存。
- 与你栈的关系：这条正中 AgentScape 的「一切可交互」——Three.js 场景的灰盒/深度流喂进去，另一头出写实视频，等于给可交互场景加一层生成式渲染皮；24GB 门槛意味着 PC2 的 4060 之外、PRO 6000 上毫无压力，Modal Linux 可跑。短剧侧价值次之（结构控制已有 H3 参考链）。注意它吃的是结构视频不是文本，提示词只定外观。
- 动作建议：值得记进 AgentScape 实验清单。最小验证：拿一个 Three.js 灰盒场景录 5 秒结构视频，本地或 Modal 单卡跑 streaming 版看结构跟随与闪烁（装包+首跑约半天，权重约 10GB）；先别碰 4K refiner。

### 4. ComfyUI-MeRiTA 0.2.0——一张角色设定图 + 一条动作视频出带表情的绑骨 GLB

- 链接/作者/日期：[github.com/Burgstall-labs/ComfyUI-MeRiTA](https://github.com/Burgstall-labs/ComfyUI-MeRiTA)，Burgstall-labs，v0.2.0 于 2026-12-28 13:04 UTC 发布，仓库 130★，代码 AGPL-3.0（另有商业授权）。
- 关键数字（作者口径，你的栈未测）：输出约 70 万三角面、4096px 贴图、221 关节骨骼（含手指）的单个 GLB；0.1 版实测口径：5 秒片 Generate 约 4 分钟、Animate 5–11 分钟、Full 10–14 分钟（RTX 5090 32GB，Linux + Python 3.12 + PyTorch 2.9.1/CUDA 13.0 唯一实测环境），Generate 峰值约 27GB 显存 + 约 50GB 系统内存且需要 OpenGL 3.3 桌面会话（UltraTex 渲染）；0.2 新增的表情工作流 04 额外产出约 240–420MB 的 animated_head GLB。两个上游模型非商业：贴图步 FLUX.2 Klein base 9B、表情肖像 Qwen-Image-2.1（研究许可证）。
- 机制：13 个节点串 Pixal3D（几何）+ Hi3D（细化）+ UltraTex（贴图）+ SAM 3D Body（动作），角色只生成一次存成可复用文件夹，之后换动作只跑 Animate。0.2 的新意是同一条视频同时驱动身体与脸：设定图头部裁出后由 Qwen-Image-2.1 重绘成大肖像，Google GNM 头模拟合，下颌/唇/舌/眼睑/眉/视线逐帧跟随，头发取自肖像；长发、马尾、辫子明确不在范围内。
- 与你栈的关系：和 AgentScape 的角色资产线直接相关——设定图到可动 GLB 的全自动管线正是 KayKit Knight 之外自制角色的候选路线；但它要桌面 OpenGL 会话，Modal 无头环境大概率跑不了 Generate，Animate 段（峰值 12GB 显存、多为 CPU）倒是可拆。短剧侧无直接用途。AGPL + 两个非商业上游，商用要逐个谈。
- 动作建议：收藏观察，不进 010。等 AgentScape 需要自制角色时，先在 PC2 本地（有桌面会话）拿一张设定图跑 01+02 验证骨骼质量（约半天含装三个钉版节点包），过关再谈表情工作流。

### 5. Bravikron H3 Director 0.9.1 beta——把 H3 装进一个窗口，带 Pika 模式

- 链接/作者/日期：[civitai.com/models/3096020/bravikron-h3-director](https://civitai.com/models/3096020/bravikron-h3-director)，Bravikron，0.9.0 于 12-27 首发、0.9.1 于 2026-12-29 03:53 发布（雷达口径下载 26），节点 MIT、无权重，H3 文件约 39GB 需另下。
- 关键数字（作者口径，你的栈未测）：作者在 RTX 5060 Ti 16GB + 32GB 内存上实测，Pika 模式 Medium 尺寸 5 秒文生片约 152–155 秒（两处记录略有出入）；8GB/12GB 档是限显存模拟、非真卡实测；beta 阶段只在作者机器与两台 5090 上跑过，24GB 以上卡、XL 尺寸、Expert 设置、全 AI 放大均未测。
- 机制：单窗口 UI 藏掉节点图，首尾帧、定时台词、LoRA 叠加、1080p 放大、缺失模型一键下载都在窗口内；三种模式 Fast/Pika/Quality。它和 Motion Context、Continuity Studio 是同一类「导演台」，区别是更面向非节点用户。
- 与你栈的关系：你的链是 Modal + 自有工作流，导演台的价值在本地快速试镜而非生产；Pika 模式与你的 6 步配方同名同源，值得看它参数怎么设，但 beta + 单机实测的证据等级不够进生产链。
- 动作建议：记名，不装。等它出 1.0 且有第三方在 24GB+ 卡上的记录再评估；现在装等于替作者测 beta。

## 次要一笔带过

- 目录 12-29 版 trending：Code2Video 62★/+39（昨日已报，热度续涨）、1038lab/ComfyUI-GNM 29★/+29（Google GNM v4 参数化头模进 ComfyUI，383 维表情、纯 PyTorch GPU 执行、权重 Apache-2.0 约 3.4GB 全套，与 MeRiTA 表情线同源，记名）、SimpliJutsu 29★/+24（12-28 已报）、Mie-Tela 310★/+12、H3 Motion Context 1634★/+8。
- 目录 12-29 版其余新收录：H3Depth 7★（昨日已报）、ComfyUI_LiveVAE 0★（LiveVAE 流式 VAE 的又一个封装，与 Banzhang-All 内置版重复，忽略）、MiniMax H3 TelaEngine & H3 Studio 1★、H3 Opening Guard 0★、H3 FaceTrack Manual 0★（FaceRefine 手工裁框插件）、ACE Music Flash Tools 2★、ActionMesh V2 · T8 2★，其余多为 0★ 云端 API 转发与小工具，忽略。
- Civitai 侧 12-29：murphylanga 的 H3 Perfect Lipsync v3.0（外接音频对口型，含人声分离）、mo_akkakk 的 R2V + De-Smear v2.0、CineStill 50 Daylight 胶片 LoRA——均为工作流/LoRA 更新，不单独展开。
- Qwen-Image / LTX / Wan 方向近 48 小时直搜无值得单独报的新插件或新权重；r/comfyui 无超出上文的新热点。

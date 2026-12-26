# ComfyUI 每日新模型与社区插件 · 2026-12-26

官方无新版：最新仍 v0.50.0（2026-12-23 23:44 UTC，昨日已报），docs.comfy.org/changelog 顶部 Partner 块与昨日相同，无新原生模型、无新 Partner 节点。今天的增量全在社区，按与你栈（H3 BF16 / Pika 6 步 / PRO 6000·B300 / Modal）的相关性排。目录依据 awesome-comfyui 2026-12-25 04:12 UTC 版（北京时间 12-25 12:12，昨日 08:03 简报之后出）+ GitHub 直搜补漏。

## 社区插件与模型

### 1. AmaFloat 进 ComfyUI 目录——BF16 权重无损压到约 2/3 显存、输出逐位一致，这是今天对你最重要的一条

- 链接/作者/日期：[github.com/AmaLS367/AmaFloat](https://github.com/AmaLS367/AmaFloat)，AmaLS367，awesome-comfyui 12-25 版新收录（目录记 70★）；ComfyUI 节点在仓库 `comfyui/` 下，扩散示例权重 [AmaLS367/Wan2.1-T2V-1.3B-AmaFloat](https://huggingface.co/AmaLS367/Wan2.1-T2V-1.3B-AmaFloat)（Apache-2.0）。
- 关键数字（作者口径，你的栈未测）：BF16 权重压到 **67.0–67.7%** 体积，SHA-256 往返逐位一致、零校准、零量化误差；Wan2.1 1.3B 在 RTX 3050 Laptop 4GB 上峰值显存 3370→2474 MiB（−896 MiB），每步耗时 +2.4%（`budget_mb=768` 时慢幅降到 +1.0%），latent 逐位相同。节点要求 NVIDIA 驱动 ≥550、Windows/Linux，`budget_mb=0` 显存最省。LLM 侧另有 5080 上 4B–7B decode +16.8%~+27.2% 等数据，与扩散链无关，不展开。
- 机制：不是量化。BF16 的高字节（符号+指数+尾数最高位）在训练好的网络里熵只有约 2.6 bit，AmaFloat 对高字节做限长 canonical Huffman 编码、低字节原样存；权重以压缩态常驻显存，推理时在 kernel 寄存器里逐层解码再算。和 FP8/INT8/NVFP4 的本质差：那些改权重数值换体积，这个只改存储编码、数值一分不差——代价是每步多一层解码开销、且文件格式是自有 `.amaf.safetensors`，原生 Load Diffusion Model 读不了，必须用它的 AmaFloat Load Compressed Model 节点，LoRA 兼容性看其指南。
- 与你栈的关系：你偏好 H3 BF16，而 BF16 的痛点正是 89.75GB 量级、H100 80GB 装不下、只能上 PRO 6000/B300。若 H3 BF16 权重能同样压到约 2/3，理论上约 60GB 量级——但**仓库目前公开的扩散示例只有 Wan2.1 1.3B 和 SANA 600M，没有 H3 权重、没有大模型（30B+）扩散实测**，压缩率在 H3 上的实际值、解码开销随模型规模的走势、与 Pika 6 步固定 re-noising schedule 的兼容（它只换 loader、不碰采样，原理上不冲突）全是未知。别把 67% 直接乘到 H3 上当结论。
- 动作建议：值得排试测，但先小后大——先拿 Wan/Qwen-Image 现成权重验证节点在 Modal Linux + PRO 6000 上能装能跑、latent 真逐位一致（约半天）；过关再谈自己压一份 H3 BF16 做对照（压制+上传+对照约 1 天，且要先确认压缩工具对 90GB 级文件和 H3 的 AdaLN 等特殊张量不挑食）。在验证前不进 010 默认链。

### 2. MiniMax-H3 CrispVAE v0.3.0——INT8 解码在 ComfyUI 内原生跑，15 秒片解码 15.03s→6.02s（作者 5090 口径）

- 链接/作者/日期：权重 [huggingface.co/indhic-ai/MiniMax-H3-CrispVAE](https://huggingface.co/indhic-ai/MiniMax-H3-CrispVAE)，节点 [github.com/dheeai/ComfyUI-H3-CrispVAE](https://github.com/dheeai/ComfyUI-H3-CrispVAE)（GPL-3.0），v0.3.0 于 2026-12-25 更新（模型本体 12-22/23 已发布，此前简报未报过，本期一并补齐）。权重是 MiniMax H3 Community License 的衍生品，地域限制同 H3 本体。
- 关键数字（作者口径，你的栈未测）：推荐一体文件 `minimax_h3_crispvae_enc_int8_convrot.safetensors` **2.23 GiB**（编码器+解码器），BF16 版 3.73 GiB，纯解码器 INT8 1.56 / BF16 3.05 GiB。RTX 5090、1280×736、ComfyUI DynamicVRAM：5s 片解码 2.08s（原厂 INT8 VAE 4.95s）、15s 片 **6.02s（原厂 15.03s，约 2.5×）**；峰值显存增量 5.8 GiB vs 原厂 3.4 GiB——**省时间不省显存**。INT8 解码与 BF16 解码 PSNR 55.4–56.6 dB（即 INT8 本身几乎无损）；但对原厂 36 层 VAE 教师的帧 PSNR 33.17–38.96 dB，作者明说「更锐但与原厂不一致」，128px 移窗接缝是减轻非消除。
- 机制：以 NVIDIA Sol-H3-VAE 的 24 层 ViT 解码器为骨干（原厂 36 层），加全片 ContentAnchor2D + 多尺度 DetailHead 对着原厂 VAE 训练；整片一次解码、不做 256×256 tile + 17 帧窗。编码器就是 ComfyUI 原厂 H3 编码器、latent 逐位一致，音频 VAE 不动。v0.3.0 的新意是 INT8 在 ComfyUI 内走原生 `comfy_kitchen` ConvRot-256 真 INT8 执行（此前 standalone PyTorch 是加载时展开 BF16，只省磁盘）。零额外 pip 依赖（无 Triton/FA4/QuACK）。**坑：必须用专用 Load MiniMax-H3 CrispVAE 节点**，用原厂 Load VAE 打开 enc 文件能编码、但会静默跳过 anchor/detail 头，解出来不是 CrispVAE。
- 与你栈的关系：解码在采样之后，与 Pika 6 步 schedule 零冲突，010 的 VAE 槽换一个 loader 即可；PRO 6000/B300 上解码占比本就小，2.5× 解码对总时长影响有限，真正的变量是画质——它改的是最终像素的锐度和接缝，短剧人脸特写能不能接受要看对照。竖版 9:16 未见作者数据。
- 动作建议：低成本试测排在 AmaFloat 之后：下 2.23 GiB INT8 一体文件，拿一条已有镜头的 latent 原厂/CrispVAE 双解码对照看脸、手、字幕区（改动量：一处 loader 替换，约 1 小时）。过关可作 010 的可选解码档，不默认替换原厂。

### 3. H3 Motion Context v1.0（Nexus）——整条 H3 串联工作流收进一个节点，12-25 发布

- 链接/作者/日期：[github.com/NikoDemon80/ComfyUI-H3-Motion-Context](https://github.com/NikoDemon80/ComfyUI-H3-Motion-Context)，NikoDemon80，v1.0 于 2026-12-25 发布（GitHub + Comfy Registry 同步）；要求 ComfyUI ≥0.34.0（H3 任意关键帧锚点），纯 Python、无模型文件。star 数本期未核到，不编。
- 关键数字：无作者耗时/显存数据（它不改采样，只做串联编排）。核心参数 `context_length` 只给 5/22/39/56 帧四档（凑整 latent 步的帧数）；旧版音频坐标 bug 修复后接缝相关性约 0.45→0.95+（作者口径）。
- 机制：利用 H3 能把帧钉在任意时间坐标、每步以 never-denoised conditioning rows 重注入的特性，把上一镜尾部的画面+音频 latent 作为上下文带进下一镜，动作和声音跨切点续上；v1.0 新增 Nexus 全合一节点（选模型→写提示词→Run/Re-roll→Approve/Chain→Upscale→Create movie，全程不接线）和 Story（整片剧本生成），并吞并了原 ComfyUI-H3-Disk-Upscale（装了旧包要先卸）。运行时 patch ComfyUI、首次运行前用活代码校验自身算术，版本对不上拒绝运行并说明——这点对频繁升版的你友好。注意 Nexus 按经典节点 UI 设计，Nodes 2.0 下滚动等功能不可用。
- 与你栈的关系：和 PrefixStream、Context-Chain、geiru keystone 是同一问题（长链连续性）的不同解法，你已报过/在用前几条；Nexus 的价值不在算法新，而在「一节点全流程」对分镜批产的编排便利。但它接管模型选择与采样编排，意味着绕开你 010 的 Pika 6 步固定 schedule 可能性大——进默认链前必须确认它能否挂你现成的 guider/sampler 配置，还是只能用它自己的采样路径。
- 动作建议：不急装。等下次做长链对照时，把它和 PrefixStream 同一剧本各串 5 镜比接缝（约半天）；现在零改动。Story 写剧本对你的短剧流程是重复建设，忽略。

### 4. Kentskooking/ComfyUI-MiniMaxH3-Experiment 热度暴涨——目录 trending +70、103★，60 个实验节点

- 链接/作者/日期：[github.com/Kentskooking/ComfyUI-MiniMaxH3-Experiment](https://github.com/Kentskooking/ComfyUI-MiniMaxH3-Experiment)，Kentskooking，2026-11-01 建仓，awesome-comfyui 12-25 版 trending 记 **103★/+70**（本期另查到 119★ 的较新爬取，涨势在继续），最近推送约 12-22。不是新包，是老包突然被社区捞起来——此前简报未报过，本期补。
- 关键数字：60 个节点（comfy.icu 收录口径），Registry 名 `comfyui-minimaxh3-experiments`；无作者统一耗时数据。配套 HF 权重 `kentskooking/MiniMax-H3-AnimateDiff-V2-Source`（Motion-Pure V5）要求用它的 H3 Bypass LoRA Loader 而非原厂 LoraLoaderModelOnly，强度 1.0–1.5、8 步 turbo 与 20 步均可（作者口径）。
- 机制：masked conditioning（遮罩条件）、latent blending/compositing（latent 合成）、mask 预览、animated reference mixing（动态参考混合）一篮子实验节点——本质是把 H3 的 conditioning/latent 空间打开给人手工玩，类似 MAINodes 的实验定位但偏遮罩与合成。与 FaceRefine（脸部修复）、PrefixStream（续写）不重叠。
- 与你栈的关系：masked conditioning 理论上能做「只重绘画面一部分、其余锁定」的局部修镜，这是短剧返修的真实需求；但 60 节点实验包的维护与文档质量未知，且 Bypass LoRA Loader 这类绕原厂加载器的设计进 Modal 前要单独审。与 Pika 6 步的兼容未见作者说明。
- 动作建议：收藏观察，不装。等它 star 涨势落定、或你真遇到局部重绘需求时，再单挑 masked conditioning 那几个节点试（约半天），不要整包进 010。

### 5. 两条 12-24 的 H3 漏报补回：二机位 AltAngle + 稀疏注意力实测拆账

- **CCpt5/ComfyUI-H3AltAngle**（2026-12-24 建仓，MIT，12★，第三方简报口径）：把原片钉在双倍宽画布左半、H3 在右半同步画反打/环绕/特写/俯拍机位，动作与声音逐帧对齐；无附加模型、无 patch。机制是 Banodoco Discord 流传的 split-screen 技巧产品化。短板作者自陈：只适合一镜到底，切点处二机位倾向于抄原片而非发明新角度。对你：短剧一镜变双机位剪辑有想象空间，但竖版画布双倍宽的构图适配未知。动作：收藏，拿一条一镜到底的现有素材试一次再说（约 1 小时），不进默认链。仓库直链本期未核到原页，只给名称不编 URL。
- **grawwww-studio 的 H3 稀疏注意力实测**（2026-12-24 建仓，测量仓库非插件）：RTX 4090、1344×768、5.9s 片、四场景中位数（作者口径，你的栈未测）：20 步 dense 493s → 只加 ComfyUI 内置 Model Sparse Attention 节点 179s（约 2.8×）→ 只加 LightX2V 4 步 LoRA 124s → 两者叠加 62s。拆账很诚实：8× 标题里 LoRA 占大头，稀疏节点在 4 步档是再砍一半。作者同时明说开稀疏后运动与小细节与 dense 版有可见差异。对你：Pika 已是 6 步，稀疏注意力是少数还能往上叠的加速轴（不改步数、改每步注意力成本），但它改输出分布、与 Pika 固定 schedule 的相互作用无人测过；PRO 6000 上注意力占比与 4090 不同，倍数不可平移。动作：下次动 010 时可做一组 sparse 开/关同 seed 对照（约 1 小时），先看脸和手再看秒数。

## 次要一笔带过

- 目录 12-25 版其余新收录：[ComfyUI CharSheet](https://github.com/huchukato/ComfyUI-CharSheet) 0★（一键 H3 角色 turnaround 设定图+合成器，与你的定妆流程同向但 0★ 新包，等成熟）、[ComfyUI-H3-TTS](https://github.com/javawock7618/ComfyUI-H3-TTS) 0★（H3 TTS+V2A 一体、chained-ccw 防重复——你的短剧是弃生成音频走配音轨，方向不合，忽略）、ComfyUI ND UI Builder 24★（自搭控制面板，Modal API 链用不上）、GridLock 13★（像素画规范化，无关）、ComfyUI-GNM 0★（Google GNM v4 头部/表情，与 AgentScape 方向沾边但非 ComfyUI 主线，记名不展开）、ABC-Remixer 3★（ACE/YuE2 旋律重混，BGM 线可留意）。
- [KadoBOT/ComfyUI-H3-Continuity-Studio](https://github.com/KadoBOT/ComfyUI-H3-Continuity-Studio) 245★、12-25 有更新（12-22 期报过 Continuity 170★ 热度）：时间线 Studio + 跨场景视觉记忆 + Story 写剧本，与上面 Motion Context Nexus 是同类竞品，你的编排层已有自己的分镜流程，两者都不急。
- [BlackMixture/Mix-Studio](https://github.com/BlackMixture/Mix-Studio) v1.3.1（312★，2026-12-25）：本地 Web 界面生成 ComfyUI API 图，模型家族覆盖 Qwen-Image 2.1/H3/LTX 2.5/Wan 2.2 等，1.3.1 加 OpenAI 兼容提示词服务器。你是 Modal + 自有工作流，整套前端对你无增量，忽略。
- Qwen-Image / LTX / Wan 方向近 48 小时 GitHub 直搜除 AmaFloat 的 Wan 示例外，无值得单独报的新插件或新权重；r/comfyui 热点与上面 trending 基本重合。

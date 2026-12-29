# ComfyUI 每日新模型与社区插件 · 2026-12-29

官方无新版：最新仍 v0.50.0（2026-12-23），[docs.comfy.org/changelog](https://docs.comfy.org/changelog) 顶部仍是 Muse-Glimmer-1.5-30B / Kandinsky ImageSR 2.0 / Forecast Cache 那一块，无新原生模型、无新 Partner 节点。今天增量全在社区，目录依据 awesome-comfyui 2026-12-28 04:11 UTC 版（北京时间 12-28 12:11）+ GitHub/HF 直搜补漏。

## 社区插件与模型

### 1. ComfyUI-H3-Hourglass——漏报补回：Pika 6 步实测 1.70–1.85×，新 Grow Sampler 叠加到 1.97×（5 步 2.39×）

- 链接/作者/日期：[github.com/alisson-anjos/ComfyUI-H3-Hourglass](https://github.com/alisson-anjos/ComfyUI-H3-Hourglass)，alisson-anjos（MFM/TARA-H3 同作者），2026-12-25 建仓、56★、GPL-3.0，前几期漏报本期补回；Grow Sampler 为近期新增（README 标 new）。
- 关键数字（作者口径，你的栈未测）：RTX 5090、2048×1152、同 prompt/seed/turbo LoRA/6 步，仅采样时间：124 帧 151.1s→81.5s（1.85×），39 帧两例 1.83×/1.70×，每行单次运行。叠 Grow：124 帧 148.2s→75.1s（6 步 1.97×）、→61.9s（5 步 2.39×）。测试链正是 Pika Flex Ref2VA LoRA + pruned INT8 ConvRot + NVFP4 AWQ 编码器，ComfyUI 0.49.0 实测；无额外权重（仅 22KB 人脸探针）。
- 机制：Token Hourglass——50 个 block 中首尾走原生 token（32×32px），中间把 2×2 token 均值合并成大 token（视频 token 少 2.5–4×），拆分时只回加中间段的增量 `fine + (merged_out - merged_in)`，合并 token 用四者平均 RoPE 位置；小人脸由 block 28 的线性探针检出、下一段保留原生分辨率。Grow Sampler 则是小尺寸起步、中途放大一次、同一次运行收尾。代价作者明说：细细节更软，约 30px 小脸、快运动、小字弱于原生；宽高须 64 倍数（1152×2048 竖版可，1920×1080 不行）；Block Sparse Attention 须放在它前面且两者叠加未测；denoise mask 不支持。
- 与你栈的关系：这是少有的「在 Pika 6 步配方上直接实测」的加速节点，不跳步、不改 sigma，理论上不与 Pika 固定 re-noising 相冲——和 Forecast Cache/Spectral Tracing 那类跳步法不是一回事。你的主链是 BF16 而非作者的 INT8，倍数不能直接搬；竖版短剧常用分辨率若不是 64 倍数要先改画幅；小脸/字幕小字正是短剧敏感项。PRO 6000/B300 无架构门槛（纯 PyTorch token 操作），Modal Linux 可跑。
- 动作建议：值得进 010 试跑队列第一位。同 seed 对照：BF16+Pika 6 步开/关 Hourglass（6/14 质量档），比脸、字幕、耗时（装包+对照约 1 小时，GPU 先静态预检）。Grow 先不开，单独验 Hourglass 本体。

### 2. H3Depth——把 H3 改成一步视频深度模型，带 ComfyUI App 与自动 3D

- 链接/作者/日期：[huggingface.co/Rowan3D/H3Depth](https://huggingface.co/Rowan3D/H3Depth)，Rowan3D，2026-12-28 发布；节点 GPL-3.0，LoRA/深度头走 MiniMax H3 Community License（含地域限制、禁拿输出训其他模型）。
- 关键数字（作者口径，你的栈未测）：rank-128 LoRA 训 40,000 步（单张 RTX 4080 16GB 约 250 小时），43,414 条合成片段（公开集+自渲 Blender）；留出合成集误差 0.0466（只与自家中间版可比，未与标准深度模型对标）。推理 1 步、16GB 卡可跑，1024×576 在 4080 上约 1 帧/秒；全包 zip 1.4GB（不含 21GB 基座与 5.2GB VAE，不需要文本编码器），输出 16-bit、全片统一尺度的相对深度。
- 机制：Ref2VA 基座，源视频作 reference，一步采样后不走正常 VAE 解码、改走小深度头出深度；长视频分窗续接保尺度一致。App 还能逐镜自动定 3D 强度/汇聚做 SBS 3D 视频（另需 610MB 两个小模型）。弱项作者明说：水下/夜景/恶劣天气训练数据少，玻璃镜面只部分可用，叠化转场会混。
- 与你栈的关系：深度图是短剧后期（抠像、景深、重打光、3D 化）的通用中间件，且它复用你已有的 H3 基座、1 步出结果，在 PRO 6000 上成本可忽略；但它用的是 pruned Ref2VA+专用节点包，与 010 的 Pika 链无关，等于旁路工具。相对深度非米制，做精确合成要另行标定。
- 动作建议：记名收藏，不进 010。等真有深度/3D 需求时下 nodes_only 包（<1MB）拿一条成片试（约 1 小时）；先确认许可证地域条款。

### 3. ModelsLab 原生 1088p LoRA + DWD 解码头——数字很漂亮，但零下载、无 ComfyUI 节点、无样片

- 链接/作者/日期：[huggingface.co/ModelsLab/MiniMax-H3-Native1088p-DWD](https://huggingface.co/ModelsLab/MiniMax-H3-Native1088p-DWD)，ModelsLab，2026-12-28 发布，发布日 HF 记 0 下载。
- 关键数字（全部作者口径，你的栈未测，无独立复现）：rank-32 LoRA 覆盖全部 50 个 DiT block，称以 scale=0.40 在 FP32 永久合并后量化、运行时零开销；589M DWD 解码头由 pi-H3 1.5 抗闪烁头初始化蒸馏，留出 1088p PSNR 33.59dB/LPIPS 0.0131，5 秒 1088p 解码 0.82s、省 5.2GB 显存。B200 上其 v40 栈（MXFP8+区域 AOTInductor+双注意力路径，非公开组件）称 5 秒 1920×1088 共 23.3–25.1s、15 秒 140.3s、峰值 <70GB。卡上无样片可验画质。
- 机制：想绕开「开源权重本地 768p、2K 靠云端 Regenerate」的限制——LoRA 教 Ref2VA 直接在 1920×1088/1088×1920 原生出片，DWD 头替代 VAE 解码。问题在落地：只有权重文件，没有 ComfyUI 节点、没有公开的 v40 推理栈，LoRA 合并+量化流程要自己复刻；基座是 multimodalart 的 pruned Ref2VA，与你的 BF16+Pika FL2VA 链不是一条路。
- 与你栈的关系：原生竖版 1088×1920 若属实正中短剧需求，B300/PRO 6000 显存也够；但当前形态是「权重+宣称」，接入成本是自己写合并与解码接法，且 Pika 6 步与它（配 pi-H3 4 步 adapter）步数配方不同。
- 动作建议：只记名观察，不下。等出现 ComfyUI 节点或独立复现（样片/第三方耗时）再评估；现在投入等于替作者做工程验证。

### 4. ComfyUI-Code2Video——目录新收录第一名：代码画的动效与生成素材同图渲染

- 链接/作者/日期：[github.com/jtydhr88/ComfyUI-Code2Video](https://github.com/jtydhr88/ComfyUI-Code2Video)，jtydhr88，2026-12-26 建仓、目录 12-28 版新收录（目录记 23★，仓库现 55★），GPL-3.0，Registry 已到 v1.0.2。
- 关键数字：无加速类数字；作者自测口径：12-27 给六个「AI 写代码做视频」项目同发七个需求，Code2Video 7/7 交付、7/7 检查项全对、七个会话成本 $18.07（作者自办对照，未独立验证）。依赖 Python ≥3.11 原生渲染栈（Skia/HarfBuzz/ANGLE/pygfx/ThorVG），可选无头 Chrome 跑 three.js 层。
- 机制：一部片是图层树节点（文字/形状/图表/字幕/粒子/3D/Lottie/shader+关键帧/转场/音频），与扩散模型同在一张图：H3 出的素材、深度图可直接当图层进，成品帧/mask/3D pass 再喂下一个模型；模板浏览器带 lower thirds、标题、字幕等现成工作流。与你 LLM-code MV 那条线（混合扩散+代码）是同一思路的现成实现。
- 与你栈的关系：短剧的字幕条、标题、图表类包装现在多半在外部剪辑里做，这个包把包装层搬进 ComfyUI 图内、且对 AI agent 写节点友好；代价是 Modal 镜像要加一串渲染依赖，Linux 无头渲染（ANGLE/pygfx）未核。GPU 占用为零（CPU 渲染），不与 H3 抢卡。
- 动作建议：收藏待试。先在本地/PC 上跑它的字幕模板看中文排版（约半天），过关再考虑进 Modal 镜像；不急。

## 次要一笔带过

- [Banzhang-All v2.3.0](https://github.com/banzhangcaptain/ComfyUI-Banzhang-All)（12-28）：UltraVSR/ReCaVSR 开箱打包+无损加速（WDDM 72% 显存预算、Triton JIT 缓存复用，作者口径）——Windows 向，Modal Linux 价值有限，记名。
- [slmonker/selflift-Avatar](https://github.com/slmonker/selflift-Avatar) main 分支（12-28）：内置 H3-Causal-Upsampler 作 latent 2× 放大器（chunk 5 求吞吐/1 求低显存），细节档无验证预设——实验包，观察。
- 目录 12-28 版其余新收录：3D Print Nodes 7★（网格水密清理+Pixal3D 辅助，与你 3D 线弱相关）、SimpliJutsu 5★（本地换人/重绘）、Audio Crossfade Loop 3★、Nanolize T8 1★、RvTools 1★，其余 0★ API 转发与小工具忽略。
- Civitai 侧 12-28 热度（第三方雷达口径）：speedMODE 8 步 Turbo LoRA v3.6、H3 Continuum v4.0 长片分段（带 6 步高质量流）、GoPro 鱼眼 LoRA——均为工作流/LoRA 更新，与 Pika 6 步路线重叠，不单独展开。
- Qwen-Image / LTX / Wan 方向近 48 小时直搜无值得单独报的新插件或新权重；r/comfyui 无超出上文的新热点。

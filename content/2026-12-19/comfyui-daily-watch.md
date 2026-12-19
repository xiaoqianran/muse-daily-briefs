# ComfyUI 每日新模型与社区插件 · 2026-12-19

> 覆盖自 2026-12-18 08:03 上期简报以来。awesome-comfyui 目录本期为 2026-12-18 04:10 UTC 版（北京时间 12:10），另加 GitHub 近 48 小时直搜补漏。官方侧无新原生模型、只有 Partner 块；社区侧几条是 12-15~17 发布、12-18 才冲上 trending 的，前两期漏掉，本期补报并标明日期。

## 官方原生支持

### 无新原生模型；Partner 节点新增一块（云端 API）
- **链接/作者/日期**：[docs.comfy.org/changelog](https://docs.comfy.org/changelog)，Comfy Org，changelog 顶部新块（12-18 上期之后新增，页面不标日期）；GitHub Releases 最新仍是 v0.49.0（2026-12-15），无新版。
- **关键数字**：Seedance 2.6 原生 4K、最长 30 秒、同步音频；Quiver Arrow 2.5 + Icon Set（SVG 图标集）；Rodin 3D Rigging（骨骼+蒙皮权重+可选库存动画）与 Smart Low-Poly；HappyWan Prime 新增 4K / 4K HDR 分辨率选项；Google Gemini Decision 2 模型选项。
- **机制**：全是 Partner 云端节点，不下权重、不占本地显存；Rodin Rigging 是给生成网格自动绑骨，Smart Low-Poly 把模型重建为低面数版。
- **与你栈的关系**：Seedance 2.6 与你提示词精选在追的 Seedance 线相关，但云端付费、不进 Modal 本地栈；Rodin 绑骨+低模与 AgentScape 资产管线沾边（KayKit 之外给生成道具绑骨），同样云端。HappyWan 4K HDR 是 Wan 系云端对照。
- **动作建议**：不升级、不装；只在 AgentScape 需要给某个生成资产绑骨时，单次云端试 Rodin Rigging 与本地方案对比，改动量为零（节点现成）。

## 社区插件与模型

### 1. MiniMax H3 Accelerator：trending 第一的 H3 加速节点（12-15 上架补报）
- **链接/作者/日期**：[github.com/skolastick/ComfyUI-MiniMaxH3-Accelerator](https://github.com/skolastick/ComfyUI-MiniMaxH3-Accelerator)，skolastick，MIT；2026-12-15 上 Comfy Registry，v1.1.0 于 12-16 加 Reference Cache Only 预设；目录 12-18 版 trending 41★/+19（当日涨幅仅次于本体）。
- **关键数字**：作者口径（RTX 3090 Ti、每设置暖机后单跑、你的栈未测）：20 步文生 148.0s→81.8s（Balanced，1.81×）；Ref2VA 视频参考 1344×768 769.9s→239.9s（Max Speed，3.21×）；说话人像 76.0s→35.7s（2.13×）；8 步 FL2VA Turbo LoRA 98.4s→62.7s（1.57×）；6 步 4MP 图编 31.9s→24.4s（1.31×）。r/StableDiffusion 195 upvotes/28 评论，评论区有 5090 用户只开参考缓存 15→13 分钟、也有人几乎无收益，无独立质量基准。
- **机制**：一个 model patch、两招——Residual Forecast 用前几步预测音/视频双流的后续更新、跳过整步模型调用（纯文生也能跳）；Reference Cache 把参考图/视频/音频的计算缓存复用（视觉 4-bit、音频 INT8，视频参考时占约 3.68 GiB 系统内存，需 CUDA+Comfy Kitchen）。三预设 Balanced / Max Speed / Reference Cache Only；关键限制：**≤6 步时 Forecast 自动关闭**。
- **与你栈的关系**：你的 010 套件是 Pika 6 步，正好落在 Forecast 关闭区——对你真正可能有用的是 Reference Cache Only（短剧 Ref2VA 角色参考正是大参考场景），但作者没给 6 步下纯缓存的收益数据。PRO 6000/B300 上缓存的相对收益大概率小于 3090 Ti。
- **动作建议**：值得一次小实验、不要直接进产线。改动量小（装一个节点、Ctrl+B 对照）：Modal 上同分镜同种子跑 010 套件开/关 Reference Cache Only 各一次，比耗时与脸/口型，一次定案。

### 2. TaoMate-RefVSR：H3 Ref2VA 两步 480p→2K 参考引导超分（12-10 发布、12-15 ComfyUI 分支补报）
- **链接/作者/日期**：[github.com/TaoLiveAIGC/TaoMate-RefVSR](https://github.com/TaoLiveAIGC/TaoMate-RefVSR)（comfyui 分支即节点），淘宝天猫 TaoLiveAIGC 团队；权重 2026-12-10 发布、单卡 ComfyUI 节点 12-15、社区 INT8 对比 12-17；目录 12-18 版 trending 54★/+11。社区原生节点版 [1Kynx/ComfyUI-TaoMate-RefVSR](https://github.com/1Kynx/ComfyUI-TaoMate-RefVSR)，PCA r16 小 LoRA 在 HF `Denoche/ComfyUI-TaoMate-RefVSR`。
- **关键数字**：在 H3 Ref2VA 底座外只需两文件——rank-128 生成器 LoRA 2.48 GB（FP32）+ 3D latent upsampler 1.38 GB；社区 PCA r16 版 LoRA 仅 155 MB（约小 94%，配 Comfy-Org Ref2VA INT8 ConvRot）。作者口径（你的栈未测）：121 帧 854×480→2560×1440 balanced 约 600s、峰值显存 19.2 GiB、主机内存 50 GiB；社区 INT8 工作流五条 480p 片均值 214s vs 官方 610s。许可证：上游禁商用 + H3 社区许可证地域限制。
- **机制**：与 RelayVSR/SeedVR2 的盲超分不同——学习式 3D latent upsampler 先在 latent 空间升分辨率，再用 Ref2VA LoRA 两步 Euler（sigma 0.5）补细节，且吃最多 4 张参考照片+可选高清首帧，把小字、logo、织物纹理从参考图里真实找回而非编造；音频锁定保留原轨。
- **与你栈的关系**：正对你 RelayVSR-first 的超分选型和短剧竖屏成片——顾总/沈清晚的定版锚点图就是现成参考照片，脸与服装细节有源可依；PRO 6000 显存绰绰有余，但主机内存 50 GiB 要看 Modal 实例规格，整片一步跑、长片内存随长度涨。禁商用只影响商用分发，自用试无碍。
- **动作建议**：优先试。改动量中等（装社区节点+下约 1.5 GB 文件，示例工作流现成）：拿 p010 一段 480p 草稿+锚点参考图跑 2×，与 RelayVSR 同片对拍脸与字幕区细节。

### 3. ComfyUI-MoBack（MoBack-Turbo）：Wan 2.2 四步无掩膜视频换背景+前景重打光
- **链接/作者/日期**：[github.com/ShaoDingBao/ComfyUI-MoBack](https://github.com/ShaoDingBao/ComfyUI-MoBack)，Orange-3DV-Team（南京大学等），Apache-2.0 代码；2026-12-01 开源、arXiv 2612.03507 于 12-02；目录 12-18 版 trending 87★/+14，Manager 选 1.0.1+。
- **关键数字**：权重 HF `ShaoDingBao/MoBack-Turbo`：ComfyUI Scaled FP8 版下载约 34.09 GB（连 Qwen3-VL+Wan 文件总约 52.15 GB），BF16 版约 62.19 GB（总约 80.25 GB）；作者口径（你的栈未测）49 帧 720p 在 H200 上 45.7s、宣称 14–78× 加速；显存模式分档 80GB+ 常驻 / 48–79 offload / 24–47 low_vram / 12–23 ultra_low（配 FP8）。
- **机制**：Qwen3-VL-8B 多模态条件（替代 umT5）对齐 Wan 2.2 A14B DiT，三种引导统一在一个端到端模型：A 文本描述、B 1–3 张背景参考图、C 1–3 张编辑后关键帧传播；Turbo 版用 Video Sparse Attention+高低噪双专家分阶段蒸馏压到 4 步（2+2，guidance=1），全程无掩膜、无抠像预处理，前景身份/动作保留、光照按新场景重打。
- **与你栈的关系**：短剧的场景替换/补拍利器——同一段表演换办公室/雨夜/校园背景不用重生成人物；PRO 6000 可跑 BF16 常驻档，Modal 上是新挂一套 Wan 权重（与 H3 栈并行、体积大）。注意默认 49 帧（4k+1），你的约 10 秒片段要分段或改帧数。
- **动作建议**：值得试但排在 TaoMate 之后。改动量中等（下 34 GB FP8+装节点+示例工作流）：先用 Task B 拿一段 p008 雨夜片段换背景图验前景保真，过关再考虑进短剧后期。

### 4. Dust（Sandflow）：图/文生成可编辑 sand3d 程序再执行出 GLB（12-15 权重发布补报）
- **链接/作者/日期**：[github.com/Sandflow-ai/comfyui-dust](https://github.com/Sandflow-ai/comfyui-dust)，Sandflow；权重 2026-12-15 发布，节点包 12-11 建仓；目录 12-18 版 trending 124★/+12。需 ComfyUI ≥0.47、32 GB 系统内存。
- **关键数字**：2B/4B/9B 三档（Qwen3.5 后训练）；ComfyUI 单文件默认 9B INT8 ConvRot 9.5 GB（RTX 30 系 12 GB+ 显存）、4B INT8 4.6 GB、2B BF16 4.4 GB（可 CPU）；作者口径量化与 BF16 分差 ≤0.02，9B 在其 3DCodeBench 0.475（自家基准、无独立复现，你的栈未测）。权重 CC BY-NC 4.0 非商用，Sand3D 库与节点 Apache-2.0。
- **机制**：不直接生成网格，而是写一段带命名部件与尺寸的 sand3d Python 程序，在受限子进程（Linux bubblewrap 隔离、禁文件/网络）里执行出 GLB；输出可编辑、可改参数，这是与 Direct3D-V3/Tatami 路线最大的不同。限制：无图像纹理（只有颜色/材质）、人物动物基本不行、大型拼装易失败、约百分之几的程序跑不通。
- **与你栈的关系**：与 AgentScape「AI 写程序建世界」同构——道具类资产（桌椅、茶具、建筑构件）可由图生成可编辑程序再进场景，与 Tatami 的 PBR 贴图正好互补（Dust 出几何、Tatami 出材质）。非商用许可证限制其进正式产品资产，作原型/参考实现没问题；PRO 6000 跑 9B BF16 18.8 GB 无压力。
- **动作建议**：值得小试。改动量小（Manager 装包+下 9.5 GB INT8+官方模板）：拿一张茶寮道具图跑 dust_image_to_glb，看程序可编辑性与部件命名质量，再决定是否接 AgentScape。

### 5. 目录新收录次要项（12-18 版）
- **链接/作者/日期**：[jalberty2018/awesome-comfyui](https://github.com/jalberty2018/awesome-comfyui) 2026-12-18 04:10 UTC 版「added to catalog today」。
- **关键数字/机制**：ComfyUI-FilmHouse（rookiestar28，1★，16 个 GPU 电影级 finishing 节点：锐化/调色/色调映射/胶片颗粒、带实时预览编辑器与预设——与 MiniMaxH3-Studio 同作者）；vflow.live 提示词包（0★，15,171 条 AI 视频提示词检索+LTX-2.5 8n+1 / Wan 3.0 4n+1 合法帧数计算，零 API key）；Bone-Studio Video Tiled Refine（0★，H3/LTX 空间+时间分块 hires-fix 二次生成）；Qwen-Image 2.1 MLX（0★，Apple Silicon 专用，与你无关）；其余多为 0–3★ API 聚合/工具类。另 HF 社区量化：strangelab 的 Qwen-Image-Edit 文本编码器 GGUF 对（5.09 GB，比 ggml-org 对小 447 MB、作者口径四项测试 conditioning 完全一致，2026-12-18 发布）——只对低显存有意义。
- **与你栈的关系**：FilmHouse 与短剧后期调色沾边但 1★ 太新；vflow 的合法帧数计算可作 LTX/Wan 备忘；Tiled Refine 与 TaoMate 超分路线重叠且无数据。
- **动作建议**：全部观察不装；FilmHouse 等星数与口碑上来、且短剧确需统一调色时再评估，改动量届时再算。

## 一句话结论
官方无新原生模型可跳过；今天最值得动手的是 TaoMate-RefVSR 用锚点图对拍 RelayVSR（短剧超分）和 H3 Accelerator 只开 Reference Cache 在 Pika 6 步下测一次收益，MoBack 换背景与 Dust 可编辑 3D 程序排其后。

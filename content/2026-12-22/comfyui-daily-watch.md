# ComfyUI 每日新模型与社区插件 · 2026-12-22

## 官方原生支持 / Partner 节点

- **无新版、无新原生模型**：ComfyUI 最新仍为 v0.49.3（2026-12-18）；[docs.comfy.org/changelog](https://docs.comfy.org/changelog) 顶部仍是已报过的 Partner 块（Seedance 2.6 4K/30s、Quiver Arrow 2.5、Rodin Rigging/Smart Low-Poly、HappyWan Prime 4K HDR、Gemini Decision 2），与昨日相同。今天的增量全在社区插件。

## 社区插件（按与你的栈相关性排序）

### 1. Lakonik/ComfyUI-piFlow v1.4.4——pi-H3 工作流改用 ComfyUI 内置 Spark-Attn
- 链接/作者/日期：[github.com/Lakonik/ComfyUI-piFlow](https://github.com/Lakonik/ComfyUI-piFlow)，Lakonik，v1.4.4 发布于 2026-12-21（上一版 v1.4.3 是 12-02 的 pi-H3 1.5 工作流）。
- 关键数字：602★、Apache-2.0，要求 ComfyUI ≥0.45.0；pi-H3 本体是 2–4 步、无 VAE 解码器的 H3 蒸馏路线（作者口径，你的栈未测）。
- 机制：标准 pi-H3 工作流在 ComfyUI ≥0.48.0 上改用核心内置 Spark-Attn，不再依赖外挂 Spark-H3 包；另修 GMFlow 在无 `torch.jit.script` 的 PyTorch 构建上的问题、非 Flux.2 模型的 Diffusers LoRA 加载、pi-Flow 采样器在 ComfyUI 0.49.0 上的崩溃。
- 与你栈的关系：这直接降低 pi-H3 vs Pika 6 步对照的装配成本——稀疏注意力走核心实现，少一个第三方 kernel 包在 Modal 镜像里对齐 CUDA/torch 版本；但 pi-H3 是另一套蒸馏权重与采样轨迹，不能叠在你的 Pika 6 步固定 re-noising schedule 上，只能整套换轨对照。
- 动作建议：等你拍板 pi vs Pika 时，用 v1.4.4 的标准工作流做同镜对照（改动量：装一个 custom node 包 + 下 pi-H3 1.5 权重，不动现有 010 套件）；现在不装。

### 2. MieMieeeee/ComfyUI-Mie-Tela 0.24.8——小文本编码器能跑但台词会读错，短剧别换
- 链接/作者/日期：[github.com/MieMieeeee/ComfyUI-Mie-Tela](https://github.com/MieMieeeee/ComfyUI-Mie-Tela)，MieMieeeee，插件 0.24.8 于 2026-12-21（目录 12-21 版 trending 212★/+15，今晨查 225★）。
- 关键数字：0.24.0 起兼容 Tela v0.5.25（新装默认 cu128，cu134 可选）；0.24.5 新增可选 Plato Key 小 Qwen3-VL 编码器，作者自测三个小编码器在中英文台词上都读错词，明确写「带剧本对白请保留 H3 32B 编码器」（作者口径）。
- 机制：Tela v0.5.25 改了 chunked attention 的计算方式，修了 Spark/Spectral 下的嗡嗡声（buzzing）；同 seed 升级后结果可能不同。0.24.1–0.24.6 还加了 RefMod 参考包创建/复用、从 output 直接续跑 latent、Ref2VA 音频编号修复。
- 与你栈的关系：你的短剧是台词驱动，32B 编码器不能为省显存换小——这条是替你排掉一个坑；反过来，Spark 注意力下的音频嗡嗡声修复与你的加速路线相关，若 010 套件出现类似底噪，Tela 的修法是现成参照。
- 动作建议：不装整包（与你原生 H3 节点路线重叠）；只记两条结论：编码器保持 32B、嗡嗡声先查 chunked attention。改动量为零。

### 3. bardisty/comfyui-open-h3-regenerate-2k——用 NVIDIA Open H3 把成片重绘放大到 2K/4K
- 链接/作者/日期：[github.com/bardisty/comfyui-open-h3-regenerate-2k](https://github.com/bardisty/comfyui-open-h3-regenerate-2k)，bardisty，2026-12-19 建仓、12-21 目录新收录。
- 关键数字：仅 1★、GPL-3.0，要求 ComfyUI ≥0.49.3；模型存储 FL2VA 约 50GB / Ref2VA IC 约 51GB / 两者+NVFP4 编码器约 78GB；作者在 RTX 5080 16GB 上测 150 帧 768p 双窗重叠渲染 166.1s（三次中位数），5 秒 2560×1440 FL2VA 三步约 5 分 5 秒（作者口径，你的栈未测）。
- 机制：不是传统超分，而是把已有视频当草稿、用 Open H3 以可控强度（start_sigma，0.7 最贴原片、0.8 开始改徽章/车牌细节、1.0 纯噪声重生）重新生成到 768p–4K，保全画幅与原音频、24fps 输出；FL2VA 三步加纹理，Ref2VA IC（需 ≥113 帧）更保脸/手势/运镜。长片用重叠窗口，10 秒 2K 临时文件约 10.6GB。
- 与你栈的关系：与你已看的 TaoMate-RefVSR（两步参考引导 480p→2K）、SeedVR2 是同一生态位，但它重绘幅度可调、且直接吃 H3 权重；风险也同源——脸和文字会被改写，短剧成片放大前必须逐镜查脸。PRO 6000/B300 显存够，瓶颈是 50GB+ 权重进 Modal Volume 的下载与冷启动。
- 动作建议：先收藏不装；等你定超分路线时，把它与 RefVSR 放同一镜短剧做脸部保真对照（改动量：装包 + 下约 50GB 权重，半天级验证）。

### 4. BenDLH/comfyui-krea2-efficient-edit——先全图跑几步读出编辑区域，剩余步数只算裁剪区
- 链接/作者/日期：[github.com/BenDLH/comfyui-krea2-efficient-edit](https://github.com/BenDLH/comfyui-krea2-efficient-edit)，BenDLH，2026-12-20 建仓、12-21 目录新收录（目录 7★，今晨 23★）。
- 关键数字：Apache-2.0，需先装 comfyui-krea2edit ≥1.2.5 及 Krea 2 权重；作者 RTX 4090 实测 Krea 2 Turbo fp8 8 步：2368×1776 局部编辑 107.5s→35.0s（3.1×）、最快 3.5×，1168×896 约 2.0–2.7×，全图 relight 自动回退只多花 0.1–0.2s（作者口径，你的栈未测）。
- 机制：前约 1/4 步全图采样，从模型自己的 clean-image 预测与原图差异读出编辑区域（相对阈值抗全局色偏、对齐 16px token 网格），把半去噪 latent 裁到该区域跑完剩余步数，再做中位色差校正+羽化贴回；框外像素逐像素不变，框超过全图 70%（max_crop）自动全图跑。
- 与你栈的关系：它绑 Krea 2 Identity Edit，你主力是 Qwen-Image/H3，不能直接装进现有工作流；但「早期预测定位→区域续算」是可迁移到 Qwen-Image 局部编辑与短剧定妆图微调的通用机制，且框外零改动正合你「原图不被覆盖」的版本管理习惯。
- 动作建议：不为它引入 Krea 2 全套权重；把机制记为 Qwen-Image 编辑加速的候选改造（改动量：自研节点约数百行，先验证 Qwen 早期预测的区域可读性）。

### 5. lrzjason/ComfyUI-EditUtils v1.7.1——修 Qwen-Image 2.1 参考图缩放，治编辑颗粒感
- 链接/作者/日期：[github.com/lrzjason/ComfyUI-EditUtils](https://github.com/lrzjason/ComfyUI-EditUtils)，lrzjason，v1.7.1 于 2026-12-21。
- 关键数字：281★、GPL-3.0；修复点很具体：`ref_resize_mode=area` 的缩放因子写反了，请求约 1MP（1024²）面积反而把竖版参考图缩得更小；一节点编码器此前没暴露缩放模式、所有参考图走 longest_edge，长边已是 1024 的参考图不重采样、会出颗粒感编辑。现 QwenImage21ConfigPreparer 与 QwenImage21EditTextEncode 默认改 `area`（约 1MP 参考），示例工作流同步更新。
- 机制：纯参考图预处理修复，不改模型与采样；同包还支持 MiniMax-H3-Image、MOSS-Image、FLUX.3 Klein 的编辑路由。
- 与你栈的关系：你用 Qwen-Image 做定妆/编辑时若参考图是竖版或长边恰 1024，旧行为会静默降质——这类「不报错但变糊」的坑与你之前遇到的权重静默加载失败同族，值得在自有工作流里核对参考图实际送入尺寸。
- 动作建议：若已装 EditUtils 直接升 v1.7.1（改动量：更新一个包）；没装也不必为此引入，但把「参考图送入约 1MP、竖版别被缩」加进 Qwen-Image 编辑检查单。

### 6. DenisKochetov/ComfyUI-FLiTo——Apple FLiTo 一步图生 3D，6.3 秒出 Gaussian splat 再转 GLB
- 链接/作者/日期：[github.com/DenisKochetov/ComfyUI-FLiTo](https://github.com/DenisKochetov/ComfyUI-FLiTo)，DenisKochetov，2026-12-18 建仓、12-21 目录新收录（目录 6★，今晨 8★）。
- 关键数字：要求 ComfyUI 0.49.0 + 支持 BF16 的 NVIDIA CUDA 卡；权重首下约 5.6GB（Apple SDF 路径再加约 1.1GB）；作者 RTX 4080 Laptop 12GB 实测 splat 6.3s、转彩色 mesh 出 GLB 全程 10.8s，推理约占 5.7GiB 显存（作者口径）；Linux A40 亦验证。模型是 Apple 机器学习研究许可证，仅限非商业研究，衍生模型同限。
- 机制：一步 FLiTo 推理（原 EMA checkpoint + LiTo Gaussian/voxel 解码器），PyTorch SDPA+窗口注意力、无需编译 CUDA 扩展；两条出 mesh 路：ComfyUI 内置 splat 提取，或 Apple 原生 SDF（FlexiCubes）同 tokens 双出。产物是顶点色、无 UV/PBR。
- 与你栈的关系：对 AgentScape 是「一张图→可交互 GLB」的快速资产入口，速度比 Direct3D-V3 多阶段路线快一个量级，PRO 6000 上更不在话下；但非商业研究许可证 + 无 PBR，决定它只能做原型验证、不能进正式资产管线。
- 动作建议：收藏待 AgentScape 需要批量道具原型时小试（改动量：装包+下 5.6GB 权重，示例工作流现成）；正式管线仍走许可证干净的路线。

### 7. roycho87/geiru_context_suite——H3 长链防退化：keystone 锚定首帧，50 镜链实测
- 链接/作者/日期：[github.com/roycho87/geiru_context_suite](https://github.com/roycho87/geiru_context_suite)，roycho87，12-21 目录 pushed 榜在列（249★，今晨 250★；同作者 Geiru Audio Splitter 已于 12-20 期报过，本条是其长视频防退化套件）。
- 关键数字：GPL-3.0；作者实测 50 镜链（约 5 分 20 秒、四场景、同 seed）普通续链到第 20 镜已崩，开启 degradation_protection 后保持干净；海滩链亮度损失第 10 镜：无保护 −28%、仅 keystone −22%、keystone+Keystone Attention −8%，30 镜约 −9%（作者口径，你的栈未测；全部测试用 ref2v turbo 8 步 rank-64 LoRA）。
- 机制：每镜续链都从上一镜尾帧起步、细节与颜色逐镜流失；Keystone 把第 1 镜首帧锁进每一镜的 latent 0，Keystone Attention 在 13 个亮度相关 block 上把注意力份额向 keystone 倾斜（balance 默认 10，context slice 模式约慢 5–10%），Context Noise 让模型读上下文而非照抄；Hybrid Windows 把一分钟以上长渲染拆重叠窗、显存只占一窗大小。
- 与你栈的关系：你的短剧是多镜续链且人物/服装一致性是命门，这套的「首帧锚定+亮度注意力」正对逐镜漂移；但它与 Pika 6 步的兼容性未见作者验证（作者用的是 8 步 turbo LoRA），且换场景要手动改 source_clip。
- 动作建议：先收藏；等短剧做整集多镜链时，用同一集对照开/关保护的脸与色漂（改动量：装包+按示例接线，约半天）；现在不进 010 套件。

## 次要一笔带过

- [roadmaus/ComfyUI-Continuity](https://github.com/roadmaus/ComfyUI-Continuity)（170★、目录 trending +5）：一个节点驱动 H3/LTX 2.5/Qwen-Image 2.1 等 11 个本地模型家族，带多镜时间线与 cast 参考复用；与你的图像工作台选型（找现成、不自研前端）相关，但它是 ComfyUI 内节点而非独立工作台，先观察。
- [zaffre001/woora](https://github.com/zaffre001/woora)（7★，目录新收录）：成图→分层 PSD→带头发物理/眨眼/视线的 2D 骨骼角色，rig 可在 Unity/Godot/浏览器播放；AgentScape 2D 角色路线的素材，暂无直接用途。
- [ukr8b3g-cmyk/ComfyUI-ACE-Music-Flash-Dial](https://github.com/ukr8b3g-cmyk/ComfyUI-ACE-Music-Flash-Dial)（1★，目录新收录）：ACE Music V1 Flash 的双语风格预设+歌词编辑+段落时间线节点；你 ACE 短剧 BGM 试跑包已备未批，真试时可顺带看它的预设组织。
- 目录其余新收录多为 0–1★ 的 API 转发节点（ModelPop/SparkRay/Kavel 等云端按次计费）与小工具（PromptHistory 运行史、ComfyUI For Dummies 聊天式搭工作流），无一与你的本地栈直接相关，忽略。

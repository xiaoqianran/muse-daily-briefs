# ComfyUI 每日新模型与社区插件 · 2026-12-27

官方无新版：最新仍 v0.50.0（2026-12-23，Forecast Cache / Kandinsky ImageSR 2.0 / Muse-Glimmer-1.5-30B 已在 12-24、12-25 两期报完），[docs.comfy.org/changelog](https://docs.comfy.org/changelog) 顶部 Partner 块与昨日相同，无新原生模型、无新 Partner 节点。今天增量全在社区，按与你栈（H3 BF16 / Pika 6 步 / RTX PRO 6000·B300 / Modal）的相关性排。目录依据 awesome-comfyui 2026-12-26 04:13 UTC 版（北京时间 12-26 12:13，昨日 08:03 简报之后出）+ GitHub 直搜补漏。

## 社区插件与模型

### 1. FastVideo 0.2.5——把 Pika H3 Flex 的 NVFP4 全流水线和 H3 续写做进了引擎，这是今天对你最重要的一条

- 链接/作者/日期：[haoailab.com/FastVideo/changelog/0-2-5](https://haoailab.com/FastVideo/changelog/0-2-5/)，UCSD Hao AI Lab，2026 年 12 月发布（页面未标具体日；目录 12-26 版记仓库 4918★/+16、约 15 小时前有推送）。ComfyUI 节点在仓库 `comfyui/` 下，`pip install fastvideo` 后拷入 custom_nodes；引擎本体 Apache-2.0。
- 关键数字（作者口径，你的栈未测）：本版 270 个 PR、新增 12 个模型。FastH3 OmniRef 在 4×B200 上 5 秒 1344×768 参考生视频 42s→14.7s（约 2.9×，作者称输出逐位一致，靠 exact-kernel 选择+VSA tile+VAE tile 切分+参考记忆化）；2K 解码 NVFP4 decoder 把解码 23s→5s；单 RTX 卡也能跑蒸馏 H3。注意 4 卡数字对你单卡 Modal 无直接意义，别平移。
- 机制：三件与你直接相关的新事。① **Pika H3 Flex 完整 NVFP4 流水线**：adapter merge→校准→量化感知蒸馏（QAD）→导出→推理全链，且有 per-task adapters——此前 Pika 只有 pruned INT8+FL2VA LoRA 一条路，现在多了一条 NVFP4 路，Blackwell（PRO 6000/B300）正是 NVFP4 的主场。② **H3 continuation**：Ref2VA 请求可带上一镜最后 5/22/39 帧+音频续写、突破 15 秒上限——和 PrefixStream/Motion Context 同一问题，但是引擎层实现。③ 模型 catalog 单 server 热切换+每请求选 LoRA+OpenAI 兼容 API，另有默认关的训练无关 token 削减（中段 block 横向相邻 video token 两两平均）。新模型还含 LTX-2.5、Qwen-Image-2.1、Wan2.2 S2V/Animate、Kandinsky 6、PAN 2 等；同时移除了 6 个旧模型族，升级前要看 breaking changes。
- 与你栈的关系：你的 010 是 ComfyUI 原生图+Pika 6 步固定 re-noising，FastVideo 是另一套引擎，进来等于换运行时、不是加节点；价值在两处——NVFP4 版 Pika 若画质守得住，PRO 6000/B300 上每步成本可能明显低于 INT8/BF16 路；单 server 多模型热切换正对你「双 ComfyUI 实例：一边出图一边跑视频」的未决问题，是现成的对照样本。风险：NVFP4 QAD 的画质与 Pika 固定 schedule 的相互作用作者未给对照表，B300（sm103）有 native VSA kernel 声明但你的卡未测。
- 动作建议：不进 010。值得单独排一次对照：Modal 上起 FastVideo 跑 Pika Flex NVFP4，与现 INT8 6 步同 seed 比脸/手/耗时（装引擎+拉权重+对照约半天到 1 天，GPU 花费先静态预检）。在此之前只收藏。

### 2. PM GOAT Director v1.0.2——H3 一镜到底分镜台，trending +25、专为逐段审批而做

- 链接/作者/日期：[github.com/promptmastery/ComfyUI-PM-GOAT-Director](https://github.com/promptmastery/ComfyUI-PM-GOAT-Director)，Prompt Mastery，2026-12-21 建仓，v1.0.2 于 2026-12-26 发布（适配 H3 Motion Context 1.0.0 且改为必需依赖）；目录记 47★/+25 trending，Registry 记 366 次下载、MIT。
- 关键数字：无作者耗时数据（编排层，不改采样）。分辨率 Fast 960×544（放大到 1920×1088）/ Pro 1280×720 / 9:16 / 1:1 / 自定义；作者视频口径推荐 12–16GB 显存、4060 8GB 也能跑（那是 INT8 混合模型口径，你的 BF16 链不适用）；示例工作流用 FL2VA+Ref2VA 混合 INT8 模型+Pika Flex 与 DMD 8 步 LoRA。
- 机制：建在昨日报的 H3 Motion Context 之上——整镜写成分段表（每段自己的提示词/长度/seed），逐段生成、面板内看片、re-roll 到满意才 approve，下一段从已批准段的 latent 续上；每段所有 take 保留可换回，改一段不动其余。Director 节点自己构建 Ref2VA conditioning 与 AV latent，输出 positive/latent/seed 等；Audio Lock 节点插在 Motion Context 与 sampler 之间做逐段对口型；项目落盘 `output/PM-GOAT/<name>/`（chain latents、clips、storyboard.json）。与 Nexus 全合一、Continuity Studio 的差：它不写剧本、不接管全流程，只做「逐段审批」这一件事。
- 与你栈的关系：逐段审批正是短剧批产的真实痛点（一段崩了不用整镜重跑），且示例链里就有 Pika Flex，说明作者的采样路径与你的不冲突——但它自己构建 conditioning/latent，进 010 前要确认能否挂你现成的 guider/sampler 与 6 步 schedule，而不是只能用它示例的 8 步配方；竖版 9:16 有档位，构图适配仍未知。Modal 无头链上它的面板交互用不上，价值在分段落盘与 take 管理的数据结构。
- 动作建议：收藏观察，不装。等下次做长链对照（Motion Context vs PrefixStream）时把它作为第三个候选同剧本串 5 镜（约半天）；现在零改动。

### 3. ComfyUI-Mie-Tela 0.28.0 / Tela v0.6.1——Spark 预热跳过 Pika 4+2、Prefix Noise、编码器用完即放

- 链接/作者/日期：[github.com/MieMieeeee/ComfyUI-Mie-Tela](https://github.com/MieMieeeee/ComfyUI-Mie-Tela)，MieMieeeee，插件 0.28.0 于 2026-12-26 发布，推荐运行时升 Tela v0.6.1（cu128 默认、cu134 可选）；目录记 271★/+11 trending，约 39 分钟前（目录时刻）有推送。
- 关键数字：无统一加速倍数。作者自述在 v0.6.1+One Shot 默认档下 Windows 与 WSL2 各完成过一次 498 帧 native upscale（WSL2 guest RAM 45.84 GiB）——这是能跑完的证明，不是速度数据，作者口径、你的栈未测。
- 机制：三处更新。① Stage 2 Spark Warmup 给 Native Upscale 与 RefVSR 用；关键细节——两个设置都不指定时，Tela 现在对 M+N 分段（**包括 Pika 4+2**）跳过二段预热，等于官方承认 Pika 分段链不该吃这层预热。② Prefix Noise：续写时给 video history 加扰动（含 masked Replay），是治长链越串越糊的又一招，和 geiru keystone 锚定是反方向（一个钉住、一个打散）。③ One Shot：编码完释放 H3 文本编码器，省的是常驻显存——32B 编码器在你链里是显存大头。另修竖版视频朝向处理（多个节点给 Tela 临时正置副本）。
- 与你栈的关系：你 010 不走 Tela 运行时，这条的价值是情报——Pika 4+2 跳预热、编码器用完即放、Prefix Noise 三个做法都可对照你自己的链有没有等价问题；尤其 One Shot 对应你 BF16 链的显存峰值构成。cu134 运行时与你 CUDA 13.x 镜像线的兼容是现成参考。
- 动作建议：不装、不换运行时。只记一条待查：你的 010 在采样阶段 32B 编码器是否还常驻显存，是的话释放时机值得抄（查代码约 1 小时，不动 GPU）。

### 4. ComfyUI-MFM（Mesh Face Motion）热度暴涨——GNM v4 头部网格做 H3 表演迁移的 guide，62★/+26

- 链接/作者/日期：[github.com/alisson-anjos/ComfyUI-MFM](https://github.com/alisson-anjos/ComfyUI-MFM)，alisson-anjos，2026-12-20 建仓，Registry v0.13.1 约 12-24/25 发布；目录 12-26 版 trending 62★/+26，Apache-2.0。12-26 期次要里提过 ComfyUI-GNM 0★ 同类包，这是已跑出热度的那个。
- 关键数字：统一 GNM v4 Body+Face 网格 37,105 顶点、383 个表情、无颈部接缝；依赖只有 numpy/opencv/scipy/ai-edge-litert，权重首次用自动下载。无作者耗时/质量测量数据（README 只给 5090 速度小节标题口径，本期未核到具体秒数，不编）。
- 机制：把源视频逐帧拟合 Google GNM v4 头模，渲染成黑底蓝头 mesh guide 视频，再喂给 H3 Ref2VA+专用 Face Motion LoRA（Alissonerdx，384p 版 compact 44MB / 512p 版 28MB，full 均 310MB，trigger `face_motion:`），让参考图里的人复刻源视频的表情、口型、眨眼、视线、转头。源视频不直接进 H3，身份不泄漏是设计卖点；原生 PyTorch+LiteRT，不用单独 venv/JAX。LoRA 作者自陈 experimental、强度口径还不一致（指南写 1.0、工作流注释写 2.0）。
- 与你栈的关系：短剧若要「真人演一遍、顾总/沈清晚复刻表演」，这是目前最完整的一条开源链，且 guide 只是视频输入、与 Pika 6 步不冲突；但你的现流程是定妆图+提示词驱动，没有真人表演素材这一环，引入等于改生产方式。竖版、双人同框（per_person 双色）有设计，未见竖版实测。
- 动作建议：收藏，不装。等你真有表演迁移需求时，先拿一条现有特写镜头做 mesh guide 质量检查再谈 LoRA（约半天）；现在零改动。

### 5. BSAI-MiniMAX-H3-Prompt 12-26 更新——官方特效模板入包，模板库到 750 个/36 分类

- 链接/作者/日期：[github.com/xm6018924/BSAI-MiniMAX-H3-Prompt](https://github.com/xm6018924/BSAI-MiniMAX-H3-Prompt)，xm6018924，2026-12-26 新增官方特效大片分类；目录 pushed 列表记 35★。MIT。
- 关键数字：新增 10 个官方特效模板（爆炸/花开绽放/子弹时间/暗黑魔法/火焰吐息/四季更替/亲吻环绕/螺旋上升/风暴魔法/楚门的世界），源自 MiniMax-H3 官方特效文本嵌入（B站 BV1YWS3zFEzG），全库 750 模板/36 分类；特效模板纯文生即可、时长 6–8 秒。无耗时数据（提示词层）。
- 机制：本地 GGUF LLM（Qwen3 家族，可选 mmproj 看图）或远程 API 把一句话扩成 H3 三段式标准格式（integrated_multimodal_description + overall_soundscape + non_diegetic_music），另有模板节点一键出提示词。与已报的 Prompt-Rewriter（464★，本地改写）、SandTie PromptRig（确定性拼装、0 显存）的差：这家卖点是模板库体量+官方特效原样收录。
- 与你栈的关系：模板是纯文本资产，不进采样链、与 Pika 6 步零冲突；10 个官方特效模板可直接抄进你的分镜提示词库试，本地 GGUF 改写那半与你现有流程重复。注意模板源自官方嵌入文本，商用边界随 H3 本体许可证。
- 动作建议：只抄模板不装包——把 10 个特效模板文本存进提示词库，下次分镜顺手试一条（约半小时）；节点包本身忽略。

## 次要一笔带过

- 目录 12-26 版新收录全是 API 转发与小工具：[ComfyUI-Flatkey](https://github.com/flatkey-ai/ComfyUI-Flatkey) 1★（一个 key 转发 Seedance/Kling/H3/Wan 等云端 API，按量计费——云端转发非本地支持，你有 Modal 本地链，忽略）、ComfyUI-SinoGate 0★（Seedream 5.5/Qwen-Image 3.0/Wan 3.0 云端转发，同理忽略）、VFXShowdown 0★（16GB 卡出 2K/4K 贴图+EXR 工具，影视后期向记名）、Workflow Parameter Presets / Matthew Converter / PromptBox 等 0★ 小工具。
- 热度延续不重复展开：H3 Motion Context 1590★/+46（昨日已报 v1.0）、MiniMax H3 Experiments 121★/+18（昨日已报）、TaoMate-RefVSR 141★/+11（12-19 已报）。
- [WASasquatch/liteca-comfyui](https://github.com/WASasquatch/liteca-comfyui) 20★/+7 trending：LiteCa 低秩特征缓存的独立 ComfyUI 移植（12-15 建仓，MAINodes 里的实验 LiteCa 已报过，这是另一实现）——作者 4090 口径 H3 20 步 228s→96–143s（作者口径、你的栈未测），但预设按 8/12/20/50 步规划，Pika 6 步没有对应档、缓存跳步与固定 re-noising schedule 相冲，不进你的链；Qwen-Image 50 步链是它真正的主场，记名即可。
- Qwen-Image / LTX / Wan 方向近 48 小时 GitHub 直搜除 FastVideo 新增的 LTX-2.5、Qwen-Image-2.1、Wan2.2 S2V/Animate 引擎支持外，无值得单独报的新插件或新权重；r/comfyui 热点与上面 trending 基本重合。

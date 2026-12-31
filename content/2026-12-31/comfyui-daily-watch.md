# ComfyUI 每日新模型与社区插件 · 2026-12-31

官方无新稳定版：最新仍 v0.50.0（2026-12-23），[docs.comfy.org/whats-new](https://docs.comfy.org/whats-new) 顶部仍是 12-20 至 12-26 那一周，Changelog 顶部仍是 v0.50.0 块，无新原生模型。近 48 小时合入 master 的只有 Manager 升 4.8（PR #18737，12-29）和价格徽章类小改。今天增量在社区：一套对口 Pika 6 步的 H3 合并权重、一个不换权重加速 VAE 的插件、H3 宽景别脸修复进 trending。目录依据 awesome-comfyui 2026-12-30 04:11 UTC 版（北京时间 12-30 12:11）+ GitHub 直搜补漏（近 48 小时新建：H3 29 个、Qwen-Image 16 个、LTX 7 个、Wan 12 个仓库）。

## 官方原生支持

无新增。RAVU（PR #18674）、Nano Banana Router（PR #18644）状态未变，仍在 master 未进稳定版，不重复报。

### Partner 节点（云端 API，与本地原生分开）

- Qwen-Image 3.5 在途未合并：[PR #18770](https://github.com/Comfy-Org/ComfyUI/pull/18770)，bigcat88，2026-12-30 开。把 `qwen-image-3.5` 加入 Qwen Image 3 文生图与 Edit 节点，新增 background、reference-image、mode 选项，Edit 参考图上限由 3 张升至 10 张。属云端 Partner 节点，不是本地权重，价格未核、未进任何版本。动作：等合并后再报正式条目，今天只记在途。

## 社区插件与模型

### 1. HyperXR Minimax-H3-SingularityV3-x-10ErosMax-ORBIT——对口 Pika 6 步的 H3 合并权重

- 链接/作者/日期：HF 仓库 `HyperXR/Minimax-H3-SingularityV3-x-10ErosMax-ORBIT`（原文链接经二手页核对：[neyrolearn.cloud](https://neyrolearn.cloud/en/news/hyperxr--minimax-h3-singularityv3-x-10erosmax-orbit/)），HyperXR，2026-12-30 发布、12-31 更新。
- 关键数字（作者口径，你的栈未测）：20.1B 非 turbo 格式；BF16 约 37.5 GiB（作者称需 48GB+ 显存或 offload），INT8 ConvRot 约 21.2 GiB（作者称 16–24GB 卡可用）；高质量 20–29 步，或接 Pika-H3-Flex adapter 走 6 步，作者给的 sigma 为 `1.0, 0.972973, 0.923077, 0.8, 0.571429, 0.333333, 0.0`，Ref2VA 强度 0.85–1.0。
- 机制：不是简单权重平均，而是 ORBIT 合并——相对基座 Comfy-Org/MiniMax-H3 做 task-vector 插值，合并 Singularity V3 与 10Eros-Max 两个微调版；BF16 源合并后再量化，INT8 版把边界块 0/1/48/49 与 AdaLN 层保留 BF16/FP32，rank-8 AdaLN、FP32 AdaLN 权重，作者称 LoRA 兼容性 100%。
- 与你栈的关系：本期与「H3 BF16 + Pika 6 步」最直接对口的新权重——BF16 版在 PRO 6000 96GB 上可整驻，Pika 6 步路径作者已写明参数，不用自己摸。但合并类权重画质与人脸一致性全是作者口径，且 10Eros 系偏 uncensored 取向，短剧人脸锁定需同 seed 对照原版。
- 动作建议：列为同 seed A/B 候选，不直接替换 010 的 Pika 权重。最小验证：下 BF16 版约 37.5 GiB，拿一条已定稿的短剧镜头同 seed、同提示词跑 6 步对照脸与台词口型（约半小时含下载）。

### 2. ComfyUI_RS_Fast_VAE——不换权重、不改工作流，patch 原生 VAE 提速

- 链接/作者/日期：[github.com/raspie10032/ComfyUI_RS_Fast_VAE](https://github.com/raspie10032/ComfyUI_RS_Fast_VAE)，raspie10032，2026-12-30 建仓，同日发到 v0.2.1，1★、GPL-3.0。热度低，但数据完整度在新建仓库里少见。
- 关键数字（作者口径，你的栈未测）：Qwen-Image 2.1 静图 VAE 编解码中位 1.459×（范围 1.287–1.631×，无一达 2×），24/24 输出逐字节一致；2048×2048 重复解码峰值进程内存 6,028→2,740 MiB（−54.5%）；Wan 2.1 1280×720×81 帧解码集成前实验 28.59→20.67 秒、板级显存峰值 10,737→4,535 MiB，作者明说集成版 0.2.1 无新测速。
- 机制：内存中 patch ComfyUI 原生 VAE Encode/Decode，不加新节点、不换权重、不改工作流；自带 CUDA/Triton kernel，按输入估算成本选路，失败自动回退原生路径；Wan 长片段用 pinned 系统内存分条流式解码降显存。与 LiveVAE（换 VAE 权重、输出约 38 dB cross-PSNR）不同，这条是逐字节一致的无损加速。
- 与你栈的关系：Qwen-Image 2.1 与 Wan 2.1/2.2 VAE 都覆盖，不碰采样器，与 Pika 6 步无冲突。但作者只在 Linux + ComfyUI 0.49.3 + PyTorch 2.14.0+cu130 + RTX 4070 Ti SUPER（SM89）/5060 Ti（SM120）测过，部分 kernel 要求精确库版本与 SM89/SM120——PRO 6000 同为 SM120 有机会吃到，B300（SM103）未测、可能只走原生路。
- 动作建议：等成熟，或在 Modal 镜像外单独 A/B，不要直接进生产镜像。改动量小（装一个 custom_node），风险在版本耦合；先核你的镜像 PyTorch 版本对不对得上。

### 3. VRGDG Custom Node Pack 的 H3 Face Fix——宽景别脸糊的两遍修复，进 trending

- 链接/作者/日期：[github.com/vrgamegirl19/VRGDG_CustomNodePack](https://github.com/vrgamegirl19/VRGDG_CustomNodePack)，vrgamegirl19，仓库 2026-09-28 建，目录 12-30 版 trending 31★/+14，今早实时 36★。
- 关键数字（README 口径，你的栈未测）：200 个节点的综合包，热度来自 Face Fix for MiniMax H3——HQ 与 LowVRAM 两套两遍式工作流，同时保存修复/未修复版，多人版亦有；依赖 ComfyUI-LTXVideo、KJNodes、VideoHelperSuite，HQ 版需 H3-Causal-Upsampler、LowVRAM 版需 latent upscaler；首跑下载 u2net_human_seg.onnx 168 MB，多人版再加人脸识别模型 39 MB。无耗时/显存实测数字。坑：Registry 1.0.0 版缺 H3 节点，Manager 只给 1.0.0 时必须手动 git clone，且只能留一份。
- 机制：宽景别里人脸像素太少发糊，修复 pass 把人脸区裁出放大重绘再贴回，与 FaceRefine 同类；包内另有 LTX & H3 组 23 节点（guidance/sigma、首尾帧 guide、looping、connected chunks、DMAD + Long Scenes pass2）、MAGI-2 Speed 4 节点、LoRA 训练 14 节点。
- 与你栈的关系：短剧宽景别脸糊是真实痛点，这是现成两遍式方案；但它和 Pika 6 步单遍路线是两套流程，叠加方式未明，修复 pass 的额外耗时也要算进单镜成本。
- 动作建议：值得在 010 套件外单独试一条 Face Fix H3 Easy 短片段验证脸部收益，改动量中等（多装 3 个依赖包 + latent upscaler，约 1 小时）。装的时候记住手动 clone，不要用 Registry 版。

### 4. comfyui-character-studio——本期新建仓库 star 最高，Qwen-Image 角色定妆 UI

- 链接/作者/日期：[github.com/babureddy-h/comfyui-character-studio](https://github.com/babureddy-h/comfyui-character-studio)，babureddy-h，2026-12-30 建仓，16★、MIT。`comfyui created:>=2026-12-30 stars:>5` 全站仅 2 个仓库，它是第一。
- 关键数字：6 个节点、零额外 pip 依赖；默认本地栈 Qwen-Image 2.1 Turbo Q8_0 GGUF 7.1GB 或 INT8 ConvRot 6.8GB + qwen3vl_8b INT8 文本编码器 8.7GB + VAE 644MB；作者参数 Turbo 8–12 步 CFG 1.0–1.8、Base 20–25 步 CFG 3.5–4.0。
- 机制：Face Builder 内置最多 6 张参考图卡片、每张可打多个人脸属性标签（脸型/眼睛/发型/肤质等），拼成结构化 `face_config_json`；Body Builder 用动画 SVG 人体模型调比例；Character Sheet 生成 8 角度 turnaround 与 3×3/6×3 表情表；Reference Tensor Router 把参考图批成张量喂 Qwen-Image-Edit/FLUX Kontext；预设含 MiniMax H3 的 `<Picture 1>` token。
- 与你栈的关系：对短剧角色定妆/角色表这一步是现成 UI，不改模型权重，PRO 6000/B300 都无压力；价值在多参考图+标签化替代手写长 prompt，但一致性效果无第三方验证，仓库才一天大。
- 动作建议：可装进图片工作流试角色表生成，低风险（约 20 分钟）；不要指望它替代 H3 侧的人脸锁定。

### 5. ComfyUI Reference Loader——目录新增最高星（4★），H3 帧数自动对齐 17n+5

- 链接/作者/日期：[github.com/grimztha/Comfyui-reference-loader](https://github.com/grimztha/Comfyui-reference-loader)，grimztha，仓库 2026-09-01 建、目录 12-30 版新收录，4★、GPL-3.0。是旧仓新收录，不是新项目。
- 关键数字（README）：视频解码字节预算默认 8 GiB，图片累计上限 500 MP / 4096 帧，波形抓取上限 250 MB；依赖 torch/numpy/pillow/av，无额外模型权重。
- 机制：节点内可视化加载/裁剪参考素材——图片可视裁剪框、宽高比锁定、百万像素预算、VAE 尺寸对齐；音频波形拖拽裁剪；视频 filmstrip 时间线、In/Out 裁剪、freeze marker，并内置帧数对齐预设：Wan/Hunyuan `4n+1`、LTX/Cosmos `8n+1`、MiniMax H3 `17n+5`。
- 与你栈的关系：H3 参考图/参考视频进工作流前的人工裁剪能直接用，帧数自动对齐省手算；纯加载工具不碰采样，Modal 上装了也不影响显存。
- 动作建议：可装进 H3 参考工作流试，改动量小（替换 Load 节点）。注意 README 安装命令 clone 的是 `sthao42/Comfyui-reference-loader`，与仓库属主不一致，装之前核对来源。

## 次要一笔带过

- 目录 12-30 版新增共 18 项，最高 4★（上条），其余 17 项全 0★：WinkyUpscaler 2 超分节点（Detailed 10.21M/Fast 1.62M 参数、无 benchmark）、两个 0★ 云端 API 网关（Orvado、ModelTunnel，声称调 Kling/MAGI-2/Seedance 等，模型名与价格未核实，不建议充值验证）、WildcardBridge、MOV 拖放、8 路混音、文件浏览器、PromptLingo、眼睛 mask、不可见水印、RenderSlip 计时等小工具，忽略。
- 目录 trending 增量（已报过只给数）：ComfyUI 本体 +186、PixRenderer 324★/+27、GNM 53★/+24、Code2Video 79★/+17、H3 Director 3212★/+12、AmaFloat 目录 104★/+19（今早实时已 208★，社区已有 MOSS-Image AmaFloat 版 7.00 GB vs 原 10.16 GB；H3 大 DiT 仍未测，状态同前几期）、TaoMate-RefVSR 185★/+12（12-19 已报，热度回升）。
- ComfyUI_LiveVAE（BobRandomNumber，0★）更新数字：作者在 RTX 5070 Ti 上 124 帧 1344×768 热解码，原生 H3 VAE int8 约 17 秒、LiveVAE int8_convrot 2.0 秒、峰值显存约 3.3 GiB（作者口径，你的栈未测）。LiveVAE 本体与 Banzhang-All 节点版前几期已报，这条只是新封装的实测数，记名。
- QuantFunc/ComfyUI-QuantFunc v0.0.26（169★，12-29 发布）：闭源签名 Engine 二进制替换推理引擎，作者称最高 14.5×、覆盖 H3/LTX-2.5/Krea-2、6GB–96GB 自适应共驻。供应链风险高、无独立复现，只观察不进镜像。
- sfumato-ai/tela v0.6.3（3,458★，12-30 发布，Mie-Tela 的引擎本体）：新增 cu134 构建（需驱动 CUDA 13.0+/R580+）与 cu128 回退；功能级 changelog 未能核对（GitHub API 限流），不编造，等核实后再决定是否单独立项。
- 同类合并权重还有 kakkkarotto/Abomination_H3（Tri-PRISM 三路合并、INT8 ConvRot 约 21GB、作者建议 6–8 步），证据比 ORBIT 更薄，记名排在其后；unNyx 的 H3 GGUF 包主打 AMD/Apple/16GB 卡，对 PRO 6000 BF16 栈无增量，忽略。
- LTX 近 48 小时新建 7 个仓库全 0★，无新模型/量化；Wan 新建 12 个除 RS Fast VAE 外均为 0–1★ 工作流包与付费 API 节点；Qwen-Image 无新量化（搜索命中的 ChatR Labs 量化是 11 月旧仓被重新索引，不是新东西）。r/comfyui 近 48 小时热点未能取到，不编造。

# ComfyUI 每日新模型与社区插件 · 2026-12-21

## 官方原生支持 / Partner 节点

### 无新版：最新仍为 v0.49.3（2026-12-18），changelog 顶部与上期相同

- **链接/日期**：[docs.comfy.org/changelog](https://docs.comfy.org/changelog)（本期 2026-12-21 08:03 CST 实查顶部）；最新 tag v0.49.3 为 2026-12-18，上期已更正报过。
- **关键数字**：顶部仍是上期那组 Partner 更新——Seedance 2.6 原生 4K/30s 同步音频、Quiver Arrow 2.5 + Icon Set、Rodin 3D Rigging/Smart Low-Poly、HappyWan Prime 4K/4K HDR、Gemini Decision 2；其下是 v0.49.2 的 Seed3D 3.0、Hi3D 3.0、VEED Fabric 2.0、Recast Pro、LTX Layout/AlphaGen、Nano Banana 3 mask/upscale。
- **机制/分类**：以上全部是 **Partner 节点（云端 API、走 Comfy credits）**，不是本地原生支持；本期**没有新的官方原生模型架构**，也没有新的 Partner 块。What's New 最新一周仍停在 12-06 至 12-12。
- **与你栈的关系**：H3 BF16 / Pika 6 步 / PRO 6000 / B300 均无新动作；不用为这期升 ComfyUI 版本。
- **动作建议**：忽略，继续用现有版本；等下一个 v0.50.x 或 changelog 出现 New Open-Source Model Support 再看。

## 社区插件与模型

### 1. HyRo34/Minimax-H3-Temporal-Latent-Upscaler v2.1：H3 时间 latent 4x 去拖影，63★

- **链接/作者/日期**：[github.com/HyRo34/Minimax-H3-Temporal-Latent-Upscaler](https://github.com/HyRo34/Minimax-H3-Temporal-Latent-Upscaler)，作者 HyRo34，仓库建于 2026-11-21，本期直搜显示 2026-12-20 20:43 UTC 有更新（README 已到 v2.1）；权重在 HF BobMcoy/MinimaxH3_Temporal_Upscaler4x。
- **关键数字**：63★、2 fork、29 commits；V2 时间放大权重为 BF16 safetensors（体积 README 未标注，本期未核到，不编）；作者口径（RTX 4060 8GB、你的栈未测）：3s 384p 学习流约 90–105s，3s 768p 生产流约 145–170s，超清流 145–210s；实验流 5s 480p 约 1.6–2.0 分钟、5s 768p 约 3.8–5.6 分钟。要求 ComfyUI Core v0.48+。
- **机制**：H3 的 3D VAE 时间上 4x 压缩，快肢体/武器/甩镜会 smear/rope 成鬼影。它在 **latent 空间**按 17 帧块打运动分（零 VAE 解码）：静块 1x、中速 2x、快速 3x、极端单遍原生 4x（微调的 DeGhostTemporalBridge）；只裁高速段加前后各 1 个锚块做 2 步 Pass-2 修复再拼回，静片自动跳过 Pass 2（0 步）；音频按同一 hold_map 拉伸保口型同步。可选 Pass-3 接 TaoMate-RefVSR（上期报过）做空间放大到 1080p/最高 4x，并把 I2V/FL2V 关键帧与 Ref2V 参考图按真 HD 重编码（作者口径 +4 dB）。
- **与你栈的关系**：正对你短剧快动作镜头（打斗/转身/甩镜）的拖影问题；但它自带整套 2–3 pass 工作流与混合权重（Hybrid-DMAD/DopeRef INT8、FlashGen LoRA 等），不是插进你现有 BF16+Pika 6 步图里的小节点。PRO 6000/B300 显存不是瓶颈，8GB 护栏对你无用；要借的是「运动块检测 + 只修高速段」这一段。
- **动作建议**：**等成熟/借思路，暂不整包装进主工作流**（改动量大：新权重目录 models/h3_temporal_models + 5 套工作流）。若某集快动作拖影明显，先单独跑它的 01 学习流（仅 Core v0.48+）验证去拖影效果，再决定是否只摘 Pass-2 节点。

### 2. Red's MiniMax Outpaint v1.1：H3 视频扩画布（竖横互转），目录新收录，7★

- **链接/作者/日期**：[github.com/hdmotionpersonal/RedsMiniMaxOutpaint](https://github.com/hdmotionpersonal/RedsMiniMaxOutpaint)，作者 hdmotionpersonal，建仓 2026-12-13，awesome-comfyui 2026-12-20 04:10 UTC 目录新收录（当时 2★，本期实查 7★、3 fork、GPL-3.0），v1.1 为默认分支。
- **关键数字**：默认权重 minimax_h3_ref2va_pruned_int8_convrot + ReFrameVideo-H3-LoRA-v1 + ref2v Turbo 8 步 LoRA（rank 20 BF16）+ qwen3vl_32b NVFP4 编码器；采样默认 Turbo 开 12 步 / 关 30 步，euler_ancestral；滑窗默认 window 124 帧、overlap 39、sequential 4 步、carry 22（均对齐 17n+5）；输入须 24fps，画布对齐 32px 网格。作者未给耗时/加速数字，Turbo 速度不可核。
- **机制**：一个节点内做可视化画布编辑（拖边扩图、比例预设、feather 羽化）、最多 3 张参考图（<Picture 1..3>，源片恒为 <Video 1>）、token 预算自动计算、H3 LIVE 实时预览、headless HTTP API + Python CLI + 可移植 agent skill。v1.1 新增原生 H3 Context Windows 滑窗长片扩画（作者自标 experimental，长片接缝与内存未充分验证）；纯裁切无新增空间时跳过扩散、直接 VAE 编码。
- **与你栈的关系**：你竖屏短剧若要出横版/方版宣发切条，这是现成路线；但默认是 INT8 pruned + Turbo LoRA，与你 BF16+Pika 6 步不是同一采样栈，换权重/LoRA 要在 Advanced 里改，且滑窗依赖带 Context Windows 的 ComfyUI 版本。PRO 6000 上显存宽裕，KJNodes 的低显存优化可关。
- **动作建议**：**有横版需求时小试**（改动量中：克隆 + 下 ReFrame LoRA + 改权重选择）；没有多比例交付需求就先收藏，等滑窗脱离 experimental。

### 3. SYSTMS-POSE：Sapiens2 面部姿态 rig 驱动 Wan/LTX/H3，trending +22，约 240★

- **链接/作者/日期**：[github.com/systms-ai/ComfyUI-SYSTMS-Pose](https://github.com/systms-ai/ComfyUI-SYSTMS-Pose)，作者 systms-ai，建仓 2026-12-07，12-18 在 X 宣布，Registry 版 v0.2.0（约 4 天前）；目录 12-20 版 trending 239★ +22，本期搜索显示约 244★、21 fork、MIT。
- **关键数字**：依赖 kijai 的 ComfyUI-Sapiens2 加载器 + Facebook Sapiens2 Pose 权重（0.4B/0.8B/1B/5B，作者荐 1B，体积未核）；口型同步走本地 CPU ONNX（可选 LLM 精修）；节点为 V3/Nodes 2.0 schema。
- **机制**：从单张肖像建 Sapiens2 raw_308 稠密面部 landmark rig，做表情关键帧 morph、音素级口型、概率驱动的 ambient face life（眨眼/微表情预设 natural_calm/happy/nervous 等）、虚拟相机运动预设（handheld/vertigo_dolly/whip_cut_beats 等），输出姿态点序列去条件化姿态驱动的视频模型——README 明列 Wan 2.2 Fun VACE/Fun Control、LTX 2.5、MiniMax H3。卖点是不需要真人驱动视频。
- **与你栈的关系**：你短剧是 H3 参考图驱动、TTS 双人配音，口型与表情一致性正是痛点；但 H3 原生姿态条件通路是否吃这套点序列、与你锚点图续拍流程怎么接，作者未给 H3 实测数字。Wan/LTX 路线相对成熟。
- **动作建议**：**观察，不急装**（改动量中：两个节点包 + Sapiens2 权重 + 新条件通路）。等出现 H3 实测工作流或你决定试 Wan/LTX 姿态驱动时再装 1B 版验证。

### 4. Hearmeman24/ComfyUI-MiniMaxRefPack：H3 Ref2V 参考管理 + VLM 自动写六段提示词，47★

- **链接/作者/日期**：[github.com/Hearmeman24/ComfyUI-MiniMaxRefPack](https://github.com/Hearmeman24/ComfyUI-MiniMaxRefPack)，作者 Hearmeman24，建仓 2026-08-14，本期直搜显示 2026-12-20 13:17 UTC 更新；47★、9 fork、MIT，可从 ComfyUI Manager 搜 MiniMax References Manager 安装。
- **关键数字**：一个节点 20 个输出（18 个参考 socket + prompt + debug）一次接线；图片版节点最多 9 图、11 输出；本地提示词服务自动扫 1234/11434/8080/8000/1337/5000 等 loopback 端口（LM Studio/Ollama/llama.cpp/vLLM），约 1 秒扫完。
- **机制**：参考图/视频/音频直接拖进节点 UI（不用一堆 loader 节点连线），tile 上直接标 <Picture 2>/<Video 1>/<Audio 1> 的真实标签序；视频音轨默认抽出作独立音频参考；多模态模型看参考素材按 H3 官方六段格式自动写提示词（standard/replacement/auto 两类 register），可走 OpenRouter、本地 OpenAI 兼容服务（素材不出机，本地版视频只能抽 6 帧、无音频，节点会明说）或 none 直通；整套配置可存 JSON 跨机器/跨 pod 携带。
- **与你栈的关系**：你短剧多参考（定版锚点图 + 场景图）正是它的场景，标签序可视化能少踩 <Picture N> 对错位的坑；但你已有固定提示词写法与锚点流程，自动写提示词的收益要实测才知道。Modal 上跑时注意 localhost 指 ComfyUI 所在机，本地 VLM 要同机或手填 api_base。
- **动作建议**：**可小试**（改动量小：Manager 装包 + 在副本工作流里替换参考接线，先用 prompt_provider=none 只用管理功能）。自动提示词先别进正式集，拿一集旧分镜 A/B 再说。

### 5. SeedVR2 Long Video Stream：长视频 SeedVR2 超分落盘分窗 + 断点续跑，目录新收录，1★

- **链接/作者/日期**：[github.com/zyd232/ComfyUI-SeedVR2-LongVideoStream](https://github.com/zyd232/ComfyUI-SeedVR2-LongVideoStream)，作者 zyd232，建仓 2026-12-19，目录 12-20 版新收录；1★、GPL-3.0，作者在 ComfyUI 0.48.0 上开发测试。
- **关键数字**：默认 2x 放大、window 49 帧（约 2 秒@24fps，须 4n+1）、overlap 8 帧、inner_overlap 3、libx264 CRF 16；4K 默认 overlap 的 checkpoint 尾巴约 759 MiB；作者提醒连 images 输出时 1080p 1 分钟约 33 GiB RAM、4K 约 133 GiB。
- **机制**：与官方/numz 的 SeedVR2 节点不同，它把长视频切成重叠窗逐窗超分、成品段落盘、raised-cosine 混合重叠区再拼 MP4，内存只随窗大小不随片长；每窗完成即原子写 checkpoint（manifest + segment mp4 + overlap tail），中断/取消/进程退出后同图同参重跑只补未完成窗，至多损失在飞的一窗。走原生 VIDEO 输入不需 VHS，保留原音频；权重用普通 UNETLoader/VAELoader 加载，不自带。
- **与你栈的关系**：你成片目前 13–15s 短集，整片进内存毫无压力，这个包的长片/续跑优势用不上；但若以后做合集长版或 Modal 上跑长超分怕中断白跑，它正对症。注意 Modal 临时盘上 checkpoint 要落持久卷才有续跑意义。
- **动作建议**：**先收藏不装**（改动量小，但当前无场景）；出现分钟级长片超分需求时再装，先拿 1 分钟素材验接缝。

### 6. 目录与直搜次要项

- **OrbitX2V 星数跳涨 + Realita 4-bit**：[OrientLuna/ComfyUI-OrbitX2V](https://github.com/OrientLuna/ComfyUI-OrbitX2V) 上期已报 v0.8.0，目录 12-20 版 trending 21★ +21（单日翻倍）；同作者 HF 新放 OrientLuna/MiniMini-H3-Realita-4-bit：SenseNova-Realita 的纯 4-bit W4A8 量化单文件 11.68 GiB，原生 ComfyUI 零节点可载（AsymW4A8Int8Layout），面向 10–16GB 卡——你的 PRO 6000/B300 用 BF16 即可，忽略，仅作低显存路线备忘。
- **ItsGemTools**（gemBeBetter，5★，目录新收录）：剪映/PS 式调色与面部处理 + 方形 tile 分块放大，零外部模型纯算法实时预览；后处理小工具，需要时再装。
- **REDs MiniMax Latent Player**（hdmotionpersonal，2★，目录新收录）：用 TAEH3 预览 .h3latent 文件再决定是否排队，支持 combined/纯视频/纯音频 latent；你若开始存 latent 复用可看。
- **ComfyUI Anima Merge Layer-wise**（rikunarita，1★）：Anima 2.9B/3.8B 逐层 Slerp/Linear 合并，兼 Cosmos Predict 2 2B；与你栈无关。
- **DeusSPEED**（0★，目录新收录）：谱采样 + CFG 复用 + transformer 特征缓存，四预设，仅在 MOSS-Image SFT 上测过、其余 adapter 实验性；H3 未验证，观察。
- **ComfyUI-MFM (Mesh Face Motion)**（0★，目录新收录）：Google GNM v4 3D 头网格提取/重定向/换脸/纹理烘焙；3D 方向，与当前短剧无关。
- **ComfyUI-ACE-Flash-Cpp-Q4**（0★）：ACE Music Flash LM 的 Q4 GGUF 后端（acemusic-lm）；官方 ACE Music V1 Flash 已原生支持，量化后端观察。
- **Film Stills**（0★）/ **SDR to HDR**（0★，作者自称 200+fps、12 小时上限，未核）：电影剧照参考检索 / SDR 转 HDR，宣称数字无第三方验证，不装。
- **huchukato/ComfyUI-PerfectVideoResolution**（6★，12-20 更新）：Wan 2.2 / H3 / LTX 分辨率预设 + 智能 resize 合一节点（H3/LTX 整除 32、Wan 整除 16）；小工具，你手填尺寸无痛点则忽略。
- TaoMate-RefVSR（77★ +13）、MiniMax H3 Accelerator（70★ +7）、MoBack（99★ +5）仍在 trending，均为前几期已报，不重复展开。

## 一句话结论

官方无新原生模型、Partner 块未变；社区这期最值得看的是 HyRo34 的 H3 时间 latent 去拖影 v2.1（借 Pass-2 思路）和 Red's Outpaint v1.1（竖横互转），RefPack 可小试，SYSTMS-POSE 与 SeedVR2 长片流先观察收藏。

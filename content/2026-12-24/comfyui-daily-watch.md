# ComfyUI 每日新模型与社区插件 · 2026-12-24

## 先更正昨日一条

昨日简报写「官方无新版、无新原生模型」，错了。[docs.comfy.org/changelog](https://docs.comfy.org/changelog) 顶部已换成新块：原生新增 Muse-Glimmer-1.5-30B、Kandinsky ImageSR 2.0、Forecast Cache 节点、YuE2 编码节点，一批新 Partner 节点和新模板。第三方 FramesField 称 Comfy-Org 已于 2026-12-22 20:09 UTC 把 master 的 `comfyui_version.py` 升到 v0.50.0 并发布该版 changelog，但 GitHub Releases 打包版当时还没跟上（该站称仍停在 v0.49.0；我们此前记录的最新 tag 是 12-18 的 v0.49.3，两处口径不一致，本期未实测 tag 状态）。稳妥说法：**新功能已进 master / changelog，是否已进你能直接拉的稳定 tag，要拉之前先核**。下面按与你栈的相关性排序，官方原生、Partner（云端 API）、社区插件分开标。

## 官方原生支持

### 1. Forecast Cache——官方新跳步缓存，专治音视频同出模型的跳步伤音频；但你的 Pika 6 步基本吃不到

- 链接/作者/日期：[Comfy-Org/ComfyUI PR #18626](https://github.com/Comfy-Org/ComfyUI/pull/18626)，kijai，2026-12-22 合入 master，节点标记 experimental，分类在 `advanced/debug`，与 EasyCache/LazyCache 同文件。
- 关键数字：默认 `reuse_threshold=0.2`、`start_percent=0.15`、`end_percent=0.9`、`max_skip=2`。社区实测（8GB 笔记本、单次运行、作者/测试者口径，你的栈未测）：H3 50 步、8 秒 864×1184，50 次模型调用里 24 次被预测跳过，日志报 1.92×；25 步把阈值放宽到 0.4、`max_skip=3` 报 2.08×，但测试者自己标注手部运动涂抹、0.4 过头。节点提示明说视频 `max_skip` 超过 2 会涂抹运动部位，静图可更高。
- 机制：和 EasyCache 的区别在跳步时怎么填。EasyCache 重复上一步的输出变化量，细节变糊、音视频联合模型容易音频先崩；Forecast Cache 用最近几次已算步拟合趋势、外推被跳步的输出，且挂在 `DIFFUSION_MODEL` 包装层，H3 的音频流和视频流分别拟合、分别判阈值。PR 明确点名这能改善 MiniMax H3 的音频稳定性。另据社区报道它与 CFG、SLG 类额外遍、顺序 context windows 可共存。
- 与你栈的关系：这是本期与 H3 最相关的一条，但要分清两条路线。你 010 套件的 Pika H3 Flex 是固定 6 步 re-noising schedule——Forecast Cache 前 15% 步必算、还要先攒约 3 步已算结果才能外推，6 步里能跳的窗口几乎为零，硬叠还会改掉 Pika 的固定 schedule，**不要叠**。它真正对口的是非 Pika 的长步数路线：BF16 原生 20–50 步出片、或长链多窗时，PRO 6000/B300 上省的是采样调用次数、不是显存。Modal 上要注意它还在 master/experimental，进稳定 tag 前别直接升生产镜像。
- 动作建议：等稳定 tag 后，在非 Pika 的 BF16 工作流上做同 seed A/B（默认参数 vs 不开，重点听台词音频、看手和嘴），改动量就是插一个节点、半小时级对照；010 的 Pika 6 步链不动。

### 2. Kandinsky ImageSR 2.0 原生支持——一步扩散超分、不用提示词、不用文本编码器

- 链接/作者/日期：[docs.comfy.org/changelog](https://docs.comfy.org/changelog) 顶部「New Open-Source Model Support」，原生支持 PR [#18511](https://github.com/Comfy-Org/ComfyUI/pull/18511)（kijai，12-16 就绪、随本轮 changelog 顶部块发布）；模型本体是 Kandinsky Lab 的 ImageSR 2.0，MIT 许可证（第三方报道口径）。
- 关键数字：官方 changelog 只给三点——一步扩散、最高 4×、无需文本提示。权重体积官方页未给；社区节点包的同模型文件可作量级参考：BF16 约 10.3GB、FP8 约 4.0GB，另需 FLUX.1 VAE 约 0.2GB，社区包作者在 RTX PRO 6000 上测 512→2048 约 4.6 秒、1024→4096 约 10 秒、峰值显存约 13GB（社区包口径，你的栈未测，原生实现数字可能不同）。第三方称原生版有 BF16 与 INT8-ConvRot 两种权重、配新 `Empty Conditioning` 节点、1 步 Euler、creativity 0–8——这部分来自第三方解读，未在官方页逐项核到。
- 机制：4.5B 级 transformer 把文本侧预烘焙成小查找表，所以超分时不加载文本编码器、不吃提示词，显存全留给分块；与 SeedVR2 那类视频超分不同，它是纯图片一步超分，确定性输出、无 seed。creativity 越高发明细节越多、越偏离原图。
- 与你栈的关系：对口场景是定妆图/分镜静帧的 2×/4× 放大，PRO 6000/B300 跑它毫无压力，且不用为了超分在显存里与 H3 的 32B 编码器抢位置（串行跑时甚至可同驻）。风险在脸：一步生成式超分会「补」五官细节，沈清晚/顾总的脸一致性要逐张验，creativity 宜从低档起。它替代不了你视频链路的超分/修复环节。
- 动作建议：等原生权重落点确认后，拿一张 p005 锚图做 2× 对照现流程（改动量：下约 4–10GB 权重 + 拖模板，约半小时）；脸部细节过关再进静帧流程，视频链不动。

### 3. 官方新模板 MiniMax H3: Video Character Swap——把社区角色替换 LoRA 收进官方模板

- 链接/作者/日期：[docs.comfy.org/changelog](https://docs.comfy.org/changelog) 顶部 Workflow Templates 块新增；LoRA 本体是社区 akatz-ai 的 [MiniMax-H3-Character-Swap-LoRA](https://huggingface.co/akatz-ai/MiniMax-H3-Character-Swap-LoRA/tree/main) V1.5，官方模板用它把源视频里的表演者换成肖像参考里的角色。这是「官方模板 + 社区 LoRA」，不是官方新模型。
- 关键数字：V1.5 LoRA 文件 `h3_character_swap_v1.5.safetensors` 约 155MB、强度 1.0；作者推荐配方是 Ref2VA INT8 基座 + 该 LoRA 1.0 + FL2V Turbo 8 步 LoRA 1.0、8 步、CFG 1、`er_sde`。第三方 70 次实测（RTX 5090、作者口径，你的栈未测）：基线配方 18 次里 11 次干净替换，成败主要由 seed 和提示词决定、LoRA 版本差异次要；另有工作流包作者提醒该路线在 9:16 竖版上脸和头发容易保留源人物、只有衣服换掉，16:9 才稳（社区口径）。
- 机制：源表演作 `<Video 1>`、角色参考作 `<Picture 1>`，Ref2VA 负责参考跟随、LoRA 教它「保留动作表情、换身份」，SAM 掩膜圈定要换的人，长片靠 Relay 类窗口续接。许可证随 MiniMax H3 Community License。
- 与你栈的关系：概念上正对短剧——真人表演打底、换成顾总/沈清晚的脸。但两个硬冲突：一是配方是 Turbo 8 步、不是你的 Pika 6 步固定 schedule，叠 Pika 未验证；二是你的成片是竖版，而社区实测说竖版恰是它最弱的画幅。PRO 6000 上 Ref2VA INT8 + 155MB LoRA 显存无问题，瓶颈是效果不是算力。
- 动作建议：只收藏不装。等你有「真人表演转角色」的具体镜头需求时，先用官方模板原配方（8 步 Turbo）在一条竖版短镜上验脸，半天级；现在不进 010、不与 Pika 叠。

### 4. 其余官方原生与模板（一笔带过）

- **Muse-Glimmer-1.5-30B**：30B 开源文本模型原生加载 + DFlash 投机解码，Qwen 文本模型的 dflash8/dflash16 也接上内置 drafter；第三方称视觉编码器还是 future work、当前纯文本。与你栈关系弱——H3 的 32B 编码器不能被它替代写台词条件，忽略。
- **YuE2 Encode ACE Music Flash Audio Codes** 节点 + 两个官方模板（Text to Music / Music Cover）：ACE Music V1 Flash 写谱、YuE2 渲染音频的两段式本地音乐链。你 ACE 试听包还没装，这条等你真试 ACE 时顺带看，商用前仍要核 ACE 的收入上限条款。
- **新模板**：Comfy Tatami 文生/图生 PBR 材质（12-18 期已报本体，本期是模板落地）、Wan 2.1 ID-V2V 视频重绘（编辑首帧、保留动作）、Direct3D-V3 Mesh Refinement、ACE+YuE2 两个音乐模板。与短剧最沾边的是 Wan ID-V2V 的「改首帧带全片」思路，但 Wan 不是你的主线，记下即可。
- **运维向改动**：无 `/api` 前缀的旧路由（如 `/prompt`）开始打弃用警告，维护者称移除不早于带警告版本发布后六个月——你 Modal 上的 API 调用脚本迟早要改 `/api/...`，下次动镜像时顺手 grep。`Image Scale to Total Pixels` 新节点默认方法改 `area`，已存工作流不受影响、动态拼 JSON 的要注意。cuDNN attention 优先是 Windows + SM90/SM100 的事，Modal Linux 无关。

## Partner 节点（云端 API，非本地原生）

changelog 顶部新块，全部云端计费、不是本地权重：**Seedance 2.6 Flash**（720p/1080p 低成本档）、**Ideogram Layerize**（平面图拆背景+透明层）、**Topaz Starlight 2.7 / Starlight Fast 3**（视频超分）与 **Hyperion 3**（SDR 转 HDR / 8-bit 转 10-bit）、**Meta Muse Video 2 与 Muse Image 2.0**、**MOSS Image**（带可选框的文生图）、**Claude Opus 5.6 / Sonnet 5.6**、**Gemini Helium**，OpenAI GPT Image 节点迁 Comfy Router、提示词上限 32000 字符。对你只有两个参考点：Seedance 2.6 Flash 可作短剧云端对照档的价格锚；Topaz 新超分是云端路线，与你本地超分选型无关。都不装、不接。

## 社区插件与模型

### 5. WillWu111/H3-Causal-Upsampler——182M 因果 latent 超分，H3 采样输出直接 2×，不走像素往返

- 链接/作者/日期：[github.com/WillWu111/H3-Causal-Upsampler](https://github.com/WillWu111/H3-Causal-Upsampler)，WillWu111（Yunfeng Wu），2026-12-21 建仓、12-23 仍在更新；权重在 HF `yunfengWu/H3_Causal_Upsampler`。
- 关键数字：12★、1 fork、MIT（代码）；182M 参数，latent 空间宽高各 2×；两种流式模式——逐帧（低延迟）或每批最多 5 个 latent 帧（高吞吐），跨批缓存历史特征。README 未给权重文件体积、未给耗时/显存实测（作者口径亦缺，你的栈未测），效果证据只有 README 的毛发/胡须对比图。
- 机制：生成式 latent 上采样器，只看当前帧和过去帧（因果），在 H3 latent 空间里把低分辨率生成和 refiner 直接接上，跳过 decode→像素放大→encode 往返；作者主张它补的细节越多、后面 refiner 要重建的越少，小 refiner 就够。ComfyUI 节点 `H3 Causal Upsampler (2x)` 接采样器 LATENT 输出，音视频联合 latent 里音频原样透传，解码前用 Separate AV Latent 分开。
- 与你栈的关系：这是本期社区侧与你链路最贴的一条——你 H3 出片后本来就要超分/修复，latent 2× 若成立，等于把放大提前到解码前、省一轮像素往返，且与 Pika 6 步不冲突（它在采样之后、只吃 latent）。但 12★、建仓 3 天、零公开耗时数据，脸部细节是生成式补的，竖版短剧的脸能不能过关完全未知；refiner 仍需要，不是装上就出终片。
- 动作建议：值得小试但排在 Forecast Cache 之后——下权重接一条已有 H3 latent 输出，与现超分流程同镜对照脸和字幕区（改动量：装包+下权重+改一处连线，约半天）；过关前不进 010 默认链。

### 6. kleinicke/fastforks v0.5.0——把深度/SAM/姿态等视觉模型做成「同模型、更快」的统一节点包，目录 trending

- 链接/作者/日期：[github.com/kleinicke/fastforks](https://github.com/kleinicke/fastforks)，kleinicke，Registry v0.5.0 为近日发布（Registry 页显示 yesterday、226 下载）；awesome-comfyui 12-23 版目录 trending 82★/+11（Registry 页当时 70★，口径差是抓取时间差）。
- 关键数字：作者在 RTX 5060 Ti 上的口径（你的栈未测）：Metric3D 法线比 controlnet_aux 快 29×、Depth Anything V2 快 6×、BiRefNet 抠图 3.6×、Real-ESRGAN 3.6×，峰值显存低 1.3–10×；全库口径更克制——自定义 kernel 后端中位数比 portable 快 1.6×、四分之一模型 ≥2.5×、最好 11×。快速路径要求 NVIDIA CC 8.0+、驱动 570+、Python 3.11+、PyTorch 2.8+；作者明说目前只在 5060 Ti 上测过。
- 机制：不是新模型，是把已发表视觉模型（深度、法线、SAM 分割、姿态、光流、抠图、人脸修复、OCR、3D 重建等）重写成统一 API + 可选自定义 kernel，ComfyUI 侧一任务一节点、模型下拉、权重首跑自动下载到 `models/fastforks/`；非商用模型打 `[non-commercial]` 标签，可用环境变量只留商用模型。
- 与你栈的关系：对口的是短剧前处理——定妆图深度/姿态、抠图换背景、抽帧质检的分割，一个包替代 controlnet_aux + DepthAnything + RMBG 三套。但 PRO 6000/B300 的 Blackwell 架构不在作者已测范围，kernel 后端在 sm120 上是否走快速路径、还是回落 portable，未明说；Modal 镜像里多一个自动下载权重的包也要算冷启动。
- 动作建议：先不替换现有前处理。真要试，只在本地/测试镜像装 v0.5.0，拿深度和姿态两个节点与现流程比速度和输出一致性（改动量约一小时）；商用短剧注意逐模型核许可证标签。

## 次要一笔带过

- [banzhangcaptain/ComfyUI-Banzhang-All](https://github.com/banzhangcaptain/ComfyUI-Banzhang-All) v2.2.7（2026-12-23）：中文 H3 导演台大包，新增外部导入视频直通二采/三采/超分（按需现编 VAE 与音频 VAE latent、内容指纹缓存，不必先有一采存档）。思路对你多镜链有用，但整包与 010 重叠、GPL-3.0、且含需自备许可证的专有引擎引用——借思路，不整包进 Modal。star 数本期未查到，不编。
- [xiaozhuguang/ComfyUI-xiaozhuguang](https://github.com/xiaozhuguang/ComfyUI-xiaozhuguang)（142★，awesome-comfyui 12-23 版目录新收录）：节点收藏、工作流多级文件夹、主题美化、田字格对齐、视觉编组，另有裁剪回贴类实用节点。纯 UI/组织增强，你主要在 Modal 上跑 API 工作流，本地画布用得少，忽略；本地常驻 ComfyUI 的话可当整理工具。
- 目录 12-23 版其余新收录：Jointed Doll 2★（人变球关节娃娃，玩具）、ComfyUI LTX-2.5 Pro Studio 0★、Falcon Perception unofficial 0★，均无展开价值。trending 里 ComfyUI-MiniMaxH3-PrefixStream 477★/+14（12-18 期已报本体，本期只是热度）、Zuanfilm Emulsion 16★/+16（昨日已提）、ComfyUI-MFM 16★/+8（GNM 头部/全身网格，与你栈无关）。
- Qwen-Image / LTX / Wan 方向近 48 小时 GitHub 直搜无值得单独报的新插件；搜到的 Qwen-Image-3.0 是模型侧消息、无 ComfyUI 原生支持证据，且与同日 AI 技术/HF 简报角度重叠，本期不报，等原生支持或节点落地再报。

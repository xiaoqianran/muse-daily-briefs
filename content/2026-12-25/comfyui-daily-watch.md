# ComfyUI 每日新模型与社区插件 · 2026-12-25

圣诞日，官方无 v0.50.0 之后的新版；昨天报的 Forecast Cache、Kandinsky ImageSR 2.0、Character Swap 模板等不再重复。今天真正新增/落定的是下面几件，按与你栈的相关性排。

## 官方原生支持

### 1. v0.50.0 已确认进稳定 tag——昨天留的「是否已进能拉的 tag」有答案了，附两个升级注意点

- 链接/作者/日期：[Comfy-Org/ComfyUI v0.50.0](https://github.com/Comfy-Org/ComfyUI/releases/tag/v0.50.0)，2026-12-23 23:44 UTC 发布（北京时间 12-24 07:44），[docs.comfy.org/changelog](https://docs.comfy.org/changelog) 同块。昨天简报说「新功能已进 master、tag 未核」，现在核实：tag 已落地，Forecast Cache、ImageSR 2.0、Muse-Glimmer-1.5-30B、Qwen DFlash、YuE2 编码节点都在这个稳定版里，不用追 master。
- 关键数字：前端包 1.62.3、Manager 4.7、workflow templates v0.11.138（第三方 release 解读口径）。与你直接相关的两条昨天没展开：① **H3 静帧解码改批量 tile-row**——单帧 decode 把一整行 tile 批量送解码器，定妆图/分镜静帧那条链的 VAE 解码调用次数下降（官方未给加速倍数，你的栈未测）；② **量化权重 GEMM 优化是 AMD HIP/ROCm 的事**（comfy-kitchen v0.2.45，PR 作者明说 NVIDIA 上无可观测加速）——PRO 6000/B300 别指望这条提速，INT8 链速度不变。
- 机制/破坏性变更：**移除 `transformers` 依赖**，BertTokenizer/ByT5Tokenizer 改直用 `tokenizers`。依赖 transformers 内部接口的 custom nodes 升级后可能直接报错，这是本次升镜像最大的兼容风险，比新功能本身更值得先查。cuDNN attention 优先仍是 Windows + SM90/SM10X，Modal Linux 无关。
- 与你栈的关系：010 套件升 v0.50.0 的收益 = Forecast Cache 可用于非 Pika 长步数 BF16 链（Pika 6 步仍勿叠，理由见昨日）+ H3 静帧解码批量化；风险 = transformers 移除可能打挂某个节点、以及昨天提的无 `/api` 前缀旧路由弃用警告。PRO 6000/B300 显存与速度基线不变。
- 动作建议：下次动 Modal 镜像时升 v0.50.0，先在测试镜像把 010 工作流全节点加载一遍查 transformers 相关报错（约半小时），再 grep API 调用脚本的 `/prompt` 类旧路由；生产镜像别在圣诞假期无验证直升。

## Partner 节点（云端 API，非本地原生）

v0.50.0 的 Partner 块昨天已报（Seedance 2.6 Flash、Ideogram Layerize、Topaz 新超分、Muse Video 2 等）；补充确认同批还有 PixVerse V7、Nano Banana 3 masks/Upscale、Seed3D 3.0、Hi3D 3.0、LTX Layout to Render/AlphaGen、HappyWan Prime 4K HDR——全是云端计费，与你本地栈无关，不装不接，仅作云端对照档的价格锚。

## 社区插件与模型

### 2. HyRo34/Minimax-H3-Temporal-Latent-Upscaler 已到 v3.0——12-21 报过 v2.1，V3 是新一版去拖影权重+节点

- 链接/作者/日期：[github.com/HyRo34/Minimax-H3-Temporal-Latent-Upscaler](https://github.com/HyRo34/Minimax-H3-Temporal-Latent-Upscaler)，HyRo34，仓库页本期核到 README 已是 v3.0、107★/6 forks（12-21 期记录时 63★）；V3 的确切发布日期仓库页未标注，不编。权重在 HF `BobMcoy/MinimaxH3_Temporal_Upscaler4x`，文件 `minimax_h3_temporal_upscaler_4x_desmear_v3_bf16.safetensors`（体积本期未核到，V2 为 659MB 量级）；许可证 cc-by-nc-4.0，非商业——短剧商用前必须单独处理这条。
- 关键数字（作者口径，你的栈未测）：10 秒 4x 片段峰值显存 <1.2GB、纯 PyTorch 无编译扩展、8–48GB 卡可跑；V3 作者自测竖版速度误差比 V2 再降——Hybrid-DMAD 基座 −12.9%、标准 Base H3 −15.4%；Pass-2 可从 `distilled_2step` 换 `distilled_1step_desmear`，作者称 5 秒 480p 的 Pass-2 约 34–40 秒、近乎减半。工作流表全是 RTX 4060 8GB 口径（如 3 秒 768p 三 pass 约 145–170 秒），PRO 6000 上只会更快，但别按比例外推。
- 机制：与 V2 的差在三处——`MotionWarpTemporalResampler` 先预测逐像素光流偏移+遮挡门再做时间融合（治 40–120px 帧间大跳移）；DeGhost 桥改 fp32 GroupNorm + 窗口 3D attention（±64px 去鬼影）；ch16..23 专用 side-head 与 ch0..15 解耦，静背景锚定（`f4_bg=0.1517`）。流程不变：latent 里按 17 帧块打运动分，静块 1x、快块最高单 pass 4x 展开，只对高速窗做 1–2 步 Pass-2 修复，音频原样映射保唇同步。另有实验性 V3-B RF 权重（`rf_steps` 可选）。
- 与你栈的关系：它治的是 H3 的 3D VAE 时间 4x 压缩拖影——短剧里转头、挥手、推镜的糊影正是这类；且在采样之后、只吃 latent，与 Pika 6 步 schedule 不冲突（不改采样步数）。竖版 9:16 是 V3 明确训练过的画幅，这点比昨天 Character Swap 的竖版弱点友好。两个拦路虎：cc-by-nc 非商业许可、以及它默认工作流绑 Hybrid-DMAD/pi-H3/TaoMate 等一串外部权重，你只需借它的节点+权重接在 010 的 latent 输出后，不必整包搬工作流。
- 动作建议：值得排进试测队列，排在昨天 H3-Causal-Upsampler 之前（这个有 107★ 和完整工作流，那个 12★ 无数据）：拿一条已有快速转头/挥手镜头的 latent，只接 Temporal Upscaler 节点做开/关对照看脸和手（改动量：装包+下权重+一处连线，约半天）；商用许可问题在进默认链之前先定性，试测本身不受影响。

### 3. agentex-ai/ComfyUI-SonicBridge——<320MB 中英双语桥替代 Wan 的 11.1GB UMT5-XXL，12-23 新建仓

- 链接/作者/日期：[github.com/agentex-ai/ComfyUI-SonicBridge](https://github.com/agentex-ai/ComfyUI-SonicBridge)，agentex-ai，2026-12-23 17:19 UTC 建仓，1★/1 fork，awesome-comfyui 12-24 版目录新收录；权重在 HF `agentex-ai/SonicBridge-Wan`（另有 Sana 版），README 称 Apache-2.0 可商用（仓库 license 字段 GitHub 识别为 Other，商用前以 HF 权重卡为准再核）。
- 关键数字（作者口径，你的栈未测）：桥权重 <320MB，替代 Wan2.1/2.2 的 UMT5-XXL 11.1GB（及 Sana 的 Gemma-2-2B 5.2GB），作者称省约 11.1GB 显存；中英提示词嵌入余弦相似度 0.9925–0.9943（作者自测口径）；静态负面嵌入缓存返回 0ms。只有两个节点：`SonicBridge Text Encode (EN/ZH)` 出标准 CONDITIONING、静态负面节点；权重可自动从 HF 下载。
- 机制：知识蒸馏小桥——用小编码器（harrier/e5 系文件命名）把中英文提示词直接映射到 Wan 期望的 UMT5 条件空间，跳过 CLIPLoader+UMT5-XXL 整条加载；中文提示词不用先翻译。与量化 UMT5（FP8/GGUF 压体积）不同，它是换掉编码器本身，所以风险也在条件分布漂移：蒸馏桥在常见提示词上对齐好，不等于生僻构图、专有名词、长提示词不掉质，README 未给与原 UMT5 的同 seed 出片对照数据。
- 与你栈的关系：Wan 不是你的主线（H3 才是），且 PRO 6000/B300 上 11.1GB 编码器本来就不是瓶颈——这条对你的价值只在两种场景：Modal 上跑 Wan 对照/兜底链时省冷启动加载与显存占用、或中文提示词直写 Wan 不想过翻译层。H3 的 32B 编码器没有对应桥，别联想迁移。
- 动作建议：收藏不装。等你真开 Wan 链时，花一小时同 seed 对照 UMT5 原版 vs SonicBridge 各出一条（重点看中文长提示词的动作/构图跟随），过关再用它省加载；现在零改动。

### 4. sandpies/ComfyUI-SandTie-PromptRig v1.3.0——H3 六段式提示词的确定性拼装台，0 显存模式

- 链接/作者/日期：[github.com/sandpies/ComfyUI-SandTie-PromptRig](https://github.com/sandpies/ComfyUI-SandTie-PromptRig)，sandpies，MIT，6★/1 fork，要求 ComfyUI v0.38.0+；v1.3.0 近日更新（与作者 Hand Tie Clips 5.0 同步，确切日期仓库页未标注）。12-23 期报过的 pytraveler Prompt-Rewriter（466★）是「本地 LLM 改写」路线，这个是另一条「规则拼装」路线，不重复。
- 关键数字：单节点、CPU 模式 0 VRAM；参考图动态插槽 `ref_image_1..9`（另 ref_video 1..3、ref_audio 1..3）对齐原生 Ref2VA；19 个导演拨盘（Cam 177 选项、Light 71、Style 94、Place 127 等，作者计数）、168 个内置组合、54 个示例脚本、7000 字符编码器计数。无出片质量实测数据（作者口径亦缺），它卖的是格式正确性不是画质。
- 机制：三种写法——① CPU Tie：确定性 Shot-Tree+StateLedger 拼装六段式（subject_definitions/summary/retention_analysis/detailed_description/overall_soundscape/non_diegetic_music），内置 H3 规则（非 `<d>` 台词外零否定词、TTS 清理、MM:SS.mmm 节拍、`<Picture N>` 绑定）；② 本地 LLM（Ollama/vLLM/SGLang/llama.cpp/LM Studio）一遍或两遍写；③ 视频抽节拍。输出两种接法：纯 `prompt` 字符串喂原生 H3 节点，或直出 `positive`+`latent` 进 BasicGuider。另有 Reference Bible（S1..S9 角色卡+语音 wav 复用）。
- 与你栈的关系：短剧每镜手写六段式正是它的靶心，Reference Bible 的「角色卡复用」和你顾总/沈清晚定妆锚图是同一需求；且它只产提示词/条件、不碰采样，与 Pika 6 步零冲突，Modal 上甚至可以只在本地画布用、把拼好的 prompt 字符串贴进 API 工作流。短板：6★ 新包、拨盘词库是英文影视术语体系，中文台词剧的 `<d>` 段和情绪描写是否顺手未知；与你现有提示词模板大概率重叠，价值在查漏（否定词、节拍格式）而非替代。
- 动作建议：低成本可试——本地装上拿一镜现有提示词过它的规则检查/拼装对照（约一小时，不动 Modal、不动 010）；若 Bible 复用顺手再考虑进分镜流程，否则忽略。排在 Temporal V3 试测之后。

## 次要一笔带过

- [Cinderella-Man/ComfyUI-GPU-Offload](https://github.com/Cinderella-Man/ComfyUI-GPU-Offload)（目录 12-24 新收录，4★；第三方称 12-17 发布、MIT）：模型装不下主卡时，溢出部分放第二张卡显存而非系统内存，无新节点、无工作流改动，支持 NVIDIA+AMD/Intel 混插（靠 VRAMShare）；作者在 RTX 3090+RX 6800 XT 上用 H3 int8（34GB 模型+27GB 编码器）测得与原生逐像素一致，拷贝带宽 13.3GB/s≈系统内存 13.4GB/s（作者口径）。你的 Modal 是单卡大显存、无第二张卡可借，本地 L40S 若与别的卡同机才有意义——记下，不装。
- [banzhangcaptain/ComfyUI-Banzhang-All](https://github.com/banzhangcaptain/ComfyUI-Banzhang-All) v2.2.8（2026-12-24）：视频加载器重做（关键帧缩略图快寻、流式波形）、导演台去掉内置默认镜头提示词（无提示词场景现在发 0 词、不再注入演示文本——这条若你借它思路要注意行为变化）、新增角色替换与 MOSS 文生图工作流。结论同昨日：借思路，不整包进 Modal。
- awesome-comfyui 12-24 版目录其余新收录：[cedarconnor/ComfyUI-SpheRoPE](https://github.com/cedarconnor/ComfyUI-SpheRoPE) 12★（LTX-2.3 ERP 360° 视频，你不用 360，忽略）、[Nynxz/ComfyUI-Iris](https://github.com/Nynxz/ComfyUI-Iris) 5★（Iris-3B 像素空间文生图原生支持，与 Qwen-Image/H3 栈无关）、ComfyUI-Sapiens2Pose 0★（Sapiens2 308 点转 OpenPose 姿态，前处理已有替代）、楼兰艺术字 1★、Asset Dock 0★ 等小工具，均无展开价值。trending 里 PrefixStream 495★/+18（本体早已报过，只是热度）。
- Qwen-Image / LTX / Wan 方向近 48 小时 GitHub 直搜除 SonicBridge 外无值得单独报的新插件；H3 方向除上面两条外，Context-Chain、Prompt-Rewriter、piFlow 均为已报条目的常规推送，无新版本里程碑。

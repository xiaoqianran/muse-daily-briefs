# Hugging Face 新模型日报 · 2026-12-24

近 24 小时（12-23 09:13–12-24 09:13 CST）全量扫描 HF 新建仓库 4,262 个。本期 5 个不同家族，全部近 24 小时内发布/公开，不用 48 小时节凑数。同日 AI 技术简报已深报的 GLM-5.4、Neutrino-2 不重复展开（文末只补权重核查一句）；LiveVAE、SenseNova-Decision-4B 那边报过机制，本期只按权重文件/许可证/能不能跑补齐，并纠正一处「Q8 今天可下」的预期——**Q8/Q4 仓库目前是空仓占位，没有权重文件**。

## 1. MeiGen-AI LiveVAE——H3 流式 VAE 权重落地，只下 decoder 2.53GB 就能测
- 链接/发布方/日期：[MeiGen-AI/LiveVAE](https://huggingface.co/MeiGen-AI/LiveVAE)，MeiGen-AI，2026-12-23 18:19 CST 创建。论文 arXiv:2611.34912（11 月），代码 github.com/MeiGen-AI/LiveVAE；新的是 12-23 放出的 H3/Wan2.2 权重。
- 规格（HF 文件实测字节）：仓库共 13.26GB，分三套——`h3/` 编码器 1.62GB + 解码器 2.53GB；`h3_fp8/` 编码器 1.62GB + 解码器 2.53GB；`wan2.2/` 编码器 2.53GB + 解码器 2.41GB。注意一个坑：**FP8 版文件和 BF16 版一样大**，权重仍以 BF16 存储，FP8 是按 `configs/h3_fp8.json` 在运行时对指定层量化（量化感知训练适配），下 FP8 版不省磁盘、只省运行时显存/算力，且两套 config 不能混用。许可证分开：`wan2.2/` 是 Apache-2.0，`h3/` 与 `h3_fp8/` 受 MiniMax H3 Community License 约束（地域/用途限制）。
- 机制一句：因果窗口注意力流式编解码，从预训练 VAE 蒸馏且保持同一 latent 空间，扩散模型不用改、直接换编解码器；状态只留一帧 K/V cache，视频多长显存都不涨。
- 可比评测（作者自报，单张 H100、H3 latent 空间，对照官方 VAE）：编码快 5.2–6.2 倍、解码快 3.0–3.3 倍、480p 显存 4.4GB 对官方 8.8GB、2160p 14.1GB；代价 LPIPS 480p 0.054 对官方 0.041、2160p 0.034 对 0.029，VBench-2.0 Human Fidelity 0.784 对 0.830、Physics 0.781 对 0.802。Wan2.2 侧 PSNR 反而比官方低 0.5–1.6dB（89 帧片段低 1.4–2.2dB）。无第三方实测。
- 能不能跑：生成管线只需 decoder 单文件 2.53GB（`--include "h3/decoder.safetensors"`），PRO 6000 / B300 上与 H3 主模型同卡毫无压力；T4 16GB / PC2 4060 若 8GB 版，480p 解码按作者 4.4GB 口径估算装得下，720p 以上未公布、估算 8GB 压线。真门槛不在显存，在接入：目前是独立 Python 包（`livevae` + config），没有现成 ComfyUI 节点，要自己把 decode 段换掉。
- 动作：**值得测，成本最低的一条**。先只下 h3 decoder，同种子同 latent 对比官方解码，看小脸/小字/密纹理糊不糊；糊就只进预览档，成片仍走官方。FP8 版等 BF16 版质量过关再说，它省的不是下载。

## 2. GameAsset-Tex-4B——FLUX.2-klein 4B 的 3D 贴图 LoRA，自带 ComfyUI 工作流，12GB 卡可跑
- 链接/发布方/日期：[GameAsset-dev/GameAsset-Tex-4B](https://huggingface.co/GameAsset-dev/GameAsset-Tex-4B)，GameAsset.dev（Studie-Tech ApS，自家游戏在用），2026-12-23 18:33 CST 创建。代码/ComfyUI 节点 github.com/studie-tech/GameAsset-Tex-4B（MIT），有 ZeroGPU 在线 demo 可先试。
- 规格：不是完整模型，是 LoRA——rank=256、80 层 double+single block，ComfyUI 版与 PEFT 版各 1.48GB（两份二选一，别都下）；另有 1536px 前景 VAE decoder 99.3MB、预计算的 Qwen3-4B 空条件 15.7MB（省掉加载 Qwen3-4B，作者称省约 8GB 显存）。基座 black-forest-labs/FLUX.2-klein-base-4B 需另下。输入 mesh + 透明 PNG 参考图，生成 1536px 多视角图再烘焙 2048×2048 贴图。训练数据 CC0 的 G-buffer-TexVerse 43,869 个物体，权重 Apache-2.0，卡面明说没用 9B 权重蒸馏、没用非商用 checkpoint——许可证链干净，这点对 AgentScape 资产管线是加分项。
- 可比评测：**无可比质量数据**——卡面只有与官方 UltraTex 9B 的同网格展示图（45k 三角面、seed 42），没有 PSNR/用户评分等量化对照，质量高低只能自己看 demo 或实测。有的是速度实测（作者口径，同一 45k 面网格、1536px 10 视角→2K 烘焙）：RTX 6000 Ada BF16 总 78.7 秒/峰值 11.90GB，FP8 94.2 秒/8.29GB；A100-80GB BF16 50.6 秒。注意 FP8 在这里反而更慢，省的只是显存。
- 能不能跑：PRO 6000 / B300 BF16 随便跑（峰值 11.90GB）；PC2 4060 若 16GB 版 BF16 可跑，若 8GB 版连 FP8 峰值 8.29GB 都超、装不下；T4 16GB 容量够但无 BF16/FP8 硬件支持（估算），ComfyUI 里大概率走不了这两条精度路线，别指望。接入成本：要装它的节点包 + UltraTex-ComfyUI-nodes（它会自动给后者打 4B 的 hidden_size 补丁），工作流 JSON 现成拖入。
- 动作：**值得测（先玩 demo）**。这是本期唯一直接对 AgentScape 资产线的：TRELLIS.2/Pixal3D 出几何、它补贴图，Apache-2.0 可进产品。先在 ZeroGPU demo 拿一个 KayKit 风格角色网格试贴图质量，过关再装进 ComfyUI；质量无量化数据是最大未知，别先下基座再发现不行。

## 3. dots.scribe-mini——2.35B 中英会议转写+说话人分离+时间戳，Apache-2.0，4.70GB
- 链接/发布方/日期：[dots-studio/dots.scribe-mini](https://huggingface.co/dots-studio/dots.scribe-mini)，dots-studio，2026-12-23 10:10 CST 创建，卡面标注 12-23 更新权重。技术报告 arXiv:2612.37240，推理代码 github.com/studio-dots-ai/dots.scribe。这是 12-17 那期报过的 dots.scribe 30B 的蒸馏小版，不是同一模型重复报。
- 规格：约 2.35B 参数（含音频编码器），基座 Qwen3-ASR-1.7B，从 dots.scribe 30B 蒸馏后同法 RL 训练；BF16 权重 4.70GB，Apache-2.0，仅中/英。上下文 81,920 token，单次最长 40 分钟（官方推荐 20 分钟切段，40 分钟评测未做完）；输出 JSON 带说话人标签、起止秒、文本。无 GGUF。
- 机制一句：运行时每 2 秒插入 TM2S 时间标记，让自回归模型边转写边报时间；vLLM 路线默认开 XGrammar 约束 JSON 结构 + AntiRep 防复读，分数就是在这套配置下测的，换 Transformers 直跑结果会漂移（卡面明说）。
- 可比评测（作者自报，vLLM BF16+XGrammar+AntiRep）：六个中英会议切分（AMI/AliMeeting/AISHELL-4 共 2,359 条）cpWER/cpCER 14.88%，对照自家 30B 14.31%、MOSS-Transcribe-Diarize 15.62%、NVIDIA Nemotron 3.5 Transcribe 30B-A4B 29.10%；说话人分离 DER 6.26% 为四者最低（30B 6.28%），重叠语音 F1 77.10% 最高。NOTSOFAR-1（160 场）cpWER 24.67%、DER 6.26%，不如 30B 的 22.50%/5.43%。即：小 13 倍，会议场景只比 30B 差 0.57 个百分点。无第三方实测。
- 能不能跑：PRO 6000 / B300 BF16 无压力；PC2 4060 权重 4.70GB 装得下，但 20 分钟音频要预留 22,000 输出 token，KV 显存估算 8GB 版压线、短片段（几分钟）稳妥；T4 无 BF16 硬件（估算需转 FP16，未验证且分数会漂）。另有 CPU 路线：Transformers FP32，权重占内存约 9.4GB，慢但能离线跑。
- 动作：**值得下**。对你短剧管线是现成件：成片/配音轨自动出带说话人和时间戳的字幕底稿，Apache-2.0 无许可证顾虑，4.70GB 下载成本低。先拿一段双人对话实测中文 DER 和时间戳漂移；注意它只做中英、说话人标签是录音内局部编号不认人，长会议标签会漂。

## 4. Meta CoWTracker2——视频任意点追踪，还能判断点在 3D 世界里动没动，3.88GB
- 链接/发布方/日期：[facebook/cowtracker2](https://huggingface.co/facebook/cowtracker2)，Meta FAIR，2026-12-23 11:39 CST 创建。论文 arXiv:2612.37752，代码 github.com/facebookresearch/cowtracker2，有 HF Space demo。
- 规格：单文件 `cowtracker2.safetensors` 3.88GB、FP32 存储（按字节推算约 0.97B 参数，官方未标参数量）；许可证 FAIR Noncommercial Research License——**非商用**，只能研究/自用验证，进产品不行。输入视频 + 任意查询点（可从任意帧往前/往后追），逐帧输出 2D 位置、可见性、置信度，外加一个新输出：该点自查询帧以来在 3D 世界里是否移动过（motion state）。
- 机制一句：用 warping（把特征按运动扭曲对齐）做稀疏点追踪，并显式预测「相机在动」与「物体本身在动」的区别——普通点追踪只给 2D 轨迹，它多给一维 3D 运动状态。
- 可比评测（论文自报，TAP-Vid 等四集、query mode first，AJ/δavg/OA 均值）：CoWTracker2 73.3/83.8/94.3，对照上一代 CoWTracker 71.3/81.8/93.3、AllTracker 68.9/80.5/91.5、CoTracker3（offline）64.5/77.0/90.1；DAVIS 单集 AJ 70.0 对 CoTracker3 的 64.4。训练数据只用 Kubric 一套就赢过用混合数据的 AllTracker。无第三方实测。
- 能不能跑：官方口径需 CUDA GPU，100 帧视频约占 20GB 显存——PRO 6000 / B300 无压力；T4 16GB 跑不了 100 帧整段，估算切 50 帧左右或减少查询点可跑（未公布分档数字）；PC2 4060 8GB 版估算只能短片段小点数试。权重本身小，显存大头是逐帧特征。
- 动作：**只看机制/小测，不进产品**（非商用许可证）。对你两个潜在用途：短剧里追踪脸/手/道具位置做一致性检查与字幕避让，AgentScape 里从视频反推部件运动。先用 Space demo 拿一段 H3 成片试追踪稳定性；真要用进管线，得找可商用替代或只借思路。

## 5. SenseNova-Decision-4B 权重核查——原版 9.09GB 可下，Q8/Q4 GGUF 是空仓占位
- 链接/发布方/日期：原版 [sensenova/SenseNova-Decision-4B](https://huggingface.co/sensenova/SenseNova-Decision-4B)（商汤 SenseNova，仓库 12-21 20:38 CST 预创建，12-23 正式发布、18:15 CST 最后更新）；Q8 仓库 [sensenova/SenseNova-Decision-4B-GGUF-Q8](https://huggingface.co/sensenova/SenseNova-Decision-4B-GGUF-Q8) 12-23 17:32 CST 创建。代码 github.com/OpenSenseNova/SenseNova-Decision。
- 规格与核查结果：4B、Qwen3.5-4B 视觉语言骨干+任务预测头、256K 上下文、Apache-2.0。原版 safetensors 9.09GB；主 GGUF 仓库的 `model.gguf` 9.11GB——和原版同体积，等于未量化的 GGUF 封装，不是小体积版。**新开的 Q8、Q4 两个仓库里只有 README，没有任何权重文件**，Q8 卡面自己写着「Until the Q8 weights are available」并称预期显存 6GB 出头、RTX 3060 8GB 可跑——那是预期不是现货。同日 AI 技术简报说「Q8 称 12-24 放出、今天可核」，核查结论：截至本期扫描（12-24 09:13 CST）仍未放出，别按 6GB 规划 PC2 部署。
- 机制一句：单次前向直接出 1–255 候选概率分布、真/假概率、bbox、事件起止时间，不做自回归生成，所以延迟低且输出天然结构化；代价是不生成开放文本。
- 可比评测：厂商自报 Decision Index v0.4.1 视觉公开集 79.02（称 4B 量级第一）、文本公开集 75.80，跨域 grounding Acc@0.5 64.50%/mIoU 58.12%；卡面文字未给出对照模型的同项分数（只在图里），**无可比数据**，且是自家基准、无第三方实测，含金量按厂商口径打折。
- 能不能跑：现在能下的只有 9.09GB BF16 原版/9.11GB GGUF——PRO 6000 / B300 / T4 16GB 装得下（T4 无 BF16 硬件，GGUF 路线估算更稳）；PC2 4060 8GB 版装不下，要等 Q8 真放出（预期 6GB 出头）或自己量化。运行时是商汤自家 llama.cpp 衍生栈，不是主线 llama.cpp 直接能跑的普通 GGUF，接入要按其仓库的 runtime 走。
- 动作：**等 Q8 真权重，或先在 Modal/T4 用原版小测**。用途不变：短剧镜头质检出概率、AgentScape 部件 grounding。别因为仓库建了就以为能下——这条就是本期替你踩的坑。

## 扫过没选
- **zai-org/GLM-5.4**：同日 AI 技术简报已深报。权重核查补一句：MXFP8 版仓库实测 780.27GB/292 文件；社区 AtomicChat 12-23 深夜放的 GSQ-RCO IQ1_M GGUF 也有 185.00GB，单张 PRO 6000 96GB 仍装不下，B300 容量估算够但 llama.cpp 对 glm_loop 架构的支持未核——自托管路线暂不成立，用 API。
- **FermionResearch/Neutrino-2**：同日 AI 技术简报已深报。HF 核查：仓库 9.66GB 是 mac 版 4.84GB + server 版 4.80GB 两份二选一，另有投机解码草稿头仓库 0.14GB×2；实际下载只需约 4.8GB。许可证 Fermion Community License 1.1 非 Apache，全自报数字，等第三方复现的判断不变。
- **SakanaAI/longtail-tts**（12-23 18:26 CST）：Qwen3-TTS-1.7B 日语微调，4.53GB，非商用许可证（longtail-tts-nc），只做日语——与你的中文配音线无关，忽略。
- **Eas00000n/RepressedMouse**（12-23 18:00 CST，58 赞为当日社区最高）：Gemma-4-12B 中文 anime 人设微调，BF16 23.92GB + Q4_K_M GGUF 7.38GB，Apache-2.0；无人设之外的评测数据，属社区角色卡模型，不占本期名额。
- inclusionAI Agent-Venus-35BA3B/125BA6B、AlmawaveLabs Velvet2-12B-A2.7B 均为 12-22 下午发布，已超 24 小时窗口且本期 24 小时内已凑满 5 家族，不混排；Agent-Venus 是 Qwen4-35B-A3B 的 GUI agent 微调（Apache-2.0，113.68GB），若想看可单独点名。

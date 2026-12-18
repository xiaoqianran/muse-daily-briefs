# Hugging Face 新模型日报 · 2026-12-18

扫描口径：HF API 按 createdAt 分页扫近 48 小时约 8000 个新仓库，按 likes/downloads 与发布方筛；发布日期以 HF 仓库创建时间为准（北京时间）。近 24 小时够格的原创家族只有 3 个，不凑数；另单列近 48 小时 2 个。注：Mistral NemoChonk 已在今早 AI 技术简报报过 Nano，本期角度落在权重/许可证/能不能跑，并补 Flash 与昨日新出的 GGUF 量化。

## 近 24 小时

### 1. Relic-Y2K-20B-Chat — 知识截止 1999 年的「时间点模型」
- 原页：https://huggingface.co/GeneralReasoning/Relic-Y2K-20B-Chat ｜发布方 General Reasoning｜HF 创建 2026-12-17 18:34（北京时间）
- 规格：20B 稠密 decoder-only，BF16 权重约 40.7 GB，Apache 2.0，上下文 131,072，50 层（每 5 层一层全局注意力、其余 1024 滑窗），GQA 64Q/8KV，词表 131,072。只用 2000-01-01 前文本预训练（1T token），中训练 28.2B 含现代模型在 1999 年沙盒里解题的 agentic 轨迹并过滤时代错位，后训练 RL 74 个环境。
- 机制：卖点不是能力而是可验证性——它对 21 世纪的「预测」都能拿真实历史对答案，等于把 forecasting 评测的等待期消掉；防泄漏靠来源日期+后 1999 文本分类器+新词表+人工审计四层。
- 可比评测（官方自报、自家 harness，非第三方）：Base MMLU 54.5 vs Talkie-13B（1931 前文本）27.6、Llama 3 8B 65.5、Qwen3.5 9B 72.1；Chat IFEval 57.5 vs Qwen3.5 9B 91.3，但 1999 角色对话 Y2KChatRubrics 0.549 vs Qwen3.5 9B 0.294、2000 年后事件预测 log 分 -0.025 vs -0.200（0=瞎猜）。即通用能力明显弱于现代 9B，时间点任务才是它的主场。
- 能不能跑：BF16 40.7GB，RTX PRO 6000（96GB）/B300 单卡可跑（显存估算：权重+KV 约 45–55GB）；T4 16GB、PC2 4060 装不下 BF16，Q4 量化估算约 11GB 也只够 16GB 版 4060，且官方未放量化版。API $0.10/$0.30 每百万 token 也可直接试。
- 动作：**只看机制**。对你没有生产用途，但「时间点模型+历史对答案」是评测方法论新东西，值得知道；真想玩用 API，别下 40GB。

### 2. Telegram TinyASR — 30–38 MiB 的 INT4 端侧 ASR，75 语言含中文
- 原页：https://huggingface.co/TelegramMessenger/TinyASR ｜发布方 TelegramMessenger｜HF 创建 2026-12-17 11:48（北京时间）；代码 https://github.com/dkaraush/tinyasr
- 规格：Zipformer/Zapformer 系流式 ASR，INT4 量化单语言包 30–38 MiB（gzip），载入 RAM 约 46MB，权重保持量化常驻；75 语言，GPL-3.0。仓库总量 11.43GB 是 38 个语言包+40 份 FP32 检查点的集合，实际只下单个包。带标点/大小写/词级时间戳、Silero VAD、78 语言语种识别 tinylid（约 4MiB）；Rust/C API/WebAssembly 零依赖，x86 有 AVX-512 VNNI/AVX2 SIMD kernel。
- 机制：INT4 权重不解量化、直接在量化态驻留内存+手写 SIMD，换来手机/浏览器可跑；流式增量转写+句末全上下文二遍重解码（beam=4）补精度。
- 可比评测（官方自报 benchmark 页）：简体中文 FLEURS CER 10.0 vs Google MLKit 20.2、Apple Speech 9.2、Apple Dictation 11.7；Common Voice 17 CER 13.1 vs MLKit 26.0、Apple Speech 12.2。英文 FLEURS WER 7.8 vs MLKit 11.6、Apple Speech 7.4。即约 35MiB 打平/略输 Apple 系统级 ASR、大幅赢 MLKit，无第三方独立复测。
- 能不能跑：纯 CPU，PC2/任意机器可跑，官方称 Apple Silicon M5 Pro 4 线程约 120× 实时、Chrome WASM 约 60× 实时；不需要 GPU，PRO 6000/B300/T4 用不上。
- 动作：**值得测**。短剧成片字幕/口播转写、日常视频库检索都能用，中文 CER 10% 量级够做字幕草稿+人工校；注意 GPL-3.0，集成进闭源产品要小心，自用无碍。

### 3. Kartoffel-TinyVoca-v0.6 — 13.06M 参数、24.9MB 的单步 MeanFlow 德语情感 TTS
- 原页：https://huggingface.co/SebastianBodza/Kartoffel-TinyVoca-v0.6 ｜发布方 SebastianBodza（个人）｜HF 创建 2026-12-17 20:38（北京时间）
- 规格：13.06M 参数，FP16 24.9MB，CC-BY-4.0，仅德语，73 音色×8 情感，ONNX 可用；单 CPU 线程 13.9× 实时（官方口径）。
- 机制：1 步 MeanFlow 生成（不用多步扩散迭代）；情感靠可加 AdaLN-Zero delta 解耦——style = 音色向量 + α·(情感向量−中性向量)，α 即 emotion_scale 0–1.5 连续调强度，3,002 条真实情感德语片段训练后迁移到全部 73 个录音棚音色，官方称中性零回归。
- 可比评测：无外部同类对照（只有自家 v0.1–v0.6 同套 48 句德语 hold-out、Whisper large-v3-turbo 测 WER）：v0.6 UTMOS 4.394、WER 5.25%，优于 31.52M 的 v0.4 教师版（4.369 / 6.25%）。数字为官方自报，样本仅 48 句，别外推。
- 能不能跑：CPU 即可，PC2 直接跑；GPU 全用不上。
- 动作：**只看机制**。德语限定对你短剧配音没用，但「1 步 MeanFlow + 情感 delta 可加解耦」是 tiny TTS 的可借配方；等它或同类出中文版再测。

## 近 48 小时（单列，标注实际日期）

### 4. Mistral 5 Nano / Flash Preview（NemoChonk）— MXFP4 原生 MoE，Nano 单卡、Flash 要 2×B300
- 原页：https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview ｜https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview ｜发布方 Mistral AI｜HF 创建 2026-12-16 21:27–21:29（北京时间），12-17 正式宣布
- 规格：Nano 95.2B 总参/6.7B 激活，MXFP4 权重 63.3GB；Flash 422.1B/24.1B 激活，权重 258.3GB。两者 1M 上下文、文本+图像入、文本出、三档推理强度，512 路由专家 top-10+1 共享、GDP 线性注意力混合、Muon 优化器 MXFP8 训练、与 NVIDIA Nemotron Coalition 联合预训练。许可证 Mistral 5 Ecosystem Open-Weight（改版 MIT）：MaaS 与年营收超 10 亿美元组织需另签协议，个人使用无碍。官方推理走 Mistral 的 vLLM fork（https://github.com/mistral/Mistral5-NemoChonk-Preview），非主线 vLLM 开箱。
- 机制：极低激活比（Nano 约 7%）+ MXFP4 原生专家权重，把近百 B 容量塞进单卡；代价是量化格式与稀疏注意力 kernel 都绑在自家 fork 上。
- 可比评测（模型卡转述 Artificial Analysis，非 AA 独立发文、暂无第三方复测）：Nano Intelligence Index v5.0.2（Max）35.7 vs Qwen4-35B-A3B 24.7、Qwen3.8-Flash-Next 28.2；Flash 40.4 vs DeepSeek V4.1-Flash-1214 40.6（据模型卡/报道转述）。与你 12-16 核过的 AA 口径对照时注意：这批是厂商卡上的数字。
- 能不能跑：Nano 63.3GB，PRO 6000 96GB 估算可装（权重+KV 约 70–85GB，长上下文要收着用），B300 可装，T4/4060 装不下；昨日社区 GGUF（AtomicChat 版，12-17 新建）IQ2 约 29–35GB、Q4_K_M 约 59GB，4060 仍装不下。Flash 官方要求 8×H100/4×H200/2×B200/2×B300，你的单卡全装不下。API Nano $0.105/$0.30、Flash $0.21/$0.60 每百万 token。
- 动作：**值得测（Nano，小成本）**。Modal 上用官方 fork 或直接 API 跑中文长文档/代码任务，与 DeepSeek 1214 比 $/任务；Preview 别进生产，Flash 只看数字。

### 5. ObsSplat — 20.21M 参数连续时空视频超分，×2–×8 空间+任意时刻插帧
- 原页：https://huggingface.co/LatrixLabs/obs-splat ｜发布方 LatrixLabs｜HF 创建 2026-12-16 14:23（北京时间）；代码 https://github.com/latrixlabs/obs-splat
- 规格：20.21M 参数，权重 81.0MB（77.23MiB，FP32 张量），Apache 2.0；空间 ×2/×4/×6/×8，时间 ×1/×2/×4/×8 任意输出时刻；pip 包 obs-splat 一行命令跑。
- 机制：不生成新像素内容，而是预测每个输入像素的连续亚像素轨迹，把观测颜色以严格 FP32 几何 splat 到高清网格，再加学习残差修正——本质是「观测重排+残差」而非扩散式幻觉补细节，对真实相机 footage 的保真取向与生成式超分相反；几何/轨迹 FP32、重卷积注意力 BF16。另有约 6.7MB LoRA 域适配、推理零额外开销。
- 可比评测：无同类模型同项对照（卡上只有自家数字，官方自报）：GoPro PSNR-Y 33.63/32.92dB、Adobe240 33.56/32.84dB、Vid4 27.04dB；真实退化 ×4 最高 +3.64dB（曝光模糊）。吞吐官方测：×4 输入 320×180→1280×720，RTX 4090 33.8 FPS、5090 50.5 FPS、A100 30.6 FPS。
- 能不能跑：81MB 权重，PC2 4060/T4/PRO 6000 全可跑，显存估算个位数 GB（随分辨率涨）；4060 吞吐估算约为 4090 的 1/3–1/2，短剧 14 秒片 ×4 超分是分钟级。
- 动作：**值得测**。正对你的短剧/H3 成片后期：先拿一条 p00x 成片 ×2/×4 对比现有超分路线，看它「不幻觉」的保真取向在真人脸上是否更稳；Apache 2.0 可放心集成。

## 扫过未选
- sabicap/sabi-noema-1.5（LoopRes 27B）：报道称 12-17 发布，但 HF 仓库创建于 2026-11-20、12-16 只是更新权重，不算新模型，未收录。
- naklecha/caramel-2（12-16 09:37 北京时间，215 likes）：英语 TTS、MLX/Apple Silicon 取向，与你 Windows/Modal 栈不合，且同日已有 TTS 条目，未收录。
- 近 24 小时其余高热多为 NemoChonk 的 uncensored/GGUF 衍生与 Qwen4 微调，不算新家族。

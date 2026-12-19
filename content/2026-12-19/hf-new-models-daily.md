# Hugging Face 新模型日报 · 2026-12-19

扫描口径：HF API 按 createdAt 分页扫近 48 小时 8,530 个新仓库（近 24 小时 4,311 个），按 likes/发布方筛、逐个核模型卡与文件体积；发布日期以 HF 仓库创建/公开时间为准（北京时间）。近 24 小时选 4 个不同家族，另单列近 48 小时 1 个，不凑数。注：Muse Glimmer 1.5 已在今早 AI 技术简报报过，本期角度落在权重变体/许可证/能不能跑；其余高热多为 NemoChonk 与 Glimmer 的 GGUF/uncensored 衍生，不算新家族。

## 近 24 小时

### 1. Muse Glimmer 1.5 30B — Meta 本地 Agent 旗舰，官方 INT4/NVFP4 + DFlash-2 一起发
- 原页：https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B ｜发布方 Meta Superintelligence Labs｜2026-12-19 05:19（北京时间）公开（仓库 12-10 预创建、12-18 21:19 UTC 转公开，collection 同刻更新）；发布文 https://research.meta.ai/blog/muse-glimmer-1-5 ，推理引擎 https://github.com/meta-models/muse-inference
- 规格：29.6B 稠密 causal Transformer + 1.8B ViT-G/14 视觉编码器，52 层（3 层滑窗 2048 : 1 层全局重复）、GQA 32Q/2KV、词表 202,048，上下文 1M+，文本+图像+视频入、文本出，知识截止 2026-02-28，Apache 2.0。权重体积实测（HF 文件求和）：BF16 59.58GB、官方 INT4 16.05GB、官方 NVFP4 17.43GB，另有约 2.8B 的 DFlash-2 投机解码 drafter（BF16/INT4/NVFP4 三档）。
- 机制：量化不是事后 PTQ，而是 quantization-aware distillation（QAD）从 BF16 蒸馏出 INT4（INT4 权重/INT8 激活）与 NVFP4 两套，连 KV cache 一起量化（全局层 NVFP4/INT4、滑窗层 BF16），官方称 16 项基准平均精度损失 NVFP4 1.3%、INT4 2.0%；再配 DFlash-2 drafter 做投机解码。官方口径 INT4/NVFP4 权重+1M 上下文 KV 约 22GB，瞄准 24/32GB 消费卡。
- 可比评测（模型卡表，AA 项为 Artificial Analysis 套件、厂商转述；xhigh 档）：AA Intelligence Index v5.0.2 34 vs Qwen4-35B-A3B 25、Qwen3.8-27B 20、Glimmer 1.0 仅 6；DeepSWE v1.1 74.1 vs Qwen4-35B-A3B 63.0；Terminal-Bench 4.1 34.9 vs 21.2；但 AA-Omniscience -5.9 vs Qwen4 的 2.0，知识/拒答是明显短板。第三方报道称 AA v5.1 独立口径 31 分、为 40B 以下开源权重最高（报道转述，未见 AA 原页核对，谨慎引用）。
- 能不能跑：PRO 6000 96GB 跑 BF16 59.58GB 绰绰有余（显存估算：权重+KV 约 65–80GB，长上下文收着用），B300 同理且 NVFP4 有原生 Tensor Core 加速；T4 16GB 装不下任何官方版（INT4 16.05GB 光权重就超）；PC2 4060 若为 16GB 版，INT4 权重 16.05GB 已贴边、加 KV 必爆，社区 GGUF Q4 档（unsloth/ggml-org 昨日已出）估算约 17–19GB 同样装不下，4060 只能等更低比特或 CPU offload。vLLM/SGLang/llama.cpp 均宣称支持。
- 动作：**值得测（优先）**。这是目前单卡可跑档里 Agent/编码数字最强的一档，Apache 2.0 无商用顾虑；建议 Modal PRO 6000 上 NVFP4 或 BF16 跑一轮真实仓库任务，与 DeepSeek V4.1-Flash-1214、Qwen4-35B-A3B 比任务成功率与 token 消耗（它主打少 token，AA 套件 66.2K/任务 vs Qwen4 205.1K）。注意知识问答弱，别拿它当百科。

### 2. Nemotron-Labs Cascade-3 30B-A3B — NVIDIA 的 Mamba+MoE 编码 Agent，3B 激活拼 1M 上下文
- 原页：https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B ｜发布方 NVIDIA｜HF 创建 2026-12-18 13:31（北京时间）；研究页 https://research.nvidia.com/labs/nemotron/nemotron-cascade-3/
- 规格：31.58B 总参/约 3B 激活 MoE，NemotronH 架构 52 层（23 Mamba + 23 MoE + 6 attention）、128 路由专家每 token 选 6 + 1 共享专家、hidden 2688、词表 131,072，上下文上限 1,048,576，BF16 权重 63.18GB（文件求和），OpenMDW-1.1 许可证（非 Apache，商用前读原文）。由 Nemotron-3-Nano-30B-A3B-Base 后训练，近 100 万个 SWE/终端/前端/网安/3D 环境做 Cascade RL + 多域 on-policy 蒸馏（MOPD），支持 mini-swe-agent/Claude Code/OpenCode/OpenHands，vLLM ≥0.25.1 官方配方单卡 `--max-model-len 1048576`。
- 机制：Mamba 层占近半，KV cache 只随 6 层 attention 增长——这正是它敢在单卡配方里写满 1M 上下文的原因；代价是生态绑 vLLM 的 mamba-cache 与自家 nano_v3 reasoning parser，llama.cpp/GGUF 路线未见官方支持。
- 可比评测（NVIDIA 模型卡自报，对手分数引自各家官方报告，非第三方复测）：Terminal Bench 2.1 85.3 vs Qwen4-35B-A3B 85.7、Qwen3.8-27B 73.0；SWE Verified 75.7 vs Muse Glimmer-30B 76.0、Inkling2 Mini 79.2；NL2Repo 55.6 vs Qwen4 51.7；但 HLE（无工具）15.4 vs Qwen3.8-27B 30.0、GPQA-Diamond 84.8 vs 89.2——编码/终端强、通用推理明显弱，厂商「best-in-class」只在编码子集成立。
- 能不能跑：BF16 63.18GB，PRO 6000 96GB/B300 单卡可跑（显存估算：权重+1M 上下文 KV 约 70–85GB，Mamba 状态另占少量）；T4 16GB、PC2 4060 装不下，官方未放量化版，社区量化昨日未见。3B 激活意味着解码速度理论上远快于 Glimmer 的 30B 稠密，但官方未给 tok/s 数字。
- 动作：**值得测（与 Glimmer 二选一先测）**。若你的 Agent 任务以终端/仓库操作为主，它的激活参数只有 Glimmer 的 1/10、速度与长上下文成本占优；但 OpenMDW 许可证与 vLLM 绑定是减分项。建议与 Glimmer 同任务对照跑一轮再定主力，别两个都长期维护。

### 3. Myna OCR 1.0.0 — 11.0M 参数、75MB 的纯 CPU 文档解析器，21 个小 ONNX 网络拼装
- 原页：https://huggingface.co/greasebird/myna-ocr ｜发布方 greasebird（个人，代码 https://github.com/BevinV/myna-ocr ）｜HF 创建 2026-12-18 16:27（北京时间）
- 规格：21 个 ONNX 网络、每个 <1M 权重、合计 11,014,887 权重，仓库总量约 75MB，Apache 2.0，纯 CPU 无 GPU 依赖。功能：PDF/扫描件转带阅读顺序的 HTML、版面标签、表格 HTML（含跨行列）、公式转 LaTeX、手写行复读；按文字系统路由 reader，含中文/日文/韩文等 29 种语言标签。有文本层的页面直接读文本层，扫描页走 OCR，混合页两者结合。
- 机制：不用一个大 VLM，而是检测/方向/路由/各文字系统识别/版面排序/表格结构/公式等小网络流水线——tiny 模型拼系统的典型，和你关注的 tiny GBDT 路线同构：每块可单独替换、CPU 单线程可跑。
- 可比评测（作者自测，同 scorer 同页面，对手为其存储预测；非第三方）：OmniParseBench（2,937 页）83.0 vs Indra OCR 1.2.0 的 78.2、OCRia-nano 1.5.0 的 78.3；olmOCR-Bench 67.1 vs 62.8/58.9；OmniDocBench v1.5 中文文本编辑距离 0.206，略输 Indra 的 0.193（不显著），公式编辑 0.283 大幅领先 Indra 0.500。速度 i7-10700K 单线程 1.61 页/秒 vs Indra 1.04、OCRia-nano 0.68。作者自报弱点：手写与 Indra 打平、拍照文档输 Indra、中文表格单元格仍弱于英文。
- 能不能跑：CPU 即可，PC2 直接跑，GPU 全用不上；`pip install myna-ocr` + 下载 75MB 模型目录。
- 动作：**值得测**。正对你的 doc-collect（docx/PDF/Excel 采集填表）与 Word 翻译件场景：先拿几页中文扫描件/表格 PDF 与现有路线对照，尤其看中文表格与阅读顺序；Apache 2.0 可放心集成。注意对手 Indra/OCRia-nano 不是你熟悉的 PaddleOCR/MinerU 档，分数别横向外推。

### 4. GSLM2 + SpidR 2.0 — Meta 纯语音语言模型家族，90M–6.5B 四档同日开源
- 原页：https://huggingface.co/facebook/gslm2-6.5b （及 gslm2-90m/300m/1.2b、编码器 https://huggingface.co/facebook/spidr-2.0 ）｜发布方 Meta（facebook）｜HF 创建 2026-12-19 01:23–01:29（北京时间）；论文 https://arxiv.org/abs/2611.01143 （2026-10-31 提交），代码 https://github.com/facebookresearch/gslm2
- 规格：四档 96.3M（600h Libri-Light）/300M（6K h）/1.2B（60K h）/6.48B（600 万小时会话语音），权重文件 90M 档 0.22GB、6.5B 档 13.13GB，编码器 SpidR 2.0 为 12 层、hidden 768、8 个 256 码 codebook、文件 0.74GB；全部 CC-BY-NC-4.0（非商用）。输入不是原始音频，而是编码器第 5–10 层抽出的六路对齐离散语音单元（16kHz、20ms 一帧）。
- 机制：传统纯语音 LM 只取编码器单层 k-means 单元，音素与语义互相挤占；SpidR 2.0 用可微分 tokenization 在预训练时就学好多层码本，GSLM2 再用共享骨干+各流预测头+跨流自回归头联合建模六路单元——「多抽象层级各占一路」而非压成一串 token。
- 可比评测（论文自报，ZeroSpeech'21 等合成基准，准确率%、50% 为瞎猜）：60K h/1.2B 档 sWuggy 79.3、sBLIMP 71.8、tSC 84.5 vs 单流 SpidR 2.0 SLM 76.7/69.6/81.0、文本 LM 上限 83.8/71.5/89.2；6.5B 档 80.7/72.9/90.5 vs Moshi 7B（700 万小时）74.8/59.9/80.9。论文称与文本 LM 的数据效率差距从约 4 个数量级缩到约 2 个。无第三方复测，且基准是合成判别任务，不等于真实对话能力。
- 能不能跑：90M–1.2B 档 PC2 4060/T4 轻松，6.5B 档 13.13GB 权重 4060 16GB 估算可装、PRO 6000/B300 无压力；但依赖 fairseq2 0.7 + PyTorch 2.9 的研究代码，且只有英文、无现成对话产品形态。
- 动作：**只看机制**。CC-BY-NC + 英文限定 + 研究代码，对你的短剧配音/字幕没有直接用途；但「多层离散单元分流建模」是语音 tokenizer 的新思路，和 tiny/端侧语音线相关，知道即可，别下 13GB。

## 近 48 小时（单列，标注实际日期）

### 5. dots.scribe — 中英双语多人重叠语音转写+说话人分离，Qwen3-Omni 微调
- 原页：https://huggingface.co/dots-studio/dots.scribe （FP8 版 https://huggingface.co/dots-studio/dots.scribe-fp8 ）｜发布方 dots-studio｜HF 创建 2026-12-17 16:28（北京时间）；代码 https://github.com/studio-dots-ai/dots.scribe
- 规格：基于 Qwen3-Omni-30B-A3B-Instruct 的 SFT+RL 微调（保留视觉编码器权重、关语音生成），BF16 63.46GB、FP8 34.5GB，Apache 2.0，中英双语，输出 JSON/RTTM/SRT/VTT 带说话人标签与时间戳，配置上下文 65,536、vLLM 启动默认 40,960，官方配方 vLLM 0.32.0 单卡 TP1。
- 机制：TM2S——在音频 token 序列里每 2 秒插入整数秒锚点 token，把音频帧钉在墙钟时间上，时间戳靠锚点对齐而非事后估算；重叠语音段落双份保留不裁剪。官方提醒手写 vLLM 命令必须关 prefix caching 等两项，否则时间戳漂移。
- 可比评测（官方自报，盲测集）：CHiME-8 NOTSOFAR-1（160 场）持续重叠召回 SOR@0.6s 91.9%（对照系统区间 19.6%–85.4%，未逐个点名）、DER 5.43%；AMI/AliMeeting/AISHELL-4 六个双语会议集（2,359 条）SOR 84.57%、DER 6.28%。无第三方复测，对照系统未点名是硬伤。
- 能不能跑：FP8 34.5GB，PRO 6000/B300 单卡可跑（显存估算约 40–50GB 含 KV），BF16 63.46GB 同样可跑；T4 16GB、PC2 4060 装不下 FP8 版（且 T4 无 FP8 硬件支持）。与昨日 TinyASR（30–38MiB 端侧单人转写）互补：这个是服务器档多人会议转写。
- 动作：**值得测（有多人录音需求时）**。日常视频库/会议录音要说话人分离+字幕时它是目前少见的 Apache 2.0 中英方案；先拿一段真实双人重叠录音验时间戳与 DER，再决定是否常驻。单人口播仍用 TinyASR 更轻。

## 扫过未选
- StudioYebisu-ship-it/Haas-ja-v1.5-Ternary-4bit（12-18 18:39 北京时间）：日语 ASR 三值化派生，168.05MiB、FLEURS 日语 CER 4.97% vs 原版 4.03%（作者在 PRO 6000 上自测）、CPU BF16 峰值约 2.11GiB——三值+蒸馏恢复精度的机制值得记，但日语限定、属量化派生非新家族，未收录。
- Sofilyzia/360-JEPA（12-18 11:23 北京时间，35 likes）：ViT-L/16 全景图编码器三档各 1.21GB，DINOv3-L 初始化+跨旋转预测适配；卡上无任何评测数字，与今日 AI 简报的 360 ERP LoRA 话题相关但证据不足，未收录。
- BAAI/Innata-0-Hand（12-18 18:33 北京时间）：视频手部 3D 重建，权重合计 6.08GB，卡上无评测、需另下 MANO 模型，未收录。
- 近 24 小时其余高热为 NemoChonk-Nano 的 unsloth GGUF（168 likes）等衍生与 Qwen4 微调，不算新家族。

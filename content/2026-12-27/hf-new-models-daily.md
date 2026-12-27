# Hugging Face 新模型日报 · 2026-12-27

> 窗口：2026-12-26 09:13 至 12-27 09:13（北京时间），HF 仓库创建时间口径。全量扫描新建仓库 3,023 个，最高赞只有 17——周六无大厂新基座，今天全是机制型条目：零训练改权重、RL 机器人、两个 tiny 架构、一个剪专家。另单列 1 条近 48 小时（12-26 04:32 北京时间创建）的 Basalt 包，因为它直接关系你刚落地的 Basalt 档。数字均来自模型卡与 HF API 文件清单；显存为估算会标注。

## 近 24 小时

### 1. Inkling-2-Mini-Thinkingless：零训练，只改 5 层权重，思考 token 砍 35%

- **原页/发布方/日期**：[Ash-Eriga/Inkling-2-Mini-Thinkingless](https://huggingface.co/Ash-Eriga/Inkling-2-Mini-Thinkingless)，个人作者 Ash Eriga，2026-12-26 21:44 北京时间创建（本窗口最高赞，17）。基座是 Thinking Machines 的 Inkling-2-Mini（26.4B MoE、24 层、循环 Transformer）。
- **规格**：合并版权重 20.21GB（主文件 19.53GB，专家保持原生 NVFP4/MXFP8 不动，只补丁 5 层 BF16 `attn.wo_ud`）；另附 9.4MB F32 rank-1 LoRA 适配器可单独挂。Apache-2.0。图文多模态，`reasoning_effort` 六档。
- **机制**：不是调 prompt 里的 effort（那只是沿基座曲线挪位置），而是对循环段（L6–L17 三遍复用）里的 5 层做闭式 rank-1 权重编辑，拟合到只在第 1–2 遍的思考状态上触发、压第 0 遍，MoE 专家全不动——治的是「反复自我复核」的循环思考。作者还附了等范数正交方向的对照适配器：转 90° 后效果完全消失（token +2–3%），这是少见的因果对照，不是只报涨点。
- **可比评测（作者自报，单 seed=42，64k 上限，n=373）**：`high` 档 GPQA strict 88.89% vs 基座 86.87%，思考 token 均值 9.5k vs 14.7k（−35%），截断 20 vs 32；LiveCodeBench v6 同为 76.57%，token 18.4k vs 20.8k。`xhigh` 档 LCB v6 80.57% vs 基座 76.57%（+4.0pp），GPQA 87.88% vs 82.83%。作者自己标注：`high` 档精度差不显著（McNemar p=1.000/0.455），赢在 token；合并版权重尚未在 GPU 上单独复测，评测跑的是 F32 适配器。无第三方实测（检索到的第三方文章测的是基座 Inkling-2-Mini，不是这个改版）。
- **能不能跑（估算）**：权重 20.2GB，PRO 6000（96GB）/B300 轻松装，KV 另算；T4（16GB）装不下全量，PC2 4060（8GB）装不下。卡面称可按基座同配方 vLLM/SGLang 直 serve，但合并版未复测，先当实验品。
- **动作：只看机制，暂不下。** 价值在「权重空间编程 + 正交对照」这套可迁移到你 Qwen4 双档的省 token 手法；真要试，先挂 9.4MB 适配器同题对照，别下 20GB 合并版。

### 2. OpenMOSS ETA-RL-27B：不用人类示范，纯 RL 练出的机器人 agent

- **原页/发布方/日期**：[OpenMOSS-Team/ETA-RL-27B](https://huggingface.co/OpenMOSS-Team/ETA-RL-27B)，OpenMOSS（上海创新研究院 OpenETA 项目），2026-12-26 13:41 北京时间创建。项目页 https://openmoss.ai/OpenETA/ ；近期报道：[GPUJournal 12-26](https://gpujournal.ai/story/openmoss-eta-rl-27b-open-weights-dec-26)（转述卡面，无独立评测）。
- **规格**：27.36B 参数，Qwen3.8-27B 微调，架构 `Qwen3_5ForConditionalGeneration`（48 层 GDN 线性注意力 + 16 层全注意力），上下文 262,144，BF16 全量 54.73GB（8 分片），Apache-2.0。输入多视角 RGB/RGB-D + 机器人本体状态，经 Clean MCP 接口在 pi/codex/kimi_code/opencode 等编码 harness 里驱动仿真与真机；另有同日发布的 DSpine 草稿模型做投机解码。
- **机制**：端到端可验证奖励 RL（RLVR）——在仿真里动作、确定性验证器判成败、成败信号直接训策略，不用人类示范数据。这是 RL step 436 的检查点。
- **可比评测（官方自报，纯 BF16 仿真）**：Full-Bench 438 任务/2,190 回合总成功率 79.27%（LIBERO-Std 86.92%、RoboTwin 2.0 双臂 66.00%、RoboCasa 60.85%）；全 OOD 的 VLABench 官方五轨 76.00%（190/250），而出发基座只有 23.89%（59/247）。卡面明说：仿真数字不保证真机与量化版表现，无真机数字，无第三方复现。注意项目页头条的 ETAO-27B 是另一模型，别混数字。
- **能不能跑（估算）**：BF16 54.7GB，PRO 6000 单卡装得下（加 KV 估算 60GB 级），B300 装得下；T4/4060 装不下，需等量化版且量化后数字未知。
- **动作：忽略权重，记接口。** 你没有机器人线；可借的是「编码 harness + MCP 当策略运行器、验证器当奖励」这套闭环，和 AgentScape 的可验证思路同构。

### 3. Kestrel 1.5：98M 小模型，中段 12 层跑两遍，等于 36 层

- **原页/发布方/日期**：[Emergent-Knowledge/kestrel-1.5](https://huggingface.co/Emergent-Knowledge/kestrel-1.5)，Emergent Knowledge，2026-12-27 06:17 北京时间创建。
- **规格**：98.1M 参数英文 base 模型，FP32 权重 0.39GB，Apache-2.0，上下文 4,096，8,192 词表 ByteLevel BPE，`trust_remote_code` 自定义代码，CPU/CUDA/Apple Silicon 纯 PyTorch 可跑。
- **机制**：24 层物理层，中段 L6–L17 执行两遍（第二遍有专用 revisit norm 与深度路由 query），有效深度 36 层；每 3 层 = 2 层 KDA+ 循环层（Gated DeltaNet-2 路线）+ 1 层 GQA；另有精确 bigram/trigram 查表记忆（98,304 + 16,384 条、宽 32）。参数比上一代 Kestrel 1.1 还略少，深度靠复用涨。
- **可比评测（作者自报，Open SLM 套件 zero-shot、FP32）**：Intelligence Index（三项）30.46 vs Kestrel 1.1 的 28.45（+2.01）；ARC-Easy 61.91% vs 57.79%，ARC-Challenge 32.25% vs 28.75%，ArithMark-3 62.50% vs 45.30%（+17.2pp），PIQA 68.06% vs 68.23% 基本持平。训练数据与配方不公开，排行榜官方分含留出的 ArithMark-4，可能与此不同。
- **能不能跑**：0.39GB，4060/T4/PRO 6000/B300 全装得下，CPU 也行。
- **动作：值得下（tiny 线）。** 393MB 就能同题对照你 tiny ML 的「小模型靠结构不靠参数」假设；注意是 base 模型非指令版，英文。

### 4. ZynqGPT-885K：885K 三值核心 + 240MiB 查表记忆，事实可以一键关掉

- **原页/发布方/日期**：[Rand0m-Unkn0wn/ZynqGPT-885K](https://huggingface.co/Rand0m-Unkn0wn/ZynqGPT-885K)，个人作者，2026-12-26 17:04 北京时间创建。
- **规格**：磁盘总参数 252.56M、权重文件 0.26GB，MIT。活跃计算核心只有 884,736 个三值（{-1,0,+1}，零占 41.9%，1.581 bpp，约 200KB）；其余是 240MiB INT8 Engram 查表（3,932,160×64），每 token 经 11 个多粒度哈希头读 704 字节。上下文 384，512 词表。单张 A100-40GB 约 8.5 GPU 小时从零训完（三阶段共约 6.86B token，作者口径）。
- **机制**：把「算」和「记」彻底拆开——三值 LoopLM（5 个唯一块、核心循环）只管推理电路，世界事实全放 O(1) 哈希查表；推理时把 Engram 输出清零，事实干净消失、模型转为校准弃答，而三位数算术电路不受影响。这是 DeepSeek Engram 路线在亚百万参数上的极端演示。
- **可比评测（作者自报，统一本地 harness，6,386 道 MC + 80 道算术）**：Engram 开：SciQ 33.1%、ARC-Easy 30.3%、ARC-Challenge 21.3%、PIQA 55.1%、80 题算术 73.8%；关：分别掉到 25.9%/27.7%/20.1%/52.7%/36.2%。对照 Pythia-14M（28.1MB）：SciQ 35.6%、ARC-Easy 28.8%、PIQA 57.7%、算术 0%；SmolLM2-135M-Instruct：SciQ 61.4%、算术 12.5%。即 MC 只是 14M 级水平，算术与弃答行为是它真正赢的项；10 个核心事实在 SFT 里强化过，作者已明说。
- **能不能跑**：0.26GB，4060/T4/PRO 6000/B300 全装得下，CPU 可跑 demo。
- **动作：值得测（机制）。** 跑它自带的 Engram ON/OFF 开关 demo，十分钟验证「记忆可拆卸」；别指望聊天质量，卡面自承自由对话弱。

### 5. Qwen4-35B-A3B Guillotine 160E：剪掉 37.5% 专家——但剪的正是中文专家

- **原页/发布方/日期**：[shpongleholic/Qwen4-35B-A3B-Guillotine-160E-GGUF](https://huggingface.co/shpongleholic/Qwen4-35B-A3B-Guillotine-160E-GGUF)，个人作者，2026-12-27 01:05 北京时间创建。工具仓库：https://github.com/disneyyensid6-cmyk/gguf-guillotine
- **规格**：基于 unsloth 的 Qwen4-35B-A3B UD-IQ4_XS GGUF，每层路由专家 256→160（41 层共删 3,936 个），核心文件 13.73GB + 未动的 Engram/PLE 表 11.52GB（可懒加载、0 显存），合计 25.25GB，Apache-2.0。llama.cpp/PolyStrata/LM Studio/Ollama 原生可跑。
- **机制**：直接对 GGUF v3 字节切片、零重量化、零微调；用 REAP 分数（router_weight × ||W_down||^0.5）按代码/俄语/数学/技术英语校准（16,747 token、>5.3M 路由激活）挑专家，并保护专长专家。
- **可比评测（作者自报，RTX 2060 Super 8GB + PolyStrata）**：无损生成均值 61.7 tok/s vs 原版 256E 的 51.0（+21%），峰值 76.9 vs 62.8，4K prefill 900 vs 773 tok/s；自家 Python/逻辑各 5/5 与原版相同。样本只有 10 题，且**校准明确把 CJK/阿拉伯/泰语专长专家当压舱物剪掉，卡面明说东亚语言生成会退化或回落到俄/英**——对中文使用是硬伤，无中文对照数字。
- **能不能跑（估算）**：核心 13.73GB，T4（16GB）勉强装核心（KV 需省），4060（8GB）要靠 RAM/SSD 卸载专家，PRO 6000/B300 全量 25.25GB 轻松装。
- **动作：忽略这个包，记工具。** 中文被剪掉就不适合你；但 GGUF Guillotine 的「按语言/任务校准剪专家」若换中文校准集重剪，才是对你 Qwen4 档有用的版本——那是待做实验，不是现成权重。

## 近 48 小时（单列，实际发布日期见条目）

### 6. jesdga/Hy4.1-flash-Basalt：Basalt 作者本人的 Hy4.1-flash NVFP4 包

- **原页/发布方/日期**：[jesdga/Hy4.1-flash-Basalt](https://huggingface.co/jesdga/Hy4.1-flash-Basalt)，Basalt 作者 jesdga，**2026-12-26 04:32 北京时间创建**（超出 24 小时窗口约 5 小时，故单列）。下载量已 8,128，为本窗口外最高。
- **规格**：单文件 158.76GB，专家 NVFP4、Engram 表 E4M3、稠密投影 Q8_0、视觉塔 BF16，含 DFly2.1 草稿器；上下文最高 1,048,576。许可证为 Tencent Hy License 1.0（非 Apache，商用先看条款）。需 2026-12-25 之后的 Basalt main 构建，0.11.0 不支持此模型。
- **可比评测（作者自报，RTX 5090 单卡）**：WikiText-2 对腾讯 BF16 的 top-1 一致率 85.98%、mean KLD 0.231；解码对话 54 tok/s、结构化 95 tok/s，加第二张 5060 Ti 分担专家后 88/169 tok/s。无任务级分数对照，无第三方实测。
- **能不能跑**：卡面口径一张 32GB Blackwell 卡 + 128GB 系统内存（专家 78GiB 主要驻 RAM、热专家上卡）。你的 PRO 6000（Blackwell sm_120）满足架构与显存，但 Modal 上系统内存是否够 128GB 要先核；B300 不是 sm_120，Basalt 不保证；T4/4060 不是 Blackwell，跑不了。
- **动作：只看，不下。** 158.76GB 下载与内存门槛都不低，且你的 Qwen4 Basalt 档冒烟还卡在 proxy token；这条的价值是确认 Basalt 已扩到 Hy4.1-flash 且作者亲自维护包，等双档冒烟过后再议。

## 扫过未选（一句话）

- ISTA-DASLab/Hy4.1-flash-GSQ-RCO-GGUF（12-27 06:14 北京时间，11 赞）：仓库只有一个 .gitattributes，无 README 无权重，是占位仓，未收录。
- thepiratelab/GLM-5.4-EXL3-3.08bpw（12-27 06:21 北京时间）：753B 的 3.08bpw 包合计 312.85GB，卡面自报需 4×/8× PRO 6000，单卡装不下且无可借新机制，一句话带过。
- kqw8/DeepSeek-V4.1-Flash-1214-Native-MXFP4-Basalt（12-27 06:16 北京时间）：官方 MXFP4 原样打包 Basalt，合计 510.75GB，作者明说尚未上 GPU 跑过，巨型对照包，一句话带过。
- nextsideai/JjamTong-10B-v1-1225（12-26 14:59 北京时间）：Gemma4 脊柱嫁接 Qwen4+Inkling 专家的跨家族缝合，机制有趣但作者自承未恢复上游保真、门控贡献仅约 6%，且 GSM8K +19pp 含截断效应，证据不够格进正文。
- 同日 AI 技术简报已深报的 PrismaQuant URTQ、Cale、WAM-Policy 本期不重复。

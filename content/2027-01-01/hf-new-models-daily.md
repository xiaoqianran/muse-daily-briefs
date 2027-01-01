# Hugging Face 新模型日报 · 2027-01-01

近 24 小时（2026-12-31 09:13 – 2027-01-01 09:13，北京时间）HF 新建仓库 4,287 个。本期选 5 个家族，全部在 24 小时内发布，不需要放宽到 48 小时。结论先行：今天真正值得你多看一眼的是 **Agnes 3.1 Flash**（Apache-2.0、单卡 PRO 6000 勉强能装、官方自报 DeepSWE 73.45 压过 Qwen4-35B-A3B 的 61.8）和 **SkyCUA-27B**（一次前向出点击动作，和 Lumine2/AgentScape 的实时操作问题直接相关）；River-1 是 2.66T 巨兽，只看机制；TinyASR 和 Supra2.7-Nano 是小模型对照组。

## 1. Agnes 3.1 Flash（附 Pro）— 42B-A4.4B 多模态 MoE，Apache-2.0，PRO 6000 勉强上卡

- **链接与发布**：[Agnes-AI/Agnes-3.1-Flash](https://huggingface.co/Agnes-AI/Agnes-3.1-Flash)，Agnes AI 发布，仓库创建 2026-12-31 17:49（北京时间，下同）。同刻还发了 [Agnes-3.1-Pro](https://huggingface.co/Agnes-AI/Agnes-3.1-Pro)（17:50），同一家族只报一节，Pro 数字在下面对照。
- **规格**：语言模型约 42B 总参、每 token 激活约 4.4B；另有 20B n-gram 嵌入表（推理时放主机内存，约 41GB）、0.9B MTP、0.45B 视觉编码器。48 层，256 路由专家 top-8 + 1 共享专家，上下文配置上限 1,048,576，图/视频输入，BF16 权重 127.27GB（37 个 safetensors 分片），许可证 **Apache-2.0**。Pro 版：约 147B、激活 8.3B，51B n-gram 表，权重 396.28GB，许可证为 other（非 Apache，卡面只指向 LICENSE 文件）。
- **机制**：三件套叠在一起——①混合注意力：每 4 层 = 3 层 Gated DeltaNet（线性注意力，常数大小状态）+ 1 层稀疏注意力（索引器每 query 只选 2,048 token 预算），长上下文的 KV 不随长度线性涨；②第 2 层接 1,000 万条 bigram/trigram 查表嵌入，查表不增加计算量，表放 CPU 内存；③16–27 层是同一组 4 层权重重复用三遍（looped depth，阻尼残差 h ← h + (1/3)(F(h)−h)），深度翻倍不加参数，且折叠进 checkpoint，普通运行时加载 48 层即可。
- **可比评测**（Agnes 自报，自家 harness；对照分数引自 Artificial Analysis 等公开榜，口径不同，仅供参考）：DeepSWE 1.1 **73.45**，对照 Qwen4-35B-A3B 61.8、GLM-5.3 Flash 63.4、GPT-6 Luna 66.6；HLE-Diamond 23.8 vs Qwen4 11.1；GPQA-Diamond 85.86 vs Qwen4 86.9（略输）；MMMU-Pro 74.05 vs Qwen4 76（输）；Terminal-Bench 4.1 27.87 vs Qwen4 21.7。Pro 自报 DeepSWE 79.6、GPQA 94.42、OfficeQA Pro v2 64.44。注意 AA-Omniscience 净分 Flash 为 −4.33（Qwen4 为 2.00），幻觉项明显弱。
- **能不能跑**：官方口径 BF16 GPU 侧需约 84GB（n-gram 表在主机内存），加 KV/激活。**RTX PRO 6000（96GB）：勉强装得下**，短上下文起步，长上下文 KV 要另算（估算）；**B300（288GB）：轻松**；T4（16GB）/ PC2 4060（8GB）：BF16 装不下，同日已有社区 GGUF 版（Preyazz/Agnes-3.1-Flash-GGUF），但非官方、质量未核。需要 vLLM ≥0.36 nightly + 仓库自带插件，或 Transformers ≥5.27 trust_remote_code。
- **动作建议**：**值得测**。理由：Apache-2.0、激活仅 4.4B、单卡可跑、自报编码分压过你现用的 Qwen4-35B-A3B——如果 DeepSWE 数字属实，它是 Qwen4 双档部署的一个真实替代候选；先在 Modal PRO 6000 上做静态预检（84GB 权重 + 41GB 主机内存 + vLLM nightly 版本），别直接开 GPU。Pro 版 345GB GPU 需求单卡 B300 也装不下，只看数字。

## 2. River-1-Base — 2.66T 开放权重基座，只看机制

- **链接与发布**：[riverai-org/River-1-Base](https://huggingface.co/riverai-org/River-1-Base)，River AI 发布，2026-12-31 10:52 创建。已在同日 AI 技术简报报过发布消息，本节只补权重/许可证/能不能跑。
- **规格**：2.66T 总参、每 token 激活 52.8B（50.4× 稀疏），15.42T token 预训练，1M 原生上下文，62 层（46 层滑窗注意力 + 16 层 projected-MLA），1,536 路由专家 top-16 + 2 共享专家。BF16 权重 **5,323GB（5.32TB，254 个分片）**，许可证为自有 River Open Model License（非 OSI 开源）。是基座模型，不是对话模型。
- **机制**：和 Agnes 同路数但放大两个量级——两层 Engram 条件记忆表合计 469.3GB 设计为放主机 DRAM、每 token 每层只 gather 24 行；评测时在线做选择性低精度：大部分投影走 NVFP4、后段层走 MXFP8，打包后 GPU 侧仍约 1.88TB、跨 EP16 部署。也就是说它把「查表记忆 + 混合量化」做到了极端，但部署门槛也极端。
- **可比评测**：**无可比数据**——模型卡只给架构与数值契约，没有任何 benchmark 分数，也没有对照模型；同日 AI 简报的数字为厂商口径。在卡面补评测之前，无法判断它和同级开放权重谁强。
- **能不能跑**：PRO 6000 / B300 / T4 / 4060 **全部装不下**，连量化打包版（约 1.88TB）也要 16 卡专家并行；同日社区出了 NVFP4-MXFP8 版（BrantleyRob/River-1-Base-NVFP4-MXFP8）同样不是单卡量级。
- **动作建议**：**只看机制，忽略权重**。Engram 查表 + NVFP4/MXFP8 分层量化契约值得记一笔（和 Agnes 的 n-gram 表互相印证：查表记忆正在成为标配），但不要下载。

## 3. SkyCUA-27B — 一次前向出 GUI 点击，Apache-2.0，PRO 6000 可跑

- **链接与发布**：[Accio-Lab/SkyCUA-27B](https://huggingface.co/Accio-Lab/SkyCUA-27B)，Accio Lab（阿里 Accio 团队等）发布，2026-12-31 14:13 创建；论文 [arXiv:2612.48821](https://arxiv.org/abs/2612.48821)（12-30 提交），代码在 GitHub Accio-org/SkyCUA。
- **规格**：基座 Qwen3.8-27B 视觉语言模型（冻结）+ 快速策略头与动作头，仓库总计 56.99GB（backbone 18 个分片 + policy），许可证 **Apache-2.0**。输入截图，输出 GUI 动作；自带 vLLM 运行时（skycua-serve）。
- **机制**：双速设计——常规步骤走快路径：8 个可学习 thinking slot + 结构化动作头，一次前向直接选操作类型和点击坐标（先选 patch 再在 8×8 网格内细化），不生成推理文本；训练时把慢速教师「动作前一刻的隐藏状态」蒸馏进快路径的 action slot，让它不写理由也能做对；难步骤才路由到冻结基座显式推理一步，并留一段短计划给后续快步骤。这正是 Lumine2 类实时操作 agent 的延迟解法：把推理从每步生成，变成训练时蒸馏 + 偶尔介入。
- **可比评测**（论文自报）：WebArena-282 任务完成率 **62.77%**，对照同基座原生推理 54.26%、关推理 40.78%，且每任务模型耗时 134.0s → 32.8s；OSWorld-50 65.62%，ScaleWoB-162 84.57%。9B 版在 Aim Trainer 上平均响应 2,091ms → 208.3ms（论文数字，9B 权重本仓库未见，只发了 27B）。
- **能不能跑**：56.99GB BF16 量级，**PRO 6000 / B300 装得下**（KV 与截图 token 另算，估算峰值 65GB 内）；T4 / 4060 装不下，官方未给量化版。注意它只出动作建议、执行在客户端，论文也提醒在隔离环境跑。
- **动作建议**：**值得看机制，暂不下载**。和你的 Lumine2 部署设想、AgentScape「AI 操作且可证明」直接相关：快慢双路 + 隐藏状态蒸馏是可借的架构；但 27B 常驻一张 PRO 6000 做 GUI 操作的性价比，要等 Lumine2 方案定下来再比。

## 4. AtomicChat/TinyASR-GGUF — 40MB 级离线语音识别，Q8 几乎无损

- **链接与发布**：[AtomicChat/TinyASR-GGUF](https://huggingface.co/AtomicChat/TinyASR-GGUF)，AtomicChat 发布，2026-12-31 18:44 创建；基座是 Telegram 的 TinyASR（FP32 训练权重），许可证 **Apache-2.0**。
- **规格**：28 个语言包，每包 Q4_0 / Q8_0 两档，单文件 Q4 约 40–48MB、Q8 约 67–78MB，含 Silero VAD；全仓库 3.30GB 是所有语言包之和，实际只下一个。卡面未给参数量。**注意：没有普通话包**，中文相关只有粤语（yue）包。
- **可比评测**（AtomicChat 自测，56 个包/语言组合、每语言 100 条录音）：平均 WER FP32 原版 14.09%、Q8_0 14.11%（几乎无损）、Q4_0 14.83%、Telegram 官方 INT4 参考 13.76%（反而最好）。Q4 在部分语言明显掉分，如粤语 +3.66 个百分点，Q8 同语言 +0.00。
- **能不能跑**：CPU 即可（audio.cpp + Zapformer 补丁，卡面给了固定 commit 与补丁校验和）；PRO 6000 / B300 / T4 / 4060 全部过剩，PC2 本地就能跑。
- **动作建议**：**只看量化对照，忽略下载**。没有普通话包，对你的中文场景用不上；但这份「Q8 无损、Q4 掉分、官方 INT4 反超」的逐语言 WER 表是少见的诚实量化评测，方法可借。

## 5. Supra2.7-Nano — 0.5M 参数 Mamba-3 混合小模型

- **链接与发布**：[SupraLabs/Supra2.7-Nano](https://huggingface.co/SupraLabs/Supra2.7-Nano)，SupraLabs 发布，2026-12-31 22:57 创建，许可证 **Apache-2.0**。
- **规格**：498,512 参数（约 0.5M），8 层 7:1 混合（7 层 Mamba-3 SSM + 1 层 Qwen3 注意力），字节级分词（词表 264），上下文 2,048，BF16，仓库仅约 2MB。从零训练 4B 字节 token，单张 RTX 5060 Ti 约 2 小时。
- **机制**：字节级输入省掉分词器、SSM 层做常数状态长程混合、只留一层注意力做精确检索——和 Agnes 的「线性注意力为主 + 稀疏注意力为辅」是同一思路的极小版本，适合看结构不看能力。
- **可比评测**（作者自测 lm-eval zero-shot）：四项均分 0.3390，对照自家上一代 Supra2-Nano（0.8M）0.3297；HellaSwag 0.2931 vs 0.2688，WikiText-2 word PPL 484.55 vs 949.99。参数少 38% 反而更好，但绝对水平仍是研究玩具，卡面明说不能可靠生成。
- **能不能跑**：任何设备，CPU 都行；四张卡全部过剩。
- **动作建议**：**忽略**。只作为「Mamba-3 混合 + 字节级」在 0.5M 尺度的一个数据点；真要玩 tiny 模型，它不如你已关注的 GBDT 路线实用。

## 扫过未选

- lightx2v/MAGI-2-FP8（12-31 14:41）：LightX2V 官方 FP8 量化，520.96GB、比原版小 49.15%，但仍远超单卡 B300，且无质量对照数字；MAGI-2 单卡路线昨天 AI 简报已报 AtomicChat Q2，本期不重复。
- kuln4/berrah（01-01 00:30）：VoxCPM2 的摩洛哥方言 TTS 微调，9.54GB，盲听 16/20 胜原版；语言与你无关，未选。
- AtomicChat/MiniCPM-o-5_5-Uncensored-GGUF（12-31 19:54）：MiniCPM-o 5.5 去审查 GGUF，Q4_K_M 22.14GB；基座 12-30 已报，未选。

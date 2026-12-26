# Hugging Face 新模型日报 · 2026-12-26

圣诞批次继续偏薄：近 24 小时新建 3236 个仓库，最高赞只有 35（一个无评测的安全微调 GGUF），无大厂新基座。本期 24 小时内报 5 个家族，另在文末单列 1 个近 48 小时漏报的大模型。数字均以 HF 仓库与模型卡为准，发布时间为仓库创建时间（北京时间）。

## 近 24 小时

## 1. MiniMax H3 Pruned · AmaFloat：FL2VA 与 Ref2VA 双分区都有了，各 27.9GB

- ① [AmaLS367/MiniMax-H3-Pruned-AmaFloat](https://huggingface.co/AmaLS367/MiniMax-H3-Pruned-AmaFloat)，社区作者 AmaLS367，2026-12-25 22:13 创建。昨日 HF 日报报的是完整版 AmaFloat（只有 FL2VA、46.0GB）；今天这版是 AdaLN 剪枝版，且 **FL2VA 与 Ref2VA 两个分区齐全**——这是与昨日不同的增量。同日 AI 技术简报已提一句留 HF 线，本期补权重与跑法。
- ② 规格：每分区 BF16 原文件 40.2GB，AmaFloat 无损压缩后 **27.9GB（−30.7%）**，两分区合计 55.7GB；文本编码器与 VAE 仍取 Comfy-Org 原版，不在本仓库内。许可证为 MiniMax H3 Community License（欧盟/英国/韩国/美国除外，年营收超 2000 万美元需书面授权）。机制同昨日：权重以压缩态常驻显存、逐层还原为逐位相同的 BF16，不是量化；需 AmaFloat 专用加载节点，原生 Load Diffusion Model 读不了，驱动 ≥550。
- ③ 可比评测：无画质分数，也不需要——作者称两文件每个张量已解码与 Comfy-Org 剪枝 BF16 逐一比对一致（作者自报）；但剪枝本身相对完整 H3 有轻微改变，且作者明说未做与 BF16 的同 seed 生成对照。资源账（作者实测，L40S 限显存至 32,607MiB 模拟 5090、960×544/124 帧/50 步）：FL2VA 7.1s/步、Ref2VA 7.7s/步，整片 6–7 分钟，压缩权重全程驻留显存。
- ④ 能不能跑：PRO 6000（96GB）单分区绰绰有余；两分区合计 55.7GB，估算可同卡双常驻再加编码器/VAE 轮换——这正对你 FL2VA/Ref2VA 切换的问题，但代价是换成剪枝版而非你偏好的完整 BF16，画质差多少无人测过。B300 无压力。T4（16GB）与 PC2 4060 装不下 27.9GB 权重全驻留模式。
- ⑤ 动作：值得测，但先测剪枝不测压缩。拿一条已有镜头，完整 BF16 vs 剪枝 AmaFloat 同 seed 对照看脸和手（约 1 小时）；剪枝画质过关，双常驻才成立。不要直接进 010 默认链。

## 2. PixRenderer：无 VAE 的流式结构转视频，5B、4 步、Apache-2.0

- ① [Enderfga/PixRenderer](https://huggingface.co/Enderfga/PixRenderer)，作者 Enderfga（Fang Guian 等），2026-12-25 11:09 创建。论文 [arXiv:2612.41443](https://arxiv.org/abs/2612.41443)，代码 [github.com/Enderfga/PixRenderer](https://github.com/Enderfga/PixRenderer)。
- ② 规格：基于 Wan2.2-TI2V-5B 微调，5B；流式版 transformer 10.2GB + 结构编码器 11MB（5.5M）+ readout 107MB（26.7M，FP32），离线双向版 10.3GB，可选 4K refiner 3.2GB；仓库总 43.8GB 含训练中间件，推理只需流式或离线一套。输出 1280×704、24fps，每 12 帧一块、4 步渲染；Apache-2.0。机制：推理完全不用 VAE——结构视频（灰模/深度/语义图/骨骼/点云）经小结构编码器进 latent，隐藏状态经 readout 直接出像素；这是把「VAE 解码」这一步从视频链里删掉，与你 CrispVAE 那条加速 VAE 的路线方向相反。
- ③ 可比评测：无可比数据——模型卡未给出与 Wan2.2 原版或同类结构控制模型的任何分数，只有定性样片；4 步/12 帧与显存数字为作者口径。训练数据约一半公开（SolarRenderer），其余为非商用/不可再分发来源、未释放，复现训练受限。
- ④ 能不能跑：作者口径流式版装得进 24GB 卡、离线版需 32GB、4K refiner 24GB 显存加 36GB 内存。PRO 6000/B300 随便跑；T4 与 4060 低于作者下限，装不下。它与 H3 是不同物种：H3 是文本/参考图生成，PixRenderer 是结构视频驱动的渲染器，AgentScape 若要把三维场景灰模转成写实视频，这条对口。
- ⑤ 动作：只看机制，先不下。等论文或第三方给出与 Wan2.2 ControlNet 类方案的质量/速度对照再说；真要试，拿一段 AgentScape 录屏灰模跑流式版约半天。

## 3. Heronetic-1-Nano-Preview：218M 总参数、每 token 只乘 37M 的 tiny 模型

- ① [Heronetic/heronetic-1-nano-preview](https://huggingface.co/Heronetic/heronetic-1-nano-preview)，Heronetic，2026-12-25 10:50 创建，Apache-2.0，base 模型无后训练。
- ② 规格：总参数 218.1M，权重文件 0.44GB；16 层、hidden 384、上下文 2048、词表 16K。机制是它值得看的地方：大部分参数不在矩阵乘里，而在 DeepEmbed 表（6 张，逐 token 缩放 MLP）与 n-gram 查表（32.5 万 bigram、8.25 万 trigram）里，每 token 真正参与乘法的只有 37.0M——用查表换算力，与 MoE 的稀疏激活是同一思想的极小版。训练量约 50B token（作者口径）。
- ③ 可比评测（作者自报，零样本）：HellaSwag 35.48、ARC-Easy 45.45、ARC-Challenge 26.71（随机约 25）、PIQA 63.66；对照只有自家 9.9M 旧模型（HellaSwag 28.86），无同尺寸第三方模型（如 SmolLM/135M 级）的同项分数，跨家可比性弱。需 trust_remote_code，或用仓库内单文件推理库（只依赖 torch+safetensors）。
- ④ 能不能跑：0.44GB，PRO 6000/B300/T4/4060 全部装得下，CPU 也能跑；对你而言它不是工具，是 tiny 模型学习线的样本——「参数量」与「每 token 算量」可以差 6 倍。
- ⑤ 动作：只看机制。下载成本近零，想亲手验证查表稀疏就下；当生产模型忽略，英文 base、无指令能力。

## 4. Qwen3-ASR-Enhanced-0.6B：非语音幻觉 43.1%→1.5%，中文 CER 也降了

- ① [hynt/Qwen3-ASR-Enhanced-0.6B](https://huggingface.co/hynt/Qwen3-ASR-Enhanced-0.6B)，社区作者 hynt，2026-12-25 18:10 创建，Apache-2.0，基座 Qwen/Qwen3-ASR-0.6B。
- ② 规格：0.6B，权重 1.57GB，架构/tokenizer/提示格式与基座完全相同，现有 Qwen3-ASR 代码零改动。全参数微调：约 2500 小时越南语 + 约 500 小时其他 29 语 + 非语音音频（静音/噪声/音乐）配空目标——最后一项是机制关键：教模型在没人说话时输出空，而不是编字。单张 3090 训 1 epoch 约一周（作者口径）。
- ③ 可比评测（作者自报，与基座同解码对照，口径完整）：非语音片段幻觉率 43.09%→**1.45%**；越南语 WER 11.88→9.07；29 语平均 WER 23.84→23.38；中文 CER 7.06→6.56，英文 WER 4.93→5.36（略变差）。这是本期对照做得最扎实的一张卡。
- ④ 能不能跑：1.57GB，四张卡全装得下，4060 上做短剧配音转写/字幕对齐绰绰有余。你短剧是弃生成音频走配音轨，ASR 的用处在给配音轨自动出字幕与时间轴；幻觉率这一项对带 BGM/静音段的音轨正是痛点。
- ⑤ 动作：值得下。1.57GB 零风险，拿一段已有配音轨与基座同跑对照字幕即可定去留（约半小时）。

## 5. DeepSeek-V4.1-Flash FLARE 包：2.60bpw 把 543.6B 压进 2×PRO 6000，但格式锁死

- ① [local-inference-lab/DeepSeek-V4.1-Flash-1214-BVT33-PAIR8K-2.60bpw-FLARE](https://huggingface.co/local-inference-lab/DeepSeek-V4.1-Flash-1214-BVT33-PAIR8K-2.60bpw-FLARE)，Martin Vit，2026-12-25 15:06 创建，MIT。注意：main 分支只有 README/config，权重在 `gb202` 分支。
- ② 规格：基座 DeepSeek-V4.1-Flash-1214（543.6B，384 路由专家/层，含视觉），BVT v3.3 PAIR8K 单平面 E4M3×E4M3 码本压到 **2.600bpw**，包体积 372.64GiB；经 268M token on-policy QAD 校准。机制：trellis 向量量化 + 专用 SM120 CuTeDSL kernel，跑在 NVIDIA Flare Rust 运行时上——Transformers/vLLM/SGLang/llama.cpp 全部读不了，格式与运行时强绑定。
- ③ 可比评测（作者自报，2×PRO 6000 实测）：OOD15 KL 0.0258、Top-1 一致率 93.12%，82/82 soak 全过；C=16 吞吐约 1429 tok/s，128K 冷 prefill 4.14s。无与 ISTA-DASLab GSQ-RCO GGUF（12-23 期报过）的同项对照，两家指标不可比。
- ④ 能不能跑：作者配置就是 2×PRO 6000（96GB×2）TP2；你单卡 PRO 6000 装不下，B300 单卡也装不下 372GiB 包，T4/4060 无关。Modal 上租 2×PRO 6000 技术上可行，但 Flare 运行时进你的 SGLang 栈是全新链路。
- ⑤ 动作：只看机制，忽略部署。2.6bpw 还能保 Top-1 93% 是量化前沿的参考点；真要用 DeepSeek V4.1-Flash，走 GGUF 路线。

## 近 48 小时（单列，实际发布日期已标注）

## 6. Ling-3.3-flash：560B-A25B 原生多模态，AA 指数 30→41（2026-12-24 发布）

- ① [inclusionAI/Ling-3.3-flash](https://huggingface.co/inclusionAI/Ling-3.3-flash)，蚂蚁 inclusionAI，**2026-12-24 14:30 创建**（近 48 小时，昨日日报未收，本期补），MIT。配套草稿模型 [Ling-3.3-flash-dspark](https://huggingface.co/inclusionAI/Ling-3.3-flash-dspark)（12.86GB BF16，投机解码用）。
- ② 规格：总参数 560B、激活 25B，混合线性 MoE（72 层，63 KDA 线性注意力 + 9 CSA，512 路由专家激活 8），文本/图像/视频输入，1M 上下文；仓库权重合计 566.7GB。SGLang 有专用镜像与 cookbook（4×GB300 或 8×B200/H200 起步）。
- ③ 可比评测（厂商口径，部分为 AA 评测）：Artificial Analysis Intelligence Index v5.1.1 为 **41**，同规模前代 Ling-3.2-flash 为 30；Terminal-Bench-Science 19.1%→39.0%，HLE Diamond 18.5→37.1，幻觉率 34.7%→20.8%。无独立第三方复测。
- ④ 能不能跑：566.7GB 权重，单卡 PRO 6000/B300 均装不下，T4/4060 无关；社区 GGUF 已出现（Xylolabs 等，12-25 创建）但本期未核其体积与质量，不报数字。对你的价值在 API/学习线：KDA 线性注意力与 1M 上下文的工程取舍，以及 dspark 草稿模型与你投机解码课的对应关系。
- ⑤ 动作：忽略本地部署，只记机制。同日 AI 技术简报报的 Uni-Merge 与本模型同属 inclusionAI，但家族不同，不重复。

## 一句话带过

- EmberSprix/SecOps-Agent-35B-A3B-GGUF（12-25 13:25，35 赞为本期最高）：只有 Q3_K_S 一档 15.18GB，卡面无基座、无评测、无训练说明，Apache-2.0；无可比数据，不值得下。
- ModelsLab/MiniMax-H3-Looped（12-25 00:11）：H3 循环深度合并包 85.2GB，宣称音频/物理改善但卡面零数字，只有样片；与 Pika 6 步的关系未说明，忽略。
- weixiong800510/Qwen-Image-Edit-2511-GGUF（12-25 10:46，1710 下载）：常规 GGUF 量化合集，Q4_K_M 12.84GB、Q8_0 22.36GB；需要本地跑 Qwen-Image-Edit 时可取，无新机制。

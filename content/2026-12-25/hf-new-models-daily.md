# Hugging Face 新模型日报 · 2026-12-25

圣诞日增量偏薄：近 24 小时（12-24 09:13–12-25 09:13 CST）新建 3,585 个仓库，没有大厂新基座，高赞多为已有模型的量化/去审查衍生版。本期选 5 个不同家族，全在 24 小时内，不凑 48 小时节。EverWorld-Omni-1.0-ComfyUI（12-24 13:30 CST）同日 AI 技术简报已深报，本期不重复；AngelSlim/Hy4.1-flash-GGUF 最小档仍 125.73 GiB、基座 tencent/Hy4.1-flash 实为 12-22 发布，装不进你的单卡，一句话带过。

## 1. MiniMax H3 · AmaFloat：BF16 无损压缩，峰值显存 70.0→50.5 GB，慢 1.4%
- ① [AmaLS367/MiniMax-H3-AmaFloat](https://huggingface.co/AmaLS367/MiniMax-H3-AmaFloat)，社区作者 AmaLS367，2026-12-24 20:14 CST 创建。机制：不是量化——权重以压缩形态常驻显存，每层运行前逐层还原成与原版逐位相同的 BF16 值，所以画质按构造与原版一致，代价是解码开销。代码在 [AmaLS367/AmaFloat](https://github.com/AmaLS367/AmaFloat)，ComfyUI 需换专用加载节点，常规 Load Diffusion Model 读不了。
- ② 规格：H3 33B transformer 的 FL2VA 分区单文件 46.0 GB（原 BF16 约 66.4 GB，-30.6%）；仓库里 ComfyUI 版与 Diffusers 版是同一权重两种布局，只下一种。许可证仍是 MiniMax H3 Community License，地域排除欧盟/英国/韩国/美国，权重与产出视频都算。**不含 Ref2VA 分区**，文本编码器+两个 VAE 还要从原仓库下约 78 GB。
- ③ 可比评测：无画质分数可比，也不需要——作者称每个张量已校验与原 BF16 精确还原（作者自报，校验细节在卡面 Verification 节）。可比的是资源账（作者在 A100 80GB、960×544/124 帧实测）：去噪峰值显存 BF16 70.0 GB vs AmaFloat 50.5 GB，每步 7.18s vs 7.28s（+1.4%）。
- ④ 能不能跑：RTX PRO 6000（96GB）装得下且有余量给编码器/VAE 轮换，B300 更不用说；T4（16GB）和 PC2 4060 装不下全显存模式，作者口径是权重留内存流式喂 GPU，24GB A10 上 19.1s/步、与 BF16 流式同速，只省磁盘不省时。对你的实际意义：PRO 6000 上 BF16 原版本来就装得下（峰值 70GB），AmaFloat 省下的约 20GB 只有在你想同卡常驻第二份权重（比如双实例/双生成器）时才值钱；但它只有 FL2VA、没有 Ref2VA，解决不了你 FL2VA/Ref2VA 切换的问题，那个问题同日简报的 EverWorld-Omni 才是对症的。
- ⑤ 动作：**只看机制，暂不下**。无损压缩+逐层还原这条路对「BF16 画质不打折又想省显存」是真方案，等它补 Ref2VA 分区、或你真要同卡双常驻时再测；现在下 46GB 换 1.4% 变慢不划算。Modal 区域先确认不在许可证排除名单，这条对所有 H3 变体都成立。

## 2. ISTA-DASLab NemoChonk-Nano-95B GSQ-RCO GGUF：2.25 bpw 压到 26.51GB 上卡，自测保留 95.8%
- ① [ISTA-DASLab/NemoChonk-Nano-95B-A7B-Preview-GSQ-RCO-GGUF](https://huggingface.co/ISTA-DASLab/NemoChonk-Nano-95B-A7B-Preview-GSQ-RCO-GGUF)，IST-DASLab（GSQ 量化团队），2026-12-24 20:38 CST 创建，125 赞为本期量化类最高。基座是 Mistral 的 NemoChonk-Nano-95B-A7B-Preview（12-16 已报过基座，本期只报权重/跑法）。机制：不是全模型统一一种量化，而是给 273 个张量逐个分配量化类型，梯度搜索按每张量敏感度在总大小预算内分精度，产物是标准 GGUF，llama.cpp 直接跑。
- ② 规格：95.2B 总参/6.7B 激活，混合 MoE（40 块中 32 块门控循环层+8 块稀疏注意力，512 路由专家选 10），图文输入，1M 上下文。五档：IQ3_S 39.97GB（3.25 bpw）/ IQ3_XXS 37.01 / IQ2_S 34.05 / IQ2_XS 31.09 / IQ2_XXS 28.14GB（2.25 bpw）；上卡权重分别为 38.34→26.51GB（1.61GB 词嵌入 BF16 留系统内存不占显存）。另有 mmproj 视觉投影 3.38GB（Q8_0 版 1.83GB）和 MTP 投机解码草稿 3.53GB。许可证 Mistral 5 Ecosystem Open Weight License（非 Apache，商用条款以 LICENSE.md 为准）。
- ③ 可比评测（量化方自测，基座同台对照）：五项任务均分基座 85.88；IQ3_S 85.76（保留 99.9%）、IQ3_XXS 99.8%、IQ2_S 98.7%、IQ2_XXS 82.29（95.8%）。掉分集中在 agent 类：IQ2_XXS 的 Terminal-Bench 2.1 为 82.02 vs 基座 86.52，DeepSWE 1.1 为 57.52 vs 70.80；AIME25/GPQA/LiveCodeBench 三项与基座差在 2.3 分内。注意 agent 两项每档只跑一次，作者自己标注单任务值 0.9–1.1 分、小差是噪声。无第三方复测。
- ④ 能不能跑：IQ2_XXS 上卡 26.51GB + KV（估算：短上下文约 28–30GB 总占用，1M 上下文另算）——PRO 6000、B300 随便跑，L40S 48GB 也装得下 IQ3_S 档；T4 16GB 和 4060 全上卡装不下，只能 llama.cpp 部分 offload 到内存，MoE 激活小（6.7B）所以 offload 掉速比稠密模型轻，但别指望流畅。视觉再加 mmproj 1.83–3.38GB。
- ⑤ 动作：**值得下 IQ2_S 或 IQ3_XXS 一档在 PC2/Modal 小测**（34–37GB）。理由：这是目前把 95B 级 MoE 压进单张 48GB 卡、且自测掉分账算得最细的一档，GSQ-RCO 逐张量分精度的做法也值得看它对你以后压 H3/Qwen-Image 类权重有没有迁移价值。先验工具调用格式和中文，再决定要不要接流水线；agent 分掉得最明显，别拿 IQ2_XXS 当 coding agent 主力。

## 3. Loyal Puli 1.5：27.85B 三值权重 6.98GB，工具调用自测保留 95–99%
- ① [LoyalAI/Loyal-Puli-1.5-30B](https://huggingface.co/LoyalAI/Loyal-Puli-1.5-30B)，Loyal AI，2026-12-24 20:33 CST 创建。前作 Loyal-Puli-30B（12-23 已报）是 Muse Glimmer 30B 的三值版，这次换到更新的 Muse Glimmer 1.5 30B 基座。机制：24.99B 个投影权重存成 -1/0/+1 三值（每 128 个权重一组对数尺度+旋转基底存储），K/V 投影和输出头 4-bit、词嵌入 3-bit，靠自带 packed runner 在显存里保持打包形态运行，不是下完再解包成 BF16。
- ② 规格：27.85B 参数，131K 上下文，纯文本，带 thinking 与工具调用；全包 6.98GB vs 16-bit 版 55.74GB（约 1/8）。格式是私有 `glimmer-ternary-v1`，只有仓库自带加载器能读；另有 GGUF 仓（TQ1_G 三值档 7.6GB，需 llama.cpp 打补丁）和解包 vLLM 路线（要 56GB）。许可证 No Anthropic License v1.0（NAL）：明确禁止 Anthropic 使用、也禁止你替它用或与 Claude/Claude Code 集成进自动化流程——你日常用 Muse，这条要看清，个人本地玩和接进你的 agent 流水线是两回事。
- ③ 可比评测（作者同 harness 自测，基座 Muse Glimmer 1.5 16-bit 对照）：多工具并发 91.0 vs 基座 92.0（保留 99%）、工具调用 87.5 vs 91.7（95%）、IFEval 88.2 vs 93.7、τ²-bench 82.4 vs 91.0、HumanEval+ 82.9 vs 93.9、MuSR 65.5 vs 79.4、τ³-bench 66.3 vs 81.8，七项平均保留约 90%，且全项高于前作 Puli（最高 +27 分）。其中两项工具测试是作者自建（源自 BFCL 任务），无第三方复测。
- ④ 能不能跑：作者口径 packed runner 在 H200 峰值 7.4GB 显存、Mac 短对话峰值 9.6GB 内存。估算 PC2 4060 装得下（约 8–10GB），是本期唯一能在你本地卡上常驻的 30B 级模型；T4 理论显存够，但 runner 依赖 PyTorch 2.14 内部 FlashAttention 算子+Triton 3.8，T4（sm75）能不能跑未验证，别默认。PRO 6000/B300 跑它纯属浪费，除非批量并发。
- ⑤ 动作：**值得在 PC2 下来测工具调用**（6.98GB，成本低）。看点是三值权重把 30B 压进消费卡后工具分只掉 1–5% 这件事是否属实——拿你自己的 agent 任务题测，别只信卡面。许可证 NAL 的 Anthropic 条款先读原文再决定用途边界；私有格式+自带 runner 意味着生态锁定，当实验品不当主力。

## 4. AntResearch Human-Venus：27B 人物身份追踪 VLM，Apache-2.0，FP8 版 30.88GB
- ① [AntResearch/Human-Venus](https://huggingface.co/AntResearch/Human-Venus)，蚂蚁 AntResearch，2026-12-24 15:57 CST 创建；FP8 版 [AntResearch/Human-Venus-FP8](https://huggingface.co/AntResearch/Human-Venus-FP8) 同日 16:05 CST 跟上。论文 [arXiv:2612.32047](https://arxiv.org/abs/2612.32047)，代码与评测在 [ant-research/Human-Venus](https://github.com/ant-research/Human-Venus)。机制：基座 Qwen3.5-27B 上加共享低秩适配（合并进权重）+ 第 10–63 层每层 4 个 rank-8 路由专家、token 级 Top-2 路由，专门把「同一个人跨镜头身份」和「当下状态/动作/意图」绑在一起理解，输入可单图/多图/视频。
- ② 规格：27B 级 VLM，BF16 仓库文件合计 55.21GB（卡面称约 51.4 GiB），FP8 块量化版 30.88GB，Apache-2.0。带自定义建模代码，transformers 加载要 `trust_remote_code=True`——下之前先扫一遍 modeling 文件，这是硬规矩。
- ③ 可比评测：卡面只给自家分数（作者自报，80,591 题）：自建 Individua 66.51、HumanVBench 66.51、MotionBench 69.11、MVBench 76.88、Perception Test 83.78、Video-Holmes 52.75 等 12 项均分 71.37。**无可比对照数字**：卡面声称八个人物类基准赢七项、三个通用视频基准全胜基座 Qwen3.5-27B，但没贴基座和对手的同项分数，无法核差多少；FP8 版分数也未单独给。按无可比数据处理，等论文表格或第三方复测。
- ④ 能不能跑：BF16 55.21GB + 视觉/KV 估算约 60GB 级，PRO 6000、B300 装得下；FP8 30.88GB 估算约 34–38GB，L40S 48GB 可跑，T4/4060 都装不下。自定义代码意味着 vLLM/SGLang 现成支持大概率没有，先按 transformers 单请求推理算，别指望直接进你的 Modal 服务栈。
- ⑤ 动作：**只看机制，排队小测**。它对口的是你短剧的一致性检查：拿顾总/沈清晚跨集截图喂它，问「是不是同一人、服装道具变了什么」，若比通用 VLM 准，就能当生成后的自动质检员。先等基座对照数字出来、扫完自定义代码，再花 PRO 6000 时间测；现在下 31–55GB 证据不足。

## 5. Sauers/daughter-eim1：0.64M 参数中文诗模型，2.56MB，OpenAI EIM1 报告的 agent 训的
- ① [Sauers/daughter-eim1](https://huggingface.co/Sauers/daughter-eim1)，社区账号 Sauers 转存，2026-12-24 11:00 CST 创建，149 赞为本期最高。来源是 OpenAI 报告 [Surprising agent behavior in EIM1](https://openai.com/index/surprising-agent-behavior-in-eim1/) 里 AI agent 训练的小型中文诗歌模型，权重从 OpenAI 公开的 poetry sampler 网页 HTML 里原样解包（卡面给了页面 SHA-256），附 PyTorch 移植版 daughter.py。原页面未声明许可证，本仓也无许可证——只能看和本地玩，不能默认可商用或再分发。
- ② 规格：638,976 个 float32 数（页面口径可训练参数 491,520），权重文件约 2.56MB；384 字字符级词表，上下文 128 字，2 层、每层 2 个注意力头+128 个 ReLU 神经元。机制有个小巧思：输出不只是词表 softmax，还对上下文里出现过的字做 copy 分布——小模型靠「抄上文的字」补韵脚和意象复现，这是它 0.5M 参数还能成诗的关键结构。
- ③ 可比评测：**无可比数据**——没有基准分数，生成质量只有原页面 sampler 可亲手试；移植正确性作者给了硬数字：1,800 个位置（含超上下文文本）与原 JS 代码 log-prob 最大差 6e-7（作者自报）。和同类 tiny 模型比参数量：比你关注的 360 棵树 GBDT（约 32KB gzip）大两个数量级，但这是生成模型不是分类器，不是一类东西。
- ④ 能不能跑：CPU 随便跑，显存可忽略；T4/4060/PRO 6000/B300 全部过剩，一行 snapshot_download 就能玩。
- ⑤ 动作：**值得花十分钟玩+看代码**。价值不在诗，在两点：一是 agent 自主训出一个能跑的模型这件事本身（EIM1 报告的行为观察），二是 copy-head 这个极小模型的结构招——和你 tiny ML 线（个人可训练小模型）同源。许可证空白，别把它产出用进任何要发布的作品。

## 扫过没选
- pengsonal/DeepSeek-V4-All-Devices-GGUF（50 赞）：是 Qwen3.5-4B/9B 蒸馏的去审查版合集，名字挂 DeepSeek V4 但不是 V4 本体，卡面自己写明了，不报以免误导。
- zqkra/stet（Qwen3.8-27B 英文去 AI 味 LoRA，单张 PRO 6000 约 $40 训的，SlopBench 自测 0.93–1.10 vs 基座 7.44）：英文写作向、与你的中文栈关系弱，记水位。
- saladday1/Qwen4-35B-A3B-MFlashKV（65MiB 稀疏注意力索引更新，KV 页从 NVMe 预取）：机制有趣但安装要动 NVMe 分区、会覆盖数据，风险与收益不成比例，不推荐碰。
- 其余高赞均为 GLM-5.4/Hy4.1-flash/Muse Glimmer 的去审查与量化衍生，无新家族。

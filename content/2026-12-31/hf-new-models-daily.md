# Hugging Face 新模型日报 · 2026-12-31

近 24 小时（2026-12-30 09:13 至 12-31 09:13，北京时间）HF 新建仓库 4,399 个。选 5 个家族，全部在 24 小时内发布，无需 48 小时节。发布日期以 HF 仓库创建时间为准，权重体积为 HF API 实测文件字节数。

## 1. Kreflux-Reward-27B：25.6B 标量奖励模型，RewardBench 2 逼近 Gemini 2.5 Pro

- 链接与发布：[Kreflux-AI/Kreflux-Reward-27B](https://huggingface.co/Kreflux-AI/Kreflux-Reward-27B)，Kreflux-AI 发布，2026-12-31 00:47（北京时间）。技术报告：[HF Blog](https://hf.co/blog/Kreflux/kreflux-reward-27b)。
- 规格：25.62B 参数，基于 Qwen/Qwen3.5-27B 文本骨干微调（去掉视觉塔），64 层（48 层 GatedDeltaNet 线性注意力 + 16 层全注意力），上下文 262,144，单标量输出（`num_labels=1`），Apache-2.0。仓库文件共 51.27GB（BF16 两分片）。
- 机制：不是生成式裁判——一次前向直接给候选回答打一个分数，零生成 token。训练只用了 7,023 对人类偏好对（HelpSteer2 子集），rank-32 LoRA、2 epoch 后合并。用途是 Best-of-N 重排、合成偏好数据过滤、DPO 数据清洗。
- 可比评测（作者自测，RewardBench 2 全 1,865 题 BF16）：总分 79.33，对照 Ai2 榜单（2026-12-13 版）Gemini 2.5 Pro 生成式裁判 79.48、Skywork-Reward-V2-Qwen3-8B 78.37、QRM-Gemma-2-27B 76.67。单 A100 上 9.75 答案/秒（batch 8、截断 4,096 token）。同家族 9B 版 75.21 分、26.66 答案/秒、约 14.8GB。
- 能不能跑：BF16 权重约 51.3GB，RTX PRO 6000（96GB）和 B300（288GB）直接装下（估算含激活仍有余量）；T4 16GB、PC2 4060 8GB 装不下，官方未给量化版。打分是单次前向、无 KV 生成，长上下文时显存主要随 batch×序列长度涨（估算）。
- 动作：只看机制，除非要做 Best-of-N 筛选。真要筛数据先用 9B 版粗筛、27B 复核入围者 是作者给的用法；对短剧/H3 流水线没有直接用途。

## 2. LLaDA3.0-Air-Preview：124B-A5.5B 块扩散自投机解码，端到端快 3.27×

- 链接与发布：[inclusionAI/LLaDA3.0-Air-Preview](https://huggingface.co/inclusionAI/LLaDA3.0-Air-Preview)，蚂蚁 inclusionAI 发布，2026-12-30 16:16（北京时间）。注意与 12-28 已报的 LLaDA3.0-Live 是同家族不同档，本期是 Air 档新仓。
- 规格：基座 Ling-3.2-Air，124B 总参 / 5.5B 激活 MoE，混合注意力（KDA + Gated MLA），图文多模态，原生上下文 262,144（YaRN 可扩 1M，官方称近 1M 多模态精度未验证），MIT。仓库文件共 249.79GB（BF16）。
- 机制：Self-Spec 自投机解码——同一个模型先用块扩散（block diffusion）并行草拟一整块 token，再用一次自回归前向验证，不需要单独的草稿模型。BiKDA 让块内双向看上下文、块间保持因果；correction head 用已草拟 token 给后续候选重打分，不多跑骨干。训练是 next-token 与掩码块重建联合优化。
- 可比评测（官方自报）：AIME 2026 93.33、GPQA Diamond 86.11、Terminal-Bench 2.1 73.03、SWE-bench Pro 51.98、OmniDocBench 1.5 90.82。模型卡文本未给对照模型的同项分数（对照图在图片里、设置各异），所以无同口径可比数据，不硬凑。速度对照是同模型自比：Self-Spec 对纯 AR 端到端通用任务 3.27×、agentic 2.44×（按步）、图文 2.58×，均为官方自测。
- 能不能跑：BF16 权重 249.8GB，单张 PRO 6000（96GB）装不下；B300（288GB）权重估算勉强装下，但官方 SGLang 预设是 4 卡张量并行、单请求，单 B300 路线未验证，KV 还要另算（估算）。T4、4060 不用想。无官方量化版。
- 动作：只看机制。「块扩散草拟 + AR 验证」是把扩散 LM 的并行性塞进投机解码框架，比纯扩散 LM 更容易落地；但 250GB 权重决定了它现在只是机制样本，不值得为它开 GPU。

## 3. Xing4.1-Flash：中国电信 285B-A17B，MLA+DSA+IndexShare 原生 1M 上下文

- 链接与发布：[XingChen-AGI/Xing4.1-Flash](https://huggingface.co/XingChen-AGI/Xing4.1-Flash)，中国电信人工智能科技公司（星辰 AGI）发布，2026-12-30 15:27（北京时间）。论文：[arXiv:2611.22115](https://arxiv.org/abs/2611.22115)、IndexShare [arXiv:2603.12201](https://arxiv.org/abs/2603.12201)。
- 规格：285B 总参 / 17B 激活稀疏 MoE，MLA + DeepSeek 稀疏注意力（DSA）+ IndexShare，原生 1M 上下文，Apache-2.0，custom_code。仓库文件共 572.32GB（BF16）。为昇腾 910C 软硬协同设计（矩阵算力强、向量算力弱），MindSpore 训练，兼容 SGLang/vLLM。
- 机制：IndexShare 让每 4 层共用一套 Top-K 稀疏索引，索引器执行次数降 75%，长上下文时省的是相关性打分和 Top-K 选择的开销，各层注意力本身仍独立算。宽而浅的架构也是为昇腾 Cube 利用率做的。
- 可比评测（官方口径，†为 Artificial Analysis 榜单分，其余内部评测；对照分多为对方技术报告）：Terminal-Bench 4.1 50†（DeepSeek-V4.1-Flash-1017 32.3†、GLM-5.3 40.9†），SWE-Bench ProMax 65.6（45 / 61.8），DeepSWE v1.1 73.5（74.3 / 66.9），MMLU-Pro 86.8（87.8 / 88）。编码/agent 项强、知识项与对手同档；注意多项是内部评测、harness 自选，横向可比性打折。
- 能不能跑：官方明说 BF16 权重约需 8×80GB。单 B300（288GB）装不下 572GB 权重，FP8 估算约 286GB 也贴边且无官方 FP8 版；PRO 6000、T4、4060 均不行。它是昇腾超节点向的模型，NVIDIA 单卡路线没有现成量化可捡。
- 动作：忽略权重、只看机制。IndexShare 这种「跨层共享稀疏索引」的省法值得记一笔；模型本身对你的 Modal 单卡栈不可部署。

## 4. DreamLite2：字节 0.39B 端侧生图+编辑，4 步 1024² 手机约 1.9 秒

- 链接与发布：[ByteDance/DreamLite2](https://huggingface.co/ByteDance/DreamLite2)，ByteDance 发布，2026-12-30 20:01（北京时间）。论文 12-08 已挂 [arXiv:2612.12225](https://arxiv.org/abs/2612.12225)，今天是权重落地。代码：[github.com/bytedance/DreamLite2](https://github.com/bytedance/DreamLite2)。
- 规格：0.39B 混合 DiT 骨干（线性+全注意力）+ Qwen3.5-0.8B 文本编码器 + 轻量 TAEF2 自编码器，空间下采样 32×。仓库含 Base（20 步、标准 CFG）和 Mobile（蒸馏 4 步、无 CFG）两套，文件共 5.88GB，单套约 2.9GB。许可证 CC BY-NC 4.0，非商用。文生图 + 单图/多图指令编辑统一一个模型。
- 机制：两阶段步数蒸馏把采样压到 4 步且去掉 CFG 分支，等于每步只跑一次前向；32× 下采样让 1024² 的 token 数先砍一大截。代价官方写明：文字渲染仍是主要短板，Mobile 版偏人像和局部编辑。
- 可比评测（作者自报，经论文与近期报道核对）：Qwen-Image-Bench Mobile 44.4 / Base 46.0，对照 7B 的 Qwen-Image-2.1 54.6；GEdit-Bench Base 7.40（前代 6.88）。iPhone 17 Pro 上 1024² 文生图 1.93 秒、单图编辑 2.78 秒，峰值内存约 1.8–2.9GiB；四参考图编辑在小米 15 Pro 上要约 45 秒，头条速度不覆盖多图安卓场景。均为作者口径，未独立复测。
- 能不能跑：单套约 2.9GB 权重，4060 8GB、PRO 6000、B300 都绰绰有余（估算峰值显存 4GB 内）；T4 16GB 容量够，但 T4 无 BF16 原生支持、需 FP16 路径，未验证。Diffusers 管线现成（需 transformers≥5.16.1），但还不是 ComfyUI 节点。
- 动作：值得测（小）。它替代不了 Qwen-Image 的质量，但「4 步、无 CFG、多参考编辑」在 4060 上当快速草稿/局部编辑器很便宜；注意非商用许可证，短剧成片别用它出图。

## 5. Muse-Glimmer-1.5-30B-Ora-1.9bpw：30B 压到 6.61GB，十项基准保留 97.3%

- 链接与发布：[oracomputing/Muse-Glimmer-1.5-30B-Ora-1.9bpw-OR](https://huggingface.co/oracomputing/Muse-Glimmer-1.5-30B-Ora-1.9bpw-OR)，oracomputing 发布，2026-12-31 01:06（北京时间）。基座 meta-models/Muse-Glimmer-1.5-30B（12-19 已报）。
- 规格：主仓纯文本权重 6.61GB（1.90 bpw，IQ2_XXS 容器、ora-vllm 加载），另附 exllamav3/ 子目录 6.94GB（EXL3 4bit，给 ExLlamaV3/TabbyAPI）。全上下文 1,048,576 token。Apache-2.0。仓库文件共 13.60GB（两套格式合计，下载时二选一）。
- 机制：EXL3 trellis 量化——权重按 128 块 Hadamard 旋转后编码进 trellis 码本，不同矩阵给不同码率（解码层 416 个矩阵在 K1.5–K4 之间混排，输出头 K2、词嵌入 K4），把比特预算花在敏感矩阵上。这是它能在 1.9bpw 还保住质量、而三值路线同体积崩掉的原因。
- 可比评测（作者自测，十项基准均值保留率）：Ora 1.9bpw 97.3%（6.61GB），对照 BF16 原版 55.71GB 为 100%、同作者 2.5bpw 版 99.4%（8.88GB）、Loyal Puli 1.5 三值版仅 65.2%（6.95GB）。单项如 GPQA Diamond 88.1（原版 90.1）、AIME26 97.1（97.9）；掉分主要在 agentic 编码：Terminal-Bench 2.1 68.5（74.2）、DeepSWE 57.5（66.4）。注意分数是把权重反量化回 BF16 后测的，不含 ora-vllm/ExLlamaV3 内核本身的误差，exllamav3 版未单独测。
- 能不能跑：6.61GB 权重，T4 16GB、PRO 6000、B300 都轻松；PC2 4060 8GB 估算能装但 KV 预算紧，长上下文要限 cache-size（估算，短上下文没问题）。`--host-embedding` 还能再省 347MB 显存。
- 动作：值得下/值得测。这是目前 30B 级里体积-质量比最狠的一档，4060 上就能跑一个接近原版的 30B；测的时候重点验 agentic 编码掉分和 ora-vllm 内核实测速度，别只看反量化分数。

## 扫过未选

- mesmertech/MAGI-2-SN-QTIP-LDLQ-258（12-30 23:44 北京时间）：MAGI-2 的 Hessian 校准 QTIP 量化，实测 155.45GB、真实激活 SQNR 比无数据版 +4.02dB（作者自测），但要 2×PRO 6000 零卸载、单卡仍靠流式，且只有 SQNR 没有生成质量分数——MAGI-2 线前两天已连报 W3A8/ComfyUI 版，本期不重复占位，机制（流式 Hessian 只存 3.05GB 校准量）值得记。
- unifiedenergy11/PhaseQwen4-35B-A3B（12.3 赞）：Q4_K_M GGUF 约 32.9GB，主打 PhaseAttn/E8 格 KV 压缩，但模型卡数字口径无法独立核对，未选。
- OPENGCM/GTM-Vortex：202.5M 基座、80B token，HellaSwag 45.00%（作者自报），1K 上下文，纯研究玩具，未选。
- 同日 AI 技术简报已报 Qwen-Image-3.5（仅 API 无权重），本期不重复。

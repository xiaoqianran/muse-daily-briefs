# Hugging Face 新模型日报 · 2026-12-23

近 24 小时（12-22 09:13–12-23 09:13 CST）全量扫描新建仓库 4,118 个，无大厂新基座；高赞集中在量化与小模型。本期 5 个不同家族，全部近 24 小时发布，不用 48 小时节凑数。主线很清楚：**不加参数、靠循环/三值/极低比特把已有模型压进小卡**，三条都正对你的本地与 Modal 栈。同日 AI 技术简报提到的 Dory2.0 本期按权重/能不能跑展开；PrunaAI 扩图 LoRA 已在 ComfyUI 简报报过，不重复。

## 1. NVIDIA Nemotron-Labs Dory2.0-4B——4B 循环层，推理时选跑几圈
- 链接/发布方/日期：[nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-GGUF](https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-GGUF)，NVIDIA，卡面 Release Date 2026-12-22，GGUF 仓库 12-23 00:14 CST 创建（BF16/NVFP4 仓库 12-20 预创建、12-22 公开）。论文 arXiv:2610.12582，博客在 research.nvidia.com。
- 规格：4B，混合 Gated DeltaProduct + attention，14 层输入块 + 24 层共享块循环 k=1–4 次 + 14 层输出块；256K 上下文，仅英文；OpenMDW-1.1（可商用）。BF16 GGUF 8.24GB，BF16 safetensors 约 8.23GB，NVFP4 版约 3.50GB。
- 机制：Elastic Latent Recurrence——同一组共享层反复跑，每圈把输入块输出加回并带圈数条件，等于用推理算力换参数量；多跑圈后输出 token 反而少 34%–44%（思考搬进 latent）。配套 last-loop KV cache（KV 只留最后一圈，K=4 时省掉默认 2.5× 的 KV 膨胀）和自投机解码（1 圈起草、高圈验证，不需单独草稿模型）。
- 可比评测（NVIDIA 自报，BF16、同 harness、单次运行）：AIME25 K=1 74.8 → K=4 94.6，对照 Qwen3.5-4B 78.3、Qwen3.6-35B-A3B 92.0；SWE-bench Verified 47.1 → 65.5（Qwen3.6-35B-A3B 69.9）；GPQA 75.6 仍低于 Qwen3.5-9B 的 80.9——循环补的是推理深度，不是知识量。官方推荐默认 K=2（AIME25 91.4，大部分增益在第二圈）。
- 能不能跑：权重小，全线装得下——PRO 6000 / B300 BF16 随便跑（显存估算含 KV 约 10–14GB，256K 长上下文另算）；T4 16GB BF16 GGUF 估算装得下；PC2 4060 若为 8GB 版 BF16 压线装不下，用 NVFP4 3.50GB 版（估算含 KV 约 5–7GB）。真门槛是运行时：vLLM 与 llama.cpp 主线都还没合入，要用官方给的分支（vllm PR #69214 / llama.cpp PR #32766），Modal 镜像得单独打补丁。
- 动作：**值得测**。这是本期机制最完整的一条——「一个 checkpoint、按请求调算力」对你子代理分层（便宜模型跑量、贵模型审查）是现成范式；先在 PC2 用 NVFP4 + llama.cpp 分支测 K=2 的中文与工具调用（卡面只标英文，中文是未知数），过关再考虑进 Modal。

## 2. ISTA-DASLab DeepSeek-V4.1-Flash-1214 GSQ-RCO GGUF——763B 压到 1.75 bpw，分数不掉
- 链接/发布方/日期：[ISTA-DASLab/DeepSeek-V4.1-Flash-1214-GSQ-RCO-GGUF](https://huggingface.co/ISTA-DASLab/DeepSeek-V4.1-Flash-1214-GSQ-RCO-GGUF)，奥地利 IST DASLab，2026-12-23 04:35 CST 创建；基座 deepseek-ai/DeepSeek-V4.1-Flash-1214，MIT。方法论文 arXiv:2604.18556（GSQ）+ arXiv:2605.00649（RCO）。
- 规格：基座 763.2B MoE（384 路由专家/层、每 token 激活 6 个、1M 上下文、带视觉）；三档 GGUF——IQ1_S 1.50bpw 主干 103.84GB、IQ1_M 1.75bpw 121.04GB、IQ2_XXS 2.00bpw 138.81GB，另加共享 Engram 查表文件 110.60GB（196.6B 参数，稀疏读行、mmap 在 SSD 上不占显存/内存）和视觉 mmproj 0.52–0.97GB、DSpark 草稿 8.51GB。
- 机制：不是统一量化——GSQ 用 Gumbel-Softmax 松弛联合学每个坐标的网格归属与分组 scale，RCO 把「总大小预算」写成 logit 空间的黎曼流形约束，梯度搜索给每个张量单独分配量化类型；路由专家按层分配（down 投影给的比特明显多于 gate/up），稠密部分大多留 Q5_K/Q8_0/BF16。产物是标准 GGUF，分配表随仓库公开可审计。
- 可比评测（DASLab 自测，reasoning effort 50，AIME25 16 次/GPQA·LCB 各 3 次平均）：基座三项均分 93.83；IQ1_M 94.00（恢复率 100.2%，差值在噪声内）、IQ2_XXS 93.52（99.7%）、IQ1_S 92.81（98.9%）。注意评测时 Engram 用 BF16 版，仓库里发的是 IQ4_NL 版、未复测——这是卡面自己标注的缺口。
- 能不能跑：全量上卡谁都装不下（最小档磁盘 214.44GB）；官方路线是 Strata/llama.cpp 异构卸载，声称 12GB 显存单卡可跑、其余放系统内存——你的 PRO 6000 96GB/B300 能装下主干大半、Engram 走 SSD mmap，估算可行但需大内存主机且速度未公布；T4/4060 只能当 12GB 档的卸载端，吞吐大概率很慢（估算）。llama.cpp 需支持 DeepSeek-V4.1 与 `--ple` 的新版。
- 动作：**只看机制，不下权重**。214GB 起步对你的栈不划算（DeepSeek V4.1 Flash 你已有 API 路线）；但「按张量敏感度在硬预算内分配比特 + 分配表公开」正是你 T4 量化与 H3 INT8 工作的同类方法论，值得把 RCO 的预算约束写法借过来看。昨天 GSQ-RCO 压 Muse Glimmer 30B 进 9.94GB 是同一套方法的小模型版，两条连起来看。

## 3. LoyalAI Loyal-Puli-30B——三值权重把 30B 压到 6.9GB，工具调用反超全精度
- 链接/发布方/日期：[LoyalAI/Loyal-Puli-30B](https://huggingface.co/LoyalAI/Loyal-Puli-30B)，Loyal AI，2026-12-23 07:06 CST 创建；基座 meta-models/Muse-Glimmer-1.5-30B（文本部分，去掉视觉）。许可证是自家 No Anthropic License v1.0（禁止 Anthropic 使用、要求署名），不是 Apache——商用前必须读。
- 规格：27.85B 参数，131K 上下文，下载 6.99GB（16-bit 版 55.74GB，8 倍压缩）；312 个注意力/MLP 投影（24.99B 权重）存三值 {-1,0,+1}，每 128 个权重一个 learned scale、每 16 个一个 gain，矩阵存放在旋转基底（符号翻转 + 512 点 Hadamard 变换）里；K/V 投影 4-bit（18 个敏感 V 投影留 8-bit），输出头 4-bit，词嵌入 3-bit。自定义 `glimmer-ternary-v2` 格式，无 GGUF/llama.cpp。
- 可比评测（Loyal 自测，对照 16-bit Muse Glimmer 1.5 30B）：自家工具调用测试 Underdog Bench 78.3 vs 67.5、多工具并发 64.0 vs 43.0（自家题、从 BFCL 改编，含金量打折）；公开八项平均保留 85%——τ²-bench 80.6 vs 87.4、BFCL v4 54.4 vs 63.9、IFBench 44.7 vs 66.0（掉得最狠）、HumanEval+ 76.2 vs 90.9。作者明说这是仍在训练的第一个 checkpoint（pass 72）。
- 能不能跑：打包运行器是卖点——CUDA 版 `chat.py`（PyTorch+Triton，只测过一个环境）直接跑三值权重，M5 Max 实测峰值内存 10GB、45 tok/s（作者口径）；PRO 6000/B300/T4 显存估算都装得下（权重 6.9GB + KV），PC2 4060 若 8GB 版估算压线、短上下文可试。vLLM 路线要先解包回 56GB BF16，压缩优势全丢，别走。
- 动作：**值得测（小成本）**。和昨天的 Hy-MT3 三值 GGUF（fork 未公开、跑不起来）正好对照：这条有可跑的 CUDA 打包运行器，三值 + Hadamard 旋转 + 敏感投影留高比特的配方可直接对照你的 T4 W8A8 经验。先在 PC2 跑 `chat.py` 验中文与工具调用；许可证的署名/限制条款决定它只能当机制样本、不能直接进产品。

## 4. InternScience Sage-A1.5-27B——上海 AI Lab 的科学 agent 模型，子代理编排写进模型
- 链接/发布方/日期：[InternScience/Sage-A1.5-27B](https://huggingface.co/InternScience/Sage-A1.5-27B)，上海人工智能实验室（InternScience），2026-12-22 11:58 CST 创建；Apache-2.0。论文标签 arXiv:2610.28578。
- 规格：27.78B 稠密多模态（Qwen3_5 架构，基于 Qwen3.8-27B + Sage-A1.5），BF16 权重 55.56GB，256K 上下文（YaRN 可扩 512K）；同日还发了 FP8 版（约 36.78GB）和 GGUF Q4_K_M 16.81GB + mmproj 0.93GB。SGLang/vLLM 官方命令现成，带 MTP 投机解码。
- 机制：两个可开关的模式——Agentic Orchestration 让模型自己发 `spawn_subagent` 把子问题并行派给带独立上下文的子代理（宿主应用负责执行），Verification Mode 在同一轮内自查证据、改计划。本质是把「主代理拆任务、子代理并行、回来验收」这套协议训进模型权重，而不是靠外部 harness 提示词。
- 可比评测（官方自报，18 项基准；SWE 两项为 mini-SWE-agent 离线测）：MatTools 59.1 全场第一（GLM-5.3 53.2、GPT-5.6-sol 45.6），MLE-Lite 77.3 与 GPT-5.6-sol 并列第一；对基座 Qwen3.8-27B 18 项赢 16 项，FrontierScience-Research 43.4 vs 10.0、HLE 带工具 60.5 vs 34.3。但 GAIA 93.2 低于自家 Sage-A1.5 的 95.2，ChemCOTBench 68.5 输给基座 77.2——不是全面碾压，是科学/工程专项特化。
- 能不能跑：PRO 6000 96GB BF16 估算装得下（55.6GB + KV，256K 满上下文需 FP8 KV）；B300 无压力；T4 16GB 只能 Q4_K_M GGUF 且估算压线；PC2 4060 若 8GB 版装不下。Modal 上 SGLang/vLLM 路线与你现有镜像同构，注意它要 `--trust-remote-code`。
- 动作：**只看机制/收藏**。Apache-2.0 + 现成 FP8/GGUF 是加分，但科学研究特化与你的栈（H3/短剧/AgentScape）不直接对口；真正值得借的是 spawn_subagent 协议设计——和你现在的主代理/子代理分工同构，可对照它怎么定义子任务的 context/expected_output 字段。不下权重。

## 5. SupraLabs Supra2.7-M3-Base——102M 纯 Mamba-3，262K 上下文只要 9MiB 状态
- 链接/发布方/日期：[SupraLabs/Supra2.7-M3-Base](https://huggingface.co/SupraLabs/Supra2.7-M3-Base)，SupraLabs，2026-12-22 18:14 CST 创建；Apache-2.0，custom_code（纯 PyTorch 参考实现，无需 Triton）。
- 规格：102.1M 参数，12 块 Mamba-3 SISO（width 768、d_state 128、24 头×64、SwiGLU MLP），纯状态空间、无注意力层；权重 BF16 0.20GB；262,144 token 训练上下文，推理状态固定 9.25MiB（fp32）不随长度增长，无 KV cache。24.1B token 一遍训完，词表仅 4,100（英文小词表）。
- 机制：Mamba-3 的梯形离散化 + 数据依赖的 A（重尾激活）+ 状态维度一半做 rotary；训练在单张 RTX PRO 6000 96GB 上完成（19.34 s/step、108.4k tok/s、峰值 60.2GB，作者口径）——和你的卡同型号，配方可直接复现。262K 窗口切 8 段 32K、状态跨段携带。
- 可比评测（作者自测，zero-shot acc_norm）：HellaSwag 33.26 / ARC-Easy 35.52 / ARC-Challenge 23.04 / PIQA 64.20，均分 39.01，**低于**自家 85.1M 混合架构 Supra2.6-Pro-Base 的 42.45；针尖检索 16K 内全对、32K 5/6、64K 3/6、256K 2/6——作者明说 32K–64K 是软上限。负结果写得很诚实：纯 SSM 在这个规模就是打不过混合架构。
- 能不能跑：全线无压力——0.20GB 权重，作者在 4GB GTX 750 上 fp32 跑出 64 tok/s decode；PRO 6000/B300/T4/4060 任意。无指令微调、无 chat template，4,100 词表决定了它不能当助手用。
- 动作：**只看机制**。价值不在模型本身，在于一份完整诚实的 tiny SSM 训练日志：PRO 6000 单卡训 262K 上下文的切段/状态携带配方、纯 SSM 的能力天花板实测。对你的 tiny ML 兴趣线是好样本，下载 0.2GB 读 `modeling_mamba3.py` 即可，不用跑。

---
扫过未选：0ppxnhximxr/SnapRef-Moss-v4（12-22 22:26 CST，MOSS-Image 角色一致性参考适配器，FP8 0.74GB/FP32 2.91GB，Apache-2.0，ComfyUI 节点现成；但无任何量化评测、只有精选图库 29/164，且要先装 MOSS-Image 全套基座——等 ComfyUI 简报角度或有人实测脸一致性再说）；inclusionAI/LingSante-Pulse-RefineICL-2（表格基础模型，非商用许可证，与你栈无关）；inworld/voice-isolator-v1.5（48kHz 人声分离，Apache-2.0，你短剧音频走配音轨、用不上）；其余高赞多为 Muse Glimmer/NemoChonk/Qwen4 的 uncensored 与量化衍生版，未凑数。

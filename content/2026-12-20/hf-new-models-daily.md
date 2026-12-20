# Hugging Face 新模型日报 · 2026-12-20

周末窗口说明：本期按 HF 仓库 `createdAt` 全量分页扫描近 48 小时约 7,983 个新建仓库（近 24 小时 3,694 个），周六没有大厂新基座发布，24 小时内高赞几乎全是昨日 Muse Glimmer 1.5 / NemoChonk 的量化、去审查与合并衍生版。宁可少报不凑数：近 24 小时选 3 个真正有机制或能进你流水线的，近 48 小时单列 2 个并标注实际日期。已与今日 AI 技术简报去重（INTELLECT-4 那条只讲了 RLM 机制，本期补权重体积、许可证与能不能跑）。

## 近 24 小时（2026-12-19 09:13 – 12-20 09:13 CST）

### 1. DataifyResearch/Minimax-h3_Singularity_V3 —— H3 ref2va 合并版 V3，可直接进你的 ComfyUI

- **原页与发布**：[huggingface.co/DataifyResearch/Minimax-h3_Singularity_V3](https://huggingface.co/DataifyResearch/Minimax-h3_Singularity_V3)，DataifyResearch，2026-12-19 10:54 CST 创建，41 likes。近期报道：[NownessAI](https://nownessai.com/article/minimax-h3-singularity-v3)（二手转述，以模型卡为准）。
- **规格**：在 MiniMax H3 基础上持续训练+合并的 ref2va 权重，两个文件：未剪枝 INT8 `Minimax-h3_Singularity_ref2va_v3_int8.safetensors` 34.0 GB、剪枝 INT8 `..._pruned_int8.safetensors` 21.0 GB（HF blobs 实测字节）；仓库无 license 字段，继承 MiniMax-H3 Community License（下游合并版 OliviaRossi 的卡片明确标注该许可证含地域限制）。机制三件套：①参考图训练时做高斯模糊，逼模型学结构/动作而非抄参考图纹理；②ref2va 为主干、blocks 25–49 的 `attn.qkv_proj`/`out_proj`/`mlp.fc1/fc2` 换成 fl2va 张量，平衡画面质量与音频参考兼容；③按通用概念/打斗/HDR 三组权重做 QKV 分量与逐层调谐。
- **可比评测**：作者自报（非第三方）：6 组与基线 ref2va 的对比视频由 Gemini 4 Hydrogen 打分，总分 116.0 vs 110.0（满分 180），均分 3.22 vs 3.06，4 胜 2 平 0 负；动作 +0.58、美学 +0.50、音频/音画同步 +0.42。样本只有 6 例、评委是模型，方向可信、幅度别当真；仓库内附 6 组原版/V3 视频与完整提示词，可自己复核。
- **能不能跑**：剪枝 INT8 21.0 GB + 你现有的 Qwen3VL NVFP4 文本编码器与 VAE，RTX PRO 6000（96 GB）/ B300 宽松；PC2 4060 需 DiT 分层卸载+编码器放 CPU（估算，沿用你 010 INT8 套件的装法）；T4 16 GB 装不下。和你现有关系：这是 ref2va 路线，你短剧主力是 fl2va 续拍，V3 的价值在多参考图定妆+音频参考的镜头，以及打斗/复杂运镜类动作戏。
- **动作建议**：**值得测**。下剪枝 INT8 版（21 GB），拿 p005 定版锚点图做一组 ref2va 对照（同提示词同种子 vs 你现在的 ref2va 权重），重点看脸是否漂移、音画同步；注意它没烘焙 turbo LoRA，要叠 Pika 6 步 LoRA 需另行验证兼容性，别默认能叠。

### 2. jesdga/Muse-Glimmer-1.5-Basalt —— Meta NVFP4 权重逐字节打包成单文件，Blackwell 本地引擎

- **原页与发布**：[huggingface.co/jesdga/Muse-Glimmer-1.5-Basalt](https://huggingface.co/jesdga/Muse-Glimmer-1.5-Basalt)，jesdga（Basalt 引擎作者），2026-12-19 20:06 CST 创建，61 likes，为近 24 小时新建仓库中 likes 最高。第三方实测：[AkitaOnRails 12-19 长测](https://akitaonrails.com/en/2026/12/19/muse-glimmer-1-5-the-new-king-of-local-open-weight-models/)。
- **规格**：单文件 `Muse-Glimmer-1.5-30B-NVFP4.basalt` 19.3 GB（17.98 GiB），内含权重+tokenizer+视觉塔+DFlash-2 drafter；Apache-2.0（另受 Muse Glimmer 1.5 Usage Policy 约束）。机制：不是重新量化——把 Meta 官方 NVFP4 版（文本 MLP/注意力/输出头 NVFP4、视觉塔 MXFP8+NVFP4、适配层 BF16）逐字节重打包，转换器校验全部 2,931 个张量与 Meta 原文件一致，所以精度损失就是 Meta 自己的 NVFP4 舍入，没有第二道损失。Basalt 是面向 Blackwell sm_120 的本地推理引擎，提供 OpenAI/Anthropic 兼容 API，需 Basalt ≥0.10.0。基座本身：29.6B dense 多模态、52 层、1M 上下文（39 层 2048 滑窗 + 13 层全局 NoPE）、NVFP4 QAT 原生训练。
- **可比评测**：作者自报质量套件 v2（417 段 BF16 自生成对话、322,164 个评分 token、int8 KV）：对 BF16 的 KLD 0.0493±0.0012、top-1 一致率 93.09%、PPL 比 1.0707（代码类 top-1 96.15%、工具类 97.62%）。第三方 AkitaOnRails 在 RTX 5090 上实测：加载占 16.3 GiB 显存、零主机卸载，输出 297–343 tok/s（峰值 437），其 18 任务编码基准 100.0/100（Qwen4-35B-A3B 同台对照，属个人基准、非权威榜单）。
- **能不能跑**：引擎只认 sm_120——你的 RTX PRO 6000（Blackwell sm_120）正对口，19.3 GB 文件、估算约 17–20 GB 显存带 KV；B300 是 sm103、不在 Basalt 目标内；PC2 4060（Ada sm89）跑不了原版（已有社区 Basalt-RTX40 分叉，但 30B dense 需 >16 GB 显存，4060 仍装不下）；T4 无 NVFP4 不行。
- **动作建议**：**值得测**（机制+落地双新）。这是目前把 30B dense 多模态塞进单卡消费级显存且带推测解码的最完整方案，PRO 6000 上可当本地视觉/代码副驾，与你的 Modal vLLM/SGLang 服务互补；先小流量验 Basalt 0.10 的 API 兼容与长上下文 KV 占用，再决定是否常驻。

### 3. TensorFold/NemoChonk-Nano-95B-A7B-DFlash2 —— 块扩散推测解码 drafter，但第三方复测泼了冷水

- **原页与发布**：[huggingface.co/TensorFold/NemoChonk-Nano-95B-A7B-DFlash2](https://huggingface.co/TensorFold/NemoChonk-Nano-95B-A7B-DFlash2)，TensorFold，2026-12-19 17:05 CST 创建，12 likes。许可证 other（衍生自 Mistral 5 生态许可证，目标模型为 mistralai/NemoChonk-Nano-95B-A7B-Preview）。
- **规格**：5 层 BF16 DFlash2 drafter，921,720,064 参数、1.84 GB；hidden 3072、4 层滑窗 4096 + 1 层全注意力。机制：块扩散式一次并行提议 16 个 token（block_size=16），目标模型一轮验证，贪心与拒绝采样下号称 100% 无损；另有 Tree-DFlash2 候选树模式。用 84,987 段 on-policy 对话（46.28M token，其中 35.98M 由目标模型自生成）训练。
- **可比评测**：作者自报 18 提示未见集平均接受长度 2.57 tok/轮（贪心线性链）。第三方 ouroborosofficial 同日在其 nemochonk-engine 量化服务路径上离线复测：总体仅 2.08 tok/轮（agentic JSON 2.33、Python 2.32、散文 1.75–1.85），随机采样预期链长约 1.5–2；并指出两个结构性原因——发布物缺训练用的 learned mask embedding、drafter 按 BF16 目标训练而生产服务是量化版；且该模型原生 MTP 头已达约 2.2–2.5 tok/轮，线性链 drafter 相对 MTP 无增益（复测 harness 已公开）。
- **能不能跑**：drafter 本身 1.84 GB 哪张卡都装得下，但它只是配件——必须配 NemoChonk-Nano 95B-A7B 目标模型与 TensorFold 运行时，你的 vLLM/SGLang 栈没有现成接入；PRO 6000/B300 上跑目标模型量化版可行（估算），4060/T4 不必考虑。
- **动作建议**：**只看机制**。DFlash2 块提议+无损验证是推测解码的新形态（与 Muse Glimmer 官方 drafter 同源思路），但这份发布物被第三方实测证明打不过原生 MTP，现在下它没有收益；等带 mask embedding 的修复版或 vLLM/SGLang 官方支持再说。

## 近 48 小时补报（2026-12-18 发布，标注实际日期）

### 4. PrimeIntellect/INTELLECT-4 —— 284B MoE 长程 Agent 模型，权重 296 GB，MIT

- **原页与发布**：[huggingface.co/PrimeIntellect/INTELLECT-4](https://huggingface.co/PrimeIntellect/INTELLECT-4)，Prime Intellect，HF 仓库 2026-12-18 12:49 CST 创建（官方博客同日发布），68 likes。官方：[primeintellect.ai/blog/intellect-4](https://www.primeintellect.ai/blog/intellect-4)（含技术报告 PDF 链接）。今日 AI 技术简报已讲 RLM 机制，本条只补权重/许可证/跑法。
- **规格**：DeepSeek-V4-Flash-Base 后训练，284B 总参 / 13B 激活 MoE、1M 上下文、纯文本；MXFP8 权重 44 个分片、仓库总计 296.3 GB（blobs 实测；另有 BF16 仓库），safetensors 统计 284.3B 参数以 F8_E4M3 为主。MIT 许可证，无模型即服务式附加条款；prime-rl / verifiers / Prime Agent 训练与 harness 栈同步开源。注意：无标准 Jinja chat template，用自研 renderer，套 OpenAI 兼容层需接 renderer 才对得上其基准表现。
- **可比评测**：官方自报（无第三方独立实测；且 INTELLECT-4 在自研 RLM harness 里跑、对手在 Claude Code/DeepSeek Harness/Pi 里跑，harness 不等同，对手分数取已发布与自测较高者）：DeepSWE 1.1 为 58.0（GLM-5.3 Flash 63.7、同基座 DS-V4-Flash-0731 54.4、Inkling 2 Small 72.1）；Terminal-Bench 2.1 为 81.0（GLM-5.3 Flash 84.3、DS-V4-Flash-0731 82.7）；长程项领先：SWE-sweep 2.35（DS 版 0.47）、ProgramBench 16.5（DS 版 6.5）、AutomationBench 74.5（DS 版 65.3）。读法：后训练确实把同基座的长程能力抬了一截，但单项硬编码仍输 GLM/Inkling。
- **能不能跑**：296 GB MXFP8 权重单卡装不下——B300 288 GB HBM 也差一截（估算，未计 KV），官方配方是 vLLM 主干 nightly + 4 卡张量并行 + FP8 KV；PRO 6000/4060/T4 均不行。现实路径是 API：OpenRouter $0.10/$0.40 每百万 token（输入/输出，12-19 上架价）；Prime Agent 内免费档会收集轨迹用于训练 INTELLECT-4.1，私有代码别走免费档。
- **动作建议**：**只看机制 + API 试**。对你有价值的是「模型与 harness 共同训练、RL 1,130 步/9.5 天/456 张 B200/500 万+ rollout」这套可复现后训练栈（MIT 全开源），以及长程 Agent 的定价锚点；自托管等量化社区版或你上多卡再议。

### 5. FeanorLabs/Kirinki-110M —— 74 MB 端侧英文听写栈，tiny 模型样本

- **原页与发布**：[huggingface.co/FeanorLabs/Kirinki-110M](https://huggingface.co/FeanorLabs/Kirinki-110M)，Feanor Labs（为 Auri 听写应用所做），HF 仓库 2026-12-18 10:28 CST 创建，24 likes；已向 Open ASR Leaderboard 提交（自报分待榜单复核）。
- **规格**：114M 参数 FastConformer-TDT-CTC（源自 nvidia/parakeet-tdt_ctc-110m，经 parakeet-tdt-0.6b-v2 知识蒸馏 + 40% WiSE-FT 权重插值）；整套端侧栈 74.2 MB（Core ML 混合 4/6-bit 分组量化 72.82 MB + Kirinki-Edit-14M 6.84 MB 词级编辑标注器，删填充词/口吃/自我纠正 + 大小写标点 + 离线 ITN 格式化）；另有 ONNX int8 编码器 172 MB 与 FP32 .nemo 459 MB。CC BY 4.0，仅英文。
- **可比评测**：作者自报 Open ASR 清洗 7 集宏平均 WER 6.72%（LibriSpeech clean 2.54% / other 5.41%、SPGISpeech 2.61%）；同口径对照 Parakeet TDT 0.6B v3 4.94%、Whisper large-v3 6.04%——即 74 MB 做到接近 Whisper large 的英文 WER；三集同口径下比 Whisper tiny.en 错误少 55%–65%。速度自报 iPhone 15 Pro ANE 506× 实时、Mac ANE 228×–481× 实时。注意 Earnings22 用的是清洗版切分，未清洗口径其 7 集为 7.13%，与原版 parakeet-110m 持平——增益主要来自蒸馏+编辑层而非基座变强。
- **能不能跑**：74 MB 级别，CPU/ANE/任何一张卡都跑，4060/T4 更是绰绰有余（估算显存 <1 GB）；但只有英文，对你的中文短剧配音/字幕链路不能直接用。
- **动作建议**：**只看机制**。可借鉴的是「小 ASR + 独立编辑标注器删填充词」的两段式端侧听写架构与 WiSE-FT 插值做法，与你关注的 tiny 可训练模型同族；等其中文版或把编辑层思路迁到中文 ASR 后面再动手。

## 一句话总览

今天真正值得你动手的只有两个：Singularity V3 剪枝 INT8（21 GB，拿定妆锚点做 ref2va 对照）和 Basalt 单文件包（19.3 GB，PRO 6000 正对口的 sm_120 本地引擎）；DFlash2 drafter 被第三方复测证明暂不如原生 MTP、INTELLECT-4 自托管要 296 GB 权重只能走 API、Kirinki 是英文 tiny 机制样本。周末无新基座，明日大概率恢复大厂发布节奏。

# Hugging Face 新模型日报 · 2026-12-22

近 24 小时（2026-12-21 09:13 至 12-22 09:13 CST）全量扫描 HF 新建仓库 4,088 个。没有大厂新基座，高赞仍以 Muse Glimmer / NemoChonk / Qwen4 衍生量化为主；本期选 5 个不同家族，全部在近 24 小时内，无需 48 小时节。同日 AI 技术简报已报的 DragAV（guangzhaoli/DragAV，12-21 12:39 CST 建仓）与 CoDeR 本期不重复。

## 1. ISTA-DASLab/Muse-Glimmer-1.5-30B-GSQ-RCO-GGUF —— 30B 压到 9.94GB 上卡，任务分保留 99.7%
- 链接/发布方/日期：https://huggingface.co/ISTA-DASLab/Muse-Glimmer-1.5-30B-GSQ-RCO-GGUF ，奥地利 IST 的 DASLab（GPTQ/AQLM 同一实验室），2026-12-22 05:54 CST 建仓，70 赞，为近 24 小时最高赞新仓。论文：GSQ arXiv:2604.18556、RCO arXiv:2605.00649。
- 规格：基座 meta-models/Muse-Glimmer-1.5-30B（29.6B 稠密多模态，52 层、1M+ 上下文），Apache-2.0。四档非均匀 GGUF：IQ2_XS 2.50bpw/上卡 8.30GB、IQ2_S 2.75bpw/9.12GB、IQ3_XXS 3.00bpw/9.94GB、IQ3_S 3.24bpw/10.75GB（文件总大小另含 2.69GB BF16 token embedding，llama.cpp 放系统内存不占显存）；视觉 mmproj Q8_0 2.06GB / BF16 3.85GB，DFlash-2 草稿 1.65GB。
- 机制：不是全模型统一一种量化类型——GSQ 用 Gumbel-Softmax 松弛逐坐标学标量量化网格与分组缩放，RCO 把「每张量选哪种量化类型、总大小不超预算」写成 logit 空间的黎曼流形约束优化，直接对任务损失做梯度搜索，313 个投影矩阵逐个分配精度。产物仍是标准 GGUF，llama.cpp 直接跑（需带 Muse Glimmer 1.5 支持的版本）。
- 可比评测（发布方自测，xhigh 推理档，AIME25×16 / GPQA-Diamond×3 / LiveCodeBench v6×3）：BF16 基座任务均分 93.93（AIME25 100.00、GPQA-D 90.74、LCB 91.05）；IQ3_XXS 93.66（98.96/90.40/91.62，保留 99.7%）；IQ2_S 92.15（98.1%）；IQ2_XS 90.09（95.9%）。注意 IQ3_S 反而 92.80，作者明说与 IQ3_XXS 的差在噪声内，别按 bpw 线性外推。
- 能不能跑：PRO 6000 / B300 随便跑（文本 IQ3_XXS 权重上卡 9.94GB，显存估算含 KV 约 12–16GB）；T4 16GB 文本档估算装得下 IQ3_XXS、不带视觉；PC2 4060 若为 8GB 版全 GPU 装不下最小档（8.30GB 权重已超），只能部分 offload 到内存。比你 12-19 报的官方 INT4/NVFP4 路线更适合 llama.cpp 本地跑。
- 动作：值得测。先下 IQ3_XXS + mmproj-Q8_0 在 PC2/Modal 上验 llama.cpp 版本支持与中文效果；这是目前 Glimmer 30B 本地化性价比最高的一档，机制（逐张量精度分配）也可借鉴到你自己的 GGUF 量化。

## 2. apus-ailab/APUS-Reflex4-10M —— Qwen4-35B-A3B 手术式改造：10M 上下文 + 零 CoT 决策头
- 链接/发布方/日期：https://huggingface.co/apus-ailab/APUS-Reflex4-10M ，apus-ailab，2026-12-21 14:34 CST 建仓，9 赞。名字里的 10M 指 10M token 上下文，不是参数量——别被标题误导。
- 规格：基座 Qwen/Qwen4-35B-A3B 稀疏 MoE 多模态，Apache-2.0；仓库权重总计约 114.7GB（BF16 为主，含约 38GiB PLE 表放主机内存），官方称 GPU 上约 65–70GiB、需 128GB+ 主机内存（10M 上下文建议 256GB+）与 245GiB NVMe 草稿空间。原生 1M 上下文扩到 10M 文档记忆；另有 64M 参数决策头 + 六槽 latent loop。
- 机制：不全量重训，只训上层（28–39 层）决策投影、决策头和全局注意力层的异构秩稀疏记忆选择器（APUS-2KV）。决策模式读文本/截图/六帧图直接输出校准过的选项概率、不生成 CoT token，depth 2/3 时用六个请求内记忆槽复查证据再打分；长上下文靠 APUS-HASA 稀疏注意力（≤1M，vLLM/SGLang 热插拔）+ APUS-FlashKV 把 KV 分层卸载到 RAM/NVMe（1M–10M 需其 unified 运行时，引擎开源还在路线图上）。
- 可比评测（发布方自报，631 题锁定长上下文套件）：六项均分 69.9 vs 基座 Qwen4-35B-A3B 69.5、Qwen3.8-27B 68.3——只 +0.43pp，且 RULER-13（82.7 vs 83.1）、LongMemEval（81.1 vs 83.3）、BEAM-1M（44.2 vs 45.4）三项输给基座；GPQA-Diamond 87.4 vs 基座 86.9，DeepSWE v1.1 60.2 vs 61.8。结论：长上下文/决策是增量功能，通用能力基本没涨，别当新基座看。
- 能不能跑：官方最低单卡 96GB（RTX PRO 6000 起，参考部署 H200 141GB）——你的 PRO 6000 刚好压线、还要配大内存主机，Modal 上内存规格先核；B300 装得下；T4 / 4060 完全不行。vLLM/SGLang 模式只能用 ≤1M 稀疏注意力，决策头与 10M 必须用其 unified 运行时。
- 动作：只看机制。零 CoT 概率决策头对 AgentScape 的「AI 操作可证明」有参考价值（决策可打分、可复查），但 114.7GB 权重 + 私有运行时 + 自报增益微小，不值得现在下；等 FlashKV 引擎开源或有第三方复现再说。

## 3. TensorForger/AyVAE-2D —— 364MB 一个 VAE 三档解码器，Patch FID 打过 FLUX.2 / Qwen-Image VAE
- 链接/发布方/日期：https://huggingface.co/TensorForger/AyVAE-2D ，TensorForger（Steppe 2.0 项目），2026-12-21 15:16 CST 建仓，8 赞；ComfyUI 节点 https://github.com/TensorForger/ComfyUI-Steppe 。
- 规格：MIT。单文件 ayvae_2d.safetensors 364MB，含 RGB+透明度双编码器（69.5M 参数）与三档解码器（High 101.6M / Medium 10.2M / Low 0.58M）；latent 为 H/8×W/8、48 通道（32 颜色 + 16 不透明度），原生支持 RGBA 直通 alpha。由 kandinskylab/KVAE-2D-3.0 初始化，带各主流 VAE latent 到 AyVAE 的 translator。
- 机制：编码一次、解码三档——Low 0.58M 预览解码器 0.4ms 出构图，Medium 蒸馏 WiT 解码器 6.3ms 迭代，High 教师解码器 150.2ms 出终稿，同一 latent 不重编码。透明度单独 16 通道且全零=全不透明，玻璃、发丝边缘可直接出 RGBA PNG。
- 可比评测（作者自测，Axis-V1 1,000 张 1024² 照片往返，RTX 5090 BF16）：AyVAE High Patch FID 0.295 / PSNR 38.44dB / LPIPS 0.0084，优于 FLUX.1 VAE（0.580/34.81/0.0164）、FLUX.2（0.715/36.57/0.0125）、Qwen-Image 2.1（2.440/35.84/0.0311）、Wan 2.1（2.297/34.32/0.0293）、MiniMax-H3-Image（2.469/29.78/0.0615）；Medium 档 0.474/37.14/0.0115 仍优于上述全部且解码 6.3ms。注意这是作者自己的管线与数据集，无第三方复现；且 latent 可学习性测试里 AyVAE 不占优（Steppe FID 8.819 vs FLUX.2 8.144），重建强 ≠ 适合当生成模型 latent。
- 能不能跑：全档都行。权重 0.36GB，High 解码峰值显存（权重外，作者 5090 实测）约 1.68GB，4060 / T4 / PRO 6000 / B300 均无压力；ComfyUI-Steppe 节点现成，Modal 镜像加一个节点包即可。
- 动作：值得下、值得测。直接对你的短剧/图像工作台有用：生成图转透明底、抠图边缘、快速预览三档切换；先在 PC2 ComfyUI 装 ComfyUI-Steppe 用你自己的剧照验 RGBA 边缘质量，再决定进不进 Modal 管线。

## 4. TencentARC/GAE-D128-1B —— 几何原生 latent：一个 latent 同时解码外观/深度/相机/点图
- 链接/发布方/日期：https://huggingface.co/TencentARC/GAE-D128-1B ，腾讯 ARC 实验室，2026-12-21 20:23 CST 建仓，2 赞。论文 arXiv:2609.24981，代码 https://github.com/TencentARC/GAE-GeometricAutoEncoder ，项目页 https://jiah-cloud.github.io/GAE.github.io/ 。
- 规格：约 1B 参数时序 DiT（hidden [768,2048]、depth [28,6]），128 通道几何原生 latent，发布配置 672×378、81 视角、度量 Plücker 相机条件 + Qwen3-0.6B 文本条件，默认 50 步 Euler、CFG 2。仓库总计 11.11GB，但 codec（1.81GB）与 flow transformer（3.74GB）各存了 .pt 与 safetensors 两份，去重后实际权重约 5.55GB；另需外部 depth-anything/DA3-GIANT-1.1 提供冻结编码器与 DPT 头（体积未计入）。许可证为腾讯学术用途条款：仅限学术，禁止商业/生产使用。
- 机制：不把几何当额外输出头，而是把几何基础模型（DA3）的特征重参数化成紧凑 latent，同一 latent 可联合解码外观、深度、相机位姿和点图；标准条件 flow 在这个 latent 上生成，几何一致性是表示层自带的，不是事后约束的。
- 可比评测（论文作者自报受控对照，固定生成器与训练协议只换 latent）：RealEstate10K FVD 降 12.7%、DL3DV 降 23.1%，RealEstate10K 相机轨迹误差减半。模型卡未给与 Wan/LTX/H3 的同场分数，无第三方实测——只能证明「几何 latent 优于外观 latent」，不能证明生成质量打得过你现有视频模型。
- 能不能跑：权重约 5.55GB + DA3-GIANT 外部件，PRO 6000 / B300 估算轻松；4060 估算权重装得下但 81 视角×50 步激活与耗时未公布、可能很慢；T4 无官方支持信息，不建议。学术许可证决定它进不了你的生产管线。
- 动作：只看机制。与 AgentScape「显式 3D 状态 + 可验证」同向——latent 本身可解码出深度/相机/点图，等于生成结果自带可核查的几何证据；值得读论文的 latent 设计，不下权重、不接管线。

## 5. bloo-i/Hy-MT3-1.25bit-CPU-GGUF —— 三值翻译模型 462MB，ARM CPU 上快 2.3 倍，但现在跑不起来
- 链接/发布方/日期：https://huggingface.co/bloo-i/Hy-MT3-1.8B-1.25bit-CPU-GGUF ，社区作者 bloo-i，2026-12-21 19:20 CST 建仓，2 赞。基座 tencent/Hy-MT3-1.8B，源文件来自 AngelSlim/Hy-MT3-1.8B-1.25bit-GGUF，Apache-2.0。
- 规格：1.8B 翻译模型三值（ternary）权重约 1.31bit/权重 + Q6_K embedding，单文件 462MB，英译 10 语言（卡面实测范围）。本仓不改权重数值，只把 224 个三值张量的比特按 16 行交织重排（STQ1_0X16）+ embedding 高低位分离（Q6_KS），配自研 ARM CPU kernel。
- 机制：三值权重推理的瓶颈在内存布局与查表——重排后 prompt 处理走 i8mm 整数指令、生成走查表，输出层先扫高位粗筛再对近最大值行精确重算。224 个张量 93,388,800 个输出值与原 kernel 逐位一致（作者自检）。
- 可比评测（作者自测，WMT24++ speech 域英译 10 语言共 1,110 段，M3 Pro CPU 4 线程）：COMET 83.73 与原 1.25bit 文件 83.73 持平、略高于官方 Q4_K_M 的 83.66（Q4_K_M 文件 1,348MB）；每段耗时 1.15s vs 原文件 2.64s、Q4_K_M 2.74s，生成速度 154.8 vs 70.4 tok/s。质量无损、速度 2.3 倍的证据链完整，但全是作者单机数据。
- 能不能跑：现在跑不起来——它用 fork 专有张量类型（ID 45/46），官方 llama.cpp 打不开，而卡面明说 fork 尚未公开（README 里还是 TODO 占位链接）；且仅支持带 i8mm/dotprod 的 64 位 ARM CPU，无 GPU/Metal，你的 PRO 6000/B300/T4/4060 与 x86 PC 全部用不上。
- 动作：只看机制、等 fork 公开。三值权重 + 布局重排 + 查表 kernel 这条线对你的 T4 Hy-MT3 W8A8 工作是同一问题的 CPU 版样本（小 M 段胜负在权重怎么读）；fork 出来后值得在 ARM 设备上复现，当前不下载。

---
本期扫过未选：nokeepai/Muse-Glimmer-1.5-30B-Unbound（去审查衍生，无新机制）；yearningLab/Vigil-4B（Qwen3.5-4B 微调 SQL 审核，400 题自报 92.50%、对 DeepSeek-Flash 1214 的优势在噪声内，且强绑定 Yearning v4 协议，与你栈无关）；Trelis/streaming-text-to-speech-1（Qwen3-TTS-0.6B 微调流式 TTS，240ms 因果流式但无 WER/音质对照、只有自家停止率指标）；Polyvorn/Vorn-1.0-3B、ciruai Mistral-5-Nano 衍生版（社区微调/量化，无可比评测）。

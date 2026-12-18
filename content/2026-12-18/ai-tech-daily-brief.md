# AI 技术每日简报 · 2026-12-18

**邮件晨检**：扫过去约 24 小时共 6 封，过滤营销/社交/资讯 5 封（Substack×2、Instagram、Discord 提及、ClouDNS 资讯），剩 1 条需知晓：**Nebius 通知**——2027-01-20 起按量付费（PAYG/Regular）GPU 容量暂停提供，届时可能无法新建/启动、且可能暂停正在跑的按量 GPU VM 与无预留的 Token Factory 专用端点；Spot、CPU 实例、对象存储不受影响。另 2026-12-27 起 Token Factory 默认开启零数据保留（ZDR），旧记录仍保留一年、可在 Data Lab 导出。动作：若你在 Nebius 上有按量 GPU 在跑，1 月 20 日前迁走或转预留/Spot；要留推理历史就手动去官网关 ZDR（不要点邮件链接）。

本期 8 条，按与你的栈相关性排序；arXiv 为 12-17 宣布批次增量（上次水位 12-17 11:10 CST）。Modal 本身昨日无新发布（最新仍是 12-10 OCI 容器部署，已报过不重复），GPU 可用性信号主要来自上面的 Nebius 邮件。

## 1. SparkDiffusion 重新开源，SparkStreamer 把 H3 33B 做成流式 4 步生成
- 一手链接：https://github.com/AlibabaResearch/SparkDiffusion
- 关键数字（作者口径）：12-17 仓库重新公开（Apache-2.0，今早 95★）；SparkStreamer 每 chunk 4 步去噪，4 卡 Hopper 上 20 秒 rollout 的 DiT 时间比原生 H3 快 22.0×，1344×768 带立体声，单张 32GB GPU 可跑合并版、也可在 RTX 5090 上运行。
- 机制：不是换采样器，而是七阶段课程把 H3 蒸成 block-causal 自回归学生——因果流匹配→RoLA 稀疏注意力（0.90 稀疏度，前两 chunk 保持稠密）→因果一致性蒸馏→SGF/DMD→MXFP8 量化感知训练，推理时原样重放 MXFP8，vLLM-Omni 插件做流式解码+KV 卸载。权重是 LoRA/RoLA 适配器，不含 H3 基座，仍受 MiniMax H3 社区许可约束。
- 动作建议：**测**。这是目前与你的 Modal/vLLM-Omni H3 栈最贴的一条：先在 Modal 上用 vLLM-Omni 路径跑 20 秒短剧分镜对照 Pika 6 步的画质/口型/音画同步，成本是一次多卡或单卡 32GB 试跑；注意与 Pika LoRA 不可叠加的旧结论同样适用——这是另一套蒸馏学生，不要混搭。

## 2. 扩散 RL 扩缩配方论文，含 MiniMax-H3 的后训练 recipe（arXiv:2612.26994）
- 一手链接：https://arxiv.org/html/2612.26994
- 关键数字（作者口径）：12-17 宣布；DiffusionART-Flash 声称把 RL 训练阶段加速 25× 且不掉性能，方法是只在少得多时间步上训练。
- 机制：把 reverse / forward / mixed 三种扩散 RL 范式统一到连续时间策略优化视角，指出各自的失效模式，再给出 Flow-GRPO-Fast 与 DiffusionART-Flash 两套可操作配方，并直接附 H3 的大规模后训练 recipe 与超参。
- 动作建议：**借**。你不训 H3，但这篇能解释 H3 为什么听话/不听话、以及 LoRA/微调时 RL 式偏好优化的成本结构；先读 H3 recipe 一节即可，半小时，不用跑代码。

## 3. Causal PDD：双教师蒸馏让自回归视频少漂移（arXiv:2612.27215，NVIDIA）
- 一手链接：https://arxiv.org/abs/2612.27215v1 （项目页 https://research.nvidia.com/labs/genair/causal-pdd ，代码在 NVlabs/fastgen）
- 关键数字（作者口径）：12-16 提交、12-17 宣布；摘要未给具体加速倍数，只称在文生视频、相机控制图生视频、深度条件视频转视频上达到 SOTA 且长时一致、实时——数字缺失本身就是信号，先别当工程结论。
- 机制：单阶段同时对齐两个教师：因果教师的 chunk 级轨迹（保流式结构）+ 双向教师的 window 级分布（保质量与多样性），再加可学习 KV 压缩器+选择器，旧帧压缩、相关历史检索，把长时注意力成本封顶。
- 动作建议：**等/借思想**。与 SparkStreamer 是同一问题的两种解法（蒸馏目标设计 vs 课程+量化）；短剧长镜头一致性若卡住，先看它的 KV 压缩/选择设计，不必现在复现。

## 4. Mistral 5 Nano（NemoChonk）开放权重：95.2B 总参/6.7B 激活，单卡 1M 上下文
- 一手链接：https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview
- 关键数字（官方模型卡口径）：12-17 首发 Preview，与 NVIDIA Nemotron Coalition 联合预训练；MoE 512 专家选 10+1 共享，MXFP4，权重约 58–63GB，官方称 1×H100/H200 可跑，1M token 上下文，文本+图像输入，三档推理强度，带 3-token 投机解码。许可证是 Mistral 5 Ecosystem Open-Weight：模型即服务商与年营收超 10 亿美元组织需另签协议。
- 机制：靠极低激活比（6.7/95.2≈7%）+ MXFP4 原生专家权重把「大模型容量」塞进单卡，官方推理路径是 Mistral 维护的 vLLM fork（含量化/稀疏注意力 kernel 与专用 parser），不是主线 vLLM 开箱即用。
- 动作建议：**测（小成本）**。在 Modal H100 上用官方 vLLM fork 跑一轮中文长文档/代码任务，与你现用模型比质量与 $/任务；Preview 阶段别进生产，许可证对个人使用无碍。

## 5. NVIDIA Torch-TensorRT-RTX：FP8 扩散在 RTX PRO 6000 上最高 3.30×
- 一手链接：https://developer.nvidia.com/blog/cut-diffusion-model-latency-on-rtx-gpus-with-torch-tensorrt-rtx
- 关键数字（NVIDIA 官方口径，单机 batch=1）：12-17 发布；FLUX 3 Image Klein FP8 生成 1024×1024 从 eager 5.72s→1.73s（3.30×），Inductor 只有 5.04s（约 1.1×）；峰值显存 22.4→17.3 GiB（-23%）。需 Blackwell/Ada、Python 3.11+、CUDA 13 版 PyTorch、TensorRT-RTX 1.7+。
- 机制：只把占大头的去噪 Transformer 用 torch.export 导出、AOT 编译成 TensorRT RTX 引擎再塞回 Diffusers 管线（约 30 行改动）；关键差异是量化算子被降到原生 FP8 Tensor Core kernel，而 Inductor 是在 BF16 矩阵乘外围单独跑量化步骤，所以 FP8 下几乎没加速。
- 动作建议：**借/测**。你的 ComfyUI 在 Modal 上不是 RTX 桌面卡、管线也不同，不能直接套；但「量化必须进 kernel、不能围着 BF16 乘法打转」正是 T4 W8A8 的同一教训。PC2 4060（Ada）可按 FP8 教程小测 FLUX 类模型，半天内能验证。

## 6. TypeGPU Kit 0.2.0：WebGPU 高斯泼溅流式 LOD，MIT
- 一手链接：https://github.com/software-mansion/typegpu-kit
- 关键数字（官方仓库口径）：12-17 发布 0.2.0（128★）；支持 PLY/SPZ/SOG v2/v3 与 PlayCanvas 流式 lod-meta.json，示例是可走动的 500 万泼溅流式场景带 GPU 烘焙碰撞；官方未公布帧率/设备基准，模块标 unstable。
- 机制：`@typegpu/kit/splats` 在 GPU 上做基数排序与多级 LOD 流式加载，泼溅可与普通网格同场深度测试、着色器里变形/着色——即把「扫描场景」当一等渲染对象塞进 WebGPU 场景图，而不是单独的查看器。
- 动作建议：**借**。对 AgentScape 的价值是现成的泼溅+网格混排与流式 LOD 参考实现；先跑官方 splat-world 示例看 5M 泼溅在你的机器上的帧率，再决定是借设计还是借代码，别直接进主线（unstable）。

## 7. Online Context Distillation：推理的同时把文档蒸进 LoRA（arXiv:2612.26372）
- 一手链接：https://arxiv.org/abs/2612.26372v1
- 关键数字（作者口径）：12-16 提交、12-17 宣布；Mistral-7B 三个分类任务 81.6% vs 文档在上下文 81.9%；LoRA 适配器约 80 MiB 显存 vs 8K 文档 KV 缓存约 1 GiB；融合 kernel 训练期只多约 4% 计算（vLLM 上测）。
- 机制：先把文档放进上下文正常服务，查询到来时在注意力里 mask 掉文档 token、用 block-wise 残差做岭回归目标，融合 kernel 在同一次前向里顺手更新 LoRA——把「单独训练管线」消掉，学完后无文档也能答。
- 动作建议：**借思想**。这是新范式苗头：长系统提示/工具定义/项目文档不再每轮占 KV，而是边服务边内化。对你的网页模型中间层与本地 agent 都相关；先看代码仓库的复现门槛，分类任务结论别外推到生成任务。

## 8. Physical Intelligence π1：机器人任务时域从 39 秒跳到近 7 分钟
- 一手链接：https://www.pi.website/blog/pi1
- 关键数字（厂商口径，无独立复现）：12-16 官方发布；physical task horizon（50% 进度点）π1 近 7 分钟 vs π0.7 的 39 秒、π0.5 的 8 秒；理解骨干 8B，未见过的机器人（Dexmate Vega-1P、FANUC CRX-30iA）零样本任务进度超 90%（厂商测试）；只开放 partner API beta，无公开权重/价格。融资数字为媒体报道、官方未确认，本条不采。
- 机制：action-native 多模态预训练——动作与图像/视频/语言从一开始同训，而不是在现成 VLM 上贴动作头；Mixture of Transformers 分理解、生成（动作+未来视频帧 flow matching）、价值（RL 的 Q 函数）三专家，任务级+动作级双层推理。
- 动作建议：**忽略产品、借指标**。你没机器人硬件可接；值得借的是 task horizon 这一把尺——给 AgentScape Bench 与你的 agent 任务也定义「50% 进度时域」，比成功率更能暴露长任务衰减。

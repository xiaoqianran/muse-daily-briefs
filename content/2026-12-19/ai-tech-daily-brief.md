# AI 技术每日简报 · 2026-12-19

**邮件晨检**：扫过去约 24 小时共 9 封，过滤 9 封（Substack/JS Mastery/BestBlogs 周刊、Discord 提及、Epic 与 Perplexity 服务协议更新、Z-Library 网址通知、Framer 奖项、Android 新闻），需处理 0 条。无账号安全、到期删除、账单额度事项。

本期 arXiv 为 2026-12-18 宣布批次增量（上次水位 2026-12-18 08:03 CST 之后）；Modal 本身未扫到 12-18 新发布/调价，GPU 侧看第 4、5 条。

## 1. MiniMax H3-Image 360° ERP 全景 LoRA（社区，12-18）
- 一手：https://huggingface.co/mickmumpitz/MiniMax-H3-Image-360-ERP-LoRA
- 数字（作者口径）：LoRA 148 MB、rank 16、800 步、798 张全景训练；1408×704、6 步采样，评测 8/8 填满，基座同指令 0/8。
- 机制：照片按水平 FOV 投影到 2:1 等距柱状画布、其余涂纯绿 `#00ff00`，LoRA 只在前 3 步（SplitSigmas 切分）负责补绿，后 3 步切回基座收尾——把「补全景」和「保画质」拆到不同步段。
- 动作：**值得测**。一张场景图→360 全景→多机位裁切，正对短剧「同一地点多镜头」和 AgentScape 天空盒/场景底图；成本只是下载 148 MB + 现有 H3-Image INT8 工作流加一个 LoRA 节点。注意：无文生 360 模式、照片区会被重绘、底极易旋涡。

## 2. PACE：按相位色散排扩散缓存锚点（arXiv:2612.29356，cs.CV）
- 一手：https://arxiv.org/abs/2612.29356
- 数字（作者口径）：同 NFE 下视频生成 PSNR 比最强基线 SeaCache 高 6.5–13.6 dB、延迟持平；验证于 FLUX.1-dev、SiT-XL/2、Wan2.1-1.3B、HunyuanVideo-13B。
- 机制：证明缓存造成的结构损坏由预测干净信号的傅里叶**相位**而非幅度承载；每骨干离线校准一次相位色散曲线（免训练），把全计算锚点放在累计质量等分位上，可插进复用式/预测式缓存、运行时零开销。
- 动作：**借思路**。你 H3 已是 Pika 6 步蒸馏、步数太少用不上缓存；但「锚点别等距排、按轨迹弯曲程度排」可迁移到长步数 Wan/Qwen-Image 的 TeaCache 类节点调参，等社区节点出现再测，别自己先写。

## 3. MICA：曲率自适应多分辨率视频推理（arXiv:2612.27995，cs.CV）
- 一手：https://arxiv.org/abs/2612.27995
- 数字（作者口径）：单卡 H20、720p，Wan2.1-14B 加速至 12.42×、LingBot-1.3B 7.53×，VBench 分别只掉 1.79 / 0.94 分。
- 机制：时间维用轨迹曲率判断哪段 ODE 难积分、据此分分辨率阶段与步数；空间维按层注意力熵分工——高熵层保留稠密注意力，低熵层换稀疏线性注意力。
- 动作：**等开源**。12× 是冲着「全程全分辨率稠密注意力」这个冗余去的，与 Pika 蒸馏正交、理论可叠；但无代码链接前只是论文数字，H3 上能否复现未知，先记入加速候选清单。

## 4. Meta Muse Glimmer 1.5：30B 本地 agent 模型（官方，12-18）
- 一手：https://research.meta.ai/blog/muse-glimmer-1-5 ；权重 https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B-INT4
- 数字（官方/AA 口径）：30B 稠密多模态、Apache 2.0；INT4 权重+1M KV 约 22.1 GiB（降幅 2.0%）、NVFP4 约 21.8 GiB（1.3%），24 GiB 卡可跑 512K 上下文；DeepSWE v1.1 74.1（官方表），AA 智能指数 31（第三方）。
- 机制：同 1.0 架构靠训练涨点；量化感知蒸馏出 INT4/NVFP4 双检查点 + DFlash-2 投机解码 drafter + 4-bit KV，三件套一起压本地门槛；同步开源 muse-inference（PyTorch/ExecuTorch/Helion，工具调用+多会话 HTTP 服务），也支持 llama.cpp/vLLM/SGLang/TorchTitan。
- 动作：**可测但别急装 PC2**。22 GiB 级别塞不进 4060，落点是 Modal RTX PRO 6000 或等 GGUF 小量化；价值在「本地 agent 后端」多一个 Apache 2.0 候选，与你网页版 DeepSeek 路线互为备胎。知识项是短板（AA-Omniscience 为负），别拿它当问答主力。

## 5. Tether QVAC Grid：纯 C++ 推理引擎（官方开源，12-18）
- 一手：https://tether.io/news/tether-introduces-qvac-grid-the-fastest-inference-engine-for-on-prem-ai/ ；代码 https://github.com/tetherto/qvac-grid
- 数字（厂商口径，无第三方复测）：DeepSeek-V4.1-Flash-1214、16K 入/1K 出、64 并发，8×H100 达 7,568 tok/s（+24% vs vLLM 0.35.0、+39% vs SGLang 1.0.0），8×B300 14,672 tok/s；39M token 池峰值显存 66.4 GiB vs vLLM 75.4 / SGLang 78.2。
- 机制：把 SGLang 式调度重写为 C++20/LibTorch、服务进程去 Python/GIL，每卡一个原生 worker，预编译 kernel + 按模型/卡预调参数免调 flag；首发只支持 H100/B300 与 4 个模型（DeepSeek-V4.1-Flash-1214、GLM-5.3、GLM-5.3-Flash、Qwen3.8-Flash-Next）。
- 动作：**观察**。你的 vLLM/SGLang 在 Modal 上是单卡 serverless 形态，Grid 是自有/租整机多卡形态，暂时用不上；但它给「Python 调度开销」标了价——若日后在 Modal 跑 1214 多卡，先看有没有人复测出这 +24%。

## 6. ARC-AGI-3D：抽象目标的 3D 执行基准（arXiv:2612.28817，cs.RO）
- 一手：https://arxiv.org/abs/2612.28817
- 数字（作者口径）：12 场景、5 域、48 任务；高层轨最强 agent 独立变体解出 45.8%（44/96），人类 88.1%（846/960）；应急类任务几乎全灭（4/240）。
- 机制：双轴拆分——指令抽象度（L1–L4）× 控制层级（高层：双视角+离散导航+能量预算；原生层：五种仿真机器人的关节/夹爪/传感器接口），把「没听懂目标」和「手脚不行」分开计分。
- 动作：**借设计**。这正是 AgentScape Bench 第二布局该抄的结构：抽象度分级 + 能量/步数预算 + 独立变体防背题；45.8% vs 88.1% 的差距说明「一切可交互」的可验证执行仍是真瓶颈，你的确定性重放+负例路线方向没错。

## 7. DualWM：一个扩散网络同时做规划与视频世界模型（arXiv:2612.29191，cs.RO）
- 一手：https://arxiv.org/abs/2612.29191
- 数字（作者口径）：DROID 留出集规划运动误差 2.6 cm（最强特征空间世界模型 4.3 cm），仿真与真机闭环到达率均更高。
- 机制：视频扩散第一步去噪时顺带预测 DINOv2 特征——规划时只跑这一步、拿特征比目标图（免几十步采样比几千候选）；生成时把预测特征喂回后续步，腕部相机视频反而比纯视频训练更好。
- 动作：**看范式**。对 AgentScape 的启示是「便宜的特征预测做规划、贵的生成做呈现」分层；机器人本体离你远，不用装，记住这个分工即可。

## 8. MCU 上在机蒸馏：DINOv3 教 98k 参数学生（arXiv:2612.28663）
- 一手：https://arxiv.org/abs/2612.28663
- 数字（作者口径）：GAP9 MCU 上 23.77M 参数 DINOv3 教师 1.07 Hz 打伪标签、98k 参数 CNN 学生 140.6 Hz；PencilNet 联合准确率 46.21%→57.85%（+11.64 个百分点，接近真值微调 58.14%），在机成本 29.8 分钟 / 148.27 J。
- 机制：教师 INT8 量化（per-token scaling，与 FP32 余弦相似度 97%）后与学生同驻一颗百毫瓦级 MCU，域偏移时现场蒸馏而非回云重训。
- 动作：**tiny ML 线收藏**。这是你喜欢的「小模型可个人训练」在硬件极限端的样子：教师慢但准、学生快但笨、蒸馏在设备上闭环——和 Mood Recognition 的思路同构，尺度差了三个数量级。

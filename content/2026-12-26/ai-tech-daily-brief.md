# AI 技术每日简报 · 2026-12-26

## 邮件晨检

扫过去约 24 小时共 7 封，过滤 3 封（Substack、Discord 提及、BestBlogs 周刊），剩下 4 封同属 2 件事需知晓：① AgentScape npm 三包 1.2.0 已于 12-25 21:44–21:47 北京时间经 GitHub Actions 发布（agentscape3d / -engine / -studio），比 12-24 的 1.1.0 又进一版——latest 是否已切到 1.2.0、@beta 标签如何处理仍待你定，我未擅改；② Ashampoo 12-25 19:26 又来一封 Welcome 邮件，是昨日已提醒的账号激活后续，是否你本人注册仍未确认，若非本人手动打开官网查、不要点邮件链接。无账号安全异常、到期或账单事项。

圣诞批次偏薄，Modal 本身扫过无新卡/调价/新功能（12-23 RBAC/Audit Logs 全计划昨日已提），GPU/Modal 类本期空缺；3D/视频类超配额 1 条，因 H3 稀疏注意力实测与你的栈直接相关、挤掉的是弱相关的 Agent 工具条目。

## 1. H3 稀疏注意力实测：493s→62s 里，节点只占一半（工程类）

- 一手：[ComfyUI 官方 H3 文档（Model Sparse Attention）](https://docs.comfy.org/tutorials/video/minimax/minimax-h3)；社区实测仓库 grawwww-studio/comfyui-minimax-h3-sparse-attention（12-24 建仓，未直接读到原页，数字经二手转述核对：[alfw.ai](https://alfw.ai/article/h3-sparse-8x-step-cut-not-node/)，标「二手，未核一手」）
- 数字（作者口径，RTX 4090、1344×768、5.9 秒带声图生视频、4 场景中位数）：20 步稠密 493s；只加稀疏节点 179s（约 2.8×）；只加 LightX2V 4 步 LoRA 124s；两者叠加 62s。复测后中位数 63s。
- 机制：ComfyUI 内置 Model Sparse Attention（实验性）用 sol-attn 只算一部分 query-key 块，文本/音频/参考行保持精确；序列太短（默认 min_tokens 12288 以下）几乎不生效，且只在有编译 kernel 的 NVIDIA 卡上真跑。
- 动作：等/借。你的 Pika 6 步固定重噪声日程不是通用 4 步 LoRA，不能照搬叠加；但「稀疏节点单独约 2.8×、且在 20 步基线更干净」值得下次镜像升级时在 PRO 6000 上同题 A/B（先确认 sol_attn 在 sm120 上真启用、不是静默回落稠密），成本一次短片段对照。

## 2. Uni-Merge Qwen3.5-0.8B 16 合 1：1.75GB 小模型靠合并补齐（事件类）

- 一手：[inclusionAI/Uni-Merge-Qwen3.5-0.8B-General-10in1](https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.5-0.8B-General-10in1)（同族 DomainMix-16in1 12-25 发布）、[arXiv:2612.38977](https://arxiv.org/abs/2612.38977)
- 数字（作者口径）：16 个 Apache-2.0 专家（10 通用 + 6 垂直，LLM+MLLM）合成为单个 1.75GB BF16 检查点，零再训练、零推理开销；MMLU 3.9→52.8、GSM8K 0.0→49.0、ARC-Challenge 43.4→66.3。注意基座分低有一部分是因为默认 thinking 协议下不闭合 `</think>`，合并恢复了终止——增益里有协议修复成分。
- 机制：ModuleFit/CalibFlow 分层 FP64 激活拟合，不是简单权重平均：逐模块拟合专家激活再合成。
- 动作：测（便宜）。tiny ML 线可直接下 1.75GB 本地跑中文小任务对照；Q4_K_M 社区 GGUF 同 top-1 只有 87.4%（第三方实测，低于其 95% 线），要量化用 Q8_0（98.4%）。

## 3. MacroFit：MXFP4 每行一个宏因子，epilogue 里一次缩放（工程类）

- 一手：[arXiv:2612.40738](https://arxiv.org/abs/2612.40738v1)（12-24 提交）
- 数字（作者口径）：Qwen3-8B / Gemma-4-12B / Qwen3.5-35B-A3B 上 WikiText-2 困惑度与六任务均分都优于 MBS；vLLM + AMD MI355X 服务 Qwen3-8B，吞吐只比 MXFP4 RTN 低 0.44%。
- 机制：MXFP4 的 E8M0 块缩放只能取 2 的幂；MacroFit 每输出行共享一个宏因子，用校准激活的稠密 Hessian 离线选因子、最小化点积输出误差，推理时标准 MXFP4 块不变、GEMM epilogue 里对整行结果缩放一次。
- 动作：借。直接对你的 T4 epilogue 线：每行一个因子 = epilogue 一次乘法，不动主循环；但 T4 是 INT8 路线、MXFP4 是 Blackwell/AMD 格式，先记机制，等你定 epilogue plugin A/B 时再评估移植成本。

## 4. VECD-MoE：量化自投机解码的接受率，运行时在线补偿（工程类）

- 一手：[arXiv:2612.40254](https://arxiv.org/abs/2612.40254v1)（12-24 提交）
- 数字（作者口径，Granite-3.1-3B-A800M）：共享 target KV 后，接受率缺口约 90% 来自专家数值误差而非路由不一致；VECD-MoE 把 draft-target KL 砍 48%–50%，4-bit 超均匀 5-bit、3-bit 超均匀 4-bit；融合 Triton verify kernel 一次权重加载同时出 BF16 输出与精确量化残差，0.987× 标准 BF16 延迟。
- 机制：用已验证的 target 观测，在每个专家的路由锥内维护临时双线性低秩补偿器（零永久额外比特），加等预算动态精度分配；无校准。
- 动作：等。接你昨天的投机解码课：这是「草稿模型量化后接受率掉」这一环的解法；无现成 vLLM/SGLang 实现，先记学习线，不装。

## 5. SplatWorlds：3DGS 世界模型批量造机器人训练环境（工程类）

- 一手：[arXiv:2612.40948](https://arxiv.org/abs/2612.40948v1)（12-24 提交，AAAI 2027 接收，作者口径）
- 数字：单张 H20 离线重组 3.2 秒/样本，边际速度号称 Cosmos 3 的 2076.8×；SplatWorlds-1K 共 1116 个操作环境；π0.5 在其数据上平均成功率 82.7%（最佳 RoboSplat 设置 72.4%）。
- 机制：把静态环境与机器人/物体分离：3DGS 生成多样场景，Isaac Sim 只采一次物理交互种子，再离线把种子重组进多个新环境渲染合成——贵的部分只算一次。
- 动作：借结构。AgentScape 的「同一状态、换环境验证」可借这个分离法：交互种子与场景解耦、批量换皮回归；无机器人硬件，不下载数据集。

## 6. From Parts to Sim：生成能直接进仿真的可动 3D 资产（工程类）

- 一手：[arXiv:2612.39800](https://arxiv.org/abs/2612.39800v1)（12-23 提交，ICLR 2027）
- 数字（作者口径）：约 43 万 part-aware 几何 + 3 万 sim-ready 资产异构共训；生成资产在作者对照中加载成功率 100%、关节类型准确率 0.92；仅用生成资产轨迹微调的 VLA 策略能迁移真机（原策略三任务全失败）。
- 机制：自底向上自回归：先生成细粒度几何部件，再聚合为刚性运动链（link），最后预测关节类型/轴/限位与阻尼、刚度等物理参数，一条序列出 USD/URDF。
- 动作：借。正是 AgentScape「部件→关节→能力→物理→验证」链的生成端对照：它把 link 作为几何与关节之间的中间层显式建模，值得对照你的 PartCollider/OBB 设计；无权重发布消息前不装。

## 7. Phai-E1：4B 端侧机器人规划模型开源（事件类）

- 一手：[范式智能官方更新页](https://motus.phanthy.com/en/updates/phai-e1)（12-25 发布，权重 PhaiModelLab/Phai-E1，HF/魔搭）
- 数字（厂商口径，未独立复现）：Qwen3.5-4B 后训练、10 万+ 真机/仿真轨迹；BF16 两分片约 9.1GB，Apache-2.0（受基座许可约束）；Pi0.5 不微调、加 Phai-E1 做规划层，LIBERO-Pro 平均成功率 0.53→0.75。
- 机制：规划与控制分离——模型只拆任务、发结构化 tool call 给 VLA/技能库/运动规划器（经 MCP 总线），执行失败再重规划；不直接驱动电机。
- 动作：忽略安装、记架构。无机器人硬件用不上权重；但「小规划器 + MCP 技能总线 + 失败重规划」与 AgentScape 的能力调用层同构，借分层即可，别为它引入 PhanthyMotus 全家桶。

## 扫过未选

- MiniMax-H3-Pruned-AmaFloat（12-25，27.9GB vs 40.2GB）：与 12-25 HF 日报 AmaFloat 同族、角度重叠，留 HF 线；ComfyUI v0.50.0 12-24 已报不重复。
- eTorch-QNN（arXiv:2612.40642，高通 NPU 低比特部署）、DuetQ（2612.41241）、PlateauTree（2612.40521，昇腾投机解码）：机制好但硬件不在你的栈，让位。
- Dify v1.21.1（12-25，MCP agent 权限分域）：与栈弱相关，被 3D/视频超配额挤掉。

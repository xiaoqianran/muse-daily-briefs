# AI 技术每日简报 · 2026-12-22

**邮件晨检**：扫过去约 24 小时 Gmail 共 7 封，过滤 5 封（Womp、Spitfire Audio、MuseHub、Google Tips 营销 + 1 条 Discord 提及通知），剩 2 封同属 1 件事需你确认：Meta 报告 12-21 20:03 有新设备登录你的 Meta 账户（Muse、Android，位置显示 Xiaolingwei, China 附近），另有一封同时间的登录验证码邮件（内容不引用）。若是你本人昨晚在安卓端登录 Muse，无需动作；若不是，别点邮件里的链接，手动打开 Meta 官网查登录会话并改密。

## 1. DragAV：给 MiniMax H3 加轨迹拖拽控制，画面和立体声同源（12-21 发布，社区/学术项目）
- 链接：https://huggingface.co/guangzhaoli/DragAV （权重卡）；数据集 https://huggingface.co/datasets/guangzhaoli/DragAV-500K
- 数字：输入首帧+caption+点轨迹，输出 124 帧、704×384、24fps + 32kHz 立体声（作者口径）；官方建议 BF16、≥80GB 显存；公开数据导出 497,530 条 clip，其中真实仅 42,255 条、生成 455,275 条（数据集卡自述，与论文宣称的 200K 真实/300K 生成不符，卡片已明说）。
- 机制：同一组轨迹喂两条路——motion memory 把同向运动的点分组引导视频流，kinematics tokens 以 40Hz 时钟把运动变化喂给音频流，共享 transformer 同时去噪两流、分别解码。所以声音的时机（撞击、摩擦）由你拖的路径决定，不是事后配的。
- 判断/动作：对短剧是「手拖演员走位+音效自动对齐」的雏形，但两个硬伤要先知道：①发布的 checkpoint 训练时用的旧划分里，DragAV-Bench 1000 条中 990 条在训练集，作者明说其 bench 分数不是独立留出测量，别拿分数当效果证据；②它挂在完整 H3 FL2VA 分区上、要 80GB 级显存，你的 Pika INT8 路径套不上。动作：等/看项目页带声音样例，不装；真要试只能上 RTX-PRO-6000 BF16 全量，成本不低。

## 2. CoDeR Artist 权重上架 HF：代码规划 + H3 渲染的世界模型（12-21 上架，论文为 9 月 arXiv:2609.26458）
- 链接：https://huggingface.co/fangzx/CoDeR
- 数字：权重 16.3GB（4 个 safetensors 分片，作者口径）；内容是微调过的 ControlNet-Union 深度/可见性条件分支 + H3 backbone LoRA，直接叠在 MiniMaxAI/MiniMax-H3 上、无需另下 ControlNet；许可证标为 other，下载/点赞均为 0（上架时点）。
- 机制：CoDeR 的分工是「Code Plans, Diffusion Renders」——先用代码做开放式世界规划（布局、深度、可见性），再让 H3 扩散模型按深度/可见性条件渲染画面。规划是显式可查的代码，渲染才交给生成模型。
- 判断/动作：这正是 AgentScape「AI 操作真实状态且可证明」在生成侧的对照组：状态在代码里、画面只是渲染。动作：借思路不借权重——许可证不清、零社区验证，先看项目页的规划代码长什么样，判断它的深度/可见性条件能否反哺你的 geometry/part 证据链；不下载试跑。

## 3. World Labs Martel：单图直出可编辑 3D 世界（12-21 官方研究发布）
- 链接：https://worldlabs.ai/blog/martel
- 数字：单图生成 10 米见方区块约 1 分钟（厂商口径）；几何与外观模型均为 14B 参数 diffusion transformer，由 Atlas 权重微调；无价格、无 API、无第三方评测，官方明说 research exploration。
- 机制：不走「生成多视角再拼 3D」，也不走「3D as code」，而是先在体素网格上生成粗布局、再逐块细化（邻块联合精修防接缝），最后在几何上生成外观，输出二选一：高斯泼溅（光照烘焙）或带 PBR 材质的三角网格（可重打光、进标准 3D 工具编辑）。俯视地图可当布局输入，改图只重建受影响区块；对象可复制/移动/旋转/缩放。
- 判断/动作：对 AgentScape 是最直接的竞品信号——它把「一切可交互」的前提（显式、可编辑、持久的 3D 状态）做成了生成目标，且明确把 code 路线列为第三条路对照。动作：等，不接；但把它的 layout→block→appearance 三段和「改地图只重建局部」记进竞品雷达，下周雷达跟进有无 API/权重消息。

## 4. InstantGS：3D 高斯泼溅训练压到 1 秒内（arXiv:2612.29510，12-17 提交、12-21 宣布批次）
- 链接：https://arxivb.org/abs/2612.29510 （arXiv 镜像页，原文 arXiv:2612.29510）
- 数字：单张 RTX 5090 上三基准平均训练 0.31–0.60 秒，原版 3DGS 为 508–885 秒，作者口径 960–2900×、对 LiteGS 49–66×，渲染质量相当；代码 Apache-2.0（二手报道，未核仓库）。注意只在 Blackwell（5090）上测过，极速档在复杂几何上 LPIPS 有可测退化。
- 机制：不用预训练重建模型，靠两件事——evidence-guided density control 用训练中已积累的统计量选择性生成/剪枝高斯，不额外渲染收集信息；系统层减同步、减显存流量、多视角光栅化加大 batch 减少迭代数。
- 判断/动作：若成立，AgentScape 里「拍几张照片→秒级得到可走动场景」的重建环节就不再是瓶颈，瓶颈回到语义/交互层。动作：等代码核实后可在 PC2 4060 上小试（注意 5090 数字不能外推到 4060，先看它对显存层级的要求）；不急着进管线。

## 5. Claude Opus 5.6 / Sonnet 5.6 发布，同价、带预训练研究拦截（12-21 Anthropic 官方）
- 链接：https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6
- 数字：API 价不变，Opus 5.6 $4/$20 每百万 token、Sonnet 5.6 $2/$10，1M 上下文（官方口径）；FrontierCode 2.0 Main Opus 57.6%、Sonnet 52.1%（Anthropic 自报表）；Sonnet 5.6 成免费版默认；合格付费计划 12-21 至 1-3 用量上限最高 2×；Opus Fast mode 最高 2.5× 速度、$8/$40，先上 Google Cloud。
- 机制：能力侧主打长程编码、视觉与空间技能（衍生出 Claude 3D Builds 这类可生成/精修 3D 模型的 artifact）；治理侧是重点——生物、网络安全、密码学、以及「LLM 预训练」这一窄片（数据/tokenizer/架构/优化器/scaling）的请求会被分类器拦截或改道到上一代模型，官方承认上线初期保守、会误伤正常工作。这正是 12-18 预告、昨日简报报过的那条政策正式落地。
- 判断/动作：你若用 Claude 系做 AgentScape 编码或学习，默认模型已悄悄换代、假期额度翻倍可薅；但涉及预训练/架构研究的问题可能被改道，回答质量变化先怀疑是它。动作：无需迁移动作；3D Builds 值得瞄一眼它生成 3D 的表示方式，和 Martel 的 voxel 路线对照。

## 6. Modal Model APIs 上新 DeepSeek V4.1 Flash 1214 三档（价格页 12-14→12-21 间检出变更，二手监测+官方价格页核对）
- 链接：https://modal.com/library/deepseek/deepseek-v4-1-flash-1214 ；Fast 档 https://modal.com/library/deepseek/deepseek-v4-1-flash-1214-fast
- 数字：标准档 $0.25 输入 / $0.005 缓存输入 / $1.00 输出（每百万 token，Modal 官方页）；Fast 档 $0.50/$0.01/$2.00，官方称约 4× 输出速度、首 token 时间减半；同批还有 EU 档与 MiniMax M4 入目录。GPU 侧本期无新卡/调价信号（12-21 价格页快照：L40S $1.99/h、RTX PRO 6000 $3.39/h、B300 $8.99/h，与此前一致）。
- 机制：不是新功能，是 Modal 把「按 token 卖托管推理」目录扩到你已在用的两个模型上：OpenAI 兼容端点、无 GPU 要管、按 token 计费，和你自部署 vLLM/SGLang 是同一模型的两种买法。
- 判断/动作：给你一个现成的成本锚：1214 标准档一个「30M 输入/200K 输出」的后台 agent 任务官方估 $0.72。动作：不用接；只在你算自部署 vs 托管账时拿这个价当对照，别为它改现有管线。

## 7. ResetBot：不用动作参考、靠 agent 合成「带力重置」学人形全身技能（arXiv:2612.31359，12-18 提交、12-21 宣布批次，CMU）
- 链接：https://arxivtldr.org/abs/2612.31359 （摘要镜像，原文 arXiv:2612.31359）；项目页 https://www.yifanl.com/ResetBot/
- 数字：仿真 5 任务训练成功率均 >97%（作者口径，单 seed）；放箱子任务 63 亿 transitions 时 97.8%，动作引导 RL 基线仅 4.9%；真机 Unitree G1 地面搬箱上桌 17/26（65.4%），且位姿仍靠外部动捕。
- 机制：不采动作捕捉参考，而是让 coding agent 生成并验证大量「任务中途状态」作为 RL 起点，关键是 forceful reset——重置时连执行器目标和低层控制器历史一起恢复，机器人接手时手里已经有抓握力/负载，而不是从无力状态重学。五任务共用一个奖励、冻结的 50Hz 行为基础模型上训。
- 判断/动作：与你无关硬件，但机制可借：AgentScape 的验证回路同样怕「从干净状态测」——把中间状态（已抓握、已半开、已倾斜）做成可生成、可验证的测试起点，正是它比基线高 90 个百分点的来源。动作：借思路进 Bench 负例设计，不装任何东西。

## 8. Basalt kernel PR：int8 MMA 单次覆盖 16 列投机验证窗口（12-21 GitHub PR，社区项目，未合并）
- 链接：https://github.com/jesdga95/basalt/pull/3866
- 数字：把 mmvq 的 int8 tensor-core 路径从 8 列扩到 16 列（NT=2）并覆盖 IQ3_S/IQ3_XXS/Q4_K/Q5_K 四种 GGUF 量化格式；PR 自报实测 Q4_K 34.93→7.57ms（513 GB/s）、Q5_K 52.99→8.53ms，IQ3_S/IQ3_XXS 与旧路径逐位一致（作者口径，未独立复现）。
- 机制：投机解码验证窗口是 16 token，旧路径要分两次 8 列 launch、权重矩阵读两遍；单次 16 列把权重带宽读数减半，再把 tensor-core 路径推广到混合量化包。
- 判断/动作：这是你 T4「任意 M≈600」问题的另一端样本——小 M 段的胜负在权重读几遍、不在 FLOPs。动作：看 PR 的 NT=2 组织方式即可，不合并不试跑；等它合并且有独立复现再评估对本地推理的价值。

---
本期扫过未选：INTELLECT-4（12-20 已报，12-21 为二手转述高峰，不重复）；NVIDIA AnyFlow 2.0（论文 12-03 旧文，12-21 只是 ComfyUI 工作流传播，归 ComfyUI 简报线）；EnactPhys arXiv:2612.29952（Wan2.2 物理参数控制，PhysDelta 四指标领先 15.0%–37.7%，与你 H3 管线距离较远，让位）；ParaTTT（12-18 发布、论文 10 月，已过窗口）。

# 每日新 AI 产品 · 2026-12-29

扫描范围（北京时间 2026-12-29 14:10，对应 Product Hunt 美西 12-28 周一榜）：Product Hunt featured 11 个（全榜中位 135 票，hunted.space 12-29 06:10 UTC 快照，票数仍在涨）；There's An AI For That just-released 流抽查，过滤版本更新/Ad 后无可核实 Saves 增速的新品入选；Uneed 12-28 抽查 14 条，最高 Bold Pilot 46 票为 SEO 自动化（淘汰类），余多为低票/套壳/SEO，LaunchLint（AI 建站安全预检）无票数证据只记观察；ai-bot.cn 当日新收录以 Hypa（今日 AI 技术简报已报）、SciDraw 架构图（无热度字段）为主，无入选；Future Tools 12-22–28 校准为大厂模型/功能线，已在其他简报覆盖。入选 6 个：3 个达中位以上，3 个低于中位但与你的栈强相关、破格入选并注明。与今日其他简报（AI 技术、HF、GitHub、Skills、提示词）无重复。

## 1. AI Engineering from Scratch — 542 节免费课，装成 agent skill 当家教

- 产品+来源：https://aiengineeringfromscratch.com/ （GitHub：rohitg00/ai-engineering-from-scratch），Product Hunt 12-28 榜 #1。
- 关键数字：PH 237 票/20 评论（hunted.space 12-29 快照），当日最高；GitHub 约 8.1 万 stars（第三方 12-28 核，仓库 2026-03 建，今天新的是 PH 登顶和 12-26 的课程更新，不是新仓）。
- 做什么/机制：20 个阶段 542 节，从线性代数、反向传播、tokenizer、attention 一路手写到 RAG、MCP、agent runtime 和生产部署；每节先手写小版本（Build It）再看框架怎么做（Use It），代码 Python/TypeScript/Rust/Julia/Go 都有。最特别的是能装成 agent skill（`npx skills add rohitg00/ai-engineering-from-scratch`），让 Claude Code/Codex 先给你做定级测验再在终端里逐节教。与 CS336、Treasure-Questions 的区别：它不深挖单点，是把「手写一遍」做成可被 agent 驱动的完整地图；缺点是 AI 辅助写作偏啰嗦，HN 5 月帖子批评过，数字和结论要回一手核。
- 定价/开源：全免费、无注册，MIT 开源；只有你自己的模型/API 和算力成本。官网称有简体中文等译本（语言数各源说法 10–30 不一，未逐一核）。
- 与你的关系+动作：**收藏+试用**。正对你的学习线（LLM 架构、CS336、数学起步）：不用从头刷 542 节（全程约 332 小时量级），挑 agent engineering / MCP / 推理那几个阶段装成 skill 让 agent 带你手写，正好补「看别人/自己想」里自己想那一半。门槛：先试一节定级+一节手写，觉得啰嗦就只当目录查。

## 2. World Model for Agentic Commerce（Gordon）— 上线前先让假 agent 把你的结账刷一遍

- 产品+来源：https://withgordon.ai/models ，Product Hunt 12-28 榜 #3。
- 关键数字：PH 184 票/24 评论（hunted.space 12-29 快照）；风险模型自报用 5,200 万笔生产交易训练（厂商口径，未独立核）；团队另发了 Agentic Commerce Bench，归纳 20 类 agent 欺诈。
- 做什么/机制：商家开放 agent 结账前，Gordon 用模拟 agent 流量把商店刷一遍，覆盖 x402/ACP/AP2/UCP/A2A 等协议、卡和稳定币两条支付轨、不同 KYA（Know Your Agent）身份商和钱包支出策略；风险模型在钱动之前给每笔交易打分，报告指出暴露点：结账后改价、隐藏费用、被投毒的商品页、仿冒支付站。它查的核心不是传统盗刷，而是 agent 超支、偏离用户原意、被结账页诱导——这是传统风控（等拒付）看不见的新类别。
- 定价/开源：PH 页标 $0、官网有预览可试；完整企业部署为定制量价、需约谈，未公开价目。闭源（guard 分类器据报道在 HF 开放，未核）。
- 与你的关系+动作：**收藏观察**。你没有电商结账面，用不上产品本身；但「上线前用模拟 agent 做压力测试、拿意图对账」这套思路和 AgentScape 的「AI 操作正确且能证明」是同构的——验证要在真实流量之前、且查意图偏离不只查结果。门槛：只看它的 Bench 分类法借概念，不约谈、不接。

## 3. Claude Cross-Project Messaging — 你的几个 Claude 项目能互相发消息了

- 产品+来源：https://www.producthunt.com/products/claude （功能在 claude.ai 的 Projects 里），Product Hunt 12-28 榜 #5；功能本身 12-22 上线 beta。
- 关键数字：PH 169 票/7 评论（hunted.space 12-29 快照）。
- 做什么/机制：在一个项目里让 Claude 给另一个项目传决定、提问或交活，回复回到发起的对话；首次通信弹权限卡（Allow once / Always allow / Deny），之后按项目对放行，单个项目可在设置里关掉收发。消息走新版 Projects 的 coordinator 线程，云端线程关了笔记本也继续跑。限制要看清：只能在你自己的项目之间、不能合并项目、线程不能跨项目搬；Team/Enterprise 还没有，免费版没有。
- 定价/开源：Pro $20/月（年付 $17/月）、Max $100 起、Ultra $200（12-28 核的公开价）；消息本身不另收费，但吃计划用量，触发对方干活的用量也算你的。闭源 beta，Anthropic 明说可能改。
- 与你的关系+动作：**试用（如果你有 Pro 以上且 Projects 已开通）**。你多线并行（AgentScape、Modal、简报、学习），跨项目传决定正是你现在靠自己复制粘贴的那一步；但先用 Allow once，别一上来 Always allow——两个项目各有记忆和文件，共享内容会留在两边。门槛：Projects 还在灰度+waitlist，没入口就等，不为它升级计划。

## 4. Lanes by Polylane — 给每个生产指标派一个常驻 agent 盯着（破格：低于中位）

- 产品+来源：https://polylane.com/pricing ，Product Hunt 12-28 榜 #8。
- 关键数字：PH 107 票/3 评论（hunted.space 12-29 快照），低于当日中位 135，靠与开发者工具栈强相关破格；创始人 Boris Tane 做过 Baselime、带过 Cloudflare 可观测性。
- 做什么/机制：一个 lane = 一个 agent 长期负责一个结果（结账延迟、云成本、CI 时长），连你的云、日志/指标/trace 和 GitHub，自己学基线、发现漂移就调查、带证据开 issue、是代码问题就开修复 PR。与「告警来了再叫 agent」的 on-call 工具区别在常驻负责制：不是等阈值触发，是持续对某个指标负责。短板也明确：credit 只公布倍数不公布绝对量，一次调查到底花多少算不清。
- 定价/开源：Free 永久免费（1 席、1 个云账号、2 条 lane、无限仓库/集成）；Starter $80/月（年付 $64）、Team $200/月起（12-21 核的官网价，另有源称 Starter 已下架、与官网现价冲突，下单前以官网为准）。闭源。
- 与你的关系+动作：**收藏**。你现在没有长期生产服务要盯（Modal 是按需起停），用不上；但 lane 这种「agent 对结果负责+证据链开 PR」的形态，值得记进 AgentScape 的能力设计参考。门槛：等你有常驻服务（如简报站、AgentScape 演示站）再用 Free 档试一条 lane。

## 5. NotClass — 不给答案的白板 AI 老师，$150/月（破格：低于中位）

- 产品+来源：https://notclass.com ，Product Hunt 12-28 榜 #9。
- 关键数字：PH 103 票/12 评论（hunted.space 12-29 快照），低于中位 135，靠学习线强相关破格；作者自称教过 10 万+学生、OECD Education 2040 成员（厂商口径）。
- 做什么/机制：共享白板上你说/写你的推理，它在旁边画可交互的图、把你的想法演出来让你看它在哪一步断掉，然后给一个能拉动的模型和一个问题，而不是下一段文字；内部把你的掌握情况建成概念图谱，分清已懂和未懂。刻意不给答案、不用 streak/XP 游戏化。与聊天式家教的根本区别是交互面：推理过程画在同一块板上被检验，而不是读一段解释。
- 定价/开源：免费试、无需绑卡；自学档 $150/月（付 6 个月 $100/月），大学邮箱 $100/月，人类教练档 $400/月未上线；付款 7 天内可邮件退款。闭源，英文优先。
- 与你的关系+动作：**只试免费档，不付费**。这正是你定的学习法（小步视觉、复述回讲、不给现成答案）的产品化版本，值得亲手验它画得对不对、问得准不准；但 $150/月是 ChatGPT Plus 的 7.5 倍，你已有 Muse 按这套方法教你。门槛：免费试一节数学/ML 概念，画错或只会追问不纠错就弃。

## 6. visiongrep — 给 agent 的图片 grep，本地 CLIP 检索（破格：低于中位）

- 产品+来源：https://github.com/udayj/visiongrep ，Product Hunt 12-28 榜 #10。
- 关键数字：PH 96 票/16 评论（hunted.space 12-29 快照），低于中位 135，靠开源+与素材库强相关破格；模型约 375MB 一次下载。
- 做什么/机制：Rust 单二进制，本地跑量化 CLIP（ONNX Runtime，INT8 视觉塔），用文字描述、参考图或两者混合搜文件夹里的图片，返回排序后的路径；`--contact-sheet` 把最多 36 个候选拼成带编号的 PNG，让多模态 agent 一眼看完再按编号选，省掉逐张开图烧 token。带现成 SKILL.md 给 Claude Code/Codex，支持 --json 和常驻 stdio 模式保模型热着。它只找和排序，不打标、不移动、不调 LLM——编排留给调用方，这是它比相册类工具干净的地方。限制：预编译只有 Apple Silicon 和 Linux（glibc 2.39+），Windows 要自己 cargo build。
- 定价/开源：免费，MIT 开源；无 API key、无上传、离线可用。
- 与你的关系+动作：**试用**。正对 daily-assets/短剧素材的痛点：agent 要找某张角色图/场景图时不用逐张打开。在 PC2 的 Linux 侧或 VM 上先拿一个素材文件夹试 contact sheet 模式。门槛：Windows 无预编译包，先在 Linux 侧验证检索质量，准了再考虑自己编译 Windows 版。

## 扫过未选

- Conjuro（PH #2，196 票）：客户通话转任务转发票、按活跃项目 $8 计费，与你的栈弱相关。
- AIWriteBook（PH #4，183 票/120 评论）：按你的声音写书，评论热但消费写作向，不入选。
- ZigZag（135 票，机器刺绣）、Willow Notetaker for iOS（111 票）、Grind（93 票，macOS 节拍管理）：与栈弱相关或平台不合。
- Uneed 的 LaunchLint：扫 AI 建站的公开面（暴露密钥、安全头、source map），确定性规则不用 LLM，完整报告 $19 一次性——思路对，但单源无票数证据，按规则只记观察；Bold Pilot 46 票为 SEO 淘汰类。
- ai-bot.cn 的 SciDraw 架构图：中文描述生成论文结构图、可导出可编辑 SVG/PPTX，免费档注册 10 积分+每日 5 积分（约每天 1 张），Standard $20/月（年付 $10/月）；无热度字段且付费收录需甄别，未入选，写论文配图时可作备选。

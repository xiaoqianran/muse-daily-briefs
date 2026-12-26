# 每日新 AI 产品 · 2026-12-26

扫描范围（2026-12-26 14:10 CST）：Product Hunt 美西 12-25 榜 15 个 featured，前十票数 188→87，中位约 89 票（HuntMonitor 12-25 19:15 PT 快照）；There's An AI For That just-released 近 7 天流抽查约 40 条，多为版本更新/Ad/SEO 套壳，过滤后无入选；Uneed 12-25 上架抽查 14 条，票数多为 1–7，IteraCompute 属 API 中转直接淘汰，无入选；ai-bot.cn 无 12-25 当日新品（最新为 IQuest-Q1 实测，模型是 9 月底开源的旧闻）；Future Tools 校准无当日命中。入选 7 个，全部来自 PH，且已与今日 AI 技术/HF/GitHub/Skills 等简报及近 30 天本线日志去重。先说清口径：圣诞榜新品少，入选里多个是 12-16 至 12-23 发布、12-25 才上 PH 的产品，下面逐个标了真实发布日，不冒充当日首发。

## 1. Pushary for Partners — agent 要人拍板时，把确认推到手机上
- 链接与来源：https://pushary.com/about ｜ PH #1
- 关键数字：188 票 / 39 评论（HuntMonitor 12-25 19:15 PT 快照），当日最高。
- 做什么、机制、差异：它站在 agent 和真实世界之间。先写规则：读文件直接放行，删除/花钱/发消息/上线要问人。规则判不了的，推到手机锁屏，一 tap 批准或拒绝，agent 原地等。超时可设继续等、拒绝、转交他人或放行。每条决定进 append-only 审计日志，数据库层禁止改。同一套策略覆盖 Claude Code、Codex、Gemini CLI、Cursor 和 MCP agent。跟普通「通知插件」差在两点：一是本地 hook 先判规则，allow 不联网；二是这次 PH 主推的 Partners 版把审批嵌进你自己的产品，你的用户不用注册 Pushary 就能在手机上批。`authorize()` 判规则，`decisions.ask()` 问真人，两个函数。
- 定价：个人 Agent $9.99/月（单 agent、5K 通知/月），Agent Pro $19.99/月（不限通知、多 agent），Team $59/月；Partners 版 $99/月起（5K 终端用户、25K 次审批请求/月，超量 $3.50/千次）。3 天免费试用。非开源。注意 Mac 刘海 app 是 macOS only，Windows 上审批主要靠手机/Slack/web。
- 与你的栈 + 动作：**收藏，暂不装。** 你现在 Codex/CC Switch 长跑任务多，痛点是真的，但你已有 Muse 审批卡这层。门槛：等你要在 AgentScape 或自己的产品里给终端用户做「agent 执行前确认」时，再拿 Partners 版对照自研；个人版 $9.99 买的是手机推送，不值当单独付。

## 2. Bun 1.5 — TypeScript 直接编译成原生可执行文件
- 链接与来源：https://bun.com/docs ｜ PH #2（非 AI 产品，开发者工具，破例入选的理由在下面）
- 关键数字：181 票 / 8 评论（同上快照）。1.5 本身是 12-18 发布的，12-25 上 PH。
- 做什么、机制、差异：新增 `bun compile`，实验性 AOT 编译：把 TS/JS 项目连 npm 包一起编成原生机器码可执行文件，不带 JIT。编译前先跑 `bun check` 做类型检查，有类型错误直接不出产物；类型信息还被用来给对象定固定内存布局。`--trim` 剥掉没用到的 Bun/Node API，官方 hello world 约 19.4MB。Claude Code v2.1.339 已这样出货，Bun 团队自报内存和 CPU 约降 40%、启动快 20%、体积小 22%（厂商口径，Anthropic 是 Bun 母公司，自己测了再信）。1.5 还把 check/lint/fmt 全塞进一个二进制，想替代 tsc+ESLint+Prettier。硬伤写明：不能交叉编译，只能编当前平台；`Bun.serve()` 和 `bun build` 默认切 production，有 breaking change，升级前看迁移说明。
- 定价：免费开源（MIT）。
- 与你的栈 + 动作：**收藏。** AgentScape 是 TS 栈，将来要分发 CLI 或本地工具，`bun compile` 是把「装 Node 再装依赖」压成一个 exe 的现成路线，和你 npm 三包分发是两条互补的路。门槛：先在 PC2 拿一个小工具试编 Windows exe，量体积和启动，别直接动 AgentScape 主仓的工具链；`bun check` 切 TS 7.1 且无回滚开关，别在主仓无脑 `bun upgrade`。

## 3. LangChain raven-1 — 专门给 agent 全程轨迹打分的便宜裁判模型
- 链接与来源：https://langchain.dev/blog/raven-1-evaluating-agent-trajectories ｜ PH #5
- 关键数字：115 票 / 2 评论（同上快照）。12-16 发布，免费期到 12-31，只剩 5 天。
- 做什么、机制、差异：它不聊天、不写代码，只读一整条 agent 轨迹（用户消息、模型回复、工具调用、工具结果，含子 agent），回答你预先定的结构化问题：是/否、16 选 1、10 级打分，最多 10 个问题，并返回 evidence spans，能跳回支撑结论的那条消息或工具调用。机制是两段式：70M 参数的过滤模型先把轨迹按 128 token 切块、按问题相关性排序，挑出的块按原序拼进决策模型（Qwen3.6-35B-A3B 微调、砍掉 8/40 层，LangChain 自述）。上限 5M token 一条。LangChain 自家基准（23,767 个问答、6 个内部 agent、中位轨迹 72K token）得分 77.3，Opus 5.5 是 85.3；即约 90% 准确率、成本约 1/450——这是厂商自测，口径要打折。
- 定价：12-31 前在 LangSmith Online Evaluators 和 OpenRouter 免费；之后 $0.00075/请求 + $0.0025/百万输入 token，超过 200K 的部分按 20% 计。按中位 72K token 算，约 $0.93/千条轨迹。不绑 LangSmith 也能在 OpenRouter / Vercel AI Gateway 以 `langchain/raven-1` 调用。非开源，数据在美国处理，自称 ZDR 合规、没用客户轨迹训练。
- 与你的栈 + 动作：**试用（免费期窗口内）。** 这正对 AgentScape「AI 操作正确且能证明」和你各条简报 agent 的质检：与其抽查，不如每条轨迹都过一遍「有没有循环调失败工具、有没有越权、有没有答非所问」。门槛：只拿脱敏的旧轨迹在 OpenRouter 上试 20 条，人工核对 evidence span 指得对不对；指不准就不用，别把会话原文整包外发。

## 4. Apps in ElevenCreative — 把重复的创作流程包成一键工具
- 链接与来源：https://elevenlabs.io/blog/elevencreative-apps ｜ PH #6
- 关键数字：106 票 / 6 评论（同上快照）。12-17 发布，12-25 上 PH。
- 做什么、机制、差异：ElevenCreative 是 ElevenLabs 的创作平台（语音、音乐、音效、图片、视频、配音本地化）。Apps 把一条调好的流程（模型+提示词+参数）封成单任务工具：使用者只填输入框，点运行，每次同步骤复现。可以从几百个现成 App 里挑，也可以口头描述让 Producer agent 给你建一个带品牌套件的。跟它的 Flows 画布差在：Flows 是给搭建者看的节点图，Apps 是给使用者按的按钮，相当于把 workflow 发布成产品。短板也明确：单次运行扣多少 credits 官方没公布，只说走同一 credit 池，成本不可预估。
- 定价：走 ElevenCreative 订阅 credit 池。Free $0（10,000 credits/月，仅图片、每天 3 张、无商用授权）；Starter $6/月（30,000 credits，有商用授权）；Creator $22/月（121,000 credits）；Pro $99/月起。非开源。
- 与你的栈 + 动作：**收藏。** 你的短剧线是 ComfyUI/H3 自建链，ElevenLabs 只可能补配音和对口型（Eleven Lipsync 你已在 12-23 本线看过）。Apps 的价值是「流程产品化」这个形态本身：你 010 工作流将来给别人用，缺的正是这层只露输入框的壳。门槛：不为它单独开订阅；哪天真要用 ElevenLabs 配音，先在 Starter 上实测一个 App 跑一次扣多少 credits 再决定。

## 5. Comilla — 不出声，动嘴唇在 Mac 上打字
- 链接与来源：https://github.com/IgnacioNavarro/comilla ｜ PH #7
- 关键数字：102 票 / 10 评论（同上快照）。v0.4.0 是 12-21 发的。
- 做什么、机制、差异：按 Ctrl+P，对着摄像头默念一句英文，它读唇形把字打到光标处，再按一次停。麦克风全程关着。Apple Vision 找嘴唇，唇读模型用 MLX 在本地跑，约 1GB 英文模型下一次，之后断网可用，不存视频、不存记录、拒绝在密码框里打字。跟语音输入差在输入通道本身：它读的是视觉信号，所以安静场合和隐私场景成立；代价是唇形同音词分不开，作者明说实验性质、整句读错都有可能，没有公布准确率。仅 Apple Silicon + macOS 26.2+，仅英文（西班牙语是源码 beta）。另有社区把同一模型搬到浏览器 WebGPU 的 HF Space，非官方。
- 定价：免费，app 代码 MIT 开源；模型条款单独算，本机构建限研究和私人学习，商用前看模型许可。
- 与你的栈 + 动作：**忽略安装，记住机制。** 你是 Windows 双机，没有能跑它的 Mac。值得记的是「无声输入+全本地」这条路线和它诚实的失败声明。门槛：等出现 Windows/浏览器版且公布词错误率，再评估能不能给短剧配音对口型之类场景借力。

## 6. Vercel Drives（免 Sandbox 直读直写）— agent 的持久文件不用先开沙箱
- 链接与来源：https://vercel.com/changelog/vercel-drives-are-now-accessible-without-a-sandbox ｜ PH #8
- 关键数字：89 票 / 2 评论（同上快照），正好压在当日中位。直读直写是 12-23 上线的；Drives 本体 9 月公测、10-15 GA。
- 做什么、机制、差异：Drive 是挂进 Vercel Sandbox 当目录用的持久存储，沙箱停了文件还在，下一个沙箱挂上接着干。这次更新是：不用启动沙箱，就能用 REST API、JS/Python SDK（`@vercel/drives` 的 `drive.fs`、`vercel-drives`）或 CLI 往 Drive 里放输入文件、取结果、列目录。细节有坑：JS/REST 写入要 flush 才落盘；单文件上限 3.5MiB，一批最多 50 个变更/16MiB；沙箱正以读写方式挂着时直写会吃 409 `drive_busy`；Linux+FUSE 3 可把快照只读挂到本地，Windows/macOS 不行。跟 Modal Volume 对照：Vercel 存储 $0.05/GB-月，Modal 约 $0.09/GiB-月；但 Modal 要显式 commit/reload，Vercel 这边是 revision+flush 模型。
- 定价：Hobby 含 15GB Drive 存储、每月 30GB 读+30GB 写；Pro 按量：存储 $0.05/GB-月、读 $0.0015/GB、写 $0.004/GB（iad1 区价，其他区不同）。非开源。
- 与你的栈 + 动作：**收藏。** 你云端资产库那条线（AI 产出自动存固定地址+可查映射）还没定方案，Drives 是「agent 工作区持久化」的一个现成样本，单写者+快照只读+fork 的规则值得抄。但它绑 Vercel 沙箱生态，你的主力是 Modal+HF Bucket。门槛：不迁移；只在下次设计资产库时把这套 flush/revision/单写者规则拿来对照 HF Bucket 的做法。

## 7. Airgen — 自我改进的 agent 团队，部署在你自己的云里（破格入选）
- 链接与来源：https://airgen.ai/sovereign-ai/ ｜ PH #10
- 关键数字：87 票 / 5 评论（同上快照），略低于当日中位 89，破格理由是机制与你的栈强相关、且同类里少见把「自我改进」做成受控流水线。
- 做什么、机制、差异：给企业在自己的云或机房 Kubernetes 里跑多 agent 团队，Helm chart 安装，可气隙部署。团队的工作范围写成一份 Markdown 的 SOW（工作说明书），平台拿它约束提示词、技能、评测和测试。自我改进不是放任自改：Builder agent 从用户反馈、人工修正、SOW 变更里提出提示词/技能/评测的 diff，过了测试套件和 owner 审批才上线，还带模拟写入的会话回放和自动 canary 回滚。高频的路由/分类决策先用前沿模型跑、记下结果，再蒸馏成约 420M 参数的本地小模型。密钥放在 agent 沙箱外的保险库，REST/TS/Python SDK、A2A、CLI、HTTP MCP 都给了。短板：摊子铺得过大（运行时+图上下文层+数据存储+自动生成 React app+浏览器扩展+SAP 自动化），小团队执行风险高；SOC 2 Type II 还在进行中（目标 2027 Q2）。
- 定价：官网不标价，预约 demo 谈。非开源。
- 与你的栈 + 动作：**只借机制，忽略采购。** 三个可抄点对 AgentScape 直接有用：SOW 当约束源、改进提案走 Git diff+测试+人工批准才上线、高频决策蒸馏成本地小模型。这正是你「可验证」主线的企业版长相。门槛：不联系销售、不试部署；等 AgentScape 要做 agent 自我改进时，先把这三条写进设计再谈工具。

未入选备忘：Hunted Space 3（166 票）是 PH 发布日数据台，与你的栈弱相关；Neutrino-2（146 票）是模型线，12-24 HF 简报已报；HeyMint（87 票）Mac 刘海语音助手、Mac-only 且与 Comilla 同属输入形态二选一；Uneed 当日 PlushCrew 仅 1 票、IteraCompute 为 API 中转淘汰；TAAFT 当日以版本更新和 Ad 为主。

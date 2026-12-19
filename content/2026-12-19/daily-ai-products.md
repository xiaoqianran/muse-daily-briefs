# 每日新 AI 产品 · 2026-12-19

**扫描范围**：Product Hunt 美西 12-18 榜 50 个 featured（GPT-6.3 Astra Challenge 日，量比平日大；前五票数 hunted.space 2026-12-19 14:11 CST 快照，6–10 名 HuntMonitor 美西 12-18 18:15 快照，榜单仍在更新）；There's An AI For That 当日流约 39 条（过滤版本更新/新闻/Ad 后，Block Dreamer、CADCraft 等无 Saves 热度证据，未入选）；Uneed 12-18 上架抽查（InfiniteTalk AI 2 票、Handshakr 7 票，低票未入选）；ai-bot.cn 无 12-19 当日新品（最近为 Teamily AI 实测，付费收录口径、无热度字段）；Future Tools 12-18 校准均为大厂模型/功能（GPT-Live-1.2、Gemini Helium、ChatGPT for Marketing），已在 AI 技术简报线覆盖。入选 7 个，全部 PH 且远超约 86 票中位门槛；与同日其他简报已报内容无重复，30 天内未推过。

## 1. Revolte 2.0 — 常开的「软件工厂」，你只批什么能上线
- **链接/来源**：https://revolte.ai/pricing （PH 第 1）
- **关键数字**：353 票 / 52 评论（hunted.space 2026-12-19 14:11 CST 快照）
- **做什么/机制/差异**：把工单交给 agent 群完成规划、写码、测试、部署全链路，关键节点必须真人批准才 ship；与 Cursor/Claude Code 这类编辑器内 agent 不同，它管的是编辑器之外的 SDLC（CI/CD、IaC、部署、运行时），卖点是「审批门」而非生成速度。2.0 是大版本迭代（1.0 今年 5 月已上过 PH）。
- **定价**：按 repo 计价不按人头；Free $0 永久（≤3 人、35 credits/repo/月、50 sandbox 小时、无需绑卡），Starter $20/repo/月（年付，月付 $25），Growth $199/repo/月（年付）；超额 credits 按量付，云托管另计。闭源。
- **与你栈关系+动作**：**收藏观察**。你已有 PC1/PC2 + cnb 的自有执行链和「改完直接推、你本地测」的流程，Revolte 的审批门模式与你的习惯相反；但它「per-repo 计价 + credits 单一计量」的定价设计值得 AgentScape 商业化时参考。门槛：除非要给 AgentScape 做托管版交付流程，否则不试用。

## 2. Agentcall — 让你的 agent 进会议室开口说话
- **链接/来源**：https://www.agentcall.dev/ （PH 第 2；定价 https://agentcall.dev/pricing ）
- **关键数字**：330 票 / 93 评论（同上快照）
- **做什么/机制/差异**：装一个 MIT 开源 skill，你已有的 agent（Claude Code/Codex/Cursor 等）就能以参会者身份进 Google Meet/Zoom/Teams，听、说（90+ 语言）、发聊天、共享屏幕；与被动记笔记的 bot（Otter 类）和会议 bot API（Recall.ai 类）不同，它卖的是「agent 本人参会」——带自己的记忆和工具现场答问题、演示 localhost。入会/语音/转写/头像的媒体管线全托管，不长期存数据。
- **定价**：按分钟计、无订阅门槛；新账号免费约 6 小时音频 bot 或约 35 分钟实时语音；之后音频 bot $0.35/小时、实时语音团队会 $3/小时、1 对 1 $5/小时、转写 $0.12/小时；Pro $29/月（含 $29 额度）降价。注意等待室时间也计费。skill 包 MIT，托管服务闭源。
- **与你栈关系+动作**：**可试用（免费额度内）**。这是「agent 技能包 + 托管基础设施」的典型形态，与 AgentScape 的 MCP/skill 分发思路同构，值得拆它的 skill 封装方式；实际场景上你会议少，试完免费 6 小时验证中文语音质量即可，不必付费。

## 3. Inflow AI — 本地工作记忆 + 任意输入框唤起
- **链接/来源**：https://stayinflowai.com/ （PH 第 3）
- **关键数字**：323 票 / 80 评论（同上快照）
- **做什么/机制/差异**：macOS/Win11 桌面 app，用系统无障碍 API 读当前应用文本，在本机建「人/项目/承诺」记忆图；一个热键在任意输入框里带上下文生成草稿，还附带本地 MCP server 把同一份记忆开放给 Claude/ChatGPT 查询。与 Rewind/Limitless 的录屏记忆不同，它读的是结构化文本且记忆不出本机（生成时 prompt 仍发给模型商）；与 Raycast AI/Granola 比多了跨应用记忆层。
- **定价**：7 天免费试用后订阅；第三方 12-18 报道 BYO 订阅档 $15/月（年付 $12.50/月）、托管云档 $25–50/月，官网首页未公开列价，订阅前以 app 内为准。闭源（同团队 Meridian 时间线 app 为 MIT）。
- **与你栈关系+动作**：**收藏**。本地记忆 + MCP 暴露正是你 Muse 记忆系统的桌面版对照物，机制值得借鉴；但它要常驻读屏（无障碍权限），且与你现有 Muse 工作流重叠，暂不装。门槛：若它开放记忆导出/自托管 MCP 再评。

## 4. Wandeo — 能「看自己剪的片」的 AI 产品视频导演
- **链接/来源**：https://www.producthunt.com/products/wandeo （PH 第 4；官网链接以 PH 页为准）
- **关键数字**：271 票 / 54 评论（同上快照）
- **做什么/机制/差异**：给它网站/GitHub repo/文档/录屏，它研究产品、规划故事、写脚本、写代码生成动态图形场景、在内置浏览器里录真实产品操作、剪辑并对齐字幕旁白；核心机制是导演模型 GPT-6.3 Astra 能直接看渲染结果、发现问题、改完重渲的自检回路。与 HeyGen/Synthesia 的数字人+素材拼接不同，它录的是真 UI；与 Screen Studio/Descript 比多了全自动导演层。含配音、音乐、口型同步配音与翻译字幕。Awesome Screenshot 团队出品。
- **定价**：PH 标 Free to start（Price $0 起），付费档 credits 计量、Astra 深推理档有约 2.5–5 倍 credit 倍率（第三方 12-18 报道），具体档位未公开核实。闭源，强绑定 GPT-6.3 Astra。
- **与你栈关系+动作**：**试用（免费档）**。两条线都沾：①AgentScape 30 秒概念片/宣传片可用它录真实操作出片；②「模型看成片→自检→重渲」正是你 LLM 代码写 MV 路线里缺的 agent 自查环节，它的回路设计值得拆。门槛：先用免费档给 AgentScape 出一条片验证真 UI 录制质量，再决定是否付费。

## 5. OpenQodex — 开源 AI 代码审查，用你已有的订阅当审查员
- **链接/来源**：https://openqodex.com/ （PH 第 7；仓库 https://github.com/openqodex/openqodex ）
- **关键数字**：208 票 / 72 评论（HuntMonitor 美西 12-18 18:15 快照）；GitHub 1,659 star（2026-12-19 02:38 UTC 仓库快照）
- **做什么/机制/差异**：Apache-2.0 开源，CodeRabbit/Greptile 的开源替代。机制分两层：先用 gitleaks/semgrep 等扫描器只扫你改动的行，再起一个**独立进程**的 Claude Code/Codex（用你已登录的订阅、无你会话记忆）逐条复核每个发现，推送前在本地拦下；也可走 GitHub Action 审 PR。无自有服务器、无账号，代码只发给你选的模型。与 CodeRabbit 比：不另买审查订阅、不把代码交给第三方 SaaS。
- **定价**：开源版 $0（模型用量走你自己的 Claude/ChatGPT 订阅或 API key）；托管 PR 审查 Free 20 PR/月、BYO 模型前 200 PR/月免费后 $99/月团队版、按量 $0.50/credit。
- **与你栈关系+动作**：**试用**。你「改完直接推、本地测」的流程缺一道推送前独立审查，它正好补位且不新增订阅成本；`npx openqodex init` 装 pre-push hook。门槛：先在 AgentScape 或 daily-assets 一个仓库试一周，看误报率再决定是否全仓铺开；注意 pre-1.0、Windows 未充分测试，优先在 cnb/PC2 的 Linux 侧跑。

## 6. Dex Orchestration — agent 把数据分析推上生产的护栏设计
- **链接/来源**：https://trydex.ai/pricing （PH 第 8）
- **关键数字**：203 票 / 27 评论（HuntMonitor 美西 12-18 18:15 快照）
- **做什么/机制/差异**：Exmergo 的开源（Apache-2.0）agent 原生分析引擎 Dex 本次发 Orchestration：agent 写声明式 Dagster 计划、推导调度、先在 dev 干跑、报生产漂移，执行权归 Dagster 不归 agent；生产 worker 以 values-free 模式跑（原始表数据不出界）、预算上限写进提交的配置。与 dbt Cloud/托管 AI BI 的聊天查数不同，它把 agentic 分析当 Git 化的软件工程管；可 eject 成纯 Python 逃逸。
- **定价**：开源版 $0 永久（单人版全功能、无账号无绑卡，含自托管 Dagster 编排）；Enterprise 定制价、尚在开发（设计伙伴阶段）。
- **与你栈关系+动作**：**收藏借思路**。你没有 dbt/数仓栈，产品本身用不上；但「agent 只写声明式计划、执行器握执行权、预算上限进配置、生产数据不出界」这套护栏正是 AgentScape「AI 操作得对且能证明」和你 Modal GPU 任务防失控可直接借的模式。忽略安装，只记机制。

## 7. Swytchcode Agent Policies — 给 agent 调 API 上策略闸门
- **链接/来源**：https://www.swytchcode.com/pricing （PH 第 10）
- **关键数字**：187 票 / 13 评论（HuntMonitor 美西 12-18 18:15 快照）
- **做什么/机制/差异**：agent 与生产 API 之间的执行层：鉴权、校验、重试、幂等、审计全托管，本次新发 Agent Policies 控制 agent 能访问和执行哪些 API（allow/deny 规则，Business 档加人工审批流）。与 Arcade 等 OAuth 工具层不同，它管的是「调用本身能不能执行」而非「拿到凭证」；号称覆盖 2,000+ API。
- **定价**：Free 1,000 次 live executions/月（无需绑卡），Pro $29/月（年付 $290/年，10,000 次/月），Business $149/月（年付 $1,490/年，BYO provider、审批流）；Enterprise 定制。闭源 SaaS（CLI 免费）。
- **与你栈关系+动作**：**忽略产品、记模式**。你的 agent 工具链是自有 MCP/AgentDock，不需要第三方 API 执行层；但「策略闸门 + 审批流」是 AgentScape 能力系统（capability 证据→执行→验证）对外讲故事时的现成对照。门槛：除非 AgentScape 要接第三方 SaaS API，否则不试。

---

**未入选备忘**：Snap by Brila（242 票，视频建站，营销向）、Hintora（211 票，FaceTime 式 AI 陪聊，消费向）、Copostr（194 票，内容排期，营销向）票数够但与你栈弱相关；Hebbian RUA（开源机器人臂控制，MIT、SO-101 + 普通摄像头、Py/TS/Rust SDK）机制有趣但本期未拿到可核票数，不凑数，待有热度证据再报。TAAFT/Uneed/ai-bot 本期无达标新品，不硬凑多源。

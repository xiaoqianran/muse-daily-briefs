# 每日新 AI 产品 · 2026-12-22

扫描范围（2026-12-22 14:10 CST）：Product Hunt 美西 12-21 周一榜 23 个 featured（hunted.space 12-22 14:11 CST 左右快照，当日中位约 97 票，榜首 Take Take Take 219 票为象棋非 AI）；There's An AI For That 当日流约 28 条，多为版本更新/Ad，过滤后无入选；Uneed 12-21 抽查（AODex 22 票、Monroya.ai 为 AI 可见度/SEO 向淘汰）；ai-bot.cn 最新为 StarCut 收录与 Claude Opus 5.6/GPT-Ada 模型线（后两者已在今日 AI 技术简报，StarCut 无热度字段且 PH 首发在 11 月，不入选）；Future Tools 12-21 校准为 Opus/Sonnet 5.6、GPT-Ada、GPT-6.2 Cyber 等大厂模型线，已在线覆盖。入选 7 个，均为 PH 票数在当日中位附近及以上、且与编程/agent/创作栈相关者；Gemini Helium（127 票）属模型线不重复报，Koji（175 票/87 评论，用户研究）、Boski（156 票，代购）、Pitch MCP（136 票，做 deck）与栈弱相关未入选，Cape（86 票，agent 设计画布）低于中位列备忘。

## 1. Raycast Agents — Claude Code 与 Codex 装进一个 Mac 应用
- 链接/来源：https://www.producthunt.com/products/raycast/launches/raycast-agents-2 （Product Hunt，12-21 榜 #2；产品 12-17 发布）
- 关键数字：PH 196 票/7 评论（hunted.space 12-22 快照）；Raycast Launcher 日活 50 万+（官方口径，二手核对 12-21）。
- 做什么/机制：独立于 Launcher 的 macOS 应用，指到一个 repo 就在独立 git worktree 里并行跑多个长任务，带 diff 审阅、内置终端、自动修 CI 失败与 review 评论、内置 code review agent；可导入已有 Claude Code/Codex 项目与线程，经 Raycast MCP 还能搜剪贴板历史、用已装扩展。与 Kilo Desktop/Perch 等同类差在：不自带模型、双 harness 同窗、且把 Raycast 的本地数据面（剪贴板/片段/扩展）开放给 agent。
- 定价/开源：应用免费、无需 Raycast 订阅；模型走你已有的 Claude/ChatGPT 订阅或 API key（也可填自有 AI gateway）；云端 agent 与团队版以后收费、价格未公布。不开源。仅 Apple Silicon + macOS 26+，Windows 内测中、无 Linux。
- 与你的关系/动作：**收藏，暂不试用**——你的主力是 Windows/CNB Linux + CodeBuddy，Mac-only 是硬门槛；但「双 harness 同窗 + worktree 并行 + 本地 MCP 数据面」是 agent 工作台的形态参照，AgentScape/工具选型时值得对照。若以后有 Mac 副机，免费可直接试。

## 2. Suno Spin — 不写 prompt，滑杆实时捏下一首歌
- 链接/来源：https://www.producthunt.com/leaderboard/daily/2026/12/21 （Product Hunt，12-21 榜 #7；功能 12-17 上线）
- 关键数字：PH 113 票/5 评论（同上快照）；免费档 Spin 约 30 分钟/月，Pro 约 2–4 小时/月，Premier 约 5–9 小时/月（Suno 12-17 帮助文档口径，与歌曲 credits 分开计）。
- 做什么/机制：基于 Suno v6 的无 prompt 模式：从情绪预设或已有歌曲/歌单出发，用音量式滑杆调流派配比、贝斯/钢琴等乐器强度、人声类型、歌词主题与语言，风格四象限调 calm↔energetic、dark↔bright；改动不作用于正在播放的这首，而是塑造下一首，相当于把生成变成连续电台式会话。与 Lyria 4 的 stem 编辑差在交互范式：一个是滑杆捏配比，一个是分轨精修。
- 定价/开源：仅 iOS/Android App v1.101+；Free $0（50 credits/天、不可下载、非商用），Pro $10/月（年付 $8/月，2,500 credits/月、20 次下载/月、商用权），Premier $30/月（年付 $24/月）。不开源。
- 与你的关系/动作：**可免费试 30 分钟**——短剧 BGM 选曲时「滑杆捏情绪」比反复改 prompt 快，适合快速摸方向；但移动端独占、无桌面/Studio 集成、免费档无商用权，正式配乐仍走 ACE Music/Lyria 线，别为它开 Pro。

## 3. Elyx — 设计稿是 repo 里的纯文本 .elyx 文件
- 链接/来源：https://www.producthunt.com/products/elyx-2 （Product Hunt，12-21 榜 #8；12-17 出 beta，Sketch 联合创始人团队）
- 关键数字：PH 109 票/7 评论（同上快照）；agents 插件仓 elyx-design/agents 为 MIT、12-20 时 33 stars。
- 做什么/机制：每个界面是一份可读的 .elyx 纯文本文件（frames/components/tokens/imports），和代码同 repo、同 Git diff；免费 CLI（`npm i -g @elyx-design/cli`）让任意 agent 读/写/lint/渲染设计，Claude Code 与 Codex 有官方插件，不走 Figma 那种限流 MCP 窄口。画布内 agent 叫 Jets，Pro 可多 Jets 并行。与 Cape（HTML/CSS 画布，见备忘）、Paper、pen.dev 差在：设计语言是独立文本格式而非直接 HTML，设计与代码同仓但不合并。
- 定价/开源：编辑器（macOS/Windows/Linux）+ CLI + 插件免费，模型走自有 Claude/ChatGPT 订阅或 API key；Pro €20/席/月，加多 Jets、分享链接、评论、Git worktrees。编辑器本身不开源，插件/skills 仓 MIT。
- 与你的关系/动作：**值得试用（免费档）**——你有 Windows 且在做前端 UI/UX 描述学习与 AgentScape 界面，.elyx 文本化正好补「设计稿 agent 读不了」的洞；门槛是接受新格式、且免费档单 agent 排队。先拿一个小页面验证 agent 改 .elyx→渲染→转代码的闭环，再决定要不要 Pro。

## 4. Tembo Bots — 不是派任务，是「雇」一个长期岗位
- 链接/来源：https://www.producthunt.com/products/tembo-bots （Product Hunt，12-21 榜 #9；Bots 12-18 对 Tembo Cloud 全量开放）
- 关键数字：PH 109 票/14 评论（同上快照）；模型目录约 50 个（官方文档 12-19 口径）。
- 做什么/机制：Bot 是长驻的岗位型 agent（QA、on-call、迁移、产品工程等模板），自己拆工作、并行派多个 coding session（Claude Code/Codex/Cursor/OpenCode/Pi 任选）、跟 PR 过 review，靠 cron 或 GitHub/Linear/Sentry/PagerDuty webhook 唤醒，有独立 Slack 身份与持久记忆，只在需要人拍板时用多选问题升级。与 Devin 的差在 agent-agnostic 控制面：不绑自家模型，可接已有 Claude Max/ChatGPT/SuperGrok 订阅。
- 定价/开源：Pro $60/月（含 $90 用量、最多 5 人），Max $200/月（含 $400 用量、最多 10 人），7 天 Max 试用需绑卡；VM 计算按秒从用量里扣，接自有订阅也扣。不开源（有 self-hosted 部署选项，条款以官方为准）。
- 与你的关系/动作：**收藏观察，不付费试**——$60/月起对个人偏贵，且你的多机 agent 调度已有 AgentDock/Nexus 路线；但「岗位+记忆+事件唤醒+只升级决策」是 agent 编排的产品形态样本，做 AgentScape 的 agent 岗位设计时可借鉴。等出现个人档或自托管明确免费再评。

## 5. AgentWeb — 登录态网站变成可调用的 typed actions
- 链接/来源：https://www.agentweb.us/pricing （Product Hunt，12-21 榜 #10）
- 关键数字：PH 103 票/22 评论（同上快照）；官网自报 51 万+ agent runs、11 月底索引 2,451 个域名/11,342 个 actions（厂商口径，未独立验证）。
- 做什么/机制：不给 agent 一个浏览器去点，而是把真实网站预先映射成带类型签名的 Action Maps，经一个 MCP server 或 REST 调用；需要登录的站点由用户在托管页登录一次，凭证进 vault、agent 永不接触，2FA 由用户完成；每步返回结构化结果+验证回执，失败不收费。与 Browser Use/Browserbase 卖浏览器时长差在计费单位与可靠性模型：卖「已验证完成的动作」，但覆盖面只限已映射站点、非通用浏览。
- 定价/开源：新账号 1,000 个免费 actions（一次性、无需绑卡），之后 $0.10/个已完成 action（预付余额，失败退款）；读页免费 20 次/小时，超出按 1 action 计。不开源。
- 与你的关系/动作：**可拿免费额度做对照试验**——你有 ego lite/原生浏览器两条登录态路线，AgentWeb 的价值在「回执可验证」与 AgentScape「AI operates correctly and can prove it」的命题同构；门槛是先查你要用的站点是否在映射库里（用其 discover 接口），不在库就别充值。注意登录态托管给第三方的信任边界，敏感账号不要接。

## 6. CodeRabbit Secure — PR 安全审查带 merge blocking，按 review 计费
- 链接/来源：https://www.producthunt.com/leaderboard/daily/2026/12/21 （Product Hunt，12-21 榜 #11；Secure 随 12-7 的 v2 harness 与按量计费推出）
- 关键数字：PH 98 票/3 评论（同上快照）；厂商自评 v2 跨文件 bug 检出 +70%（内部评测口径，未独立验证）。
- 做什么/机制：在 CodeRabbit 的 PR review 之上加安全层：PR 安全审查并可阻断合并、Blast Radius 影响面分析、Attack Surface Map；与 40+ linter/SAST 集成，API 与 MCP server 全档包含。与纯 SAST（如 Semgrep）差在语义级审查+阻断决策，与 Greptile 差在安全是高档位功能而非标配。
- 定价/开源：Free $0（PR 摘要、限量 IDE/CLI review，公开仓免费）；Essentials 1 Carrot=$1/review（每 25 文件一块、上限 $5）；Advanced 3 Carrots=$3/review（每 50 文件、上限 $10）才含 Secure；新组织 14 天 Advanced 试用。老席位价 $24/$72/人/月（年付）仅存量。不开源；厂商称 SOC 2 Type II、review 后不保留源码。
- 与你的关系/动作：**公开仓可免费挂上试**——你的公开仓（muse-daily-briefs 等）正好落在免费开源档，且 12-21 刚做过 GitHub CI 安全审计，Secure 的 merge blocking 与那三项加固建议同向；门槛是先在低风险仓看误报率，误报高就只留摘要、别开阻断。私有仓按 $3/review 算清再决定。

## 7. OpenWaka — 开源版「团队 AI 员工」，自托管
- 链接/来源：https://openwaka.com/ （Product Hunt，12-21 榜 #13；源码 https://github.com/openwaka/openwaka ）
- 关键数字：PH 96 票/7 评论（同上快照，约当日中位）；自报 1,700+ 应用集成、6,000+ 外部数据 API（经 OpenConnector/AIsa 服务，需各自 key）；GitHub 约 164 stars（12-16 口径）。
- 做什么/机制：对标 Viktor 的「一个团队一个 AI 员工」：Skills/Docs/文件/已连应用只配一次，全员对话共用；在 Web/Slack/WhatsApp/Telegram/iMessage 里派活，可接任意远程 MCP。技术栈是 Next.js + Eve agent runtime，压在 Vercel Workflow/Sandbox/Schedules/AI Gateway 上，默认模型 Claude Sonnet 5.5 经 Vercel AI Gateway 路由。
- 定价/开源：托管版首个团队最高 20,000 免费 credits（分步解锁、不过期），Team 档二手口径 $25/月 20,000 credits；自托管 $0 许可费（单团队），但模型/集成/数据 API/托管各付各的。许可证是改版 Apache 2.0「OpenWaka License」：保留品牌、单部署多团队需商业许可，非 OSI 开源；生产只支持 Vercel，Docker Compose 仅试用。
- 与你的关系/动作：**收藏借鉴架构，不部署**——你没有团队 Slack 场景，且 Vercel-only + 网关绑定与你的 CNB/PC 路线不合；但「团队共享 skills/memory + 多渠道入口 + MCP 扩展」的参考架构，对 AgentScape 的多人+AI 同状态设计有借鉴。真要试只用托管免费 credits，别为它迁 Vercel。

## 备忘（未入选）
- Cape（PH #16，86 票/7 评论，低于当日中位）：Rust 原生 Mac 设计画布，设计存为本地 HTML/CSS，本地 MCP 调用免费不限量，Pro $10/月；与 Elyx 同赛道二选一时 Elyx 有 Windows 且票数过线，Cape 仅 macOS 26+。若 Elyx 格式不合手再回看。
- Foremerge（PH #22，79 票/27 评论）：开源多 agent 协调协议，各 agent 独立 worktree 但先共享意图、冲突在写代码前暴露——概念与你的多机并行工作流相关，票数未过线，列观察。
- Descript Expand Frame & Erase（79 票）：视频扩画幅+擦除，短剧后期可能用得上，但票数未过线且定价未核，下次有大版本再报。

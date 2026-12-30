# 每日新 AI 产品 · 2026-12-30

扫描范围（北京时间 2026-12-30 14:10，对应 Product Hunt 美西 12-29 榜）：Product Hunt featured 27 个（HuntMonitor 12-29 18:20 PT 快照，前十 85–240 票）；There's An AI For That 当日流约 40–51 条，过滤版本更新/Ad 后无可核实 Saves 增速的新品入选；Uneed 12-29 上架以 SEO/营销/社媒工具为主，无热度证据、无入选；ai-bot.cn 最新收录 MAGI-2.5、DT-OCR-1.0、Hypa 等——MAGI-2 与 DT-OCR 已在今日 AI 技术/HF 线报过，MAGI-2.5 无热度字段且与今日 MAGI-2 同线，不重复推，只在文末备忘；Future Tools 校准无当日新命中。入选 8 个（PH 前十二 7 个 + 中文产品破格 1 个）。与今日已发简报（AI 技术、ComfyUI、HF、GitHub 新兴、Skills、提示词、vLLM/SGLang）无重复；近 30 天本简报未推过。

## 1. Claude Saved Logins — https://www.producthunt.com/products/claude （来源：PH #1）
- 关键数字：PH 240 票 / 9 评论（HuntMonitor 12-29 18:20 PT），领先第二名 66 票；功能 12-18 进 changelog、12-22 公开宣布，PH 为延后上榜。
- 做什么/机制：Claude 浏览器任务可保存网站登录并在后续任务中自动登录，不再卡在登录墙。两种模式：默认 Ask every time——每次登录需 passkey 批准，密码多一层 AES-256-GCM、密钥由 passkey 解锁、Anthropic 不持有；Always allow——无需批准（含定时任务），但加密密钥由 Anthropic 持有。保存的密码 90 天过期。差在哪：把「谁持有解密密钥」做成用户可选的权限档位，而不是一刀切托管。
- 定价/开源：无单独费用，含在 Pro（$20/月，年付 $17/月）/Max（$100/月）/Ultra（$200/月）内；美国区 beta 渐进推送，闭源。
- 与你栈的关系+动作：**收藏观察**。你现在靠 AgentDock+本地 Chrome 登录态和 Secure Vault 做登录任务，这套设计（passkey 锁 vs 托管密钥二选一、90 天过期）是现成的权限模型参考；但美国区限定、且你不在 Claude 订阅内，现在用不上。等它扩区或同类设计进你用的 agent 再试。

## 2. NVIDIA Open Computer Agent (NOCA) — https://github.com/NVIDIA/NOCA （来源：PH #4）
- 关键数字：PH 143 票 / 4 评论（同上快照）；GitHub 约 14,200 stars（第三方 12-29 核查）；v0.0.1 12-16 发布、v0.0.2 12-23，论文 arXiv:2612.29645。
- 做什么/机制：开源 computer-use agent 框架：Go CLI 管实验，Python agent 在 OpenShell 沙箱里跑（文件/网络/进程策略由沙箱强制），目标机用独立控制器操作桌面/浏览器/终端；模型 API key 和工具令牌不进沙箱，由宿主服务中介。核心卖点是 5 个模型外的确定性安全控制——把「提议」和「授权」分开，防提示注入后 agent 越界。差在哪：同类多是给 agent 更多权限，NOCA 是先把权限边界写进代码、模型改不了。
- 定价/开源：Apache-2.0 开源，自带模型与沙箱宿主；官方定位是研究用实验工具包，不是成品。
- 与你栈的关系+动作：**收藏，值得读架构**。和你 AgentScape「AI 操作正确且可证明」、以及 Lumine2 远程游戏 agent 的隔离/授权问题同题；三域分离（宿主持凭证、沙箱零密钥、目标机控制器）可直接对照你 PC2+Modal 的隧道方案。门槛：先读五控制设计，别直接拿它跑真机——agent 仍持有目标账户的全部权限。

## 3. Perplexity Guardian 1 Decider — https://pmer.cn/en/ai/projects/producthunt/perplexity-ai-post-1365994/?date=2026-12-30&return=%2Fen%2Fai%2Fprojects%2F%3Fdate%3D2026-12-30 （来源：PH #5）
- 关键数字：PH 120 票 / 2 评论；12-16 发布。官方口径：SecDetect 基准 0.9229 AUPRC（厂商自报），256K 输入比上一代 Decider v1.3 快约 4.5 倍。
- 做什么/机制：安全专用决策模型：喂日志/邮件/agent 会话 + 英文是非问题（如「这段会话有没有外泄密钥」），一次前向返回概率，不生成文本。底座 Qwen4 MoE（35B 总参/3B 激活），262K 上下文，支持是非/单选/打分题（不支持 locate）。差在哪：不是给聊天模型加安全提示词，而是把判断做成分类器——便宜、快、可批量扫。
- 定价/开源：$0.02/百万输入 token，输出免费、无单次请求费；Decisions API、Batch API、OpenRouter 三处可调；闭源权重，无免费额度公开。
- 与你栈的关系+动作：**可小试**。你有大量 agent 会话和定时任务日志，$0.02/M 的价格意味着扫一遍近期会话日志成本在分币级；适合做「定时任务有没有越界/外泄」的离线审计层。门槛：先拿已知干净+已知可疑的日志各几条验误报率，再决定是否接进巡检；别把它当唯一防线。

## 4. Vessel — https://www.producthunt.com/products/vessel-10/launches/vessel-12 （来源：PH #7）
- 关键数字：PH 101 票 / 4 评论；作者自测 100 页目录、32 并发下中位延迟 1.08ms，对比 SvelteKit 1.94ms、TanStack Start 2.79ms、Next.js App Router 19.02ms（作者口径，未独立复现；第三方复测也显示小页面明显快于 Next.js，但优势主要来自每请求少做事）。
- 做什么/机制：Mintlify CEO Han Wang 圣诞假期写的 React 框架：HTTP 层用 OpenCode 团队的新语言 Blood 写原生服务器，React 渲染/数据查询/表单动作仍走 Node；构建时按路由决定零 JS HTML、单控件岛或全量水合；单文件 TS 里同时写服务端查询和 React hook；自带 llms.txt 和 Markdown 指南，明确为 coding agent 优化。差在哪：不是又一个 Next.js 克隆，而是「原生边缘 + 岛式水合 + agent 可读文档」的组合。
- 定价/开源：MIT 开源，alpha 阶段（作者明说只适合测试数据/副项目）。
- 与你栈的关系+动作：**收藏观察**。你 tools/tools-002 正要做极简改版、AgentScape 是浏览器图形——Vessel 的岛式水合和 `npm run explain`（查路由渲染耗时与 JS 字节）值得借思路；但 alpha + Blood 语言太新，不要把生产站迁过去。门槛：等它过 alpha 或 Blood 生态稳了再评估。

## 5. Invofox Field Provenance — https://www.invofox.com/en/blog/splitter-classifier-field-provenance-self-serve/ （来源：PH #9）
- 关键数字：PH 88 票 / 11 评论；12-29 官方博客宣布自助版上线。
- 做什么/机制：文档解析 API 新增字段溯源：每个抽出的 JSON 值都链回它在原文中的词（页/区/行/词位置 + OCR 包围盒），点字段即在页面高亮；推算值或不在页面上的值返回空 geometry，不编造坐标；溯源可人工修正并被记住。同批把 PDF 拆分、文档分类从企业版下放到自助版。差在哪：多数解析 API 只给值和置信度，它给「值从哪来」的可审计证据链。
- 定价/开源：新账户 500 页免费、无需绑卡；之后 1 credit/页（拆分+分类+抽取同一价）；付费档第三方记录 Starter 约 $500/月起（年付，厂商页为准）；闭源。
- 与你栈的关系+动作：**收藏借思路**。你做 Word 保真编辑和 BACal 数据核对，「每个值可回溯到原文位置、推算值不许编坐标」正是你黄/绿标注和可验证思路的同类实现；真要解析发票类 PDF 时可用免费 500 页验一轮。门槛：中文文档支持未核实，先小样本测。

## 6. Stint Browser — https://www.producthunt.com/products/stint （来源：PH #11，破格：票数略低于前十中位，靠机制入选）
- 关键数字：PH 约 82–84 票 / 20 评论（当日评论最多之一）；作者自测 29 个本地页面、每页新进程、Apple Silicon：中位 12.8ms，对比 Lightpanda 21.4ms、Blood Browser 209ms、headless Chrome 511ms（作者口径）。
- 做什么/机制：Rust 写的无 Chromium 无头浏览器：V8 跑 JS，返回文本/Markdown/JSON/图片；可用 Playwright/Puppeteer/Selenium 驱动，也自带 MCP（11 个浏览器工具）；`stint api` 还能追踪页面 XHR/fetch 并生成无依赖的 API 客户端。差在哪：和你 12-28 看过的 Blood Browser 同赛道，但 Stint 更快且多了「把浏览会话变成可复用 API 客户端」这一步。短板作者明说：布局只覆盖部分 Web 平台、Shadow DOM 不支持、复杂 SPA 会破。
- 定价/开源：Apache-2.0 开源，v0.1.0，自托管免费。
- 与你栈的关系+动作：**收藏，与 Blood Browser 对照**。你的公开页侦察走 ego lite、登录态走原生浏览器，Stint 适合的是大批量公开页粗读/抓取提速。门槛：先拿你常抓的几类页面（PH、HF、GitHub）实测破页率，破页率低再考虑进流水线；不要用它下技术栈结论。

## 7. Roque — https://www.producthunt.com/products/roque （来源：PH #12，破格：票数未抽取到，靠与栈相关度入选）
- 关键数字：PH #12（票数未抽取到）；v0.1.23，宣称跑 27 个 coding agent，其中 5 个实测（Claude Code、Codex、OpenCode、Devin、Antigravity CLI），其余按官方文档接入、应用内标注未测。
- 做什么/机制：桌面工作区把多个 coding agent 放进同一聊天、共享一份项目记忆 Brain——就是仓库里的 Markdown，按文件绑定，agent 打开文件时自动拿到相关笔记；中途换模型不断上下文，可拆活、保留/撤销每处改动、让一个模型审另一个的 diff。用你已有的 CLI 和登录，不另收账号。差在哪：共享记忆是纯仓库 Markdown，不是某家的云端记忆，换工具不丢。
- 定价/开源：免费（macOS/Windows/Linux）；源码开放情况未核实（第三方称仓库只发预编译二进制），Windows 版未签名、作者未在 Windows/Linux 上手测。
- 与你栈的关系+动作：**观察，先别装主力机**。你同时用 CodeBuddy/CC Switch 多模型，「repo 内 Markdown 共享记忆」和你的 memory 体系同构，值得看它 Brain 的文件绑定方式；但 Windows 未手测+未签名，正是你 PC1/PC2 的环境。门槛：等 Windows 版签名并有人实测，或只在隔离环境试。

## 8. Step Code（阶跃星辰 StepFun）— https://www.producthub.today/en/items/cmy8feoq9027k01o48xyicueu?date=2026-12-29&period=day&source=product-hunt （来源：PH #16，破格：78 票低于中位，中文产品+长任务机制加权）
- 关键数字：PH 78 票、#16；桌面版 12-28 发布（应用 12-01 已首发、周更），Step 5 模型 1M 上下文（官方口径）。
- 做什么/机制：国产模型厂自家的 coding agent：主打数小时长任务不断上下文，跨文件改动拆给并行子 agent（各自隔离上下文）；一键把静态站发布成可分享 URL、带版本与回滚；可导入 Claude Code/Codex 的会话历史、MCP 配置和 AGENTS.md 规则（本地导入、不登录不调模型、不动源数据；但 OAuth 令牌不迁移、导入不可批量回滚）。自动压缩后保留末条消息原文、近期命令及退出码、已读文件行号。差在哪：迁移路径直接对着 Claude Code/Codex 用户，且长任务的上下文保全细节写得很具体。
- 定价/开源：桌面免费下载，限时免费额度（数量未公开）；Step Plan 订阅第三方记录 $13.99/月起，也可自带 API key/自定义端点；闭源。注意 Step Plan 工作日高峰时段 2 倍计费（第三方记录，官方页为准）。
- 与你栈的关系+动作：**可试，但先隔离**。你 PC 上是 Windows 为主，它有 Windows 版；导入 Claude Code/Codex 历史对你这种多 agent 用户是真便利。但导入含 MCP 明文密钥、无批量回滚——先在非主力目录/小仓库试导入和长任务，别直接迁主力项目；无独立基准，效果以你实测为准。

## 未入选备忘
- Mito Upload Your Existing Labs（PH #2，174 票）：健康化验单复查计划，与栈弱相关。
- Cloudy（PH #3，148 票）：567KB 的 Cloudflare Workers Mac 菜单栏监控，Mac-only 且你无此需求。
- Wee Woo（#6，114 票）/Dinghy Chat（#8，93 票）：Mac 安全小工具/开源客服聊天，弱相关。
- Trinkets（#10，85 票）：免费 Claude Code/Codex 小动画 SVG skill，`npx skills add j4yke/trinkets --skill trinkets`，仓库无明确许可证——前端线可顺手看，不占本期名额。
- MAGI-2.5（ai-bot.cn 收录）：参考素材 20→70 个、1080p 即时 API 0.5 元/秒、批量输出 0.3 元/秒（ai-bot.cn 口径）；无热度字段且与今日 MAGI-2 线同题，不重复推，价格数字留作你比价 H3/可灵时参考。
- plasmux（PH 当日，1.8MB AI 多路复用器，MIT）：与 Roque 同题且热度未核实，观察。

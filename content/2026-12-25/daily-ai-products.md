# 每日新 AI 产品 · 2026-12-25

扫描范围：Product Hunt 美西 12-24 榜 14 个 featured（HuntMonitor 12-24 18:36 PT 快照，前十中位约 104 票，圣诞夜榜偏薄）；There's An AI For That 当日约 55 条，多为版本更新（如 Ren AI v1.6、Free AI Image Editor v2.0）和 Ad 位，过滤后无入选；Uneed 12-24 抽查以 IntelCue（10 票、营销情报）为代表，低票且与栈弱相关，无入选；ai-bot.cn 新收录 RH-H3 Infinite，但其论文 12-15 已发、无热度字段，不算当日新品，未入选。入选 7 个，全部来自 PH；与今日 AI 技术/GitHub/HF/Skills 简报无重复，30 天内未推过。

## 1. 21st — 给 coding agent 一份「设计品味」档案
- 链接/来源：https://21st.dev （PH #1，12-23 重发布）
- 关键数字：PH 218 票 / 27 评论（HuntMonitor 12-24 18:36 PT），当日第一；官方称原 React 组件库服务过 100 万+ 开发者、组件 12,000+，Inspiration 含 139 个真实 App 的界面流（厂商口径）。
- 做什么/机制：三件套——Inspiration（组件/落地页/视频/图标/主题参考流）、Taste（按项目存你喜欢/讨厌的参考并写明理由，agent 设计前先读）、Canvases（agent 把多个方向并排打开，你钉评论它出下一版）。经 `npx -y @21st-dev/cli@latest setup` 接 Claude Code/Codex/Cursor/VS Code，MCP 暴露 taste_recall/taste_learn/canvas_publish；这次砍掉了自家 generate/iterate 命令，你自己的 agent 画图、它只供参考和偏好记忆，画布不烧它的 credits。与 Playyy 那类「AI 画布生成」不同，它卖的是偏好记忆层；代价是 Taste 托管在它云端，不如 Git 里的 Markdown 规则可移植。
- 定价/开源：Starter 免费（2 个项目、每日 2 次组件解锁）；Professional $15/月、$45/季或 $120/年/编辑者（年付折 $10/月）；闭源。
- 与你的栈/动作：**试用（免费档）**。正对你前端 UI/UX 学习线和 AgentScape 界面工作：拿一个小页面做 A/B——同一 agent、带 Taste 与不带各生成一版，看差异是否值 $10/月；不值就把这套「参考+理由」格式抄进仓库 Markdown，零成本。

## 2. n8n Werk — 开源 agent 工作台：自带 harness + 定时 bots
- 链接/来源：https://github.com/n8n-io/werk （PH #4；n8n Labs 12-21 发布 research preview，Linux 版 12-22 才出）
- 关键数字：PH 148 票 / 3 评论（同上快照）；Show HN 12-21 时 GitHub 600+ stars（第三方 12-23 口径）；版本 v0.1.95→v0.1.100 三天五版，迭代极快也意味着不稳定。
- 做什么/机制：不是套壳 Claude Code/Codex，而是自研 harness 的桌面 ADE：git worktree 为一等公民、线程/子线程挂在 worktree 下；agent 在线程里直接渲染交互图表、架构图和用你真实组件拼的可点原型；改动打包成结构化 walkthrough 审查；bots 带任务、动作策略、允许目录，按触发器/定时跑，能互相发消息、开线程，策略要求时先请示。模型自带：Anthropic/OpenAI 订阅或 API、Gemini、本地模型、目录里上千 provider。README 称 Terminal-Bench 4.1 通过率/成本/速度胜 Claude Code/Codex/Antigravity——无分数、无方法，厂商自测，先当营销看。
- 定价/开源：免费，Apache-2.0；Apple Silicon Mac（macOS 12+）+ Linux x86_64 AppImage，无 Windows 版、无托管/团队版；默认收集使用数据（称不含 prompt/代码/路径），可关。
- 与你的栈/动作：**收藏，Linux 上隔离试**。形态和你「一切可交互+可验证」很近：worktree 线程 + 可视审查 + 带策略的 bots，正是多 agent 并行缺的那层。但 research preview + 默认遥测，别接主力仓库；先在 CNB/闲置 Linux 上拿小仓试 bots 的请示策略，Windows 版出来或出稳定版再评估替换现有流程。

## 3. Railway Express — 每个 coding agent 一份整套云栈的 fork
- 链接/来源：https://railway.com/pricing （PH #8；Express 12-17 上线，环境 fork beta 滚动中）
- 关键数字：PH 100 票 / 5 评论（同上快照）；计价可核：VM 内存 $0.000463/GB·分钟（醒着就计）、CPU $0.000926/vCPU·分钟（只计实际用）；第三方按官方费率算四服务 fork（web+worker+Redis+Postgres）20 分钟约 4.82 美分、100 个 agent 各一份约 $4.82（12-18 费率推算，非实测账单）。
- 做什么/机制：Virtual Production Environment——把生产拓扑（web、worker、Redis、Postgres 私网互连）整套复制给单个 agent，它在里面 build/test/弄坏/ship，不碰生产。与「给 agent 一个沙箱容器」不同，复制的是服务关系而非单个进程。硬伤写在公告里：数据库从空开始，数据卷 fork 还在做——所以现在是「每人一份 staging」，不是真生产克隆；「快 5 倍」是厂商内部+外部测试者口径，无任务集和基线。
- 定价/开源：Free $0 含 $5/月用量（免绑卡，服务闲置睡眠）；Hobby $5/月、Pro $20/月，均含等额用量抵扣；token 按 provider 价零加价或自带账号；闭源。
- 与你的栈/动作：**收藏/小额试**。你并行派 agent 时真正的瓶颈常是共享环境互相踩；这个形态值得借鉴到自己的 Modal/CNB 流程（每 agent 一套隔离服务+空库种子）。真要试只用 Free 的 $5 额度跑一个带 Postgres 的小项目，验证 fork 速度和空库对测试结论的影响，别先迁主力。

## 4. Fastdive — 开源语音 computer-use：说话，它看屏点击
- 链接/来源：https://fastdive.velofy.co （PH #5，12-24 发布）
- 关键数字：PH 107 票 / 12 评论（同上快照）；本地 TTS 31 种语言免费无 key（厂商口径）。
- 做什么/机制：Mac 上一个常驻小指针：语音在本地转文字（声音不出机），你发话时把转写+屏幕截图+控件清单发给你选的模型，它在你正看的 App 里点击/打字/填表，还能圈画讲解。安全设计是亮点：发送/付款/删除/在聊天或终端按回车前必须等你在 Mac 上点击确认，视频里的声音冒充不了批准；Esc 立停。与 OpenAI Skydive 类产品比，差异在开源可审——但要授麦克风+辅助功能+录屏三项大权限，且 App 未经 Apple 公证，安装脚本先读再跑。
- 定价/开源：免费，Apache-2.0（Swift）；自带 Claude Code 订阅或 Claude/Google/OpenAI key；规划中 Pro $20/月、Max $100/月（含 AI，现为预约非开卖）；仅 macOS 26 + Apple Silicon。
- 与你的栈/动作：**忽略安装，收藏设计**。你主力是 Windows/Linux，这台跑不了；值得抄的是两条规则——危险动作只认本机点击确认、语音本地转写而截图才出机。以后给 PC1/PC2 做 computer-use 时直接套这个确认模型。

## 5. OpenSurgery — 浏览器里接管一台模拟腹腔镜手术
- 链接/来源：https://opensurgery.com （PH #7；免费账号，WebGL 2 + 鼠标键盘）
- 关键数字：PH 100 票 / 3 评论（同上快照）；7 个阶段（从暴露术野到取标本），PH 标价 $0。
- 做什么/机制：不是看手术视频——视频暂停时相机不动，它让你在抓持中途接管模拟腹腔镜胆囊切除，自己转 30° 腔镜，跑完复盘器械轨迹。作者是英国 NHS 外科背景 + 做人形机器人的兄弟；明说局限：单一解剖、组织行为简化、无力反馈、未经临床验证。非 AI 核心，入选因浏览器 3D 交互形态。
- 定价/开源：免费（需注册）；未见开源声明。
- 与你的栈/动作：**试玩 10 分钟，只看交互**。对 AgentScape 的参考点很具体：「观看→中途接管同一状态」正是你 object→capabilities→verification 闭环的人机同态版本；看它怎么处理接管瞬间的时间流（作者在 PH 论坛公开纠结过这点）、器械轨迹复盘怎么做成证据。医学真实性与你无关，别当训练工具。

## 6. PlainReq — Git 原生 .http API 客户端，请求就是纯文本文件
- 链接/来源：https://www.producthunt.com/products/plainreq （PH #10；VS Code Marketplace / Open VSX 已上架，扩展 claspware.plainreq）
- 关键数字：PH 87 票 / 21 评论（同上快照，评论数在前十里靠前，争议/讨论度高）；v1.0.0。
- 做什么/机制：VS Code/Cursor/Windsurf/VSCodium/code-server 扩展，REST+GraphQL 请求存为仓库 `.plainreq/collections/` 下的纯文本 .http 文件，非敏感变量进 plainreq.env.json 可进 PR diff，密钥进 OS SecretStorage，一键导入 Thunder Client v1.2 / Postman v2.0/v2.1。纯文本的隐性优势：coding agent 能直接读写请求文件，和后端路由一起改。v1.0.0 明说缺：多请求 `###` 分割、响应自动链式传参、multipart 文件包含。竞品 Bruno/Yaak/REST Client 免费开源，它赌的是零配置 IDE 体验。
- 定价/开源：核心免费（无限本地请求、无账号、称零遥测）；Pro $29 一次性（Gumroad，无订阅），加加密共享环境、结构化 JSON diff、批量运行、plainreq-cli；Pro 每 24 小时验一次 license、14 天离线宽限；源码开放情况未核实到。
- 与你的栈/动作：**试用免费核心**。你调 Modal/vLLM/SGLang 接口时，把常用请求以 .http 进仓，agent 和你看同一份、diff 可审；先验证它对流式响应和大 JSON 的处理，Pro 的批量 runner 等免费版用顺了再说，$29 不急。

## 7. git.gp — 把 GitHub 贡献图变成可驾驶的 3D 城市（非 AI，图形向）
- 链接/来源：https://git.gp （PH #2；12-19 公开可玩，12-21 X 发布，作者 Han Wang，Mintlify 联创）
- 关键数字：PH 170 票 / 7 评论（同上快照）；赛道覆盖最近 365 天，每日 UTC 午夜换新路线。
- 做什么/机制：输入 GitHub 用户名，有贡献的日子变高楼、空日变水面、最长 streak 变拱门，车在沿日历生成的路上跑。生成算法有真东西：每周多条候选街道，用动态规划按 10 周窗口打分最平滑路线（活跃日位置、弯道半径/方向、开阔水面岸线），每次提交前 5 周。浏览器 WebGL 2，键盘/触屏/手柄均可；发布成绩需 GitHub 登录，演示赛道免登录。仓库公开但无 license——只能看思路，不能抄代码/美术（已有仿作明确因此只借鉴）。
- 定价/开源：免费游玩；代码可见、无开源许可证。
- 与你的栈/动作：**试玩 + 收藏算法**。对 AgentScape 是现成案例：真实数据→可导航 3D 世界→可验证成绩（ghost 车+排行榜）。DP 选路那段值得单独读：它解决的正是「任意数据网格生成一条能跑通的路」，和你场景生成后保证可达性是同一类问题。

## 扫过没选
- Skylight（PH #3，156 票）：开源跨平台灵动岛，桌面小组件非 AI，与栈弱相关。
- ChatGPT Dot for Meetings（PH #6，102 票）：会议转写+待办，大厂功能线，形态无新意。
- Prismfold（PH #9，89 票）：折 iPhone 玩的万花筒相机，消费向。
- TAAFT 当日流：版本更新和 Ad 位为主；Uneed 抽查最高约 10 票营销工具；ai-bot.cn 的 RH-H3 Infinite 是 12-15 论文的迟到收录（8×RTX 5090 实时 H3 本身值得在 AI 技术线跟，但不占本期新品名额）。

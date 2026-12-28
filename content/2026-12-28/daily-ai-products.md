# 每日新 AI 产品 · 2026-12-28

扫描范围：Product Hunt 美西 12-27 周日榜 12 featured（hunted.space 12-27 22:11 PT 快照，全榜中位 104.5 票，严格 AI 类中位 98 票）；There's An AI For That 当日约 22–25 条，过滤版本更新/Ad 后无可核实新品入选（列表 Views/Saves 未能逐条抽取，如实标注）；Uneed 12-27 上架抽查约 24–30 个、逐核 13 个，票数普遍个位数，最高票 HitMind 41 票是 SEO 工具按规则淘汰；ai-bot.cn 最新 5 条（Orbital 为 7 月旧项目迟到收录、Ling-3.3-flash 与 ACE Music v1 Flash 已在 HF/ComfyUI 线报过，均不重复）；Future Tools 校准（新收录编程类均 1 票，只作观察）、Toolify 验真、StartupBase/Fazier 查漏无新鲜命中；周一辅助 Peerlist（新一周随机序、无排名证据）、TinyLaunch（今日上架评论基本为 0）、Indie Hackers、AppSumo（deal 非新品）、Devpost（黑客松原型）均无入选。入选 8 个，全部来自 PH；其中 4 个在中位以上，4 个低于中位靠机制/与你的栈强相关破格，已逐个点明。

## 1. T3 Code v0.1.18 — 一个窗口管所有 coding agent

- 链接/来源：https://t3.codes （仓库 pingdotgg/t3code），PH #2。
- 关键数字：PH 206 票/12 评论（12-27 22:11 PT 快照）；Toolify 月访问 1.8M、增长 +708.0K/+66.06%（Toolify 估算口径，12-27 抓取）；官网称 GitHub 108k+ stars（12-28）。
- 做什么/机制：不是新 agent，是 agent 之上的控制面：把本机已登录的 Claude Code、Codex、Cursor、OpenCode、Copilot、Antigravity、Pi 等（及任意 ACP agent）收进一个桌面/Web/手机界面，每个任务一条 thread、可绑独立 git worktree 防撞文件；v0.1.18 新增原生 Copilot、`/secret` 密钥传递、按需 MCP、托盘模式。与单 agent 桌面版的差别是跨厂商编排+用量汇总，不卖 token、不加价。
- 定价/开源：MIT 开源、免费无付费档；T3 Connect 远程连机免费 3 台主机（Pro 10 台/Premier 100 台，或走自己的 LAN/Tailscale 免费）；成本全在你已有的 agent 订阅。仍是 0.1.x，更新快、偶有破坏。
- 与你的关系/动作：**试用**。你 PC1/PC2 上 Codex、Claude Code 并行，T3 Connect 免费档正好覆盖两台机；门槛是先在 PC2 装 `npx t3@latest` 跑一周，看 thread/worktree 管理是否真比多终端省事，不行就删，零成本。

## 2. Blood Browser — 26 MB 从零写的无头浏览器，无 Chromium

- 链接/来源：https://bloodbrowser.context.dev/ （仓库 context-dot-dev/blood-browser），PH #3。
- 关键数字：PH 172 票/11 评论（同上快照）；12-25 开源，两天过 2,000 stars、12-27 约 3.2k stars；官方自测 933 页抓取内存 29 MB vs headless Chromium 1,011 MB，240 页 8 并发峰值 2.1 GB vs Chrome 2.7 GB（重页面优势收窄）；第三方实测启动中位 51 ms vs Chromium 214 ms。
- 做什么/机制：Context.dev 用新系统语言 Blood 从零写了 HTML/CSS 布局/JS 引擎/绘制，单文件 26 MB（Chromium 约 273 MB）；CLI 出 Markdown/JSON/截图/PDF，兼容 Playwright/Puppeteer/Selenium，内置 MCP 给 agent 当浏览器。与 Firecrawl 类云抓取的差别是本地单文件、零边际成本；代价是布局与 Chrome 有出入、不支持音视频、不隐藏身份。
- 定价/开源：MIT 开源免费，无付费档；付的是你自己的机器/代理/模型。**未做安全审计，TLS 代码未审计，官方明说别在有密钥的机器上打开不可信页面**；Windows 版实验性且无 MCP。
- 与你的关系/动作：**收藏+隔离试用**。对你抓公开页、给 agent 喂 Markdown 是 ego lite 之外的轻量备选；门槛是只在无密钥环境（如 VM 里）对公开页试 `npx -y @context-dot-dev/blood-browser markdown <url>`，登录态页面绝不碰，等安全审计或 1.0 再考虑进主力链。

## 3. Tower of HN — 把 HN 首页做成 30 层可走进去的 3D 塔

- 链接/来源：https://www.producthunt.com/products/tower-of-hn ，PH #4。
- 关键数字：PH 144 票/16 评论（同上快照）；免费无注册，手机可跑。
- 做什么/机制：HN 首页 30 个 story = 30 层楼，每个 thread 一张桌，评论者以头像围坐、用开源 Kokoro TTS（普通 CPU 可跑）在本地逐字朗读原评论，每人固定声线、朝回复对象转头、吵起来会站起来；可拖时间线回放整层讨论，点橙色 Y 跳回原帖。机制亮点是便宜的开源 CPU 语音让个人项目能实时给全站评论配音，这是两三年前云 TTS 预算烧不起的事。
- 定价/开源：免费，粉丝项目与 HN/YC 无关；语音模型 Kokoro 开源，产品本身未见开源声明。
- 与你的关系/动作：**收藏看机制**。这是 AgentScape「一切可交互」的现成参照：真实数据→空间映射→头像行为由文本情绪驱动；值得打开玩 5 分钟看它的交互编排，不必装任何东西。注意与今晚 HN 简报可能同题，产品角度只报这一遍。

## 4. Reverse API Engineer — 录网站真实请求，生成类型化 API client

- 链接/来源：https://reverseapi.dev （仓库 kalil0321/reverse-api-engineer），PH #5。
- 关键数字：PH 118 票/12 评论（同上快照）；GitHub 12-24 约 9,549 stars/903 forks，v0.19.0 于 12-23 发布；官网 demo：抓 Steam 100 个游戏数据 1 分 02 秒、模型成本 $0.11。
- 做什么/机制：给 URL+目标，你或 agent 浏览，工具录下页面真实发出的网络请求（HAR），再让你配置的 coding agent 后端写出带类型、鉴权、分页的 client 代码（Python/TS/Go/Java/C#/PHP/Ruby/C/PowerShell 10 种），还能生成 CLI/MCP server；产物是本地普通源码，不是托管服务。与 Firecrawl 的差别：Firecrawl 给你页面内容，它给你以后能反复调用的代码；与 Integuru（$499/月起托管维护）的差别是免费但站点改版要自己重跑。
- 定价/开源：MIT 开源免费，`uv tool install reverse-api-engineer`（Python 3.11+）；模型费走你自己的 Claude/Codex/Copilot/OpenCode 订阅或 Ollama 本地模型，支持 `--max-cost` 封顶。
- 与你的关系/动作：**试用**。你常要抓无公开 API 的站点数据（榜单、目录），这把手工 DevTools 抄请求变成一条命令；门槛是只对允许抓取的公开数据用，生成的 client 先审后跑，登录态 HAR 含 cookie 不要外传。

## 5. ElevenLabs Voice Design v4 — 一句话描述生成新声音（低于中位破格）

- 链接/来源：https://elevenlabs.io/voice-design ，PH #7。实际 12-16 已宣布、12-21 已上 API，PH 属延后上榜，点明。
- 关键数字：PH 98 票/8 评论（同上快照，恰在严格 AI 类中位 98 票）；一次生成 3 个候选，只按预览文本字符数收费一次、不乘 3。
- 做什么/机制：用文字描述（年龄/口音/音色/性格）从零造一个声音，而非克隆真人或挑库存声线；为 Eleven v4 优化，API 用 `model_id=eleven_ttv_v4`（注意 API 默认仍是 v2，不写就吃旧版）。与克隆路线的差别是零真人素材、版权干净；官方提醒设计声线在 v4 上表演感可能弱于旧模型，功能仍标 experimental。
- 定价/开源：闭源。Free $0/月 10,000 credits、3 个自制声线槽、**无商用授权**；Starter $6/月（首月 $1 至 1-12）30,000 credits 起可商用；Creator $22/月、Pro $99/月。API 合成 Eleven v4 $0.08/千字符、Turbo $0.04/千字符。
- 与你的关系/动作：**收藏，短剧配音备选**。顾总/沈清晚若要固定声线又不想克隆真人，免费档先造 3 个候选听感，满意再上 Starter 商用；门槛是中文描述生成的声线要实测咬字，别直接进正片。

## 6. Canva Dream Lab — 15+ 模型聚合工作室，视频含 MiniMax H3 Max（低于中位破格）

- 链接/来源：https://www.canva.com/dream-lab ，PH #8。实际 12-15/16 已重做上线，PH 延后上榜，点明。
- 关键数字：PH 96 票/5 评论（同上快照）；15+ 模型一个选择器，最多 16 张参考图，可同镜头多模型对比。
- 做什么/机制：Canva 把原来的 AI 生图 Dream Lab 重做成图/视频/音频一站：图像含 GPT Image 2.6、Seedream 5、Ideogram 4.5、Z-Image Turbo 等，视频含 **MiniMax H3 Max**、Seedance 2.5/2.0、Kling 4.0 Flash，音频 Eleven Music/MiniMax Music 2.6；生成完直接在 Canva 编辑器里收尾。本质是大厂多模型聚合，和你的 ComfyUI 自托管路线相反，价值在横评入口：同一提示词在 H3 Max 与 Seedance/Kling 之间当场对比。
- 定价/开源：闭源。Free/Pro/Business 均可用，消耗每月 AI allowance（Canva 不公布具体次数，生成前有占比条）；Pro 美区 $18/月或 $144/年，Business $25/人/月；Enterprise/Education 暂无视频音频。
- 与你的关系/动作：**忽略订阅、免费档横评**。只用 Free 档拿你短剧的一个镜头提示词跑 H3 Max vs Seedance 2.5 对照，看云端 H3 Max 与你本地 Pika H3 的差距；allowance 不透明，不要为它付 Pro。

## 7. Learning Loop Lab — 276 节动态图解课，免费无登录（低于中位破格）

- 链接/来源：https://lllab.space ，PH #10。
- 关键数字：PH 90 票/8 评论（同上快照）；12 门课 276 节，其中 AI 三门 71 节（Claude agents 25 节、Google ADK 21 节、AI 模型原理 25 节，含 embedding/attention/MCP/context compaction/evals）。
- 做什么/机制：每节课是一张可步进的等距动态图解：先看请求/数据一步步流动，再读对应代码，键盘导航、带 token/成本计数、链回 Anthropic/Google/HF/arXiv 原文。图解是示意动画不是真执行，数字已标注；内容快照至 12-25，agent SDK 更新快是它的保鲜风险。
- 定价/开源：免费、无登录、无 API key，进度存浏览器本地；未见付费档与开源声明。
- 与你的关系/动作：**收藏试学**。正对你「图解小步、纯文字过脑就走」的学法；门槛是挑 AI 模型原理里 attention 一节 10 分钟步进完，能复述再继续整门，不行就关掉零损失。

## 8. KineForge Walker — 浏览器里真跑 MuJoCo 物理的人形机器人（低于中位破格）

- 链接/来源：https://huggingface.co/spaces/KineforgeLab/kineforge-walker ，PH #11。
- 关键数字：PH 84 票/6 评论（同上快照）；约 70K 参数四层 MLP（73→256→128→128→20，Int16 量化）驱动 20 个关节，MuJoCo WASM 全在浏览器跑、零服务器调用；训练是 2,048 个并行仿真机器人在一台笔记本 CPU 上跑 77 分钟（约第 5 分钟站立、第 10 分钟迈步、第 12 分钟过三道标记）。
- 做什么/机制：拖滑杆回放 77 分钟 RL 训练全程（摔倒→站立→迈步→转身），实时模式可点地板引路、推它测平衡恢复；还保留了早期髋关节装反导致「螃蟹横走」的错误机身可切换对照——把失败模式摆在工具栏上，而不是只放成品视频。
- 定价/开源：免费游玩；代码/网络/美术在 KineForge Open Weights License 1.0 下可学习折腾，商用需付费授权；纯仿真、从未上真机。
- 与你的关系/动作：**收藏看机制**。对 AgentScape 的启发是「物理验证可视化」：策略+物理全塞进浏览器、训练过程可回放可扰动，正是你要的「AI 操作正确且能证明」的演示形态；打开推它两下看恢复动作即可，不必下载。

## 扫过未选

- Hy4.1-flash（PH #6，111 票）：腾讯混元 220B/12B 激活开源权重，12-24 已发布，HF/vLLM 线已报，不重复。
- Product Hunt Wrapped 2026（#1，222 票）、Traversal 远程桌面（#9）、whatthefuck.in（#12）：非 AI，淘汰。
- Uneed：OpenQodex（0 票，开源 pre-push 审查：22 个扫描器+独立 agent 裁决，机制好但零热度，观察）；Voxmelt（0 票，Windows 离线听写，Pro $49 买断，收藏级）；Crawlora（2 票，抓取 API+MCP，同类多降权）。
- Future Tools 校准：Lyriks（1 票，从存量代码反向恢复规格、确定性校验，AGPL 自托管，与「可验证」同构，收藏级观察）；Pairloom/Eggie/BugQuill 均 1 票观察。
- ai-bot.cn：Orbital（1.3k stars 但 7 月旧项目、近两周日增约 1.9 stars，迟到收录不推）；TapNow/YouArt 为教程实测文非新品。

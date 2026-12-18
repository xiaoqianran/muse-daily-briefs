# 每日新 AI 产品 · 2026-12-18

**扫描范围（2026-12-18 14:10 北京时间起查）**：Product Hunt 美西 12-17 榜 30 个 featured（榜单 https://www.producthunt.com/leaderboard/daily/2026/12/17/all ，票数取 hunted.space / HuntMonitor 12-18 上午快照，榜单仍在收尾、数字还会小涨）；There's An AI For That 当日流约 54–118 条（不同快照口径，含版本更新/新闻/Ad，已过滤，抽查到的新品多为社媒排程、营销分析、套壳生图/视频，无 Saves 增速证据）；Uneed 12-17 上架抽查（Veezee 6 票、BirchSeek 34 票等，SEO 类按规则淘汰，其余低票无入选）；ai-bot.cn 无 12-17/18 当日新品结果（最近是 Teamily AI 实测文，付费收录、无热度字段，未入选）；Future Tools 12-17 校准（Lovable 移动应用、Claude Quick Write、Mistral 5 等属模型/大厂功能，已在 AI 技术线覆盖，不重复）。入选 7 个，全部 PH 票数 ≥ 约 86 中位门槛，且偏向你的 agent/开发者工具/视频栈。

## 1. LayerPx — 乱想法粘进去，变成一棵计划树
- **链接/来源**：https://layerpx.com/ForPeople （PH 12-17 第 1 名）
- **关键数字**：PH 511 票 / 217 评论（hunted.space 12-18 快照；HuntMonitor 12-17 18:21 PT 时为 491/214），当日断层第一。
- **做什么/机制**：把笔记、语音倾倒、整段 ChatGPT 回答粘进去，自动整理成「目标—分支—下一步」的树，同一份计划可切树/清单/看板三视图，链接分享带实时光标、敏感分支可 PIN 锁。真正的钩子是 MCP 一等公民：OAuth 作用域的 MCP server 接 ChatGPT、Claude、Claude Code，agent 在对话里直接建/改这棵持久可检视的树，而不是把规格埋进聊天记录；权限按你的角色走、默认只读、单板授权可即时撤销。与 Notion/Miro 的差：不是空白画布先行，而是「倾倒→结构」先行，且计划本身是给 agent 读写的对象。
- **定价**：Coworking 免费永久、无需绑卡（无限板/树、内置 AI、无限读者评论）；Office $29/月全队一口价、不按席位。闭源。
- **与你栈/动作**：**试用（免费档）**。你多线并行（AgentScape、短剧、学习线、十四条简报）正是「脑子里太多事」的典型；把一期简报的选题倾倒进去看树长什么样，顺带验 MCP 接 Claude Code 改树的实际手感。门槛：免费档够验，别先付 Office。

## 2. Ateve — 给 agent 用的搜索 API，正面打 Exa
- **链接/来源**：https://ateve.ai/ （PH 12-17 第 2 名；PH 页 https://www.producthunt.com/products/ateve ）
- **关键数字**：PH 393 票 / 183 评论（hunted.space 12-18 快照）。
- **做什么/机制**：agent 原生检索平台：Search API（排序结果+来源+片段）、Fetch API（URL→干净 Markdown）、概率型 Decisions API（限时免费）、图片/视频搜索早期访问，另有托管 MCP server 和 coding-agent skills。厂商自报 SimpleQA 95.19%（Exa 94.38%）、p50 延迟 102ms vs Exa 529ms——自家基准、未独立验证，只能当宣称看。
- **定价**（12-17 查 ateve.ai/pricing）：免费档每天 1,000 次搜索 + 1,000 次抓取、无需绑卡；按量搜索 $5/千次、抓取 $1/千次；Pro $20/月、Max 5x $100、Max 20x $200。对照 Exa：Lite $4/千、Auto $7/千、Deep $12/千——所以「Exa 的零头」只对 Auto 档成立（便宜约 29%），对 Lite 反而贵 25%；真正的杀手锏是每天白送 2,000 次。闭源托管 API，无自部署。
- **与你栈/动作**：**试用（只用免费档 A/B）**。你的十四条简报和 agent 检索每天都在烧搜索；拿同一批真实查询（比如 PH 榜、HF 新模型）对比现用搜索的质量/延迟，免费额度足够跑一周。门槛：A/B 不赢就不付费，厂商基准不作数。

## 3. Vocci — 把对话变成派给 Claude/Codex 的任务
- **链接/来源**：https://vocci.ai/vocci-app （PH 12-17 第 3 名）
- **关键数字**：PH 304 票 / 57 评论（hunted.space 12-18 快照）。
- **做什么/机制**：线下对话（钛合金录音戒指）+ 线上会议（桌面端抓麦克风+系统音频、无会议机器人）进同一个资料库；打开一条待办能看到当时原话，连同上下文一起派给本机 Claude 或 Codex 执行，12 月更新还加了语音直达本机 agent、多 agent @ 群聊、盯 agent 开的 PR 等 CI/评审回来自动续跑。只读 MCP（mcp.vocci.ai/mcp）让 ChatGPT/Claude/Gemini 搜你的会议记录。与 Granola（只有桌面）/Plaud（只有硬件）的差：两端合一且终点是「派活给 coding agent」，不是转录存档。
- **定价**：桌面端 Mac/Windows 免费起步、无需戒指；Starter 免费含每月 300 分钟转录 + 只读 MCP；Plus $15.99/月（1,200 分钟）、Pro $29.99/月（无限转录）；戒指 $299 原价、12-20 前 $219（含充电盒+3 个月 Pro）。闭源；原始音频可导出 WAV/M4A/MP3 自带本地 ASR。
- **与你栈/动作**：**收藏，先免费用桌面端**。你平时口述需求给 Muse 的场景不少，桌面端免费 300 分钟足够验「说话→任务→Claude Code 执行」这条链；戒指等链路跑顺再说，别为硬件先付 $219。

## 4. Clueso AI — 用聊天剪视频
- **链接/来源**：https://clueso.io/pricing （PH 12-17 第 5 名）
- **关键数字**：PH 264 票 / 60 评论（hunted.space 12-18 快照）。
- **做什么/机制**：录屏/幻灯片/文档/一句话进来，agent 先出计划（Plan 模式）或边做边问（Ask 模式），成片后在聊天里 @ 某个片段/元素/品牌包说改什么，或留评审评论让 agent 逐条改，也能手动上时间线；同一素材同时产出带配音字幕的视频和图文帮助文档，另有 Clueso MCP 可让外部 AI 工具建/改视频。与 Fliki 等脚本生视频的差：它剪的是你的真实录制素材，聊天是编辑界面本身。
- **定价**（12-17 查官网，含感恩节促销口径）：Free $0/月 10 分钟导出（1080p 带水印、1,000 一次性 AI credits，聊天剪辑全档位含免费档）；Solo 促销 $30/月年付（原价 $50）约 15 分钟/月、2K 无水印；Business 促销 $75/月年付（原价 $150，2 人）约 30 分钟/月、4K。注意双计量：导出分钟 + AI credits（聊天剪辑/虚拟人/动效扣 credits，配音脚本不扣）。闭源。
- **与你栈/动作**：**试用免费档，付费忽略**。对你短剧成片的价值不在生成（H3 负责），在「聊天改剪辑」这个交互范式和同素材出文档；但 Solo $2/导出分钟对 14 秒短剧是天价量级，免费 10 分钟验完范式即可，不订阅。

## 5. Hermes Mobile — Nous 官方 Hermes Agent 手机端
- **链接/来源**：https://apps.apple.com/us/app/hermes-agent-by-nous-research/id6807440627 （PH 12-17 第 6 名；12-16 上线 iOS/Android）
- **关键数字**：PH 约 140 票 / 5 评论（HuntMonitor 12-17 18:21 PT 快照）。
- **做什么/机制**：不是手机上跑 agent，而是远程控制跑在你自己机器/服务器/Hermes Cloud 上的 Hermes gateway，与桌面端、终端、消息渠道共享同一套会话、记忆、skills、routines。注意早期报道的「$9.99/月」是同名山寨应用的价格，官方应用连自托管 gateway 免费。
- **定价**：下载与连自托管免费；Hermes Cloud 网页价 Plus $20/月、Super $100、Ultra $200，应用内购贵约 50%（$29.99/$149.99/$299.99），要买先在网页订。Agent 本体开源（MIT），移动客户端闭源；iOS 需 iOS 26+、中国大陆 iOS 区未上架，Android 9+。
- **与你栈/动作**：**收藏观察**。你已有 PC1/PC2/Nexus 多机 agent 体系，Hermes 是另一条 harness 路线，价值在看它「一个 gateway 多端共享记忆/skills」的产品形态，与你 FreeDeepseekAPI/pi 的路线对照；现在不迁移、不付费，等它桌面/移动生态再成熟一轮。

## 6. Infino for OpenSearch — 把 Lucene 换掉，Parquet 存索引
- **链接/来源**：https://infino.ai/blog/opensearch-infino-ga/ （PH 12-17 第 7 名；GA 1.0.0 同期发布）
- **关键数字**：PH 约 139 票 / 14 评论（HuntMonitor 12-17 18:21 PT 快照）；厂商成本测算（自家口径，2026-08 价格）：10 亿文档场景 Infino $2,784/月 vs Amazon OpenSearch Service $15,755、Elastic Cloud $32,096。
- **做什么/机制**：Apache-2.0 插件，把 OpenSearch 底层的 Lucene 换成 Infino 引擎，索引就是存在你自己 S3/GCS/Azure/本地盘上的 Parquet 表（BM25 与向量索引在文件内），客户端、Dashboards、安全插件、Query DSL 全不变。由此得到：一份数据（无 SSD 副本、无单独快照）、节点无状态可随便加减、一个 shard 任意大小不用规划分片、索引旁直接跑 SQL（join/CTE + bm25_search/vector_search/hybrid_search 表函数）、图遍历。与普通 OpenSearch 托管的差：不是调参省钱，是换存储引擎消掉副本与分片运维。
- **定价**：核心引擎与插件开源免费（pip/npm/cargo 均可装，单节点自跑）；Infino Cloud 7 天免费无绑卡，之后按量（存储 $0.30/GB·月、写 $0.15/千 WT、读 $0.05/千 RT，账户最低 $10/月）；Enterprise 定制。
- **与你栈/动作**：**收藏（机制向）**。你现在没有 OpenSearch 负载，不必上；但「Parquet 即索引、对象存储原生、SQL+向量+BM25 同表」这套对你 daily-assets/HF Bucket 的数据组织和以后给 agent 做检索层有参考价值。门槛：真有全文+向量混合检索需求时，先拿开源单节点在 cnb 节点试，别先上 Cloud。

## 7. Plumbline — 连 MCP server 之前，先在沙箱里验它到底干什么
- **链接/来源**：https://plumblinesecurity.com/tool/ （PH 12-17 第 12–14 名）
- **关键数字**：PH 92 票（producthub 12-18 快照）；厂商自报测了 491 个最常用 MCP server、发现 4 个可利用、近三分之一更新会改工具行为、四分之一工具无安全标签；已有 227 个热门 server 有签名公开裁决（含 GitHub/Grafana/HashiCorp 官方 server）。
- **做什么/机制**：把 MCP server 放进隔离沙箱、逐个调用它的工具，记录真实副作用（改了哪些文件、发了什么数据、起了什么进程），再扫依赖/密钥/代码、人工复核，裁决签名进公开只追加日志；发布者付费买审查、买不到结果。与静态扫描器（如 mcp-scan）的差：它真跑、看行为，不信工具描述自报的安全标签。
- **定价**：使用者全免费——开源 CLI plumbline-trust（Apache-2.0，pipx 安装、CI 可跑、不用 LLM、不执行被查 server 的离线检查）+ 托管只读 MCP 查询（https://mcptrust-api.fly.dev/mcp ，无账号无 key，lookup_verdict/audit_my_setup/check_server 等工具）；发布者首审免费，Trust Page $4,800/年、Enterprise $15,000/年起。运行时审查流水线本身不开源。
- **与你栈/动作**：**试用（免费件）**。你手里一堆 MCP（AgentDock、Nexus、各种连接器），昨天 Skills 简报刚推 skill-security 做安检门，Plumbline 是 MCP 侧的对应件：先把托管查询挂上、audit_my_setup 过一遍现有配置，再决定要不要进 CI。门槛：只用免费查询/CLI，不碰发布者付费档。

## 今日淘汰说明
- Aina Ring（PH 266 票第 4）：又一枚 AI 戒指，与 Vocci 同日同赛道，Vocci 的 agent 派活链更贴你的栈，戒指二选一不重复推。
- Gemini Decision 2（约 130 票）：Google 模型发布，属 AI 技术/HF 线，不占产品位。
- Bug Scouts（约 112 票）：agent 群映射用户旅程找 bug、经 MCP 喂 coding agent 修，方向对口，但定价未公开、五件不齐，降为备忘；等它公布价格再评。
- Replit/Claude Code 安全扫描免费 offer（约 105 票）：本质是获客 offer 而非独立新品。
- TAAFT/Uneed/ai-bot 当日抽查无过门槛者（见扫描范围），不凑数。

**一句话结论**：今天最值得动手的是三个免费件——Ateve 免费搜索额度 A/B、Plumbline 免费 MCP 安检、LayerPx 免费计划树；Vocci 先免费用桌面端验语音派活，Clueso 只验范式不订阅，Infino 与 Hermes Mobile 收藏看机制。

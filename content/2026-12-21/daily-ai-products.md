# 每日新 AI 产品 · 2026-12-21

扫描范围：Product Hunt 美西 12-20 周日榜 17 个 featured（HuntMonitor 12-20 18:27 PT 快照，榜首 198 分，周日量级低于工作日）；There's An AI For That 当日流约 29 条（多为 Sim AI/Qwen Code 等版本更新，按规则不算新品，无入选）；Uneed 12-20 上架抽查 13 条（最高 ClaimHit 25 票，其余个位数，SEO/营销/套壳居多，无入选）；ai-bot.cn 最新收录为 Mistral 5、Gemini Helium、LibTV Arena 等模型/榜单线，已在 AI 技术/HF 线覆盖，无热度字段未入选；Future Tools 12-14–20 校准为大厂模型与功能更新，已在线覆盖。周一辅助源 Peerlist Launchpad/TinyLaunch/Indie Hackers/AppSumo/Devpost 本周轮次刚开、无可核热度的新品入选。入选 7 个，均为 PH 当日榜且与 agent/开发者栈相关；Rocky 77 票、Hue #11、Helmo 83 票与 Perch 同类或定价未公开，未入选。

## 1. ZizkaDB — https://github.com/ZIZKA-AI-SL/ZizkaDB（来源：PH #1）
- 关键数字：PH 198 分/63 评论（HuntMonitor 2026-12-20 18:27 PT 快照），当日第一，领先第二名 28 分。
- 做什么/机制：给 AI agent 的合规审计数据库，跑在 Postgres 上；每步决策链接到导致它的上一步（因果链），事件 SHA-256 校验和+哈希链防篡改，可 `why()` 查原因、`at()` 查任意时刻 agent 所知状态、`verify_chain()` 验链；带 MCP server（MIT）、Python/TypeScript SDK，对 EU AI Act 第 12 条/DORA/GDPR 记录要求做映射。与 LangSmith 类 tracing 的差别：tracing 是给人看的观测，它是给审计员验的不可篡改记录，且自托管数据不出门。
- 定价/开源：开源版 AGPL-3.0 免费自托管（限 1 agent/1 API key）；托管云 Pro €29/月（5 万事件）、Team €69/月（10 万事件），VPC 企业版年费询价（EveryDev 2026-12-06 口径）。
- 与你栈关系+动作：**收藏**。你 CNB/PC1/PC2 多机 agent 与简报流水线目前靠日志文件追责；若以后 agent 要动真实账号/资金，这类因果审计层是现成件。门槛：先看它 1.0 SDK 兼容承诺是否兑现，多 agent 要上云版才解锁，单机试用免费版足够验证。

## 2. Morgen MCP — https://www.morgen.so/for-ai（来源：PH #2）
- 关键数字：PH 170 分/14 评论（同上快照），从 #9 爬到 #2。
- 做什么/机制：日历+任务聚合应用 Morgen 的远程 MCP server（beta，`mcp.morgen.so/mcp`），Claude/ChatGPT/Cursor 一条连接读写你所有已连日历（Google/Outlook/iCloud/Fastmail/Zoho/CalDAV 六家）的事件、Morgen 任务与标签，并只读 Todoist/Notion/Linear/ClickUp/Google Tasks 等外部任务。差别在广度：官方 Google Calendar 连接器只管 Google 一家，它把六家日历+八家任务收进一个 MCP；短板是外部任务只读、改不了 Linear 任务。
- 定价/开源：无免费档，Pro $15/月（年付）或 $30/月（月付），14 天试用免卡；试用过期后 MCP 能连但不能读写。闭源。
- 与你栈关系+动作：**忽略（除非你日历分散）**。你已有 Google Calendar 连接器直连，单一家日历用不上聚合层；只有当 iCloud/Outlook 与 Google 并存且要 agent 跨家排期时才值 $15/月。

## 3. Aureum — https://aureum-eo.ai/pricing（来源：PH #3）
- 关键数字：PH 134 分/54 评论（同上快照），评论密度为当日最高一档。
- 做什么/机制：自然语言问卫星——问某港口/工厂/数据中心「现在什么情况」，它调光学（Sentinel-2）+ SAR 雷达（穿云、昼夜）+多光谱影像，给带拍摄日期的证据报告；另有 100+ 专家预置 tracker（海峡、港口、AI 基建）做每日盯守。差别：传统卫星影像按 km²/景卖原始文件（光学约 $15+/单、SAR $450+/单）还要自己 GIS 分析，它把取数+判读打包成问答；注意影像非实时视频，光学日到周级、雷达数日重访，PH 帖称 200+ tracker/API 已含，定价页写 100+/API coming soon，以定价页为准。
- 定价/开源：Free $0/月 1,000 credits（约 10 次回答，免卡）；Pro $35/月或年付 $28/月，2,500 credits+增强光学；credits 补充包 $9.99 起。闭源。
- 与你栈关系+动作：**试用免费档**。与生成栈弱相关，但「带日期证据的物理世界核查」是新兴形态，免费 10 次足够验它对数据中心/港口类问题的判读质量；门槛：别为 tracker 每日盯守付费，credits 烧得快（每日盯守 30 credits/天）。

## 4. Fish Audio Realtime1-Mini — https://fish.audio/realtime1-mini/（来源：PH #4）
- 关键数字：PH 122 分/3 评论（同上快照）；Artificial Analysis Speech-to-Speech Index 84.9（2026-12-13 榜，23 个系统第 5、开源权重最高），托管 $1.20/会话小时，高分竞品 $4.15–4.80/小时。
- 做什么/机制：全双工语音 agent 开源权重（12-14 发布）：Thinker 35B MoE/3B 激活（源自 Qwen3.5-35B-A3B+Qwen3-Omni 音频编码器）直接听原始音频推理、无转写中间层，262k 上下文；ATD 转向检测每 320ms 判断说完/停顿/附和，免单独 VAD。厂商数：单 B200 首 token 77–85ms（持久会话），单 H200 跑 640 路 ATD；权重 BF16 约 72GB、全量下载约 82GB，且不含语音输出权重、需另接 TTS。
- 定价/开源：托管 API $1.20/小时按秒计（OpenAI Realtime 协议）；权重为 Fish Audio Community License v1.1，非 OSI 开源——年营收 <$500k 商用免费，超限或对外提供托管服务需另签授权。
- 与你栈关系+动作：**收藏/小额试 API**。你短剧配音与语音线目前是离线 TTS，这条是实时对话形态；$1.20/小时比 GPT-Live 类便宜约 3.5 倍，值得拿 1 小时量验中文全双工打断效果。自托管门槛高（B200 级+自备 TTS+授权限制），别先上权重。

## 5. Perch — https://perchnotch.vercel.app（来源：PH #8）
- 关键数字：PH 89 分/3 评论（同上快照）；同日同类 Helmo 83 分、NotchOne #17，三款刘海 agent 监控同日上榜。
- 做什么/机制：原生 Swift Mac 应用，把 Claude Code/Codex 等约 10 个编码 agent 的会话状态塞进刘海：谁在跑、谁等你批准、配额按当前速度何时耗尽，两 agent 改同一文件会警告，还能回放你离开时发生了什么。差别在冲突警告与配额预测，普通菜单栏状态灯没有。注意与同名 perchapp.dev（asafofer）不是同一产品，PH 这款仓库为 github.com/ishyverma/perch。
- 定价/开源：免费、全功能，代码在 GitHub；未做 Apple 公证，首次需在系统设置放行；需 Apple Silicon+macOS 14+。
- 与你栈关系+动作：**忽略**。你的 agent 主力在 CNB Linux 与 PC1/PC2 Windows，不在 Mac 本地多开终端；形态可借鉴——「多 agent 并行时谁卡在批准上」正是你简报并发的痛点，但解法应在调度层而非刘海。

## 6. Upwind — https://github.com/arkorlab/upwind（来源：PH #9）
- 关键数字：PH 86 分/4 评论（同上快照）；npm 0.6.0（12-17 口径），pre-1.0。
- 做什么/机制：把现有 Next.js 应用部署到自有 Cloudflare Workers 或普通 Node 服务器的开源 adapter+runtime，走 Next.js 官方 Adapter API（16.2+）从你自己的 `next build` 取路由与预渲染页，打成自包含 `.arkor/` 包，不 fork Next.js、不改应用代码，保留 Turbopack/Cache Components/Server Actions，本地 D1/KV/R2/Durable Objects 与生产同构。差别：OpenNext 逆向 `.next/` 内部、vinext 用 Vite 重实现 Next API，它是唯一走官方 API 的中间路线；带 `/llms.txt` 与 `/__upwind` 状态页供编码 agent 自查。
- 定价/开源：MIT 或 Apache-2.0 双选，免费；部署到 Cloudflare 需 Workers Paid（$5/月起），本地 dev/build/preview 免账号。
- 与你栈关系+动作：**收藏**。你有 NextLab 等 Next.js 项目与 Pages 归档站；若以后要把简报站/作品站从 Vercel/Pages 迁到自有 Cloudflare 且不想改代码，这是候选。门槛：pre-1.0 包格式会变、要求 Next 16.2+ 与 Node 24.10+，先在非生产项目三命令本地验证再谈迁移。

## 7. Tarry — https://www.producthunt.com/products/tarry（来源：PH #14）
- 关键数字：PH 当日 #14/17（2026-12-20 榜，票数未抽取到，低于当日 top10 的 83 分线），凭形态入选而非热度。
- 做什么/机制：手机聊天、你自己的 PC 跑 AI 的个人助理：Claude Code/Codex 在核心 PC 上执行，结果落成可查的待办/书签/日历/笔记；PC 关机时 AI 请求排队、待办日历照常可用；Gmail 尚待 Google 验证、仅测试账号，Ollama 支持在路上。差别：常驻 agent 宿主是你已有机器而非租的 VM，数据与执行都在本地。
- 定价/开源：免费，MIT 开源，单用户单核心 PC。
- 与你栈关系+动作：**收藏看形态**。与你 AgentDock PC1/PC2「自有机器当 agent 宿主」的路线同构，差别在它把产出结构化成待办/笔记而非裸命令执行；可借鉴其排队与结果落盘设计，不必替换现有通道。门槛：Gmail 未过审、Ollama 未落地，等这两项再评估试装。

未入选备忘：Hue（#11，模拟 Gmail/Slack 测 agent，定价未公开、无自助注册，待公布再评）；Rocky（77 票，BYOK/BYOC 代码审查，$299/人/月或年付 $199，单人栈太贵）；Rebound Mixtape/FolderKlick/Boop Diary 与栈弱相关；Uneed 的 CopperOS（MIT 浏览器 agent）无票数证据，单源降权。

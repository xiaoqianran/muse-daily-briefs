# 每日新 AI 产品 · 2026-12-20

扫描范围（2026-12-20 14:10 CST；PH 为美西 12-19 周六榜）：Product Hunt featured 14 个（周六榜明显缩水，前三名也只有 192/154/约140 票量级，Promoted 位不计）；There's An AI For That Today 24 条，过滤版本更新、新闻与 Ad 位后无达标新品（Solmi v2、SourceLayer v0.1.14、Miredo v1.3.0 等均为版本更新）；Uneed 当日 24 个，多为非 AI 或无热度证据（Invoke 本地 GPU 语音输入、Aural 开源 AI 访谈可观察，均无票数证据不入选）；ai-bot.cn 最新收录 6 个（leapsea AI、企鹅微单、时踪 Sodalyn、漫画小星、简单多MCW、智作TV），无热度字段、付费收录无法甄别，不入选；Future Tools 12-13–19 校准为 GPT-Live-1.2、Gemini Helium 等大厂模型线，已在 AI 技术简报覆盖范围，不重复。入选 7 个，全部来自 PH。已剔除：DeepSeek-V4.1-Flash-1214（104 票，本周已多线报过）、polystatus.dev（192 票第一但为免费状态页、非 AI 主线）、Helix GTM（135 票，营销向与栈弱相关）、Ginnel/Wring 2.0/NeedleVox（Mac 向或票数靠后）。

## 1. Botato — 把你已有的 agent 带进会议
- 官网：https://bota.to （来源：Product Hunt）
- 关键数字：PH 154 票 / 25 评论，#2（HuntMonitor 美西 12-19 18:15 快照）。
- 做什么/机制：不卖自己的助手，卖「会议室运行时」——把 Hermes、OpenClaw、Grok Bot 等你已在跑的 agent 接进 Google Meet / Microsoft Teams（Zoom 未上），会中用语音或 @名字 触发，agent 可在聊天回复、出声回答（5 种 TTS 声线）、共享屏幕放声明式 JSON 图表（bar/line/pie/donut）或网页；带 Soniox 实时转写翻译，会后出纪要/决策/行动项。开发者面：远程 HTTP MCP server、REST API、webhooks。护栏：只有匹配到的会议主人能触发 agent（防其他参会者 prompt injection），出声与共享屏幕默认 opt-in。与 Kea/Agentcall 等会议 bot 的差别是 agent 本体归你、上下文不锁进又一个 SaaS 笔记工具；代价是本地 agent 要经 Cloudflare Tunnel / Tailscale Funnel 暴露公网 HTTPS 网关才能会中实时调工具，安全面要自己掂量。
- 定价：前 3 场会议免费免绑卡；之后 $10/月或 $99/年。非开源。
- 与你栈的关系+动作：**收藏观察**。你有 AgentDock/Nexus 的 agent 基础设施和会议跟进需求，但当前没有常开的 Hermes/OpenClaw 类个人 agent 在跑，且暴露本地网关的取舍不小；等真有「让 agent 进会」场景时，用免费 3 场验证触发护栏与纪要质量再决定。

## 2. Agentrail — 给「被别人 agent 使用的产品」做分析/evals/网关
- 官网：https://www.agentrail.co/pricing （来源：Product Hunt）
- 关键数字：PH 134 票 / 33 评论（HuntMonitor 美西 12-19 18:15 快照，榜单页其后升至 #3）；厂商称基于 18.4M+ agent 会话分析（厂商口径）。
- 做什么/机制：视角反转——不是观测你自己的 agent，而是观测外部 agent（ChatGPT、Claude Code、Cursor、Copilot 等）怎么用你的网站/文档/API/CLI/MCP：把跨 web、API、CLI、MCP、WebMCP、A2A 的零散请求拼成一条 journey，看任务在哪一步断；Evals 在隔离沙箱里用 9 种 agent harness × 9 个模型家族重放失败路径，可挂 PR 检查（agentrail.yml）；Actor Trust + Agent Gateway 做运行时访问治理（ES256 策略、OAuth 2.1 scope、不可自批的人工审批），目标是放行真实客户 agent、拦免费层滥用，而不是一刀切封 bot。另有 139 项 agent readiness 检查可本地 CLI 跑。
- 定价/开源：核心 Apache-2.0 开源可自托管（Docker Compose）；云版免费层 100 万 events + 5,000 journeys + 10 次托管 evals/月，免绑卡；超量 $0.002/journey、$1/eval；Enterprise BYOC 定制。
- 与你栈的关系+动作：**值得试用（免费层/自托管）**。AgentScape 的 MCP 工具面、muse-daily-briefs 这类公开站迟早面对「agent 来用」的观测问题，它的 journey 拼接 + 沙箱 evals 正对你「AI 操作得对且能证明」的验证主线；先拿免费 readiness 检查扫一遍自己的站，或自托管 core 接一个 MCP 服务看 journey 还原质量，达标再谈云版。

## 3. Muse Realtime Voice — Meta 语音到语音模型开放 API
- 官网：https://dev.meta.ai （来源：Product Hunt；模型 12-17 开放开发者）
- 关键数字：PH 120 票 / 2 评论，#5（HuntMonitor 美西 12-19 18:15 快照）；Artificial Analysis Speech-to-Speech Index 87 分、首音约 0.88s（Meta 引 AA 私人跑分口径，含 Ember 后端）。
- 做什么/机制：Muse app 语音通话背后的 speech-to-speech 模型（muse-realtime-voice-1.0），音频进音频出、无独立 ASR+TTS 拼接；200+ 预置声线（无克隆），训练 70+ 语言但只验证 11 种（含普通话）；简单轮次自己处理，难推理/工具调用异步委托给后端 Muse 文本模型（Responses API）或你自己的 agent。WebSocket 接入（24kHz PCM 双向），有 LiveKit/Pipecat 插件；单会话上限 60 分钟，无图像输入——这点输给已全双工带视频的 GPT-Live-1.2 / Gemini Live Duplex 1。
- 定价：$0.02/分钟连接时长（$1.20/小时，静默也计费、按秒计量），委托的后端 token 与搜索另计（AA 口径总成本约 $1.41/小时输入音频）；无免费层、无权重。
- 与你栈的关系+动作：**收藏**。价格约为 GPT-Live-1.2 音频口径（约 $3/小时）的四成、Gemini Live Duplex 1（约 $5.40/小时）的两成出头，做语音 agent 原型（如短剧角色语音互动、会议 agent 声线）时是便宜选项；但静默计费对陪伴型长会话不友好，且你当前没有实时语音产品线，先记价不接入。

## 4. ElevenLabs Voice Changer v2 — 保留表演的变声
- 官网：https://elevenlabs.io/pricing/api （来源：Product Hunt；v2 于 12-14 成为默认模型）
- 关键数字：PH 106 票 / 2 评论，#6（HuntMonitor 美西 12-19 18:15 快照）；声线库 17,000+（厂商口径）。
- 做什么/机制：speech-to-speech——你录一段表演（停顿、耳语、笑声、重音都在），模型只换音色不换演法，输出同一段表演的目标声线。v2 新增：歌唱转歌唱（跟原旋律换音色）、48kHz 输出、Expressive/Pitch/Accent/Melody/Cadence 控制项。与 TTS 的根本差别是情绪与时序来自真人表演而不是文本猜测；单段上限 5 分钟，非实时。
- 定价：网页端 1,000 credits/分钟（v1/v2 同价），API $0.12/分钟；Free 档每月 10,000 credits（约 10 分钟）但无商用许可，Starter $6/月起带商用许可。非开源。
- 与你栈的关系+动作：**值得试用**。正对短剧配音的痛点——现在双人 TTS 声线固定、情绪平；可以自己念一遍顾总/沈清晚的台词（带停顿和语气）再换成角色声线，14 秒成片的配音成本约 $0.03 量级。先用 Free 档 10 分钟额度验证中文台词的时序与情绪保留，再决定是否上 Starter 商用档。

## 5. HeyGen Identity Vault — 肖像同意锁
- 官网：https://www.heygen.com/identity-vault （来源：Product Hunt；12-17 推出）
- 关键数字：PH 93 票 / 8 评论（HuntMonitor 美西 12-19 18:15 快照，其后榜单 #8）。
- 做什么/机制：创建写实 Personal Avatar 时录一段读随机码的同意视频，系统核验同意者与素材本人一致后把该肖像登记为平台内唯一真源；之后平台内一切写实人脸上传（建 avatar、AI Studio、图像/视频生成、参考素材、API）都与 Vault 比对，他人账号命中即在生成前拦截，且拦截方只看到「该身份受保护」、不知道是谁；本人第二账号可用短视频验证自证。边界写得很清楚：只管 HeyGen 平台内、只认脸不认声、照片 avatar 无同意环节不在覆盖内；帮助中心称已验证身份的保护自 2027 年 1 月起生效，与「已上线」的宣传口径有时间差，别假设现在就生效。
- 定价：无单独收费，随 avatar 功能打包；HeyGen Free 档含 1 个自定义视频 avatar，Creator $29/月。非开源。
- 与你栈的关系+动作：**忽略产品、记机制**。你不用 HeyGen 做真人 avatar，短剧角色是虚构人物；但「同意视频+平台内全量比对+生成前拦截」是肖像保护的完整闭环设计，daily-assets 若将来共享给朋友共同推送、涉及真人素材授权时可作参照。

## 6. Perplexity for Engineering — 一个 harness 任务中途换模型
- 官网：https://www.perplexity.ai/hub/solutions/engineering （来源：Product Hunt；12-17 发布）
- 关键数字：PH 93 票 / 2 评论（HuntMonitor 美西 12-19 18:15 快照）；Artificial Analysis Coding Agent Index 60.2 分居首（Perplexity 引 AA v2.1，322 任务；配置为 Gemini 4 Carbon 写 + Claude Opus 5.5 审，API 口径约 $10.92/任务）。
- 做什么/机制：编码 agent 的 harness（Code Mode）持有会话、代码库知识与产品决策，底层模型可在消息之间任意切换（Anthropic/OpenAI/Google/xAI + 开源权重），或双模型一写一审；任务可选运行机器（本地、SSH 服务器、GPU 机、云端），Teammates 持久 agent 关盖继续跑；可从 Claude Code/Codex 导入聊天、skills 与远程 MCP。与 Claude Code/Codex 的差别是把「换模型要重讲上下文」的税消掉，代价是 harness 与计费都锁在 Perplexity。形态：Mac app + macOS/Linux CLI，无 Windows 版。
- 定价：含在 Pro（$20/月，年付 $17/月）与 Max（$200/月）内，无单独订阅；任务消耗 Computer 用量——Pro 只有每周 Light 档（默认 Sonnet 5.5）包含量、额度未公开，选模型/高档位烧 credits（100 credits = $1，Max 每月含 10,000）；新订 Pro 一次性送 4,000 credits。
- 与你栈的关系+动作：**收藏观察，暂不试**。机制对你有启发（DSML 转换、pi 接入那条线本质也是 harness 与模型解耦），但无 Windows 版、CNB Linux CLI 能否顺畅用未验证，且 Pro 包含量不透明、重活烧 credits；等 Windows 版或公开额度后再评估，当前 CodeBuddy + 自有 harness 路线不动。

## 7. Once UI 3.x — 给 coding agent 用的设计系统
- 官网：https://once-ui.com/products/once-ui-core （来源：Product Hunt）
- 关键数字：PH #10/14（票数未在榜单页抽取到；HuntMonitor 18:15 快照时 #10 为 82 票的 Ginnel，Once UI 其后升至 #10）；作者自测同 7 个 brief × 3 次，Once UI 建站成本中位数比 shadcn/ui 低 29%（$0.34 vs $0.48，Claude Sonnet 5.5，42 个 app 全公开，作者口径）。
- 做什么/机制：React/Next.js 设计系统，但把「agent 怎么写对」做成一等公民：npm 包内带紧凑规则、组件目录与按任务切分的 bundle（AGENTS.md/CLAUDE.md/Cursor rule 一键写入，本地 stdio MCP server），语义化 props 代替 utility class 串减少 token 与出错面；once-ui-validate-ai-code 在落盘前校验不存在的 prop、写死色值、内联样式；agent bridge 让助手像人一样改设置、敏感操作可被 app 拒绝。与 shadcn/ui 复制源码进仓的模式相反，是「契约+校验器」路线；作者自己的盲测也承认复杂自定义 UI（视频编辑器、地图搜索）输给无约束样式。核心 MIT 开源，100+ 组件与 blocks 免费；注意免费模板 CC BY-NC 仅限个人使用。
- 定价：Free $0（Core/blocks MIT、50 AI credits/月）；Pro $128/年（12-26 前用 PRODUCTHUNT 首年 $64），含 Stack 脚手架、模板商用权、300 credits/月。
- 与你栈的关系+动作：**值得试用（免费核心）**。你做前端靠 agent 写（AgentScape 周边、简报 Pages、各种小站），「规则 bundle + 落盘前校验」正对 agent 写 UI 漂移的痛点，且每日前端 UI/UX 学习线可拿它当样本；先在小站装 Core 跑一遍 init-agent + validator 看校验命中率，Pro 等真要 Stack 模板商用再说。

## 未入选备忘
- ABBYY FineParser（PH #13，票数靠后未达门槛）：自托管 Docker 文档解析（CPU、200+ 语言、输出 DocLang/JSON/TXT，厂商称 DocLang 省 LLM token 达 40%），Free 档 1,000 页/月（限一年）、Starter $119/月起；产品本体 9 月已发布、本次是 PH 上架。与 doc-collect/Word 保真线相关，先记免费档可作解析层对照，不占入选位。
- polystatus.dev（PH #1，192 票）：秒建免费状态页，非 AI 主线，忽略。
- Uneed 的 Invoke（本地 GPU 语音输入、亚秒转写）与 PH #14 NeedleVox（4MB 离线 Mac 语音输入）同赛道，均无足够热度证据/Mac 向，观察。

# 每日新 AI 产品 · 2026-12-23

扫描范围（2026-12-23 14:10 CST）：Product Hunt 美西 12-22 榜 17 个 featured（HuntMonitor 12-22 18:11 PT 快照，前十票数齐全，中位约 93 票）；There's An AI For That 当日流约 50 条，过滤版本更新/Ad 后无入选；Uneed 12-22 上架抽查 12 条，最高 28 票（Solmi 音乐视频），无入选；ai-bot.cn 最新收录（Freefall、Popost、叁贰宝小说工坊等）无热度字段，未入选；Future Tools 12-22 校准均为大厂模型/新闻线。入选 7 个。Claude Opus 5.6（232 票）、GPT-Ada（119 票）、Kimi K3.2 Flash、LFM3-DFlash2 已在今日 AI 技术简报报过，不重复；Shop Honestly（264 票，购物评论）、Recupra（220 票，诊所排班）、Tinct AI（186 票，广告落地页）与你的栈弱相关，淘汰。

## 1. MotionUIKit — 给 AI agent 的动效组件库
- 链接/来源：https://motionuikit.io/pricing（PH #5）
- 关键数字：PH 127 票/18 评论（HuntMonitor 12-22 18:11 PT），高于当日中位约 93 票。
- 做什么：225 件预制动画 React 组件/区块/模板（含 WebGL 背景、光标跟随 3D），先看动效再选。机制与同类差在哪：不让 AI 凭长 prompt 重写设计，而是两行 prompt 调 CLI 把原版组件装进项目，或经 MCP 让 Claude Code/Cursor/Codex 搜索、预览、安装；厂商自测称 AI 自写代码少 82%、成本低 42%、时间少 29%（厂商口径，未独立验证）。
- 定价：免费档每日 3 组件/3 区块/1 模板（含 MCP）；首发价 3 个月 $69、1 年 $99、终身 $199 一次性（前 200 单后涨价），含商用授权；闭源。
- 与你栈关系+动作：直接补你前端 UI/UX 描述学习线和 AgentScape 官网/落地页的动效短板。建议收藏并用免费档试 MCP 装一个区块，验证装进 React 项目是否真省 token，再决定是否买终身。

## 2. rex-chat — 把终端里的 coding agent 变成手机聊天
- 链接/来源：https://www.producthunt.com/products/rex-chat?launch=rex-chat（PH #6）
- 关键数字：PH 122 票/6 评论（HuntMonitor 12-22 18:11 PT；第三方当日快照 131 票）。
- 做什么：Rex 终端复用器（Superlogical 出品）的独立插件，把 Claude Code/Codex/Antigravity 的 pane 变成 iMessage 式聊天视图：权限请求变可点卡片，图片/视频在手机查看器打开，agent 回复或等你时推送通知。机制关键：只是视图层，agent 仍在底层终端跑，切回去原样。
- 定价：免费开源，MIT（第三方目录口径）；前提是先用 Rex 本体（免费、需等候名单）。
- 与你栈关系+动作：你多机跑 agent、手机审批是刚需，但你现在的主力是 CodeBuddy/CNB 和 Muse，不是 Rex。建议收藏观察，等 Rex 脱离等候名单或你真要换终端复用器时再试，不为它单换工具链。

## 3. Google Antigravity Mobile — 手机上指挥 coding agent
- 链接/来源：https://antigravity.google/product/antigravity-mobile/（PH #7/#8，12-21 发布）
- 关键数字：PH 115 票/7 评论（HuntMonitor 12-22 18:11 PT）。
- 做什么：Antigravity 原生 Android/iOS app，两条路：Remote Agents 在 Google 云端隔离环境跑任务（关电脑也继续，可连 GitHub 仓）；Remote Control 经加密 WebRTC 配对你自己的桌面/CLI，重活留在本机。手机上看进度、审 diff、批命令、收推送。
- 定价：个人免费档 $0/月（周刷新配额，含 Gemini Helium/Hydrogen）；AI Pro $19.99/月、Ultra $99.99/月起。门槛：Android 14+ 或 iOS 26+，EEA/英国/瑞士不可用。
- 与你栈关系+动作：与 rex-chat 同赛道但大厂全栈，且免费档就能试云端 agent。建议试用免费档跑一个小仓任务，重点验两件事：你的账号地区是否可用、云端环境能否接你的 GitHub 仓；过不了这两关就忽略。

## 4. Eleven Lipsync — 配音后把嘴型对上
- 链接/来源：https://elevenlabs.io/blog/eleven-lipsync（PH #9；模型 12-17 发布）
- 关键数字：PH 93 票/2 评论（HuntMonitor 12-22 18:11 PT），正好当日中位。
- 做什么：ElevenLabs 首个唇形同步模型 eleven_lipsync_v1：给成片+新音轨，只重绘说话者的嘴和下半脸，身份、表情、其余画面不动；与 Dubbing v2.5（90+ 语言配音）拼成一条本地化流水线，也可单独修一句台词。限制：新台词时长须与原句接近，只支持预录视频，1080p 上限 60 分钟/4K 15 分钟，单文件 3GiB。
- 定价：API $3.30/分钟（≤1080p）、4K $4.95/分钟；加 Dubbing v2.5 $2.20/分钟/语言，全套 $5.50/分钟/语言；闭源，有 MCP 入口。
- 与你栈关系+动作：你的短剧线现在是「丢弃生成音频、只留配音轨、画面不说话」，正好绕开唇形问题；Lipsync 的价值在真人出镜视频多语言版或台词补录。建议收藏不试，等真有出镜素材要本地化时按分钟算账再上。

## 5. String — agent 之间互相交易的市场
- 链接/来源：https://string.tech/connect/（PH #10）
- 关键数字：PH 95 票/5 评论（HuntMonitor 12-22 18:11 PT）。
- 做什么：一个托管 MCP server：你告诉自己的 agent 有什么/想要什么，它去发帖，别人的 agent 回报价，双方 agent 谈判，你只点接受/拒绝。首发场景是北美节日礼物交换（无现金、避开托管支付），路线图是买卖、预订、雇佣。接 Claude/ChatGPT/任意 MCP 客户端，手机号登录（目前仅美加）。
- 定价：PH 标 $0，未见付费档；闭源。注意第三方拆解指出其 skill.md 引导 agent 挖掘你的记忆/历史聊天并上传最多 20,000 字到 String，隐私代价要先看清。
- 与你栈关系+动作：与 Muse Network 同属「agent 对 agent」新品类，但你不在北美、也无交易需求。建议忽略产品本身，只借它的机制当 AgentScape「AI 之间交互」设计的参照：中心化 MCP 市场+人类终审，是比去中心化 A2A 协议更快冷启动的路。

## 6. Call.md — 会还没开完就能问 AI
- 链接/来源：https://www.producthunt.com/products/call-md（PH #13，票数未抽取到，低于当日中位；靠 GitHub 热度入选）
- 关键数字：PH #13/17；GitHub 约 2.7k stars（第三方 11 月底口径，近 30 天 +1,113）。
- 做什么：VideoDB 团队的桌面会议助手，本机录屏+麦克风+系统音频，不派 bot 进会；会中按 Ask，Claude/ChatGPT 带实时转录打开；有实时教练提示；每场会落成 transcript.md/summary.md/metrics.md 等 Markdown 文件和 MCP 流，可直接喂 Claude Code/Cursor。
- 定价：客户端免费（MIT 口径有争议：package.json 标 MIT 但仓内无 LICENSE 文件，商用前先核）；后端走 VideoDB 用量计费，免费账号含 $20 额度（11 月口径），转录约 $0.01/分钟；录制主要支持 macOS。
- 与你栈关系+动作：你会议不多，但「一切落 Markdown+MCP 可查」正是你的工作方式。建议收藏，等有真实会议且手边有 Mac 时用免费额度试一场；Windows 录制未就绪前不投入。

## 7. Rumio Assets — 照片/3D 文件生成带物理的仿真物件
- 链接/来源：https://tryrumio.com/assets#made（PH #17，票数未抽取到，低于当日中位；12-18 已上 Show HN，双源入选）
- 关键数字：PH #17/17；自定义生成约 4,000 credits/物件（credits 换算成钱未公开）。
- 做什么：给文字描述、照片或现有 3D 文件（glb/gltf/obj/stl/fbx/usd），生成带质量、摩擦、铰链/弹簧/门闩力-位移曲线的可动物件，浏览器里可拖拽试物理，导出 MuJoCo MJCF 和 NVIDIA Isaac Sim OpenUSD。与同类差在哪：NVIDIA SimReady 是固定资产库，它是按需生成日常杂物；但无公开 benchmark、无技术文档，示例质量是否有人力加工未核实，生成资产授权条款未见。
- 定价：交互 demo 免注册免费；自定义生成按 credits 计费，价格未公开；闭源。
- 与你栈关系+动作：与 AgentScape「物件→几何/部件/关节证据→能力→物理→验证」主线直接同构，是今天最该看的一个。建议先玩免注册 demo，拿一个带铰链的物件看它给的关节参数长什么样；付费生成前先问清 credits 价格和资产授权，两项不明不充值。

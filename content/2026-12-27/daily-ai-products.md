# 每日新 AI 产品 · 2026-12-27

扫描范围（2026-12-27 14:10 CST，PH 为美西 12-26 周六榜）：Product Hunt featured 9 个（HuntMonitor 12-26 18:28 PT 快照，中位约 117 票，另抽查榜单至 #41）；There's An AI For That just-released 抽查约 40 条，多为版本更新/Ad/套壳，无入选；Uneed 12-26 上架抽查（See Maker AI 13 票、Scrumpy 5 票等，低票/营销向，无入选）；ai-bot.cn 无当日可核热度新品；Future Tools 校准无新增命中。入选 8 个，全部来自 PH，其中 RickshawBench 为 PH+Show HN 双源破格。GPT-6.2 Cyber（PH #3，155 票）属模型线，已在 AI 技术/HF 线覆盖范围，不重复推。

## 1. Google Flow Agent — https://www.producthunt.com/products/google-flow/launches/google-flow-agent （来源：PH）
- 关键数字：PH #1，193 票/5 评论（HuntMonitor 2026-12-26 18:28 PT 快照）；产品 12-15 已发布 early access，PH 为 12-26 上榜。
- 做什么/机制：Flow 里的 agent 在一个聊天里规划、生成、配乐、剪辑最长 60 秒多镜头视频，可单换一个镜头或改标题不用重做全片；带旁白与 Lyria 配乐。与普通文生视频差在它是「分镜+生成+剪辑」编排层，不是单 clip 生成器；Google 未公布每个镜头实际调用哪个视频模型。
- 定价：仅 Google AI Ultra early access（桌面 web），Ultra $99.99/月起（10,000 Flow credits/月，$199.99 档 25,000）；预览期 agent 规划不扣 credits，生成图片/视频按正常 Flow credits 扣。免费档无此 agent。
- 与你栈关系+动作：**收藏观望，不为它升级 Ultra**。对你短剧/H3 的价值是分镜编排与单镜头替换的交互范式，可借思路到 ComfyUI 分段审批；等 2027 年初 wider rollout 落到低档再试。

## 2. Second Brain for AI 4.2 — https://www.thesecondbrain.dev （来源：PH）
- 关键数字：PH #2，185 票/27 评论（同上快照）；GitHub rahilp/second-brain-cloudflare 约 981–1,006 stars（12-26/27 口径不一），作者称 9 月以来 5,000+ 下载。
- 做什么/机制：给 Claude、ChatGPT、Cursor、Copilot、Codex CLI 等 MCP 客户端共用一层语义记忆，跑在你自己的 Cloudflare 账号（Workers+D1+Vectorize+Workers AI+KV），按语义召回不是关键词。4.2 新增聊天内 Memory Explorer、每次修改可 undo（14 天回收站）、事实随时间更新保留历史。与各家自带记忆差在跨工具共享且数据不在厂商 SaaS。
- 定价：免费、MIT 开源，无付费档；个人用量落在 Cloudflare 免费额度内，桌面 app（Mac/Windows）约 2 分钟开通，无需终端。
- 与你栈关系+动作：**值得试用（门槛：先想清存什么）**。你多工具并行（CodeBuddy/Codex/Muse）正是它的场景；但召回会吃 token，官方也建议只存决策/结论不存每条回复。先小范围存项目决策，别把全部记忆迁过去。

## 3. Loglane — https://loglane.dev/ （来源：PH）
- 关键数字：PH #4，138 票/5 评论（同上快照）；12-23 发布，12-24 出 v1.6.0 Agents 视图。
- 做什么/机制：OpenTelemetry 原生可观测平台，日志/链路/指标全落在你自己的 Cloudflare 账号：全量事件存 R2 的 Apache Iceberg 表，采样副本进 Analytics Engine 做快图表/告警。内置覆盖全 API 的 MCP server，coding agent 可自己查日志找故障、验证修复；另有 agent 遥测视图（模型成本、工具调用、失败、死循环）。与 Datadog/Sentry 差在自托管+agent 一等公民，Sentry SDK 可只换 DSN 接入。
- 定价：MIT 开源自托管免费（12-23 首发 PolyForm Noncommercial，当天改 MIT）；需 Cloudflare Workers Paid $5/月起+R2 用量；Loglane Cloud 托管版 early access，价格未公布。
- 与你栈关系+动作：**收藏，暂不部署**。你现在没有长期跑的生产服务需要它；但「agent 查遥测自证修复」与 AgentScape 的可验证路线同构，等有线上服务再上。注意图表是采样估计值，不是精确计数。

## 4. Figma for ChatGPT — https://www.figma.com/blog/figma-plugin-in-chatgpt/ （来源：PH）
- 关键数字：PH #5，117 票/3 评论（同上快照，恰为当日中位）；功能 12-15 扩到 FigJam/Specs/Slides，12-17 出企业托管授权。
- 做什么/机制：在 ChatGPT 里直接打开并编辑真实 Figma Design/FigJam/Specs/Slides 画布，实时协作，可让 ChatGPT 在画布上做变体、把 Spec 交接给代码。与「聊天里生成一张图」差在操作的是可继续编辑的真实文件，不是图片。
- 定价：插件本身无单独价格；Figma Starter 免费（500 AI credits/月、150/天上限），Professional 全席 $16/月年付（3,000 credits/月）；Figma agent 动作扣 Figma AI credits，ChatGPT 侧动作计 OpenAI 用量，双预算。
- 与你栈关系+动作：**忽略为主**。你前端/UI 学习线用的是代码与图鉴，不靠 Figma 协作；只有要把设计稿交接给 coding agent 时才有价值，免费档足够尝鲜，别为它开 Professional。

## 5. SolidCraft — https://github.com/tangency-labs/solidcraft （来源：PH）
- 关键数字：PH #6，104 票/5 评论（同上快照，略低于中位，靠多源热度入选）；GitHub 约 23,120 stars（12-27 前后口径），12-26 发 v0.73.0。
- 做什么/机制：纯 Rust 从零写的参数化 3D CAD（对标 Fusion 360），草图+约束+特征时间线，改尺寸整模重建；桌面/浏览器/CLI 同一核心，内置 MCP server 与 Agent 对话面板，coding agent 可直接建/改毫米级零件并保留可检视的特征树。与文生 3D 网格差在产出是可编辑参数模型不是一团三角面。第三方 12-21 实测：Claude/GPT/Gemini 经其 MCP 各建 24 个测试件全部精确（FreeCAD 测量），Claude 约 31 秒/$0.24 一件。
- 定价：免费开源，MIT 或 Apache-2.0 双许可；只付你所用模型的 API 费。
- 与你栈关系+动作：**今日最值得试**。与 AgentScape「一切可交互+可验证」和你 Blender 线直接相关：agent 建模+参数可改+特征树可查，是现成的对照样本。先在 PC 上装浏览器版，让 agent 建一个带约束的简单件，验证改尺寸重建是否真稳；注意它自称 early，复杂曲面/CAM 仍有缺口。

## 6. ThinkRail — https://thinkrail.ai/ （来源：PH）
- 关键数字：PH #7，98 票/6 评论（同上快照，低于中位，靠栈相关入选）；当前版 0.6.1（12-24），JetBrains InnovationHub 孵化项目。
- 做什么/机制：JetBrains 的开源 agentic IDE，把 pi coding agent 嵌进进程，Monaco 编辑器+git worktree 隔离工作区（每个任务一份代码副本）+终端+带 review 评论的 diff+agent 维护的 SPEC.md 规格图，聊天实时显示 token/成本。与多 agent 聚合器差在它只押一个引擎（pi），卖点是规格图与 worktree 隔离。
- 定价：免费，Apache-2.0，无自有账号；模型费付给所连 provider（JetBrains AI 或自带 key 经 pi 接入）。
- 与你栈关系+动作：**收藏观察**。你已有 CodeBuddy/CC Switch 路线，不缺 IDE；价值在看 JetBrains 怎么设计 spec 图与成本可见性，等它出 1.0 或 pi 成为你主力再试。孵化项目、0.x，无内置沙箱。

## 7. Google Stitch Skills — https://github.com/google-labs-code/stitch-skills （来源：PH）
- 关键数字：PH #9，86 票/4 评论（同上快照，低于中位破格）；仓库 12-20/21 快照约 18,575 stars，16 个 skills。
- 做什么/机制：Google Labs 官方的 Agent Skills 库，教 coding agent 调用 Stitch MCP server 做设计到代码：生成界面、提取 DESIGN.md、转 React/shadcn/React Native/Remotion、把代码推回 Stitch。分 stitch-design/build/utilities 三个插件包，兼容 Claude Code/Codex/Cursor 等。与单点生图差在它把设计规范（DESIGN.md）做成 agent 可读写的中间层。
- 定价：skills 库 Apache-2.0 免费；Stitch 本身是免费 Labs 产品（需 Google 账号+API key），生成额度未正式公布，无付费档。
- 与你栈关系+动作：**可小试**。与你前端 UI/UX 学习线、AgentScape 界面工作相关，DESIGN.md 的思路可直接借。门槛：安装走未固定版本的 npx，且 upload-to-stitch 会让 agent 从本地配置取 API key（有确认门）；只装需要的单个 skill，别全量 `--skill '*'`，key 不要进 git。

## 8. RickshawBench — https://rickshawbench.com （来源：PH+Show HN 双源）
- 关键数字：PH #13（票数未抽取到，低于 featured 中位，靠双源+3D 相关破格）；站内盲投 12-26 约 1,319–1,359 票，10 个模型、120 个生成结果，排名均为 provisional。
- 做什么/机制：同一道题、同一时间预算，让各家 coding agent 从零用 Three.js（或 Three.js+Blender）建一辆写实人力车，访客盲投对比，可旋转检视、下载源码看它怎么建的。12-26 榜单：GPT-6.3 Astra 87.7% 第一，Claude Opus 5.6 80.0%，Claude Sonnet 5.6 75.5%（用时约一半），Mistral Large 4 垫底 9.7%；前二置信区间重叠，名次未定。
- 定价：免费，Price 0 USD；prompt/源码/结果全公开。
- 与你栈关系+动作：**值得看源码，不必投票**。它直接回答「哪个模型写 Three.js/Blender 3D 代码最强」，与 AgentScape 和你 Blender 场景线相关；下载前三名的源码看建模手法，比榜单本身有用。单题（人力车）样本，别把排名当通用 3D 能力结论。

## 扫过未选
- Vercel Racing Club（PH #8，87 票）：AI 模型训练赛车手的浏览器游戏，展示 Sandbox/Workflow/Gateway，与你栈弱相关。
- GPT-6.2 Cyber（PH #3，155 票）：模型线，不在本简报重复。
- Uneed 的 See Maker AI（13 票）：Seedance/Kling/H3 聚合套壳，无热度证据，淘汰；Scrumpy 等非 AI 主线。
- TAAFT 当日流：版本更新/Ad/套壳为主，无 Saves 增速可核的新品。

归档：content/2026-12-27/daily-ai-products.md（推送结果见日志/报告尾注）。

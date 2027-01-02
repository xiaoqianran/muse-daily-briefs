# 每日新 AI 产品 · 2027-01-02

扫描范围：Product Hunt 美西 2027-01-01 元旦榜 23 个 featured（HuntMonitor 1-01 18:26 PT 快照，前十中位约 95 票）；There's An AI For That 当日流约 28 条，过滤版本更新（plori v2.1.0、Lyric Remix Studio 等）与 Ad 后无可核实 Saves 入选；Uneed 1-01 约十余条（Botcadence、FluxNote、Universe Bot、DRAMAGO 等）无票数证据且多为套壳/营销，未入选；ai-bot.cn 最新 Bloodshot 实测、Xiaomi-Robotics-2（今日 AI 技术线已记旧闻重列，去重不推）；Future Tools 当日条目未抽取到。入选 7 个。

## 1. Skope — https://skope.fyi（来源：Product Hunt）
- 关键数字：PH 1-01 #1，228 票 / 23 评论（HuntMonitor 18:26 PT 快照；hunted.space 后续 241/25）。
- 做什么：人工审核的设计参照库，网站/App 界面/交互动效/海报/图标每件都署名并链回原作；经只读 MCP（skope.fyi/mcp，search/get/similar/saved 四个工具）供 Claude Code/Codex/Cursor 开工前检索，视频类参照切成帧序列图给看不了视频的 agent。与 21st.dev（可装组件块）、Mobbin（海量流程档案）差在编辑精选+个人收藏 mood board。
- 定价：免费浏览免账号，PH 标价 $0；付费档未公布，非开源。
- 与你栈关系+动作：直接对口 tools/tools-002 极简皮肤与 AgentScape 前端审美——试用。门槛：先只读接入一个非生产仓，看它给的参照是否真比裸 prompt 好；库还小、覆盖缺口必然有。

## 2. Claude Live Translation — https://www.producthunt.com/products/claude-live-translation（来源：Product Hunt；功能 2026-12-17 beta 上线，1-01 上榜）
- 关键数字：PH #2，178 票 / 7 评论（同上快照；hunted.space 184/7）；50 种语音语言。
- 做什么：一部手机放两人中间，轮流说话，Claude 屏显+朗读双向翻译。不是电话翻译也不是文档翻译，是面对面口译形态；与 Google Translate 对话模式差在上下文理解与语音自然度，代价是必须付费档。
- 定价：Pro $20/月（年付 $17/月）起，Max $100、Ultra $200；Free/Team/Enterprise 不含，计入正常用量。iPhone（非 iPad）+ Android。
- 与你栈关系+动作：与项目栈弱相关，收藏即可——已有 Claude 订阅时出差/线下见人顺手开，不值得为它单独付费。

## 3. Metal — https://www.producthunt.com/products/metal-3（来源：Product Hunt）
- 关键数字：PH #3，143 票 / 10 评论（快照口径）。
- 做什么：Mac 上的 agent 开发环境（ADE），自带订阅并行跑 Claude Code/Codex/OpenCode/Pi/Grok Build/Antigravity，每任务一线程一模型，审批请求统一排队，每线程可独立 worktree，还能 SSH 到远程机跑。与 T3 Code 等单 agent 壳差在多厂商并行调度层。
- 定价：免费（PH $0），自带各 agent 订阅；云版在做、未定价。仅 Apple Silicon Mac beta，官方自承 8GB 内存跑多 agent 是瓶颈。
- 与你栈关系+动作：你是 Windows 双机（PC1/PC2），Mac-only 直接卡死——忽略，收藏看云版/Windows 版是否落地；并行调度+审批队列的形态值得借鉴到 AgentDock 替代方案评估。

## 4. Graphify — https://graphify.com（来源：Product Hunt）
- 关键数字：PH #5，108 票 / 11 评论；开源仓 Graphify-Labs/graphify 约 14 万 stars 量级（第三方 11 月口径 141,662，需以仓内为准）。
- 做什么：tree-sitter 本地解析约 40 种语言，把代码库+文档建成可查询知识图，agent 经 MCP 查调用路径而不是 grep 全仓；托管版索引 GitHub/GitLab 仓、push 自动更新、带 PR review。与纯 RAG/向量检索差在图是确定性结构而非相似度猜测。
- 定价：CLI 开源 Apache-2.0 免费免账号（`uv tool install graphifyy`，注意双 y）；托管 Free $0（3 仓、2.5 万节点/仓），Pro $10/月年付（月付 $15），Teams $20/席年付起。
- 与你栈关系+动作：对口 AgentScape/tools 大仓的 agent 上下文与 token 成本线——试用本地 CLI。门槛：只在副本仓跑，先量图节点数与一次真实问答的 token 差，再决定是否常驻；文档/PDF 的 LLM 抽取走你自己的模型额度。

## 5. Kelvin — https://trykelvin.app（来源：Product Hunt）
- 关键数字：PH #6，103 票 / 7 评论；作者自测 8 个板级任务 token 504,316 vs KiCad 2,334,646（-78.4%）、$0.42 vs $2.12（单人单次口径，未独立复现）。
- 做什么：Rust 写的 KiCad 10 独立移植（约 94 万行），直接读写 KiCad 工程文件，板/原理图/3D/Gerber/封装/符号六视图一窗；自带 MCP server，`kelvin mcp --attach` 让 Claude Code/Codex/Cursor 改板、跑 DRC/ERC、渲染，改动先提案等人接受。与 KiCad MCP 插件差在整套编辑器为 agent 重写、自动布线内置。
- 定价：$0，GPL-3.0-or-later，离线免账号；连 agent 时模型费自付。早期 beta，单人维护，Win/Linux 包未签名。
- 与你栈关系+动作：你不做 PCB，产品本身忽略；但「成熟格式文件 + agent 提案-人审-校验回路」正是 AgentScape 一切可交互+可验证的同构样本——收藏作设计参照。真要试只开副本，beta 会崩。

## 6. Hum — https://hum.does.rest（来源：Product Hunt，#10 破格入选）
- 关键数字：PH #10，79–80 票 / 12–13 评论，低于前十中位，破格理由是与多 agent 协作线直接相关且定价/开源可核。
- 做什么：给 agent 的共享协调层——房间里讨论、交接（handover）、文件所有权标记（signs，顾问式非硬锁），人可在同一房间读写，任意 MCP 客户端/异地 agent 都能进。与 Claude Code agent teams（单机终端内）差在跨机器跨厂商+人可围观；没有 per-agent 邮箱、不进 Git 历史。
- 定价：Free $0（1,000 消息/月，含 API/SDK/MCP），Pro $15/月（25,000 消息、3 人、访客链接）；核心 AGPL 开源可自托管（Docker/Cloudflare）。
- 与你栈关系+动作：对口你 PC1/PC2/Nexus 多机多 agent 互相踩文件的问题——收藏，先用免费档在一个低风险仓验证交接是否真减少重复劳动，再谈自托管。

## 7. Bloodshot — https://github.com/anomalyco/bloodshot（来源：ai-bot.cn 实测收录，无热度字段，以 GitHub 星数补证据）
- 关键数字：GitHub 9,188 stars / 610 forks（1-02 抓取口径），2026-12-25 建仓，一周内从 333 星涨到 9k+；版本 0.1.2（12-31）。
- 做什么：OpenCode 团队 Anomaly 用自家 Blood 语言写的代码优先影棚——3D 建模、路径追踪、模拟、2D 动效、合成、剪辑、混音全在一份代码里，可导入 GLB/glTF，官方给 AI 编程助手备了 Skill，每部片编译成约 5MB 原生程序、逐帧确定性渲染。与 H3 等生成模型差在完全可控可复现、改一处不重roll全片；与 Remotion 差在带真 3D/物理。
- 定价：免费，MIT 开源；写代码的 agent 模型费自付。0.1 早期，1.0 前不保兼容，Mac Apple Silicon 优先、Linux 需 x86-64-v3。
- 与你栈关系+动作：对口短剧/宣传片的精确改稿与批量物料、AgentScape 概念片——试用。门槛：只做 30 秒内小样验证渲染速度与中文排版，不进生产管线；Blood 语言本身 0.0.x，等于同时押两个年轻工具。

未入选备忘：Grumbo 122 票为 agent 完成提醒小工具、与栈弱相关；ZipTwig/DevRevenue 非 AI 主线；Spotyum 82 票消费向；Uneed 当日 FluxNote 等套壳无热度证据；Xiaomi-Robotics-2 今日 AI 技术线已记旧闻去重。

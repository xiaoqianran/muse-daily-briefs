# Skills 每日推荐 · 2026-12-29

扫描范围（今日实抓）：① LinklyAI/best-skills 2026-12-29 数据（trending-7d/rising/best-100/most-active/official-100/top-installs 各 100 条 + skills-sh raw 1,800 行）+ skills.sh 原站复核 50 个候选详情页——注意 skills.sh 三榜（All Time/Trending/Hot）今日页面字节完全相同无法区分，增速改用 All Time 周序列末值 vs 前值，与前几日一致；`*.surge.sh`/`*-kit` 仿冒源连续第三天 0 条。All Time 600 条剔除 30 天已推后，正增速且周量 ≥500 的只有 41 条，且被飞书系（21 条整仓共享）与 Higgsfield 系（9 条整仓共享）占满——头部普遍负增速，疑假期周。② sickn33/agentic-awesome-skills（4,028 个，55,782★ 源仓口径）：昨日未核的 v23.6.0（12-27，31 新增）逐条核完 + v23.7.0（12-28，19 新增），共 50 个过筛。③ VoltAgent/claude-code-skills（38,679★，最后推送 12-27 批量合并约 18 个新收录，12-28/29 无新提交）；github/awesome-copilot（42,526★，main 停 12-23，近 3 天无新增合并）；腾讯 SkillHub 三榜各前 15（头部刷量见淘汰节）。④ MCP：官方 Registry 近 3 天 13,519 条版本记录、isLatest 7,614 个唯一 server 二次过滤；Glama API 401 需 key（首页口径 155,864 个 server），mcp.so 首页无新品列表无法核新品。入选 8 个 skill + MCP 3 个。与同日 GitHub/ComfyUI/AI 技术/HF 简报已报的 claymation、signet、MAGI-2 等不重复。

口径提醒：skills.sh 安装量/周量按仓计，同仓多 skill 近似共享同一周量（逐条标注）；star 是源仓 star、同仓重复记账；sickn33 条目未经 skills.sh 三方审计，risk 为其自标等级；SkillHub 下载量有刷量嫌疑，本期不引用其数字入选。

## Skills

### 1. lark-skill-maker — 飞书官方「造 skill 的 skill」，今日少有的正增速 + 3/3 审计 pass
- ① 名称/链接/来源：[lark-skill-maker](https://www.skills.sh/larksuite/cli/lark-skill-maker)，larksuite/cli（飞书官方 CLI 仓，owner 可核，MIT）
- ② 关键数字：总安装 517,917；本周 7,293 vs 前周 5,077，**+43.6%**（整仓共享口径：同仓 21 个 lark-* 周量都在 7,293–7,432，涨的是整仓不是单个 skill）；源仓 18,515★（Linkly 2026-12-29 数据 + GitHub API，skills.sh 按仓计口径）
- ③ 机制：教 agent 把飞书 API 操作封装成可复用 Skill。先用 `lark-cli <service> --help` / `lark-cli schema` 调研已注册 API 与 Shortcut，优先级 Shortcut > 已注册 API > `lark-cli api` 裸调；未注册接口转 lark-openapi-explorer 挖官方文档；产出 `skills/lark-<name>/SKILL.md` 模板。触发：要把飞书操作做成 skill 时。依赖 `lark-cli` 二进制，且须先读 lark-shared
- ④ 适用与审计：Claude Code/Codex/Cursor 等 SKILL.md 格式 agent（前提本机装 lark-cli）；Gen Pass / Socket Pass / Snyk Pass（3/3，2026-12-29 skills.sh 详情页）
- ⑤ 与你栈关系+动作：飞书线已推 doc/sheets/whiteboard/markdown，这是把你常用飞书多步流程固化成自己 skill 的入口。**收藏/装到 Claude Code**，门槛是先装 lark-cli 并完成飞书授权，不装 lark-cli 则无用。同仓 lark-im/base/wiki/calendar 因 Snyk Fail HIGH W007（凭据进模型 context）不放行

### 2. huashu-design — 中文设计 skill，正增速，Socket Warn（LOW）
- ① [huashu-design](https://www.skills.sh/alchaincyf/huashu-design)，alchaincyf/huashu-design（花叔，v4.1.0，MIT，owner 可核）
- ② 总安装 58,299；本周 633 vs 前周 608，**+4.1%**（单 skill 仓，数字是它自己的，非整仓共享）；源仓 32,975★
- ③ 机制：高保真原型/落地页/PPT/动画/信息图/设计评审，产出 HTML、可编辑 PPTX、PDF、MP4。新设计先出三个方向初稿给用户选，选定后一口气做完；明确反「AI 默认脸」（暖奶油底+衬线斜体+胶囊按钮）。触发词：做原型、PPT、动画、UI mockup、小红书封面等。依赖仓内 Python 脚本 `scripts/hd.py`/`polish.py`（Windows 需把 python3 换 python）；不适用生产级 Web App
- ④ Gen Pass / **Socket Warn** / Snyk Pass。Socket 子页（2026-10-14 审计）：1 条 LOW Anomaly，`scripts/cloud/ai-review-video.py` 有认证相关行为、无恶意证据，置信 66%
- ⑤ tools/tools-002 改版、短剧宣传图、小红书封面都能用；「三方向初稿先选」正是你选 Geist 皮肤的工作方式。**借思路 + 可装 Claude Code 试一轮**，门槛：装前扫一眼 scripts/（尤其 cloud 目录），Socket Warn 不清零前不给它带密钥的环境

### 3. writing-for-agents — 写 AGENTS.md/skill 的方法论，周量 1.75 万（负增速靠量级入选）
- ① [writing-for-agents](https://www.skills.sh/mattpocock/skills/writing-for-agents)，mattpocock/skills（MIT）
- ② 总安装 708,081；本周 17,511 vs 前周 23,796，-26.4%（假期周头部普遍负增速，周量仍大）；源仓 359,567★（整仓共享、重复记账）
- ③ 机制：写「给 agent 读的文档」——skill、AGENTS.md、CLAUDE.md、指针文档同一套杠杆。核心：context pointer 的措辞决定触发可靠性（首词前置、一分支一触发词、删同义词堆叠）；每份文档花两种预算（常驻 context / 按需加载）；写 skill 时另读 SKILL-MECHANICS.md（frontmatter、调用方式、router skill）。触发：创建/编辑 skill 或改 AGENTS.md/CLAUDE.md 时
- ④ Gen/Socket/Snyk 3/3 Pass；纯文本无脚本依赖，通用 SKILL.md agent
- ⑤ 直接对你维护 AGENTS.md/简报 cron 指令/自写 skill 的场景——「指针措辞决定触发」能解释为什么有些规则总不触发。**装到 Claude Code/Codex**，门槛低；与昨日 to-spec 同仓不同题，不重复

### 4. animation-vocabulary — 动效术语反查，对你的 UI 词表学习
- ① [animation-vocabulary](https://www.skills.sh/emilkowalski/skills/animation-vocabulary)，emilkowalski/skills（MIT）
- ② 总安装 375,280；本周 9,397 vs 前周 12,225，-23.1%；源仓 69,014★（整仓共享）
- ③ 机制：把模糊描述反查成准确术语（「弹窗弹一下」→ Pop in；「iOS 橡皮筋滚动」→ Rubber-banding）。规则：读意图不读关键词、词表原文引用不改写、近义术语（Clip-path vs Mask、Pop in vs Bounce）对比消歧、无精确匹配时给最接近的并说明。明确只命名、不设计不实现。触发：问「这叫什么」或描述了效果但不知道名字、想拿准确词去 prompt AI/设计师时
- ④ 3/3 Pass；纯词表，通用
- ⑤ 你 12-21 明确要「效果名+长什么样」的 UI/UX 词表学习，这个是动效版反查工具，写 tools 改版 prompt 时能把话说准。**装到 Claude Code** 或借词表进你的 40 效果图鉴，门槛低

### 5. api-and-interface-design — 稳定接口设计，正对 AgentScape 插件面
- ① [api-and-interface-design](https://www.skills.sh/addyosmani/agent-skills/api-and-interface-design)，addyosmani/agent-skills（MIT）
- ② 总安装 98,985；本周 2,765 vs 前周 3,321，-16.7%；源仓 127,220★（整仓共享）
- ③ 机制：设计难误用的稳定接口，适用于 REST/GraphQL、模块边界、组件 props、DB schema。核心：Hyrum 定律（所有可观察行为都会被依赖，包括未文档化的怪癖和报错文案）、One-Version 规则（不让消费者在多版本间选）、只暴露有意暴露的、设计时就规划弃用。触发：设计 API、模块契约、前后端边界、改公开接口时
- ④ 3/3 Pass；纯文本，通用。同仓 code-review-and-quality 是 Snyk Warn，未选它
- ⑤ AgentScape 正在定 PluginManifest/能力接口，「可观察行为即契约」正是插件生态最容易踩的坑；Modal 服务接口同理。**借思路**，定插件 API 前让 agent 先读它，门槛低

### 6. cli-for-agents — 给 agent 选结构化 CLI（sickn33 v23.6.0 新增，未经三方审计）
- ① [cli-for-agents](https://github.com/sickn33/agentic-awesome-skills/tree/main/skills/cli-for-agents)，上游 PerrinYong/awesome-cli-for-agents，MIT，pin c655ebc，12-27 新增
- ② 上游 star 因 GitHub API 限流未抓到（不编）；sickn33 源仓 55,782★（源仓口径）；sickn33 不提供安装量
- ③ 机制：教 agent 用结构化 `--json`/`--sarif`、非交互、输出有界的 CLI 替代刮 TTY 文本，覆盖 8 类工程工作流（输出压缩、AST 分析、无头网页检查、并行 worktree、CI 诊断、结构化数据查询、无头 3D/图、静态验证）的选型矩阵+5 条调用契约；第三方 CLI 须已在 PATH 或经用户批准才装
- ④ 未经 skills.sh 三方审计，sickn33 自标 **safe**；通用 SKILL.md 格式
- ⑤ AgentScape/tools/简报流水线全是 agent 跑 shell，输出有界+结构化正是省 token、防截断的打法（呼应 AgentDock 30s 截断教训）。**借思路优先**，可整份装到 CodeBuddy/Codex 试用，门槛低（纯指导文档）

### 7. soul-check — 只读审计 SOUL/MEMORY 等人格文件（sickn33 新增，未经三方审计）
- ① [soul-check](https://github.com/sickn33/agentic-awesome-skills/tree/main/skills/soul-check)，作者 AstriaPortaOfficial，sickn33 自收（无上游仓），MIT，12-27 新增
- ② 无上游 star 可核；sickn33 源仓 55,782★
- ③ 机制：只读审计 SOUL.md/MEMORY.md/IDENTITY.md/USER.md 的过期事实、互相矛盾、注入残留，按文件+行号给 healthy/drift/risk 分级，修复只出 diff、绝不直接改
- ④ 未经三方审计，自标 **safe**（无网络、无账号、只读）；通用格式
- ⑤ 你的 MEMORY.md/AGENTS.md 已很厚且有多条「已删除勿重装」类规则，定期查矛盾/残留正是刚需。**可直接借用跑一次自查**，门槛：只读，先看报告再决定改不改

### 8. autoclip-mcp-local-clipper — 本地长视频切竖屏短片（sickn33 v23.7.0 新增，上游 25,551★）
- ① [autoclip-mcp-local-clipper](https://github.com/sickn33/agentic-awesome-skills/tree/main/skills/autoclip-mcp-local-clipper)，收录方 rhinorescuejason-cpu/ai-video-agent-skills（MIT，pin 257b1a9），实际工具 zhouxiaoka/autoclip，12-28 新增
- ② autoclip 上游 **25,551★**、MIT、12-28 仍在推送——本批上游口碑最强的一个；sickn33 源仓 55,782★
- ③ 机制：教 agent 经 `uvx autoclip-mcp`（官方 MCP Registry 有收录）把长播客/YouTube/B站链接/OBS 录像本地切成竖屏短片，含零 API key 规划流（prepare_media→宿主 agent 规划→render_from_plan）、5 种风格模板、ffprobe+ebur128 做 -14 LUFS 响度 QC，非破坏式
- ④ 未经三方审计，自标 **critical**（uvx 拉包+本地媒体处理）；通用格式，依赖 uvx/ffmpeg
- ⑤ 短剧/视频素材粗剪、B站长视频拆条可用，中文生态出身。**可试装**（上游大仓背书），门槛：先核 uvx 包来源与 Registry 条目一致，只喂授权素材

## MCP 相邻生态（单独一格）

### M1. Three-Live — Google 组织仓的沙箱化 Three.js 执行+验证（本期最重）
- ① [google/three-live](https://github.com/google/three-live)，Registry 名 `io.github.google/three-live`，owner 为 GitHub google 组织（API 核实）
- ② Registry v2.1.0，2026-12-28 发布；源仓 663★ / 97 forks / 656 commits / 15 releases，2026-10-02 建仓，Apache-2.0，README 自标 Beta。star/fork 比正常
- ③ 机制：沙箱化 Three.js（r171）执行+验证。工具含 `three_live_validate`（编译+空间/frustum/接地/碰撞 lint）、`three_live_render`（无 Chrome、无 GPU 的 headless 四视图 contact sheet，可带参考图 silhouette diff/IoU）、`three_live_convert`（Three.js/HTML/GLB → GLB/USDZ）、`three_live_sim`（60Hz 确定性仿真）、`three_live_list_assets`、`three_live_from_image`、`three_live_bake_textures`、gym 步进器。默认 Rust Boa VM 硬化沙箱，`--engine node` 为可信本地快档。接法：`claude mcp add three-live -- npx -y -p three-live three-live-cli mcp`（stdio）
- ④ 任意 MCP 客户端；本地 stdio、无 key、Apache-2.0。注意 Beta，且是 google 组织仓但不要默认当 Google 官方支持产品
- ⑤ 直接命中 AgentScape「AI 操作正确且可证明」——无头渲染+空间 lint+GLB 导出正是 object→geometry 证据→verification 环的现成件，与已推 threejs-devtools-mcp（浏览器 devtools 路线）互补。**收藏并优先试装到 CodeBuddy/Claude Code 做验证环对照**；门槛：先用一个 AgentScape 场景脚本跑 validate+render 看 lint 是否真能抓浮空/穿插，再决定是否进主环，Beta 期不绑死 API

### M2. claude-real-video — 本地让 LLM「看」视频，今日新版
- ① [HUANGCHIHHUNGLeo/claude-real-video](https://github.com/HUANGCHIHHUNGLeo/claude-real-video)，Registry 名 `io.github.HUANGCHIHHUNGLeo/claude-real-video`
- ② Registry v2.1.1，2026-12-29 发布（今日）；源仓 2,493★ / 221 forks，MIT，今日仍在 push
- ③ 机制：ffmpeg 场景切换检测+密度地板抽帧、滑动窗口像素差去重（A-B-A 切回不重发）、字幕优先/Whisper 兜底转写、MANIFEST+contact sheet。工具 `watch_video`/`get_frames`/`search_memory`/`list_watched`/`get_transcript`。接法：`pip install 'claude-real-video[mcp]'` 后 `claude mcp add crv -- crv-mcp`；依赖系统 ffmpeg/ffprobe，URL 输入走 yt-dlp
- ④ 任意 MCP 客户端，本地 stdio、无 key、MIT；处理全本地，但返回的帧/转写会进所连模型上下文（云模型即外发，自行控制）；`--cookies` 只用于自有授权内容；README 有付费 Pro 版，免费版边界如上不必买
- ⑤ 短剧/H3 成片复盘、参考视频拆解可直接用，`search_memory` 跨已看视频检索适合素材库。**可装**（PC 上 pip 装，ffmpeg 已是常用件）；门槛：先拿一条竖屏短剧成片试抽帧质量与中文转写，再决定是否常驻

### M3. BiteFoundry/docx — 纯 Rust OOXML 引擎，只改目标 XML 节点
- ① [BiteFoundry/docx](https://github.com/BiteFoundry/docx)，Registry 名 `io.github.BiteFoundry/docx`（同作者有 xlsx/pptx 姊妹仓，本期只推 docx）
- ② Registry v0.19.0，2026-12-27 发布；源仓仅 3★ / 0 forks（2026-12-06 建仓）——新仓低星，数字不作质量背书；MIT；README 自报 879 个 Rust 测试、17–24 MiB 单二进制（作者自报，未独立复跑）
- ③ 机制：MCP 只暴露 6 个工具（`docx_help/get/inspect/new/edit/export`，3 只读 3 写），inspect 含 list_revisions/list_comments/diff/audit/preview，edit 含 revisions_review/comments_edit/track_revisions_set；号称只改目标 XML 节点、未触碰的 styles/headers/bookmarks/VBA/OPC parts 字节级保留，带数字签名与保护守卫。接法：npm `@bitefoundry/docx`，stdio 参数 `mcp`；安全旗标 `--read-only`、`--root <dir>` 路径围栏
- ④ 任意 MCP 客户端，本地离线、无 key、无遥测（作者声明）、MIT；写工具默认开，试用先 `--read-only --root`
- ⑤ 正对 Word 保真编辑线（修订/批注/局部编辑、原始 XML 保留），与 12-27 已推 Docxodus 是不同实现路线，可作对照样本。**借思路+小样本试**，不直接替换已选 python-docx-ng/Docxodus 路线；门槛：拿一份带修订批注的真实 docx 跑 inspect→edit→字节 diff，保真过关才谈常驻。注意其排版主打 EN/KR，中文分页未经验证

## 淘汰说明

- **higgsfield-generate**（+35.7%，周量 13,921）：Gen Fail HIGH——下载执行远程 install.sh（curl|sh 类），Snyk Warn MEDIUM；同仓 9 条整仓共享同属该 CLI 生态，整批不推。**weread-skills**（+14.9%，中文场景）：Snyk Fail CRITICAL E004（prompt injection 检出），淘汰。**lark-im/base/wiki/calendar**（+43~44%）：Snyk Fail HIGH W007 凭据处理。**remotion-render/markup**（周量约 4.5 万）：Snyk Fail HIGH W007（2026-12-28 新鲜审计），只放行同仓 3/3 的 remotion-create 但本期名额已满未占位。**docx**（anthropics）：Snyk Fail CRITICAL E004 继续淘汰。**sentry-cli**：Gen Fail CRITICAL（curl|bash）+ Snyk Fail。neon 系/notion-api/playwright-best-practices/subagent-driven-development/firebase-basics 均 Snyk Fail；browser-fingerprint-audit 整仓共享+小仓不重推。
- **SkillHub 头部整批淘汰**（今日实抓）：腾讯文档 339.6 万下载/8,107 安装、全国电子印章 334.1 万/0 安装、育儿专家 277.0 万/0、视频号拆解付费版 262.6 万/0——下载与安装严重脱钩，下载量口径不可信。
- **sickn33 两批 50 个中淘汰的**：营销/SEO/厂商自荐类（affiliate、tiktok-shop、instagram-reels 等）、付费包装类（flatkey-media、hotapi 等）、与栈无关类、license 未声明类；mcp-doctor（0★，MCP 探活）、artifact-renderer（2★，spec 校验渲染）、awesome-video（21★，代码时间线视频）、100-looks（1★，100 套 DESIGN.md 对照库）、swarm-it（2★，多 CLI 并行调度）为合格备选，本期 8 个已满，只注脚不占位。
- **MCP 淘汰**：Comfy-Org/comfy-cloud-mcp（官方但托管云+须账号，与昨日官方 comfy-mcp 重叠）；MisakaNet（549★，git 失败记忆+证据分级 E0–E4 机制可借，但 fork/star 比约 43% 偏高、三天刷约 30 个 patch 版，热度打折，只借思路不占位，远程版会外发错误文本勿用）；inference-aiops（0★，vLLM 治理思路可借不推装）；x402 付费调用、GPU 租赁 SaaS、SEO/仿冒命名整批淘汰。
- VoltAgent 新收录多为厂商/个人自荐链接无审计（magichourhq 付费视频 API 等降权），bibigpt-skill 上游 SKILL.md 路径未核实，只作扫描记录。

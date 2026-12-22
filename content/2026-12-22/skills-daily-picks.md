# Skills 每日推荐 · 2026-12-22

**扫描范围**：LinklyAI/best-skills 今日 CSV（2026-12-22 09:01 北京时间刷新，trending-7d 100 条 / rising-stars 100 条 / skills.sh 原始三榜 1,800 条）+ skills.sh 原站审计子页复核 10 个候选 + 增量池四源（sickn33、VoltAgent、github/awesome-copilot、腾讯 SkillHub）+ MCP 三源（Glama 注册表 150,032 个 server、官方 MCP Registry、mcp.so）。今日入选 skill 7 个（3 个三方审计全过主推、2 个审计 Warn 标注入选、2 个增量池新品未经三方审计只借思路），MCP 单独一格 3 个。

**榜单污染提示**：skills.sh Trending 榜 600 条中 584 条、Hot 榜 600/600 为 `*.surge.sh` 与随机 `*-kit` 仓（python-fastapi-kit、remotion-media-kit 等）克隆热门名刷量，trending-7d 头部同样被 beltsh/superpowers 仿冒系与 kit 仓占据，整批排除；今日增速改用 All Time 榜周安装序列计算（本周 vs 上周）。rising-stars 100 条中 95 条是 SkillHub 中文条目（头部 aigc*/招投标批量条目疑刷量，整批排除），skills.sh 仅 2 条。

## 主推（skills.sh 三方审计全过）

### 1. review-loop — 独立 critic 子代理打分迭代到质量门
- **名称+来源**：[review-loop](https://www.skills.sh/2dmurali/review-loop-skill/review-loop)，源仓 2dmurali/review-loop-skill（个人仓）
- **关键数字**：skills.sh 安装量 119,053（整仓口径）；本周安装 5,950，周增速 **+624.7%**（All Time 周序列，Linkly 今日 CSV）；源仓仅 7★、6 commits、2026-05-08 后未更新（GitHub API）
- **机制**：纯 SKILL.md 无代码。agent 先出初稿，再 spawn 独立 critic 子代理按 1–10 打分并给具体反馈，修订迭代至质量门（默认 ≥8 分、2–4 轮）后交付 loop 摘要；触发词 "use review-loop"/"polish this"/`/review-loop`，无子代理的平台用新会话模拟评审。依赖宿主的子代理能力，无外部 CLI/API
- **适用 agent 与审计**：支持子代理的任意 agent（Cursor、Claude、Windsurf 等，README 自述）；Gen SAFE、Socket Pass（2026-12-21）、Snyk LOW 无问题——三方全过
- **与你的栈+动作**：增速全场最高但源仓小且半年未更新，热度与仓体量明显不匹配，**只借思路不装**：critic 独立打分+质量门这套可直接写进你自己的 CodeBuddy/Claude Code 规则里，比装一个无人维护的仓稳。门槛：若要装，先看 SKILL.md 全文（纯文档、无代码，风险低）

### 2. typesafe-ai — 用类型化判断替代 LLM prompt-parse
- **名称+来源**：[typesafe-ai](https://www.skills.sh/typesafe-ai/skills/typesafe-ai)，源仓 typesafe-ai/skills（厂商官方）
- **关键数字**：安装量 105,181（整仓口径）；本周 2,616，周增速 **+83.6%**；源仓 2,956★、仅 3 commits、最近 push 2026-10-23
- **机制**：纯文档 skill，教 agent 用 TypeSafe 的 Jev（System One 模型）做类型化判断：应用供给 state（文本/图片/数据），Jev 返回 Choice、Noul（真值概率）、Score、Box（图片定位）等带校准概率的类型化答案，决策逻辑留在代码里（truth table 模式）。触发场景：构建/审查/调试调用 TypeSafe 的代码，或用类型化问题替代 LLM 解析自由文本/关键词匹配。依赖 TypeSafe API + `TYPESAFE_API_KEY`（服务端保管）
- **适用 agent 与审计**：Claude Code 插件（`/typesafe:typesafe-ai`），其他 agent 经 skills.sh 安装；Gen SAFE（标注的 DATA_EXFILTRATION/CREDENTIALS_UNSAFE 系调用其 API 与管理 key 的正常面）、Socket Pass（2026-12-21）、Snyk LOW——三方全过
- **与你的栈+动作**：**收藏借思路**。AgentScape 的「AI 操作可验证」和 BACal 的分类判定都是「模型给类型化答案、代码做决策」的形状，Jev 的校准概率+truth table 值得看一眼定价与延迟再决定是否试；厂商 API 依赖意味着先核价格与数据出境，别直接进生产链路

### 3. turborepo — 读已装 turbo 包内随版本文档的薄路由 skill
- **名称+来源**：[turborepo](https://www.skills.sh/vercel/turborepo/turborepo)，源仓 vercel/turborepo（Vercel 官方）
- **关键数字**：安装量 99,983（整仓口径）；本周 2,573，周增速 **+41.8%**；源仓 31,497★、11,629 commits、最近 push 2026-12-22
- **机制**：极薄的路由 skill，不自带框架知识：要求 agent 先读已安装 turbo 包内随版本附带的文档 `node_modules/turbo/docs/README.md`（非扁平 node_modules 时先 `node -p "require.resolve('turbo/package.json')"` 定位），按任务索引选最小相关文档页，再改 turbo.json 任务管线/缓存/Remote Cache/过滤/包边界/CI。依赖项目已装 turbo + Node
- **适用 agent 与审计**：skills.sh 通用安装（页面未逐个标注名单）；Gen SAFE、Socket Pass（2026-09-26）、Snyk LOW（2026-11-14）——三方全过
- **与你的栈+动作**：**借思路**。你现在没有 turbo monorepo，不用装；但「skill 不写死知识、路由到已装包内版本对齐文档」这个模式对 AgentScape 的 Three.js SDK 版本漂移问题（beta.6 与 @beta 错位）是现成解法，值得抄进自己的 skill 写法

## 审计 Warn 标注入选（价值明确，风险面已写清）

### 4. ponytail-review — 「会被半夜叫醒的资深开发」视角 review
- **名称+来源**：[ponytail-review](https://www.skills.sh/dietrichgebert/ponytail/ponytail-review)，源仓 dietrichgebert/ponytail（昨日推过同仓 ponytail 本体，这是 review 姊妹件）
- **关键数字**：安装量 99,123（整仓口径）；本周 5,776，周增速 **+27.5%**；源仓 217,842★、最近 push 2026-12-14
- **机制**：先读 diff 及其触及的调用方/被调函数/测试/README，grep 全部调用方查签名与行为变更的波及面，按正确>安全>负载>测试>速度>精简排序给发现，每条大白话讲清问题与修法；触发 "review this"/"code review"/`/ponytail-review`，可指定 uncommitted/staged/分支/PR。依赖 git、grep 等仓内工具
- **适用 agent 与审计**：Claude Code、Codex 插件，及 Copilot/Cursor/OpenCode/Gemini 等（README 称 20 个 agent）；Gen SAFE、Socket Pass（2026-12-13）、Snyk **Warn**（MEDIUM W011：读用户给的 PR 链接时外部贡献者内容进上下文——review 外部 PR 的固有面）
- **与你的栈+动作**：**可装到 CodeBuddy/Claude Code**，与昨日 ponytail 本体成对；你改完直接推、不在 Muse 侧跑测试的习惯下，推前过一遍波及面 review 正好补位。门槛：review 外部 PR 时注意注入面，自家仓无此虑

### 5. ai-research-reproduction — README-first 论文仓复现，命令集指纹 fail-closed
- **名称+来源**：[ai-research-reproduction](https://www.skills.sh/lllllllama/rigorpilot-skills/ai-research-reproduction)，源仓 lllllllama/rigorpilot-skills（12-21 推过同仓 safe-debug）
- **关键数字**：安装量 384,394（整仓口径，同仓多 skill 共享）；本周 8,762，周增速 **+20.3%**；源仓 471★、91 commits、最近 push 2026-11-20
- **机制**：读目标仓 README 列命令候选（plan-only，带 selection fingerprint），选最小可信目标（优先文档化 inference→evaluation→训练启动检查，全量训练需用户确认），以 `--run-selected --command-id --plan-fingerprint` 执行（命令集变了 fail-closed，setup/download 命令不可选），再 `--verify-output` 核证据，产出 repro_outputs/（SUMMARY/COMMANDS/LOG/科学变更记录）+ 逐节标注的 README 副本。依赖 Python 3.11+、Git、Node ≥22.20（安装器）；本地执行非 OS 沙箱，README 明示
- **适用 agent 与审计**：任意 Skills 兼容 agent；Gen SAFE（执行目标仓 README 命令，有环境变量过滤、native shell 默认关需显式授权）、Socket **Warn**（3 条 LOW Anomaly：命令执行与路径风险）、Snyk LOW——Warn 正是它干的活本身
- **与你的栈+动作**：**收藏，试用需隔离环境**。你评估新模型/新 kernel 仓（帧插值四家、T4 对照）时这套「先计划、指纹锁定、最小目标、留证据」的复现纪律对路；但它会在本机执行陌生仓命令，门槛是只在 cnb/一次性环境跑，不在 PC1/PC2 主力机上跑

## 增量池新品（未经 skills.sh 三方审计，只借思路）

### 6. agent-skill-guard — 装第三方 skill / mcp.json 前的只读预审
- **名称+来源**：agent-skill-guard，[sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) v22.8.0（2026-12-19 新增，PR #3362；同批有 mcp-security-evidence-audit）
- **关键数字**：源仓约 52,200★（2026-12-20 读数，源仓 star 口径，单 skill 无安装量）；该仓近三天三连发 v22.8.0（+15）/v22.9.0（+9）/v23.0.0（+17），目录至 3,899 个
- **机制**：安装前只读预审：查隐藏文本、prompt injection 模式、危险工具组合、未 pin 依赖；自述局限：静态检查抓不全运行时载荷，干净结果不等于安全保证
- **适用 agent 与审计**：Claude Code 系 skill；**未经 skills.sh 三方审计**，owner 为社区聚合仓贡献者，未逐项核
- **与你的栈+动作**：**借思路**。正对本简报每天「推前必核 owner 与审计」的流程，也对你 skills.sh Trending/Hot 已被 surge.sh/kit 仓刷爆的现状——把它的检查清单（隐藏文本、未 pin 依赖、危险工具组合）抄进筛选门，比装它本身更值

### 7. local-video-multilang-dub-sync — 本地多语言配音轨与字幕对齐
- **名称+来源**：local-video-multilang-dub-sync，[sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) v23.0.0（2026-12-21 新增，PR #3434）
- **关键数字**：源仓约 52,200★（源仓口径）；单 skill 安装量查不到
- **机制**：把多语言配音轨与字幕对齐到本地视频，本地处理、不走托管服务（同批托管类 skill 如 claude-motion-mcp、blenderapi-cycles-render 涉及 egress/计费，未选）
- **适用 agent 与审计**：Claude Code 系 skill；未经三方审计
- **与你的栈+动作**：**收藏观察**。贴合短剧后期（配音轨+字幕对齐，你现行规则是丢弃生成片段音频、只留人声轨）；门槛：用前先读 SKILL.md 原文核依赖与命令面，未核不装

## 淘汰说明（增速达标但审计不过）
- **modern-web-guidance**（googlechrome/modern-web-guidance，周增速 +45.4%、源仓 31,361★）：Snyk **Fail** CRITICAL E004——指令要求跑未锁版 `npx -y modern-web-guidance@latest` 并给通配 allowlist、且不让看 legacy-scan.mjs。官方仓、机制本身好（写 UI 前先查现代 Web 指南），但未锁版 npx+通配授权这条指令面不过关，淘汰；等它锁版本再看。
- **neon-postgres**（neondatabase/agent-skills，周增速 +132.8%）：Snyk **Fail** CRITICAL+HIGH——连接串经 CLI/MCP/`neon env pull` 使 DATABASE_URL 密码进模型上下文，Free Plan 段落还教 agent 推升级-降级往返重置配额。淘汰。
- **better-auth-best-practices**（better-auth/skills，周增速 +74.4%）：Snyk **Fail** HIGH W007——`openssl rand -base64 32` 输出可能进模型上下文。淘汰。
- **security-and-hardening**（addyosmani/agent-skills，+17.0%）、**cloudflare**（cloudflare/skills，+19.5%）：Snyk Warn 且与你当前栈距离较远，本期未选。
- 增量池其余三源：VoltAgent/claude-code-skills 最后 commit 2026-12-15，近三天无新增；github/awesome-copilot（42,299★，12-21 仍在推）近三天具体新增名单公开搜索查不到，不编造；腾讯 SkillHub 上升榜头部仍是 aigc*/招投标批量条目，中文场景（公众号/小红书/飞书）无可信新增。

## MCP 相邻生态（单独一格）
Glama 注册表今日 150,032 个 server；官方 Registry 站内搜 ComfyUI/Three.js/GPU 无结果；mcp.so 无近三天相关新品（RedNote MCP 为 2025-04 老项目，条目更新不算新发版，淘汰）。

### M1. ComfyUI MCP（artokun 版）— 38 tools + 42 个模型族 skill，含 MiniMax H3 指南
- **链接/owner**：[glama.ai/mcp/servers/artokun/comfyui-mcp](https://glama.ai/mcp/servers/artokun/comfyui-mcp)，artokun（与 12-18 推过的 KerbalTheGathering 版同名不同仓）
- **关键数字**：Glama Updated 2026-12-20 08:53 UTC；star 1,023；npm 69,843（Glama 列表页，统计周期未注明）；MIT
- **机制**：本地优先的 ComfyUI 控制面，`npx -y comfyui-mcp` stdio 启动，自动探测本机 ComfyUI 安装与端口，也可指向 LAN/VPS/Comfy Cloud；38 个 MCP tools + 42 个 AI skills（Flux、WAN、LTX 2.3、MiniMax H3、Qwen、Z-Image、Ideogram 4 等模型族的采样器/CFG/分辨率与模型下载 URL 指南）+ 56 个 installer packs；可逐节点编辑 live graph、跑 workflow、管理模型与 custom nodes；ComfyUI 侧边栏 Agent Panel 已上 ComfyUI-Manager/Comfy Registry，panel agent 可跑在 Claude/ChatGPT 订阅、Gemini 登录、本地 Ollama 或任意 OpenAI 兼容端点；远程模式 `--tunnel` 起带 token 的 Streamable HTTP。依赖 Node 22.14+/24+ 与一个可达的 ComfyUI 实例，CIVITAI_API_TOKEN 可选
- **与你的栈+动作**：这是你此前评估过、尚未拍板的 artokun/comfyui-mcp（当时为首选未装）。新信息是它已带 H3 模型族 skill 与 Agent Panel，且 12-20 仍在更新。**动作：值得在 Modal 侧或本地 ComfyUI 上试一轮**，门槛是先确认它对你 010 套件原生 H3 节点的 graph 编辑不破坏固定 re-noising schedule；tunnel 远程模式开之前先核 token 与暴露面

### M2. Align CLI — 把仓内决策史读成本地决策图，改代码前先查冲突
- **链接/owner**：[glama.ai/mcp/servers/aligndottech/align-cli](https://glama.ai/mcp/servers/aligndottech/align-cli)，aligndottech
- **关键数字**：Glama Updated 2026-12-21 01:35 UTC；19 个 tools；npm 1,254（周期未注明）；39★；MIT（托管团队版为商业服务）
- **机制**：把 git 历史、ADR/RFC、决策日志、CLAUDE.md/AGENTS.md 及近期合并 PR 读成本地决策图（SQLite `~/.align/local.db`），MCP 工具供 agent 改代码前查询（`align_ask`/`align_search`、对 diff 做决策冲突检查、按文件查决策、列图冲突与过期代码、捕获新决策）；Claude Code 有写入前 edit hook，Cursor/Copilot CLI/Gemini CLI 为事后（官方自述后三者未做 live session 测试），另有 CI 检查模式。依赖 Node 22.19+；`align ask/check` 需自备 AI key 或本地 Ollama，agent 内搜索不需 key；首次运行下载约 50MB 端侧模型；beta/pre-1.0，本地模式有匿名用量统计（`DO_NOT_TRACK=1` 可关）
- **与你的栈+动作**：**借思路/小仓试用**。你多个仓都有「已拍板不许翻案」的决策沉淀（AgentScape、Modal/ComfyUI），agent 改代码前查决策冲突正对「silence is not approval、旧方案不重提」的痛点；门槛：beta 且统计默认开，试用先关统计、只喂单个仓

### M3. PromptAudit MCP — 本地 PII/密钥脱敏，可逆占位符
- **链接/owner**：[glama.ai/mcp/servers/PromptAudit-SaaS/mcp](https://glama.ai/mcp/servers/PromptAudit-SaaS/mcp)，PromptAudit-SaaS；官方 Registry 条目 `io.github.PromptAudit-SaaS/mcp` 最新版 0.2.2（2026-12-15 发布，Registry API 实查）
- **关键数字**：Glama Updated 2026-12-21 05:55 UTC；npm 488（周期未注明）；star 口径不明确查不到；MIT，零运行时依赖
- **机制**：本地 PII/密钥检测与可逆脱敏，运行时无网络连接；工具 `mask_text`/`scan_text`/`mask_json`/`scan_json`/`restore_text`/`restore_json`（占位符映射只存本地进程内存，60 分钟过期），另有 opt-in 只读项目文件工具与 CLI（可挂 commit hook/CI）；IBAN（mod-97）、银行卡（Luhn）、ABA 路由号先校验和验证再脱敏，识别 OpenAI/Anthropic/AWS/GitHub/Slack key 格式、私钥块、JWT、带凭证数据库 URL、`.env` 赋值。官方明示：不是自动拦截防火墙，文本可能已先到模型，防外泄应走 CLI 先脱敏。依赖 Node 18+
- **与你的栈+动作**：**收藏**。你有 key 粘进聊天的前科（NVIDIA key、NPM_TOKEN 均待吊销），commit hook/CI 侧的 CLI scan 是更实际的落点；MCP 版只能事后脱敏，别当防火墙。门槛：先吊销旧 key 是正事，这个是补防线

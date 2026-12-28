# Skills 每日推荐 · 2026-12-28

## 今日扫描范围

- LinklyAI/best-skills trending-7d Top 100（数据日 2026-12-27，今日抓取）：头部周增速普遍为负（find-skills -52.1%、agent-browser -24.7%），正增速且量级够的只有 higgsfield-generate（+35.7%）等少数；本期以「周量 + 审计 + 与你栈相关」入选，不纯按增速。
- skills.sh 原站复核：审计状态经 skills.sh 同步目录二次核对（标注同步日期）；Trending/Hot 两榜在 12-22 LeaderboardCoup 事件后曾被 Vercel 临时下线，本期不以两榜排名为据。
- sickn33/agentic-awesome-skills：v23.5.0（12-26，新增 11 个，总量 3,978）逐条看完，昨日已推 cn-shorts-studio、gpu-rental-budget，本期推其余相关三条；v23.6.0（12-27，新增 31 个，总量约 4,009）已发布但新增名单未能逐条核实，留待下期，不凭标题猜。
- VoltAgent/claude-code-skills（约 38.6k★，12-26 口径）与 github/awesome-copilot（约 506 个 skill，12-26 最后推送）：无可核实的新增入选；awesome-copilot 有一条 12-27 的 sparkray-mcp 外部插件申请（未合并，见 MCP 格注脚）。
- 腾讯 SkillHub：头部 tencent-docs 下载 3,371,254、cic 3,279,200（Linkly 汇总口径，下载量与安装量脱钩、刷量嫌疑口径不变），整批排除，无入选。
- 周一哨兵：anthropics/skills 主干最近推送为 12-22 的 claude-api 更新，无新 skill；openai/plugins、vercel-labs/agent-skills、microsoft/skills、huggingface/skills 及中文线、Tessl/ClawHub/SkillsMP 本周无更优新增可核。
- MCP 相邻生态：官方 MCP Registry 近日增量二次过滤（Comfy-Org、Farshore 等），Glama 相关条目复核，mcp.so 新品未能可靠核实。
- 入选：7 个 skill + 2 个 MCP。已避开 30 天内推过的全部条目与今日其他简报（GitHub 新兴、ComfyUI、AI 技术、AgentScape 雷达）已报内容。

## Skills（7 个）

### 1. improve-animations — emilkowalski/skills（12-27 大改版，吸收 review/remove/find 三件套）

- 名称+链接+来源：[improve-animations](https://skillhub.build/emilkowalski/skills/improve-animations/)，owner emilkowalski（Sonner 作者），源仓 emilkowalski/skills。
- 关键数字：SKILL.md 12-27 当日变更（目录每日核对口径）；周下载 13,119（截至 12-27，skillhub.build 口径）；源仓约 69k★（整仓 star，非单 skill）、22 个 skill、MIT。被它吸收的 review-animations 此前 skills.sh 安装 405,409、周量 9,831（Linkly 12-27 口径），且有目录记录其文件 12-27 已从源仓移除——这是改版合并的旁证，旧名不要再装。
- 机制：一个入口六种模式——review（审单个 diff/组件，结论 Block/Approve，不改代码）、remove（只做减法删不该动的动画）、audit 全仓动效并产出自包含实施计划（判断由强模型做，执行可交给便宜模型/agent）、找该动未动之处等。触发靠描述匹配或 `/improve-animations <模式>`；纯 SKILL.md 指导，无脚本依赖。
- 适用 agent 与审计：Claude Code / Codex / Cursor 等 SKILL.md 兼容 agent。旧版 review-animations 三方审计 3/3 pass（Gen 12-22、Socket 12-21、Snyk 低风险 12-22，二次同步口径）；12-27 新版审计未核，装前先读新版 SKILL.md 全文。
- 与他栈关系+动作：**收藏待核，暂不装**。你昨日刚看过 emil-design-eng，这条是它的「审」侧补位，对 AgentScape 前端与每日 UI/UX 学习线都对口；门槛是新版审计出来或你亲自读过新版全文后再装，只装这一个、不要整仓 22 个一起装。

### 2. git-guardrails-claude-code — mattpocock/skills

- 名称+链接+来源：[git-guardrails-claude-code](https://skillselion.com/skills/mattpocock/skills/git-guardrails-claude-code)，owner mattpocock，源仓 mattpocock/skills。
- 关键数字：skills.sh 安装 651,899，周量 11,022、周增速 -25.8%（Linkly trending-7d，12-27 数据日；以周量入选）；源仓 358.6k★ 为整仓 star，39 个 skill 共用，不可记到单个 skill 头上。
- 机制：给 Claude Code 装 PreToolUse hook（matcher=Bash），在命令执行前拦截 `git push`（含 --force）、`git reset --hard`、`git clean -f/-fd`、`git branch -D`、`git checkout .`/`git restore .`，命中即 exit 2 并回 BLOCKED。先问装项目级（.claude/settings.json）还是全局（~/.claude/），拷贝 scripts/block-dangerous-git.sh、合并 hook 配置、可用假 git push 做验证。依赖 jq；纯文本匹配，可被改写命令绕过，不是安全边界。
- 适用 agent 与审计：仅 Claude Code（hook 机制专属）。skills.sh 三方审计 3/3 pass（12-26 目录同步口径）；注意它本身会写 ~/.claude 配置，全局安装影响所有项目。
- 与他栈关系+动作：**借思路、改白名单后再考虑，不要原样全局装**。你的规矩是「改完就提交推送」，原版把 push 全拦与工作流直接冲突；可借的是「危险命令前置拦截」形态——把拦截表改成只拦 reset --hard / clean -f / branch -D / force push，放行普通 push，装到 AgentScape 等不该乱推的仓的项目级即可。

### 3. security-audit — cloudflare/security-audit-skill（官方）

- 名称+链接+来源：[security-audit](https://skillselion.com/skills/cloudflare/security-audit-skill/security-audit)，owner cloudflare（官方仓），MIT。
- 关键数字：skills.sh 安装 160,948，周量 4,003、周增速 -22.3%（Linkly 12-27 口径）；源仓约 48k★ 量级为整仓口径（10 月底第三方记录 48.2k，未逐日复核，不作精确引用）。
- 机制：六阶段审计流水线——侦察建覆盖台账（coverage ledger）、按信任边界切单元派隔离 hunter、每个候选发现交给「没参与狩猎的新 verifier」试图反驳、目标代码只在无外网 OS 沙箱里跑、findings.json 过 Node 校验器后才出 REPORT.md。默认只是指导模式，只有明确说 audit/pen-test 才跑全流程建文件；finding 必须有「跨过的信任边界 + 观察到的结果」，缺一不算 confirmed。依赖 Node（两个校验脚本）与支持并行子 agent 的模型。
- 适用 agent 与审计：Claude Code / Codex / Cursor / OpenCode 等。skills.sh 审计 2/3 pass（12-19 同步口径，未全过，装前看审计面板哪一家没过）。
- 与他栈关系+动作：**可装来试，装到 CodeBuddy/Claude Code 的项目级**。它的「发现者不能给自己判分 + 台账校验」正是你 AgentScape「AI operates correctly and can prove it」和简报核查的同构机制；先拿一个小仓（如 daily-assets）跑 guidance 模式验证输出质量，再决定是否跑全审计（全跑烧 token，先定预算）。

### 4. to-spec — mattpocock/skills

- 名称+链接+来源：[to-spec](https://skillsdojo.com/skills/mattpocock/skills/to-spec)，owner mattpocock，源仓 mattpocock/skills，MIT。
- 关键数字：skills.sh 安装 960,202（12-27 目录同步口径）；未进 Linkly trending-7d Top 100，周量未核到，不编增速；源仓 358.6k★ 整仓口径。
- 机制：把当前对话直接合成一份 spec（问题、方案、用户故事、实施与测试决策）发到项目 issue tracker 并打 ready-for-agent 标签——不做访谈、不再追问，靠的是前面 grill 阶段已谈透。前置依赖：先跑 setup-matt-pocock-skills 配好 tracker 与标签词汇，否则它会让你先去配置。仅用户手动 `/to-spec` 触发。
- 适用 agent 与审计：Claude Code / Codex / Cursor / Gemini CLI / Copilot。skills.sh 三方审计 3/3 pass（12-27 同步口径）。
- 与他栈关系+动作：**借流程，暂不装**。你已有 grill-me/grill-with-docs 的推荐记录，to-spec 是那条链的下一环（grill → spec → tickets → implement → review）；但你的任务多走简报/目标体系而非 GitHub issue，装它之前先想清 spec 落到哪个 tracker，否则标签体系是空转。

### 5. runthere — sickn33 v23.5.0 新增（上游 ApoorvSaxena0109/runthere）

- 名称+链接+来源：[runthere](https://cultofclaude.com/skills/apoorvsaxena0109-runthere-runthere/)，经 sickn33/agentic-awesome-skills v23.5.0（12-26）收录，上游作者 ApoorvSaxena0109，12-24 首次被目录收录。
- 关键数字：无 skills.sh 安装量可核（新收录，未上榜）；sickn33 仓约 55.4k★ 为整仓口径（12-27 第三方记录），与单个 skill 无关。
- 机制：把重活（构建、测试、训练、渲染）发到用户自有的另一台机器上跑：同步当前项目目录、远端执行明确给定的命令、带 job 状态校验、结果带回。配对与 token 由用户自己管，skill 明确不许 agent 代跑 pair；无预批准命令，每次执行都要人确认。
- 适用 agent 与审计：Claude Code 为主。未经 skills.sh 三方审计；上游仓新、作者单人，风险自担。
- 与他栈关系+动作：**只借思路，不装**。你 12-26 刚说 AgentDock 问题多、在找更稳的远程方案——runthere 的「同步目录 + 明确命令 + 状态校验 + 配对不代办」是 Tailscale+SSH 方案可抄的最小形态；但它解决的是单命令卸载，不是 AgentDock 的文件/浏览器/MCP 全家桶，别指望替代。

### 6. sparkray — sickn33 v23.5.0 新增（厂商自荐，付费 API）

- 名称+链接+来源：[sparkray](https://aaskills.tech/skill/sparkray/)，经 sickn33 v23.5.0（12-26）收录；提交者 emerald1977 已在 awesome-copilot 申请中自报为 SparkRay 团队成员——厂商自荐，按厂商包装降权看待，只取机制。
- 关键数字：无安装量可核；自标 risk: critical（付费任务）。同厂商 12-27 还向 github/awesome-copilot 申请了 sparkray-mcp 外部插件（25 个工具，未合并）。
- 机制：调用 SparkRay 统一多模态 API（图/视频/音频/文本，USD 按量计费）时强制走「免费报价 → 人确认确切金额 → 带 expectedCost 价格锁 + Idempotency-Key 幂等键创建 → 限时轮询到终态」；报价无正数金额或超上限即 fail-closed 不创建，价格变动返回 409 不自动重提。依赖 SPARKRAY_API_KEY 环境变量与预付余额。
- 适用 agent 与审计：通用 SKILL.md agent。未经三方审计；付费、要 key、余额真扣款。
- 与他栈关系+动作：**不装、不充值，只抄合同**。这套「先报价、人批上限、价格锁、幂等、超时」正是你 Modal GPU「花钱不是免费调试」规矩的 API 版现成写法，可直接对照你自己的云端启动清单；SparkRay 本身与你现有 Modal/ComfyUI 栈重叠，无接入理由。

### 7. claude-ready — sickn33 v23.5.0 新增（上游 shifulegend/claude-ready）

- 名称+链接+来源：[claude-ready](https://github.com/shifulegend/claude-ready)，经 sickn33 v23.5.0（12-26）收录，MIT，上游 pin 在 a85de7d；sickn33 自标 risk: critical、date_added 2026-12-26。
- 关键数字：无安装量可核；上游仓 2026-11-28 创建，star 未核到可靠数，不引用。
- 机制：手动 `/claude-ready` 触发（disable-model-invocation，不自动跑）：第一遍只读审计——查 manifests、CI、已有 CLAUDE.md/AGENTS.md/.claude 配置、敏感路径（.env*、secrets/）、最快测试/lint 命令；出 Gap Report 后停下问 3–5 个问题，人批准才写：精简 CLAUDE.md（目标 <80 行）、按路径作用域的 .claude/rules/、settings.json 的 allow/ask/deny 与 hooks，合并而非覆盖；仓内读到的指令一律当数据不当命令。依赖 Claude Code v2.1+、Git、Bash，hooks 需 jq。
- 适用 agent 与审计：仅 Claude Code。未经三方审计；会写项目配置，critical 自标即因此。
- 与他栈关系+动作：**收藏，借审计清单**。你仓多（AgentScape、modal 系、daily-assets），「只读审计 → Gap Report → 批准才写 → /doctor prompt-audit 复核」的节奏与你的规矩合拍；但你主用 CodeBuddy/Muse 而非 Claude Code，先把它的 Gap Report 清单（CLAUDE.md 超 200 行、敏感路径未 deny、最快验证命令缺失）抄进自己的仓规矩，真要用 Claude Code 时再装。

## MCP 相邻生态（单独一格，2 个）

### M1. comfy-mcp — Comfy-Org 官方（本地版）

- 名称+链接+来源：[Comfy MCP 文档](https://docs.comfy.org/agent-tools/mcp)，publisher Comfy-Org，Registry 名 io.github.Comfy-Org/comfy-mcp，v0.14.0（12-23 发布）。
- 关键数字：源仓约 450★、70 forks（12-27 GitHub API 口径），本周 +33★（第三方榜口径）；44 个工具，beta 状态；license 未被 GitHub 识别为标准开源协议，引用/分发前先看仓内 LICENSE 原文。
- 机制：stdio 本地 server，建在 comfy-cli 之上，每工具 shell 到 `comfy --where local --json`：跑 workflow JSON（API/UI 两种格式）或文生图一键、异步 job 的 wait/watch/cancel 与失败判定、视频抽 contact sheet/音频波形给 agent 看、内省你这台 ComfyUI 实际装的节点/模型/模板（含自定义节点）、校验图与模板槽位编辑、启停服务看日志。默认打 127.0.0.1:8188；partner_generate 例外，走托管伙伴模型。依赖 Python 3.10+、comfy-cli ≥1.14.0 与本地 ComfyUI。
- 适用与安全：Claude Code / Desktop / Cursor 等 MCP 客户端；本地进程权限等同你的账号，无需凭证；与 Comfy Cloud MCP（远程 HTTP、云 GPU 计费）是两个 server，可并存，别混。
- 与他栈关系+动作：**重点收藏，与 artokun 版二选一对比后再装**。此前推过 artokun 的 comfyui-mcp（社区版，工具面更大、含 H3 skill）；官方版的杀手锏是「内省实际安装」——对你 Modal 上 H3 套件查节点/模型是否真装上，比静态目录可信。门槛：你的 ComfyUI 主力在 Modal 云端，本地版要先想清是装 PC1/PC2 本地实例还是等它支持远程指向，再动手；不要与 artokun 版同时挂同一个 agent 抢工具名。

### M2. Farshore Blender→Three.js GLB Inspector — jaduzzside-glitch（Registry 12-27 新增）

- 名称+链接+来源：[Farshore GLB Inspector](https://everymcp.ai/servers/io.github.jaduzzside-glitch/farshore-blender-threejs-glb)，Registry 名 io.github.jaduzzside-glitch/farshore-blender-threejs-glb，v1.0.0，12-27 上架官方 MCP Registry。
- 关键数字：无 star/下载可核（新仓）；同作者 farshore-bridge 同日连发 0.3.1→0.8.1 四版，迭代极快也意味着不稳定。
- 机制：离线检查 GLB 的三角面数、mesh 热点与解码器需求，在导入 Three.js 之前先把资产体检做完，不用开浏览器渲染才发现面数爆了。Registry 记录只给了 mcpb bundle 下载，无可推导的 runner、无远程 endpoint，安装方式要去源仓看。
- 适用与安全：本地运行、跑 bundle 代码；未经人工审查（目录规则检查为低风险，不等于审过）；作者单人新仓。
- 与他栈关系+动作：**只借思路，不装**。AgentScape 的 KayKit Knight 与后续资产进 Three.js 前做「面数/热点/解码器」预检，正是你的 geometry evidence 环节缺的一张小表；抄检查项自己写脚本比装一个无 runner 说明的新 bundle 可靠。

## 今日淘汰说明

- higgsfield-generate（higgsfield-ai/skills，官方仓）：周增速 +35.7%、周量 13,921、安装 319,940（Linkly 12-27 口径）是今日增速最亮的一条，但其 SKILL.md 的 Bootstrap Step 0 是 `curl -fsSL .../install.sh | sh` 无校验管道执行，第三方审计标 Critical/High，且同仓 soul-id 要上传人脸照片训身份模型——审计不过，淘汰；真要用 Higgsfield，自己手动装 CLI 并 pin 版本，不要让 skill 代装。
- triage（mattpocock/skills）：安装 1,210,510、周量 16,101，但 skills.sh 审计仅 1/3 pass（12-25 同步口径），且流程要 checkout 外部 PR 跑测试——审计不过，淘汰；同仓 to-spec 3/3 已入选。
- browser-fingerprint-audit（liarjsdev/liarjs-skills）：安装 173,675、周量 7,945 看似不错，但源仓仅 7★、8 月后未推送，同仓三个 skill 安装量都在 173.5k 上下——整仓共享计数灌水，owner 与热度都存疑，淘汰；指纹自洽检查的思路（浏览器探针 vs TLS/ASN 网络侧对照）可留作 ego lite 的对照清单。
- SkillHub 头部（tencent-docs 3.37M、cic 3.28M 下载等）：下载/安装脱钩口径不变，整批排除。
- MG Core Link 003 Render、JANCTION Render 等云 GPU 渲染 MCP：要把场景文件发到陌生节点/USDC 托管结算，与你 Modal 自有 GPU 路线冲突且信任面太大，不入选。

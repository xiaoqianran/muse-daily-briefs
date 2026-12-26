# Skills 每日推荐 · 2026-12-26

**扫描范围**：LinklyAI/best-skills 今日 CSV（2026-12-26 UTC 更新；trending-7d/best-100/rising-stars/top-repos 各 100 条、skills-sh raw 1,800 行含 8 个周桶）+ skills.sh 候选页与审计复核 + 增量池四源（sickn33/agentic-awesome-skills v23.4.0 于 12-25 新增 21 个、总数 3,946→3,967，逐条筛过；VoltAgent/claude-code-skills 最后推送约 12-22，12-25/26 无可核新增；github/awesome-copilot 最后提交 12-24，12-25 只有两个未合入的营销/SEO 申请；腾讯 SkillHub 经 Linkly 核形态）+ MCP（Glama、官方 Registry、mcp.so；Registry 量级约 10.4 万个 server、当日增量无法靠搜索可靠枚举，本期 MCP 为近一周内有明确更新/评分痕迹者，日期逐条标注，不冒充当日新增）。今日入选 skill 7 个（3 个三方审计全过、2 个审计 Warn 标注入选、2 个增量池 12-25 新品未经三方审计只借思路/隔离试），MCP 单独一格 3 个。

**榜单状态**：skills.sh raw 1,800 行中 `surge.sh`/`-kit` 仿冒源仍为 0（上游已清洗），站内搜索残留 3 条 surge.sh 条目整批排除。增速头部多为已推过或已淘汰：browser-use +58.4% 但周量仅 502 且审计未核实到结论，降待核；better-auth-best-practices +24.0% 与 deploy-to-vercel +4.2%（周量 8,428）昨日已核 Snyk **Fail**，淘汰；playwright-cli +16.5%（本周 5,897）Snyk 有 HIGH W007（示例把密码、cookie 明文写进命令），按 Fail 风险降级观察；agent-browser、skill-creator、shadcn、typescript-advanced-types 增速/周量都不错但 30 天内已推过，不重推。rising-stars 前段仍是 SkillHub 灌水（10–26 天新 skill 下载 46 万–148 万、aigc/招投标同模板批量上架），整批排除；SkillHub 头部 tencent-docs 3,322,581、cic 3,120,371 等只有 SkillHub 单侧下载口径、skills.sh 侧为「—」，刷量嫌疑整批不取。ComfyUI/GPU/推理/小红书/公众号线在 skills.sh 头部 600 名内今日 0 条，不是漏检。同日其他简报（AI 技术、ComfyUI、GitHub、HF、vLLM/SGLang）已报内容本期不重复。

## 主推（skills.sh 三方审计全过）

### 1. gsap-performance — GSAP 官方性能纪律：只动 transform/opacity，读写批处理
- **名称+来源**：[gsap-performance](https://www.skills.sh/greensock/gsap-skills/gsap-performance)，源仓 greensock/gsap-skills（GSAP 官方；此前推过 core/scrolltrigger/frameworks/react/utils，这是帧率姊妹件）
- **关键数字**：skills.sh 安装量 116,035；本周 6,362，上周 6,191，周增速 +2.8%（Linkly 今日 CSV 周序列，skills.sh 安装口径）——增速不高，靠周量入选；源仓 20,457★（Linkly top-repos，源仓 star 口径）
- **机制**：纯文档。核心一条：只动画 transform（x/y/scale/rotation）与 opacity，走合成器；动 width/height/top/left/margin 会触发 layout/paint，是 jank 主因。配套：will-change 克制使用、DOM 读写批处理防 layout thrashing、高频更新用 `gsap.quickTo()` 复用 tween、ScrollTrigger 的 pin/scrub/refresh 纪律。触发：动画卡顿排查、写滚动/拖拽动效前定写法。依赖项目装公开 `gsap` npm 包，无脚本
- **适用 agent 与审计**：skills.sh 通用安装；Gen Pass、Socket Pass（0 alerts）、Snyk Pass——三方全过（skills.sh 审计，目录同步 2026-12-22）
- **与你的栈+动作**：**可装到 CodeBuddy**。AgentScape 的 UI 层动画、简报 Pages 与 UI/UX 图鉴的滚动效果都吃这套；agent 写动效时最容易顺手改 width/top，这份官方纪律一次定死。门槛：只管 DOM 层，Three.js canvas 内的帧率是另一套（draw call、几何量），别混

### 2. gsap-plugins — GSAP 插件全家桶：Flip/Draggable/SplitText 现在全免费走公开包
- **名称+来源**：[gsap-plugins](https://www.skills.sh/greensock/gsap-skills/gsap-plugins)，源仓 greensock/gsap-skills（GSAP 官方）
- **关键数字**：安装量 112,053；本周 6,135，上周 5,956，周增速 +3.0%（Linkly 周序列）；源仓 20,457★（整仓口径）
- **机制**：教 `gsap.registerPlugin()` 注册纪律与各插件正解：Flip 布局过渡（getState→改 DOM→Flip.from）、Draggable+Inertia 拖拽惯性、ScrollTo/ScrollSmoother、SplitText、Observer、SVG 与物理插件、CustomEase。关键纠偏一条：旧 Club GSAP 付费口径已作废，Webflow 收购后全部插件免费、走公开 npm 包，**不要建带 GreenSock token 的 .npmrc、不要用私有 registry**。触发：拖拽、布局动画、文字拆分、平滑滚动。依赖公开 `gsap` 包
- **适用 agent 与审计**：skills.sh 通用安装；Gen Pass、Socket Pass、Snyk Pass——三方全过
- **与你的栈+动作**：**可装到 CodeBuddy，与上一条成对**。AgentScape 里拖拽对象、面板布局切换（Flip）正是 Draggable/Flip 的主场；agent 凭旧知识很容易写出「插件要付费/token」的过期方案，这条把口径钉死。门槛：ScrollSmoother 与你自己的滚动容器别叠两层，先定谁管滚动

### 3. convex-create-component — 组件边界方法论：隔离表 + 小 API，何时不用写得比何时用还清楚
- **名称+来源**：[convex-create-component](https://www.skills.sh/convex/agent-skills/convex-create-component)，源仓 convex/agent-skills（Convex 官方组织）
- **关键数字**：安装量 152,886；本周 2,724，上周 2,423，周增速 +12.4%（Linkly trending-7d）——**整仓共享计数**：同仓 30 个 convex-* skill 周量都在 2,700 上下，是整仓安装重复记账，不是这一条独热；源仓约 70★（skills 专用仓）
- **机制**：把可复用后端逻辑抽成 Convex component：组件自有隔离表、对外只露小而清晰的 app-facing API，鉴权与环境变量留在父应用。更值钱的是「何时不用」清单：一次性业务逻辑、薄工具、不需要自有表的逻辑、普通 TypeScript 库够用时，都不要抽组件。触发：新建/抽取后端组件、做带自有表与工作流的第三方集成。依赖 Convex 项目
- **适用 agent 与审计**：skills.sh 通用安装；Gen Pass（SAFE）、Socket Pass（0 alerts）、Snyk Pass（LOW）——三方全过（审计 2026-10-16）
- **与你的栈+动作**：**借边界判据，不装 Convex**。你现在没有 Convex 项目；但「抽不抽组件先看它有没有自有状态、API 面能不能收小、密钥留父层」这三条，正好用在 AgentScape 的 capability 拆分和简报流水线模块划分上。门槛：脚手架命令是 Convex 专属，且同仓 convex-auth 是 Snyk Fail——真试 Convex 时只装这一条，别整仓装

## 审计 Warn 标注入选

### 4. google-agents-cli-scaffold — ADK 项目脚手架：prototype-first，先跳过基建再谈部署
- **名称+来源**：[google-agents-cli-scaffold](https://www.skills.sh/google/agents-cli/google-agents-cli-scaffold)，源仓 google/agents-cli（Google 官方；此前推过同仓 adk-code/eval/observability，这是建项目姊妹件）
- **关键数字**：安装量 658,626（**整仓口径**，同仓 7 个 google-agents-cli-* 周量都在 1.7 万上下，单条热度不可分辨）；本周 16,985，上周 15,433，周增速 +10.1%；源仓约 6.4K★
- **机制**：`scaffold create/enhance/upgrade` 三命令；三种模板（标准 ADK、A2A、agentic RAG），部署目标 Agent Runtime / Cloud Run / GKE。纪律两条：**prototype-first**——先 `--prototype` 跳过基建把 agent 本体跑起来，部署是后一步；新建前必须先澄清需求，不许拿模板猜。触发：新建 ADK agent 项目、给现有项目加部署基建、升级脚手架。依赖 `agents-cli`（`uv tool install google-agents-cli`），会下载远程模板、写文件系统
- **适用 agent 与审计**：skills.sh 通用安装；Gen Pass、Socket Pass、Snyk **Warn** MEDIUM（审计 2026-12-09，2 项：装本地工具、下载远程模板的供应链面）
- **与你的栈+动作**：**借 prototype-first 顺序，暂不装 ADK**。这条顺序对你所有新项目都成立：先把本体跑通再接部署/基建，别让脚手架的基建部分先烧时间（和你云 GPU 先静态预检是同一类纪律）。门槛：真要试 Google ADK 时再装，且模板是远程下载，装前按 Warn 提示审一遍来源；同仓 workflow 那条是 Snyk Fail CRITICAL，别顺手整仓装

### 5. cloudflare（主路由）— 先选产品再加载子 skill，cf 取代 wrangler 的新口径
- **名称+来源**：[cloudflare](https://www.skills.sh/cloudflare/skills/cloudflare)，源仓 cloudflare/skills（Cloudflare 官方；此前推过同仓 durable-objects/workers-profiling/sandbox-stable/web-perf，这是入口路由件）
- **关键数字**：安装量 199,595；本周 7,724，上周 7,128，周增速 +8.4%（Linkly trending-7d，**整仓共享**：同组 11 个 skill）；源仓约 3.7K★
- **机制**：路由型 skill——先按目标选 Cloudflare 产品，再加载对应子 skill/文档，不许凭记忆翻译命令。CLI 选型新口径：项目已有 wrangler 配置才用 Wrangler；其余一律用新 `cf` CLI，且**不要新建 wrangler 配置**；文档里的 wrangler 命令在 cf 项目里要查等价命令而不是照抄。另覆盖 proxied 站点 52x/403 排障。触发：描述需求没点名产品、选型、Cloudflare 报错页。依赖 `cf` 或 wrangler
- **适用 agent 与审计**：skills.sh 通用安装；Gen SAFE、Snyk 仅 MEDIUM W011/W013（无 HIGH/CRITICAL）、Socket 结论未核实——按 Warn 标注入选
- **与你的栈+动作**：**收藏借路由模式**。你不在 Cloudflare 上（简报站走 GitHub Pages）；值钱的是两点：①「主 skill 只做选型路由、细节下沉子 skill」是厂商 skill 的标准形态，你给 AgentScape 写 skill 时可照抄；②cf 取代 wrangler 的口径变化，agent 旧知识会写反。门槛：真上 Cloudflare 时再装本体，近几日同仓已推 4 个，这条是补入口、不重复占位之外的最后一条

## 增量池新品（sickn33 v23.4.0，12-25 新增，未经 skills.sh 三方审计，只借思路/隔离试）

### 6. mcp-security-check — 装 MCP 前先扫 mcp.json 本身：明文密钥、未 pin 版本、隐藏 Unicode
- **名称+来源**：mcp-security-check，[sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) v23.4.0（2026-12-25 新增 21 个，总数 3,967）；上游 NorthlineSystems/mcp-security-check-lite（2026-12-14 建仓）
- **关键数字**：单 skill 无安装量；源仓为聚合仓（55,073★，仓级口径），不作单品热度。license 非 MIT——「Free Sampler License v1.0」，免费使用/修改/分享、禁止转售，GitHub 识别为 NOASSERTION
- **机制**：离线静态检查，单文件 Python、仅标准库、只读、不运行被扫对象。查五项：M01 MCP env/headers 明文密钥（报告打码）、M02 未 pin 版本的 npx/uvx/@latest、M03 明文 http 远程端点、M04 `curl … | sh` 下载管道、M05 隐藏 Unicode（bidi/零宽/tag 字符，报 file:line:column）。退出码 0/1/2 可进 CI 卡口。触发：启用第三方 MCP 或外部 SKILL.md 之前。不要 key、不花钱；但有 Pro 版 upsell，Lite 明说不查 base64 解码、隐藏 prompt injection、外泄域名等
- **适用 agent 与审计**：通用 agent skill 形态；**未经 skills.sh 三方审计**，社区上游
- **与你的栈+动作**：**借 M01–M05 清单，隔离试**。与昨日推的 agent-skill-security-audit 分工不同：那个扫 skill 包，这个扫 mcp.json 配置层——你 PC1/PC2/Nexus 上 MCP 配置不少，明文密钥与 @latest 未 pin 正是最容易中招的两项。门槛：license 非 MIT，借思路可以、整包再分发先看条款；Lite 是引流版，查不到的不等于没有，别把绿灯当通行证

### 7. ai-cli-doctor — 量化「上下文税」：常驻指令 + MCP schema 每轮固定烧多少 token
- **名称+来源**：ai-cli-doctor，sickn33/agentic-awesome-skills v23.4.0 新增；上游 wdc1209/ai-cli-doctor（skill 形态很新，作者 12-25 还在上游规划 SKILL.md 打包）
- **关键数字**：单 skill 无安装量；license 与 risk 自标均未核实
- **机制**：离线只读审计本机 AI CLI：扫全局/工作区指令文件（`~/.claude/CLAUDE.md`、`~/.codex/AGENTS.md`、`GEMINI.md`、`.cursorrules`）的字节与估算 token，统计 `~/.claude.json`、`~/.codex/config.toml`、`~/.gemini/settings.json` 里启用的 MCP server 数（按约 1,200 token/server 估 schema 税），投影 100 轮会话固定开销，每轮静态开销超 8,000 token 报 WARN；另估算缓存掉线冷重计费的美元浪费（费率可配）。Python 3.10+ 纯标准库、AST 强制零网络。不要 key、不联网
- **适用 agent 与审计**：本地 coding agent；**未经 skills.sh 三方审计**，社区上游；它会读本机 agent 配置目录，属敏感路径只读
- **与你的栈+动作**：**隔离试跑只读报告，正对你刚调完的 PC2 Codex 配置**。你常驻规则与 MCP 都不少，「每轮固定税」一直没量化过；先看它报的 MCP schema 税与指令文件占用，再决定砍哪条常驻项。门槛：装前自己过一遍脚本再让它读配置目录；1,200 token/server 是估算口径，结论看量级不看小数

## MCP 相邻生态（单独一格）

### M1. Editorial Doc MCP — 中文 Office 从零生成：三线表 docx + 活公式 xlsx + 300 DPI 图表
- **名称+来源**：[editorial-doc-mcp](https://glama.ai/mcp/servers/taibaosen/editorial-doc-mcp)，owner taibaosen；Glama 评分 2026-12-24，工具 schema 首见 v1.0.0（2026-12-19）
- **关键数字**：版本 v1.0.0（Glama 口径；二手普查称 Registry 名 io.github.taibaosen/editorial-doc-mcp v1.2.0，未直查 Registry API，不引用）；star 未核实，不报。MIT
- **机制**：5 个工具——`render_editorial_chart`（300 DPI PNG，hbar/bar/line/area/donut/waterfall）、`generate_editorial_pptx`（16:9、5 种版式）、`generate_executive_docx`（三线表+图表）、`generate_formula_xlsx`（活公式 `=SUM()`+原生图表）、`generate_yearend_suite`（一份 JSON 同步出四格式）。跨平台自动找 CJK 字体（微软雅黑/PingFang/思源），FastMCP 或零依赖 JSON-RPC stdio 回退，uvx 从 git 零安装运行，**无需 key**。注意这是**从零生成**，不是保真编辑已有文档
- **适用 agent 与审计**：MCP 客户端通用；未经 skills.sh 审计体系；有爱发电付费 Pro 模板包，MCP 本体开源
- **与你的栈+动作**：**隔离试，与 Word 保真线互补**。你的保真线管「改已有文档不丢东西」，这个管「从数据直接出中文版式成品」——简报周报/年终汇总、给别人的一页纸报告是它的主场，三线表与活公式正是中文公文/学术版式的硬要求。门槛：生成质量（字体回退、图表配色）要拿一份真实数据验；Pro 模板包是付费项，本体够用就别买

### M2. comfyui-loop-mcp — ComfyUI 验证闭环：跑完把图回给模型看，best-so-far 落盘防回归
- **名称+来源**：[comfyui-loop-mcp](https://glama.ai/mcp/servers/huikku/comfyui-loop-mcp)，owner huikku（Alienrobot）
- **关键数字**：版本号/更新日 Glama 页未给，未核实；star 未核实，不报。MIT
- **机制**：43 工具+2 prompts+3 resources。核心不是驱动 ComfyUI，而是把迭代纪律做成工具：build→run→`get_image` 把像素回给模型看→`compare_images`/`image_diff_stats`/`measure_image`（拼缝/锐度）/`video_temporal_stats` 判图→`loop_record` 把 best-so-far 图与 ledger 落盘（上下文压缩后不丢、防把回归当终稿），`loop_sweep` 单参数扫值，`check_workflow` 跑前查缺包/缺模型文件/死线。直连 ComfyUI HTTP API，依赖仅 httpx+pillow，**无账号、无 key、无付费模型**，可指远程实例（SSH 隧道）
- **适用 agent 与审计**：MCP 客户端通用；未经 skills.sh 审计体系
- **与你的栈+动作**：**借 ratchet 落盘机制，可隔离试**。与已推的 artokun comfyui-mcp 分工不同：那个管安装/模型/图编辑，这个管「跑完之后看图改图」。你 H3/Pika 出片后的人眼验收、参数扫值找最优档，正是 loop_record+loop_sweep 的形状；best-so-far 落盘也治长会话上下文压缩丢结论。门槛：判图指标（拼缝/锐度）是代理指标，代替不了你看脸/看手；指 Modal 远程实例要先通隧道，别把 ComfyUI 端口裸暴露

### M3. Model Front Door（mcp-gpu-front-door）— 多 GPU 盒 ComfyUI 队列：只跑预审 workflow，agent 不能交原始图
- **名称+来源**：[mcp-gpu-front-door](https://glama.ai/mcp/servers/daniellijames/mcp-gpu-front-door)，owner daniellijames；Glama 显示更新 2026-12-18，无可部署 release，须 clone 自跑
- **关键数字**：star 未核实，不报。作者自报 pilot：51 次调用 0 错误、9 个渲染全成、中位渲染 34s（作者口径，未独立核实）。MIT
- **机制**：给团队 agent 一个带鉴权的 MCP 端点，背后挂多台 ComfyUI GPU 盒：只跑**预审固定 workflow**（agent 不能交原始图、不能选后端），图片/编辑/LTX 视频，提交即回 job ID 异步取件；每盒独立队列、视频任务夜间静默时段、job 状态重启不丢（SQLite）、per-user bearer token（只存哈希）+工具 allowlist、全调用日志与用量报告。Python 3.13+uv，Unix-like；可选 OpenAI 兼容模型改写 brief（需自备 gateway key）
- **适用 agent 与审计**：MCP 客户端通用；未经 skills.sh 审计体系
- **与你的栈+动作**：**借队列/路由层思路，不直接装**。你「生图与视频并行」的双实例问题（已明确先不改代码），这是现成的参考实现：预审 workflow+白名单参数+异步 job+每盒独立队列。单人用它偏重（多用户鉴权那套用不上），真动手时抽队列与 job 持久化两块即可。门槛：Unix-like，PC1/PC2 是 Windows，要跑得放 Linux 侧；pilot 数字是作者自报

## 扫过没选（淘汰理由）
- better-auth-best-practices（+24.0%，本周 1,210）：昨日已核与 better-auth-security-best-practices 一起 Snyk **Fail**，整仓淘汰；deploy-to-vercel（+4.2%，周量 8,428）同为 Snyk Fail。
- playwright-cli（microsoft 官方，+16.5%，本周 5,897，best-100 新进榜）：Gen SAFE、Socket Pass，但 Snyk HIGH W007——示例把密码、cookie 值明文写进命令。按 Fail 风险降级观察；要用先立规矩：禁止把真实凭证写进 fill/cookie 命令。18 日已推过一次，本期也不重推。
- browser-use（+58.4%）：周绝对量仅 502，审计结论未核实到，增速达标但证据不足，降待核；weread-skills（微信读书，+3.6%）此前 Snyk Fail 未变。
- sickn33 v23.4.0 其余新品：kling-ai 家族 4 个是可灵官方 Claude 插件+Remote MCP 路线（核心 risk critical、生成扣额度），但 kling-cli 昨日已推，按去重只注一句不重推；astra-rendered-draft-av-review（成片查坏拼接，方向对口但 SKILL.md 正文未核实到，证据不足留待下期）；其余域名/创业额度/旅游/社媒/字体类与栈弱相关。
- VoltAgent 12-16~22 间确有一波扩容（徽章 1,497+→1800+），但逐条 diff 无法核实，不编造条目；awesome-copilot 12-25 两个申请（postship 营销自动化、samequery SEO）未合入且属降权类。
- MCP 淘汰：EmpirioLabs（托管推理按 credits 计费）、iRender GPU Cloud（纯 SaaS 渲染农场）付费聚合淘汰；three.ws 3D Toolkit 机制扎实（glTF 六视图、Khronos validator、SSIM 作证优化）但同 owner 在 Registry 注册约 51 个同系 server，多注册降权，且与已推 3d_model_checker/meshvet 重叠——只借「优化必须附视觉证据、变差拒写」一条；a-share-mcp 是 12-25 更新但与栈无关。

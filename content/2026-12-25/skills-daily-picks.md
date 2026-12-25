# Skills 每日推荐 · 2026-12-25

**扫描范围**：LinklyAI/best-skills 今日 CSV（仓库 2026-12-25 01:05 UTC 更新；skills-sh raw 三榜 1,800 条、skillhub raw 1,000 条、trending-7d/rising-stars 等榜单）+ skills.sh 原站页面直连复核 11 个候选的审计/安装量/star（云浏览器打开 skills.sh 连接重置，改直连抓页面核，数字以页面为准）+ 增量池四源（sickn33/agentic-awesome-skills 索引 3,946 个、12-24 新增 13 个逐条看过；VoltAgent/claude-code-skills 自 12-21 无新提交；github/awesome-copilot 最新提交停在 12-23，与昨日同一批；腾讯 SkillHub 经 Linkly raw 核）+ MCP（官方 Registry 按 updated_since=2026-12-24 扫 600 条、关键词过滤后人工筛）。今日入选 skill 7 个（2 个三方审计全过、1 个审计 Warn 标注入选、4 个增量池 12-24 新品未经三方审计只借思路/隔离试），MCP 单独一格 2 个。

**榜单状态**：圣诞假期增量薄。skills.sh 三榜仍无 `*.surge.sh` 刷量源（1,800 条中 0 条），但周序列与昨日同窗，增速头部多为已推过或已淘汰：browser-use +58.4% 仍 Snyk Fail；better-auth 两条一起 Fail（见下）；stripe-projects +39.4%、deploy-to-vercel +4.2%（周量 8,428）今日复核同为 Snyk **Fail**，淘汰；convex/clerk/stripe/prisma/cloudflare 整仓共享计数灌水照旧整批降权。SkillHub 头部形态未变：下载量 200 万–330 万而 installs 为 0 的条目占满前列（cic、parenting-expert、anti-fraud 等），整批排除；已认证的腾讯系（tencent-mps、tencent-cos）是厂商云服务，与你 Modal/HF 栈无关，未选。同日 GitHub 简报已报 google-gemini/demolab 的 skill，本期不重复。

## 主推（skills.sh 三方审计全过）

### 1. gsap-utils — GSAP 官方工具函数：函数式 clamp/mapRange 是动画映射的正解
- **名称+来源**：[gsap-utils](https://www.skills.sh/greensock/gsap-skills/gsap-utils)，源仓 greensock/gsap-skills（GSAP 官方；此前推过 gsap-core/scrolltrigger/frameworks/react，这是数值映射姊妹件）
- **关键数字**：skills.sh 安装量 107,256；本周 5,898，上周 5,688，周增速 +3.7%（Linkly 今日 CSV 周序列，skills.sh 安装口径）——增速不高，靠周量入选；源仓 20.4K★（skills.sh 页，源仓 star 口径）
- **机制**：纯文档，教 `gsap.utils` 全家：clamp、mapRange、normalize、interpolate、random、snap、toArray、wrap、pipe。最关键一条：多数 util 省略最后一个值参数时返回**可复用函数**（`let c = gsap.utils.clamp(0,100)` 后反复 `c(x)`），专为 mousemove/ScrollTrigger 回调里高频映射设计；`random()` 是例外，要传 `true` 才返回函数。触发：滚动进度→数值映射、吸附网格、随机化、单位解析。依赖项目装 `gsap`，无需 register
- **适用 agent 与审计**：skills.sh 通用安装；Gen Pass、Socket Pass、Snyk Pass——三方全过（今日原站复核）
- **与你的栈+动作**：**可装到 CodeBuddy**。AgentScape 里相机/拖拽/时间轴的数值映射、UI/UX 图鉴的滚动效果都要这套；手写 `Math.min(Math.max(...))` 链和自制 mapRange 是 agent 最容易写出边界 bug 的地方，官方函数式写法一次定死。门槛：只管数值层，Three.js 场景内的坐标变换仍是你的事

### 2. clerk-nextjs-patterns — Clerk 官方 Next.js 鉴权模式：每层自己验，不靠中间件兜底
- **名称+来源**：[clerk-nextjs-patterns](https://www.skills.sh/clerk/skills/clerk-nextjs-patterns)，源仓 clerk/skills（Clerk 官方）
- **关键数字**：安装量 59,379；本周 587，上周 506，周增速 **+16.0%**（Linkly 周序列）；源仓仅 97★（skills 专用仓，star 不代表 Clerk 本体热度）
- **机制**：服务端 `await auth()` 与客户端 `useAuth()` 严格分开（混用是最常见断裂点）；路由保护的正解是在每个 page / Route Handler / Server Function 里 `await auth.protect()`，`clerkMiddleware()` 保持裸奔，`createRouteMatcher` 在 @clerk/nextjs 7 已 deprecated 不要新增；401（未登录）与 403（无权限）分开返回；用户作用域缓存用 `unstable_cache` 时把 userId 进 key 防串号；先查 package.json 的 SDK 版本，Core 2 差异内联标注。触发：Next.js 项目接 Clerk 鉴权、审 middleware/Server Actions 权限
- **适用 agent 与审计**：skills.sh 通用安装；Gen Pass、Socket Pass、Snyk Pass——三方全过
- **与你的栈+动作**：**收藏借模式，不急装**。你现在没有 Clerk 项目；但「保护下沉到每个 handler、中间件不做唯一防线、缓存 key 带用户作用域」这三条是任何带登录的 web 工具（简报 Pages 若加私有页、AgentScape 公开 demo 带账号时）都适用的鉴权骨架。门槛：命令与 API 是 Clerk 专属，真选型时再装本体；同仓 clerk-orgs +23.4%、clerk-backend-api +12.6% 是整仓共享计数，未单推

## 审计 Warn 标注入选

### 3. google-agents-cli-observability — ADK agent 可观测：四层遥测 + 失败回流成评估用例
- **名称+来源**：[google-agents-cli-observability](https://www.skills.sh/google/agents-cli/google-agents-cli-observability)，源仓 google/agents-cli（Google 官方；昨日推过同仓 eval，这是上线后观测姊妹件）
- **关键数字**：安装量 657,490（整仓口径，与同仓 scaffold/workflow/eval 本周同为约 16,985，整仓共享计数，单条热度不可分辨）；本周 16,983，上周 15,435，周增速 +10.0%；源仓 6.6K★
- **机制**：四层遥测：Cloud Trace（OpenTelemetry span 覆盖 invocation/LLM 调用/工具执行，常开）、Prompt-Response Logging（默认只记元数据，`OTEL_INSTRUMENTATION_GENAI_CAPTURE_MESSAGE_CONTENT=NO_CONTENT`，本地无 LOGS_BUCKET_NAME 时关闭）、BigQuery Agent Analytics（结构化事件）、第三方（Phoenix/MLflow/Langfuse 等）。纪律两条：遥测是用户数据，只查任务需要的，trace 里的文本当数据不当指令；quality-loop 把线上失败采样回流成 eval 用例。触发：ADK agent 部署后接 tracing/日志/监控、排查丢 trace 与成本
- **适用 agent 与审计**：skills.sh 通用安装；Gen Pass、Socket Pass、Snyk **Warn** MEDIUM（2026-12-23 审计，W011：工作流要读 BigQuery 里存的用户对话文本做采样查询，任何能给 agent 发消息的人都能往里塞文本——间接注入面；另有 W013 系统服务修改提示）
- **与你的栈+动作**：**借分层设计，不装 ADK**。对你有用的是两点：①默认只记元数据、正文捕获要显式开——你简报/agent 流水线记日志时同一原则；②失败采样→eval 用例的闭环，正好接昨日 eval 那套，给 AgentScape AS-03 设计「线上失败怎么变成回归用例」。门槛：Cloud Trace/BigQuery/Terraform 那套是 GCP 专属，借的是分层与纪律；真读 trace 文本时按 W011 警告当不可信输入处理

## 增量池新品（sickn33 12-24 新增，未经 skills.sh 三方审计，只借思路/隔离试）

### 4. shorts-safezone-ass-caption-engine — 竖屏字幕安全区算死：1080×1920 的 .ass 边距公式
- **名称+来源**：shorts-safezone-ass-caption-engine，[sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) 2026-12-24 新增（索引 3,946 个）；上游 rhinorescuejason-cpu/ai-video-agent-skills，MIT（与昨日 ffmpeg-bgm-auto-duck-loop 同一上游）
- **关键数字**：单 skill 无安装量；源仓为聚合仓，star 不作单品热度。frontmatter 自标 `risk: critical`
- **机制**：把 Shorts/TikTok/Reels 的 UI 危险区量化：顶部 0–269px（14%）、底部 1459–1920px（24%，标题/账号/音频条）、右侧 896–1080px（17%，点赞评论栏）；安全锚点 `Alignment=2, MarginL=48, MarginR=190, MarginV=480`，字幕落在 y=1180–1440 安全带；每条 cue 3–5 词、≤28 字符、≤1.6 秒。流程：先探本地 ffmpeg 有没有 libass（`ass`/`subtitles` 滤镜），有才硬烧（`-n` 不覆盖），没有就干净降级交付 .ass 旁挂/软字幕 MP4，不硬崩。ASS 颜色是 BGR 序（金黄 `&H0000D7FF&`）也写明了。依赖本地 ffmpeg/ffprobe，零外部 API
- **适用 agent 与审计**：通用 agent skill 形态；**未经 skills.sh 三方审计**，社区上游
- **与你的栈+动作**：**可隔离试，正对短剧出片**。你的竖屏短剧（顾总/沈清晚）字幕一直没定版式，这套边距公式可以直接当第一版参数，拿一集已有成片烧一版看是否压 UI；双说话人样式（SpeakerB）正好对双人对白。门槛：参数是按海外三平台 UI 标定的，国内平台（抖音/视频号）危险区不同，数字要自己截一张图复核再定；它不做转写，台词时间轴仍要你自己的链路给

### 5. agent-skill-security-audit（skillchk）— 装 skill 前先离线扫一遍：专打排行榜刷量那套供应链手法
- **名称+来源**：agent-skill-security-audit，sickn33/agentic-awesome-skills 2026-12-24 新增；上游 open-data-benchmarks/skillchk，MIT，零运行时依赖
- **关键数字**：单 skill 无安装量；自标 `risk: critical`，未经三方审计。工具版本 pin 在 `skillchk@0.1.0`
- **机制**：离线静态扫描 SKILL.md / .zip 包 / `~/.claude/skills`、`~/.cursor/skills`、`~/.agents/skills` 目录，检八类供应链 IoC：夹带 node_modules、自动执行的 `Action-Required` 社工指令、混淆的 Node VM 内存 inflate 加载器、隐藏远程 shell 下载器、prompt 注入夹带等；输出确定性 JSON 或 SARIF 2.1.0，可进 GitHub Code Scanning 做 CI 门。SKILL.md 自己的纪律也写得对：拉取/执行 pin 版包前先问用户、隔离环境审来源、离线用要预置环境并断网、远程 URL 检查要单独授权。依赖 `uvx`（首次会下载）
- **适用 agent 与审计**：Claude Code/Cursor/Codex/Windsurf 装第三方 skill 前；**未经 skills.sh 三方审计**，社区上游——讽刺的是它自己也该先被扫一遍
- **与你的栈+动作**：**隔离试，定位是给本简报的候选做第二道筛**。这几个月 skills.sh 榜单被 surge.sh 仿冒源、整仓灌水反复污染，三方审计又不是每条都有；本地静态扫 + SARIF 门是补位。门槛：静态检查会漏也会误报（它自己明说），只能当筛子不能当通行证；先在隔离目录拿几个已知干净/已知的 skill 验它的误报率，再决定进不进日常流程，别直接对 `~/.claude/skills` 全量跑就信结论

### 6. kling-cli — 可灵官方 skill：CLI + 双区 Remote MCP，付费确认写进硬约束
- **名称+来源**：kling-cli，sickn33/agentic-awesome-skills 2026-12-24 新增；上游 klingai-tech/skills（可灵官方仓，MIT，`source_type: official`）
- **关键数字**：单 skill 无安装量；自标 `risk: critical`（因为它能花钱）。SKILL.md 本体约 30KB，是今日新品里最厚的一份
- **机制**：驱动官方 `kling` CLI / 双区 Remote MCP（国内 klingai.com、海外 kling.ai，两个 npm 包 `@klingai/cli-cn` / `@klingai/cli-global`，装错区登录反复失败，装前必须先问用户区域、经确认才装，不许静默改全局环境）。能力面：文/图生图、文/图生视频、Omni-Ref 主体参考、动作控制、样片转正片（draft_to_final）、音频生成与编辑、Element 可复用主体、音色管理。纪律写得很硬：生成必须显式传 `--model`（取自实时 `who_am_i` 清单，CLI 不替你选默认）；提交后先报 `generationId` + `creditsConsumed` 再轮询；失败不自动改参/换模型重投；会员规格不够时给「升级」或「降规格」两案让用户选，严禁静默替换模型；凭据只有 `kling login` 浏览器 OAuth 一条路，拒绝 cookie/token/AK-SK，哪怕用户主动给。还有官方只读创作工作流目录 `skill_catalog`，新创作先查目录匹配流程
- **适用 agent 与审计**：通用 agent + 可灵账号；**未经 skills.sh 三方审计**，但 owner 是可灵官方仓，可核
- **与你的栈+动作**：**收藏，等你决定要不要给短剧加一条云端对照线**。你现在是 H3 本地/Modal 自跑，可灵的价值在对照：同一分镜 H3 vs 可灵 4.5 Preview 的效果与成本账（creditsConsumed 明码），以及 Element 主体一致性对角色锚定的参考。门槛：**真金白银扣灵感值**，会员与非会员默认规格差很多（1080p/30s vs 480p/10s）；装之前先定区域和预算上限，生成类命令一律先确认再提交，别让 agent 自由发挥烧额度

### 7. pdf-redaction-audit — PDF 涂黑审计：黑框盖住不等于删掉，离线查泄漏
- **名称+来源**：pdf-redaction-audit，sickn33/agentic-awesome-skills 2026-12-24 新增；作者 chatjesus，自标 `risk: safe`，license 未声明（NOASSERTION）
- **关键数字**：单 skill 无安装量；未经三方审计
- **机制**：专查「假涂黑」：黑矩形盖住的文字，底层 `BT...Tj/TJ...ET` 文本算子还在，pdftotext 一抽就出来；连带查 DocInfo/XMP 元数据残留、未压平的 AcroForm 字段、隐藏批注、增量保存（多个 `%%EOF`）留下的旧版本。全程离线只读：pdftotext/pdfinfo 验可抽取性、qpdf 看对象结构与加密状态、exiftool 枚举元数据，可选 MIT 的 sophon-pdf-audit CLI/MCP 出 SARIF 2.1.0。明确区分：它只验泄漏，不做编辑/合并/OCR；查之前先定 canary 短语，且不许把真实 PII 原样打进共享日志
- **适用 agent 与审计**：本地 coding agent；**未经 skills.sh 三方审计**，且 license 未声明——借流程可以，整包复制进自己仓库前先想清楚
- **与你的栈+动作**：**借检查清单，隔离试**。你 Word 保真编辑线迟早碰「发出去的文档有没有藏东西」，这套四层检查（文本算子/元数据/表单批注/增量历史）就是现成的验收表；简报归档、对外发 PDF 前也能过一遍。门槛：依赖 poppler/qpdf/exiftool 本地工具链，Windows 上要先装齐；它验的是 PDF，docx 的修订/批注泄漏是另一套，别混

## MCP 相邻生态（单独一格）

### M1. officeapi（ai.officeapi/officeapi 2612.1.2）— 单二进制本地改 Office：无损编辑 + 布局引擎自检
- **名称+来源**：ai.officeapi/officeapi，官方 MCP Registry 2026-12-24 发布 2612.1.2；原仓 officesdk/OfficeAPI
- **关键数字**：Registry 版本 2612.1.2（12-24）；star/安装量未核，不引用未核数字
- **机制**：一个二进制同时是 CLI 和 MCP server，无 Office/LibreOffice/浏览器/Python 依赖，macOS/Linux/Windows。卖点两条：①**无损编辑** .pptx/.docx/.xlsx，原地改文件不做格式转换，没碰到的部分（格式、修订、批注、图表）原样回来；②**布局引擎自检**：每页渲染成 PNG/PDF 并报版面问题（文本溢出、重叠、形状出界、缺字体），agent 改完自己验再交。脚本 API 用的是 Office.js 同款（`Word.run`/`Excel.run`/`PowerPoint.run`），不用学新命令。文件不出本机（作者口径）
- **适用 agent 与审计**：Claude Code 等 MCP 客户端（`claude mcp add officeapi -- officeapi mcp`）；未经 skills.sh 审计体系
- **与你的栈+动作**：**值得隔离试，正对你的 Word 保真线**。你定的路线是片段级编辑、保留原始 XML（python-docx-ng + Docxodus），这个是另一条实现路线：Office.js 语义 + 原地无损 + 渲染自检。拿一份带修订/批注/复杂表格的真实 docx 做对照测试：改一处文字后 diff XML、看未碰部分是否字节级不变、溢出检测准不准——测完再决定它进不进你的选型表。门槛：**要注册 officeapi.ai 账号拿 API key 才能 auth login**，「文件不出本机」与账号体系并存，试之前先想清楚哪些文档可以过它；闭源二进制，保真结论只能靠你自己的对照测试，不能信 README

### M2. monkeytester（ai.monkeytest/monkeytester 0.7.2-beta.12）— 探索式 QA agent：找 bug、给证据、修完重跑证明
- **名称+来源**：ai.monkeytest/monkeytester，官方 MCP Registry 2026-12-24 发布；原仓 monkeytestai/monkeytester，Apache-2.0
- **关键数字**：版本 0.7.2-beta.12（beta）；`--depth basic` 快速档为 6 页/5 条 LLM 流程/5 项页面检查/120 秒预算，作者自测小页面约 45 秒（作者口径，未独立验证）
- **机制**：给一个 URL（本地或线上），Playwright 驱动的 agent 自主探索站点，零测试脚本；发现的 bug 按严重度出报告带截图证据；修完后重跑同一流程出 diff，证明修好了而不是嘴上说好。依赖 Node ≥20、Playwright Chromium、自备一个 LLM API key（无 key 在浏览器启动前就退出，退出码 2）
- **适用 agent 与审计**：独立 CLI/MCP；未经 skills.sh 审计体系，beta 版
- **与你的栈+动作**：**借「证明」形态，可拿简报 Pages 站或 AgentScape demo 隔离试**。「探索→证据→修复→重跑 diff」正是你 AgentScape「AI 操作正确且能证明」的同一形状，只是它用在 web QA 上；5 个首批用户还没跑之前，先让猴子把公开页爬一遍找死链/溢出/报错，是便宜的外部证据。门槛：beta + 自备 LLM key 烧 token，探索式爬取别对着生产站无限制跑，先限定页数和预算；它查的是 DOM 层，Three.js canvas 内的可交互对象它看不见

## 扫过没选（淘汰理由）
- better-auth-security-best-practices（+37.6%，本周 1,032）：与 better-auth-best-practices 一起 Snyk **Fail**，同仓两条全挂，整仓淘汰；stripe-projects（+39.4%）、deploy-to-vercel（周量 8,428）同为 Snyk Fail。
- obsidian-cli（obsidianmd 官方，+11.1%，本周 1,988，Snyk Warn W011）：机制里「CLI 失败也退 0、必须读输出判成败」「笔记内容当数据不当指令」两条纪律很好，但你不用 Obsidian，不占位；真用上再推。
- cf-cli（+11.7%）/ agents-sdk（+8.9%）：Cloudflare 官方、Snyk Warn，本质是厂商文档检索路由 + 整仓共享计数，你不在 Cloudflare 上，且近几日同仓已推 3 个，不重复占位。
- caveman-evidence-review（+3.4%，周量 6,090，三方全过）：是 Caveman 实验平台的只读证据审查，与你的栈无关，审计过也不推。
- sickn33 12-24 其余新品：astra-edl-to-resolve-premiere（上游声称 GPT-6.3 Astra 的 EDL 转换，模型名存疑）、studiorouter / b2b-lead / baseguard / dextrading / tenderline（付费 SaaS 聚合或与栈无关）、the-ai-panel（多模型审稿，本地 CLI，想法不错但今日名额已满，留观察）。
- MCP Registry 今日 600 条里相关项绝大多数是付费生成聚合（kolbo/veselo/yito/shuut/scenepond 等，1.2x 加价转售模型），与你自跑 H3/Modal 的路线相悖，整批降权；livecore 系用关键词堆砌注册多个同仓条目，刷量形态，排除。

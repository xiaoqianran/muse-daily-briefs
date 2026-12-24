# Skills 每日推荐 · 2026-12-24

**扫描范围**：LinklyAI/best-skills 今日 CSV（README 标注 Last updated 2026-12-24 UTC；trending-7d / rising-stars / best-100 / top-installs / official-100 / most-active 各 100 条 + raw/skills-sh.csv 三榜 1,800 条 + raw/skillhub.csv 1,000 条）+ skills.sh 原站审计复核 10 个候选 + 增量池四源（sickn33/agentic-awesome-skills 索引 3,925 个、12-22/23 新增 19 个；VoltAgent/claude-code-skills 自 12-21 无新提交；github/awesome-copilot 12-23 提交多为插件版本更新，新增 ios-swift-master 与你的栈无关；腾讯 SkillHub 经 Linkly raw 核）+ MCP 三源（官方 Registry 按 updated_since=2026-12-23 扫 600 条、Glama 检索、mcp.so 首页 JS 渲染未能核到近三天新品）。今日入选 skill 8 个（3 个三方审计全过、2 个审计 Warn 标注入选、3 个增量池新品未经三方审计只借思路/隔离试），MCP 单独一格 2 个。

**榜单状态**：skills.sh 三榜今日仍无 `*.surge.sh` 刷量源（All Time 600 条中 0 条）。但增速头部被厂商整仓灌水占满：convex/agent-skills 三十余个 skill 同一周量（约 2,720、+12.4%，整仓共享计数）、clerk/stripe/better-auth 套件同理，整批降权。增速最高的两条复核后仍淘汰：browser-use（browser-use/browser-use，+58.4%、本周 502）Snyk 仍 **Fail**；better-auth-best-practices（+24.0%、本周 1,210）Snyk 仍 **Fail**。rising-stars 头部仍是 SkillHub 的 aigc*/招投标批量条目，SkillHub raw 头部下载量数百万而 installs 为 0，刷量形态未变，整批排除。cloudflare/skills 的 cf-cli 本周 +11.7% 但 Snyk Warn，且昨日已推同仓 3 个，今日不重复占位。

## 主推（skills.sh 三方审计全过）

### 1. ai-sdk — Vercel AI SDK 官方 skill，第一条纪律是「不许凭记忆写」
- **名称+来源**：[ai-sdk](https://www.skills.sh/vercel/ai/ai-sdk)，源仓 vercel/ai（Vercel 官方，`ai` 包本体仓）
- **关键数字**：skills.sh 安装量 74,518；本周 710，上周 539，周增速 **+31.7%**（Linkly 今日 CSV 周序列，skills.sh 安装口径）；源仓 28.7K★（skills.sh 页，源仓 star 口径）
- **机制**：SKILL.md 教 agent 用 AI SDK 建 AI 功能：`generateText`/`streamText`/`ToolLoopAgent`/`embed`、多 provider 工具调用、结构化输出与流式、React 的 `useChat`/`useCompletion`、`InferAgentUIMessage` 端到端类型。最值钱的是开头硬纪律：SDK 版本间 API 改名/删除频繁，训练记忆里的写法大概率过期，**禁止凭记忆写，必须对项目实际安装版本核**——`ai` 包自带版本匹配的完整文档与源码在 node_modules 里，先查那份。触发：TS 项目里接 LLM、写 agent 工具循环、聊天 UI。依赖项目装 `ai` 包
- **适用 agent 与审计**：skills.sh 通用安装；Gen Pass、Socket Pass、Snyk Pass——三方全过（今日原站复核）
- **与你的栈+动作**：**可装到 CodeBuddy，借纪律优先于借 API**。你现在没有 AI SDK 项目，不必为它引入依赖；但「版本匹配文档随包走、凭记忆写等于写错」这条正是你 Modal 镜像 cu130/cu134、AgentScape SDK beta.6 与 @beta 错位时最缺的纪律，给自己的 skill 写 Gate 时照抄。真做 web-LLM 前端或 AgentScape 的 AI 交互层时再装本体。门槛：它默认推 Vercel AI Gateway，你走直连 provider 时注意别被带偏

### 2. gsap-react — GSAP 官方 React 集成（useGSAP 自动清理）
- **名称+来源**：[gsap-react](https://www.skills.sh/greensock/gsap-skills/gsap-react)，源仓 greensock/gsap-skills（GSAP 官方；12-17 推过 gsap-core、12-20 gsap-scrolltrigger、昨日 gsap-frameworks，这是你实际在用的 React 姊妹件）
- **关键数字**：安装量 109,174（整仓口径）；本周 6,087，上周 5,909，周增速 +3.0%——增速低但周量是今日候选里最大的之一，靠量入选；源仓 20.3K★
- **机制**：纯文档。核心三条：用 `useGSAP()` 代替 `useEffect` 拿自动清理与 context 安全；永远传 scope（ref/元素）把选择器锁在组件内，防串到 DOM 其他处；事件回调等 hook 外执行的代码用 `contextSafe` 包裹保证同样被清理。SSR（Next.js）下 GSAP 代码只许在 useGSAP/useEffect 里、只在客户端跑。触发：React/Next.js 里写或审 GSAP 动画。依赖项目装 `gsap` + `@gsap/react`
- **适用 agent 与审计**：skills.sh 通用安装；Gen Pass、Socket Pass、Snyk Pass——三方全过
- **与你的栈+动作**：**可装到 CodeBuddy**。昨日推的 Vue/Svelte 版你用不上，这个 React 版正对 AgentScape 前端与 UI/UX 图鉴的动画清理问题——卸载不 kill、选择器串组件是 Three.js 场景外最常见的动画泄漏源。门槛：只管 GSAP 这一层，Three.js 渲染循环的清理仍要你自己的纪律

### 3. gws-docs-write — Google Workspace 官方 CLI 的 Docs 追加写（带写前确认）
- **名称+来源**：[gws-docs-write](https://www.skills.sh/googleworkspace/cli/gws-docs-write)，源仓 googleworkspace/cli（Google Workspace 官方 CLI 仓；同仓 gws-gmail-send 本周 +10.2% 未单推，理由见下）
- **关键数字**：安装量 56,921（整仓口径，同仓多 skill 共享）；本周 991，上周 903，周增速 **+9.7%**；源仓 32.9K★
- **机制**：极薄的一件：前置先读同仓 `gws-shared/SKILL.md` 拿鉴权/全局参数/安全规则（缺失时 `gws generate-skills` 生成），然后 `gws docs +write --document <ID> --text <TEXT>` 把纯文本追加到文档末尾。SKILL.md 明写这是写操作、执行前须经用户确认；富文本格式要走 raw batchUpdate API，不归它管。触发：往已有 Google Doc 末尾追加纯文本。依赖 `gws` CLI 与 Google 账号鉴权
- **适用 agent 与审计**：skills.sh 通用安装；Gen Pass、Socket Pass、Snyk Pass——三方全过
- **与你的栈+动作**：**收藏，不急装**。你已有 Google Docs 连接器，日常读写不缺这一条；它的价值在形态——官方把 Workspace CLI 拆成一命令一 skill、共享安全规则单独一份、写操作强制确认，这正是给 AgentScape 能力系统或你自己的 CLI 工具写 skill 时的拆分样板。同仓 gws-gmail-send 能发邮件，风险面比追加文档大得多，未推；真要装只装 docs 这条并保留写前确认。门槛：纯文本追加而已，别指望它排版

## 审计 Warn 标注入选

### 4. google-agents-cli-eval — ADK agent 评估：轨迹匹配 + eval-fix 循环
- **名称+来源**：[google-agents-cli-eval](https://www.skills.sh/google/agents-cli/google-agents-cli-eval)，源仓 google/agents-cli（Google 官方；12-17 推过同仓 google-agents-cli-adk-code，这是评估姊妹件）
- **关键数字**：安装量 655,622（整仓口径，与同仓 scaffold/workflow/observability 本周同为约 16,985，整仓共享计数，单条热度不可分辨）；本周 16,985，上周 15,434，周增速 **+10.0%**；源仓 6.6K★
- **机制**：教 agent 跑 `agents-cli eval run` 评估 ADK agent：evalset 装多轮用例、期望工具轨迹、中间回复与 session 状态覆盖；判分维度含工具轨迹、回复匹配、rubric 打分、幻觉检测、安全检查，匹配模式 EXACT/IN_ORDER/ANY_ORDER 三档；流程是 5–10+ 轮 eval-fix 循环（诊断失败→改指令或工具逻辑→重跑→任务清单记进度）。明写反作弊纪律：不许调低阈值藏失败、多余工具调用用 IN_ORDER 吸收、app 名须与目录一致、状态用 callback 初始化防 KeyError。依赖 agents-cli 与 ADK 项目
- **适用 agent 与审计**：skills.sh 通用安装；Gen Pass、Socket Pass、Snyk **Warn** MEDIUM（2026-12-23 审计，W011 第三方内容进上下文——评估时 agent 可选的 Google Search 是唯一外来文本路径，且由 agent 自行触发，审计自评低风险 0.10）
- **与你的栈+动作**：**借评估设计，不装 ADK**。你不用 ADK，但 AgentScape Phase 4 的 AS-03 真模型评估还卡在预算授权，这份「轨迹三档匹配 + 不许降阈值 + eval-fix 循环记账」就是现成的评估骨架，设计 AS-03 时直接对照。门槛：命令与 evalset 格式是 ADK 专属，借的是判分与纪律，不是工具链

### 5. accessibility — WCAG 2.2 无障碍审计，先跑 Lighthouse 再定位组件
- **名称+来源**：[accessibility](https://www.skills.sh/addyosmani/web-quality-skills/accessibility)，源仓 addyosmani/web-quality-skills（Addy Osmani，Chrome 性能方向的已知作者，owner 可核；同仓 seo 本周 +8.6% 属降权类未推）
- **关键数字**：安装量 84,729；本周 2,891，上周 2,723，周增速 **+6.2%**；源仓 3.4K★
- **机制**：WCAG 2.2 全四原则（可感知/可操作/可理解/健壮）+ A/AA/AAA 分级，含文本替代、色彩对比、键盘导航、焦点管理、表单标签、ARIA 的代码例与 2.2 新增项（目标尺寸、焦点可见、拖拽替代、无障碍认证）。工作流是证据先行：有渲染页时先跑 Lighthouse Accessibility 审计（经 Chrome DevTools MCP 的 `lighthouse_audit`；保登录态用 snapshot 模式），用失败节点定位到具体组件/模板，而不是全仓搜通用模式；再看无障碍树快照，最后给自动（Lighthouse/axe-core）+ 手动（键盘/读屏/缩放/动效偏好）双清单。依赖浏览器审计工具链
- **适用 agent 与审计**：skills.sh 通用安装；Gen Pass、Socket Pass、Snyk **Warn** MEDIUM（2026-12-22 审计，W011：渲染用户给的页面并读其文本，外来内容可进上下文，但须 agent 主动访问用户选的 URL——审计任意 URL 的固有面）
- **与你的栈+动作**：**可装到 CodeBuddy，审计陌生 URL 时注意注入面**。你的 UI/UX 效果图鉴和简报 Pages 站都是公开页，这套「先测后定位」比凭感觉改对比度靠谱；AgentScape 若要做公开 demo，无障碍是迟早要过的一关。门槛：Three.js canvas 内的可交互对象 Lighthouse 查不到，那部分仍需你自己的语义层设计——恰好和 AgentScape「一切可交互要有证据」是同一件事

## 增量池新品（未经 skills.sh 三方审计，只借思路/隔离试）

### 6. packshot — 3D 文件一键出棚拍图/转台视频，本地 Chrome 路径追踪
- **名称+来源**：packshot，[sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) 2026-12-23 新增（索引 3,925 个）；上游 ayu2310/packshot，MIT，skill 内 pin 死 commit `8633e2a`
- **关键数字**：单 skill 无安装量；源仓为聚合仓，star 不作单品热度。frontmatter 自标 `risk: critical`
- **机制**：把成品 3D 文件（.glb/.stl/.3mf/.obj/.ply）拍成产品图：柔光箱打光、干净背景、真实阴影；本体是个小路径追踪器，跑在用户已装的 Chrome/Edge 里无头渲染，模型不上传。SKILL.md 的安全门写得很细：下载 pin 版包（约 15MB）前先经用户同意、在临时目录审包与浏览器启动参数、`npx -y` 的 -y 不算批准、输出文件已存在须显式许可才覆盖、拒绝覆盖模型本身；出图后 agent 必须自己先看，再按表修正（`--turn/--tilt/--look dark/--paint/--transparent/--spin` 出转台 mp4）。依赖 Node ≥18.3 + Chrome/Edge/Chromium，渲染可离线；无 GPU 时 CPU 慢，建议先 640x480
- **适用 agent 与审计**：通用 agent skill 形态；**未经 skills.sh 三方审计**，owner 为社区作者 ayu2310
- **与你的栈+动作**：**隔离试，值得试**。你 Sprint3D/TRELLIS.2 出的 mesh 一直缺一个「快速看它长什么样、给人看」的环节，这个正好补位：本地、不上传、glb 保纹理金属玻璃。门槛：它只做单品棚拍，不做场景/角色/改材质；试之前按它自己写的流程审一遍 pin 版包，在 PC 上拿一个已有 glb 跑小尺寸验证，别直接上大图

### 7. approved-job-receipt — 人工批准的长任务：决策与回执分开存，聊天关了也能找回
- **名称+来源**：approved-job-receipt，sickn33/agentic-awesome-skills 2026-12-23 新增；上游 primitivesystemsdev/examples，MIT，pin 死 commit `88a3588`
- **关键数字**：单 skill 无安装量；自标 `risk: critical`，未经三方审计
- **机制**：给 TS + Vercel AI SDK 的工具调用加一层可恢复批准：工具启动长任务前先给用户 request ID；人工决策与 worker 回执分开持久化；owner+client action ID 唯一约束，重复批准返回同一 request ID、改了输入直接拒；批准在一个事务里「消费决策+认领请求」，只有赢的事务能派发；远程提交先 commit 认领再发送、关自动重试、用 request ID 作幂等键、服务端存 provider run ID。状态机分四态：认领已提交无回执无明确拒绝=`submission_unknown`（向 provider 对账，**永不自动重发**）、明确拒绝=`submission_rejected`（新提交须新决策）、回执匹配=`accepted`、版本异常=保留回执扣住输出。附 synthetic 输入的验收检查
- **适用 agent 与审计**：TS/AI SDK 项目；**未经 skills.sh 三方审计**，社区上游
- **与你的栈+动作**：**借状态机，这是今日最对你胃口的一条**。`submission_unknown` 不自动重发、决策与回执分离、重复批准幂等——正是你云端 GPU 花钱任务（Modal 长跑、批准后聊天关闭、回复丢失）缺的那层账本，12-22 那次无主容器计费就是这个形状的事故。门槛：它绑定 AI SDK 批准机制与自备持久化（SQLite 起步），借的是四态与事务顺序，落到你的 Modal 编排要自己映射 provider run ID

### 8. ffmpeg-bgm-auto-duck-loop — 短 BGM 循环铺满旁白，语音触发自动闪避
- **名称+来源**：ffmpeg-bgm-auto-duck-loop，sickn33/agentic-awesome-skills 2026-12-22 新增；上游 rhinorescuejason-cpu/ai-video-agent-skills，MIT，pin 死 commit `c107adc`
- **关键数字**：单 skill 无安装量；自标 `risk: critical`，未经三方审计
- **机制**：纯本地 FFmpeg 确定性流程：ffprobe 量旁白精确时长→BGM（10–30 秒 loop）自动循环铺满→2 秒淡入淡出（短片钳制）→`sidechaincompress` 让音乐在人声出现时自动压低→整体响度对齐 -14 LUFS / -1.0 dBTP；输出写新目录且 `-n` 不覆盖，源 stem 不动。明写不用场景：>10 分钟播客母带、多语言配音对齐、生成音乐本身都不归它。依赖本地 ffmpeg/ffprobe，零外部 API
- **适用 agent 与审计**：本地 coding agent；**未经 skills.sh 三方审计**，社区上游
- **与你的栈+动作**：**可隔离试，配你的短剧/ACE Music 线**。你的规矩是丢弃生成片段原声、只留人声轨，BGM 一直没接上；ACE Music 出的短 loop + 这条闪避混音就是缺的最后一公里，且全本地不花钱。门槛：先拿一集已有旁白在副本上试，听闪避深度与 -14 LUFS 是否适合竖屏短剧，别直接进正式出片链；同池 suprsonic-watch-video（12-22 新增）要付费 API key 把视频链接发给第三方 SaaS，与你本地优先相悖，未选

## MCP 相邻生态（单独一格）

### M1. comfyui-mcp（bernardogv）— 远程 ComfyUI 全操作面 + GPU 让行握手
- **名称+来源**：[comfyui-mcp by bernardogv](https://glama.ai/mcp/servers/bernardogv/comfyui-mcp)（Glama 收录，页面今日复核；与 12-22 推的 artokun/comfyui-mcp 不同仓，那个仍是你已定的首选试用对象）
- **关键数字**：Glama 页未显示 star/安装量，不引用未核数字；16 个工具，MIT，81 个离线测试
- **机制**：TypeScript MCP server，双通道驱动远程 ComfyUI：HTTP 管队列/进度/历史/取图，SSH 管 GPU 主机上的 workflow 文件读写、输出列表、模型下载（远程 aria2c）、ComfyScript 执行。override 引擎把 prompt/seed/steps/LoRA 等结构化覆盖重写进图再提交，LoRA 注入分架构（FLUX 走 LoraLoaderModelOnly 不重接 CLIP，SDXL 走经典 LoraLoader），覆盖目标不存在直接报错不静默出错图；`run_comfyscript` 把整个图写成 Python 在 GPU 主机 venv 里跑，约 2,900 个已装节点全可调用。最特别的是 GPU-yield handshake：统一内存机器上出图前先让 LLM 路由（llama-swap）卸载模型防 OOM，best-effort、路由挂了记日志照常出图。依赖 Node 构建 + ComfyUI 主机 SSH 密钥
- **适用 agent 与审计**：Claude Code 等 MCP 客户端；Glama 收录，未经 skills.sh 审计体系
- **与你的栈+动作**：**借两个设计，不替换 artokun**。①GPU 让行握手——你 Modal 上图/视频双实例与 LLM 抢显存是同一问题形状，「出图前先让对方卸、失败不阻塞」可平移；②override 目标不存在就大声报错——正对你 Pika 6 步固定 schedule 不能被静默改写的风险。门槛：它假设 SSH 直连 GPU 主机，你的 ComfyUI 在 Modal 上，整装不适配，只借机制

### M2. qiksy-mcp / Qiksy Bridge — 驱动你已打开、已登录的那个 Chrome 标签页
- **名称+来源**：app.qiksy/bridge 1.91.0，官方 MCP Registry 2026-12-23 发布；原仓 lesnyak-cyber/qiksy-mcp，Glama 有收录徽章
- **关键数字**：Registry 版本 1.91.0（12-23）；免费、无账号无 key（原仓 README 口径）；star 未核不引用
- **机制**：MCP server（stdio）↔ 本机 loopback WebSocket ↔ Chrome 扩展 Qiksy Bridge。读是无条件的：agent 直接拿当前标签页的 QA 状态（带 CSS 选择器的 findings、表单、失败请求及服务端错误体、录制的复现步骤）；动手要过一道 drive consent（扩展弹窗里人工确认一次），之后才能填表/点击/上传/导航，全程在你已登录的会话里，不用第二个浏览器重登录。工具含整表一次填的 `qa_fill_json`、可复用 recipes、报告默认写项目内 `qiksy-reports/` 且路径被限制在白名单目录。风险面明写在 README：`npx qiksy-mcp` 永远跑 latest 不锁版；`init` 会往项目写 agent 指南并改 CLAUDE.md/AGENTS.md（标记围栏内）
- **适用 agent 与审计**：Claude Code/Cursor/Cline/Windsurf/Zed/VS Code；Registry/Glama 收录，未经三方审计
- **与你的栈+动作**：**只借思路，暂不装**。它和你 ego lite 的分工正好互补（ego 做公开页深侦察，这个做已登录页的 QA 闭环），「读无条件、写过一道人工 consent、输出路径白名单」三条是好设计；但驱动已登录会话 + npx 不锁版 + 扩展权限面，三样叠加在未审计前不进你的主力 Chrome。门槛：真要试，先在独立 Chrome profile、锁版本、只开读不开 drive，拿一个 staging 页验证

**今日淘汰说明**：browser-use（+58.4%）与 better-auth-best-practices（+24.0%）增速最高但 Snyk Fail 未变，淘汰；convex/clerk/stripe 套件整仓共享计数灌水，降权；cf-cli（+11.7%，Snyk Warn）因昨日同仓已推 3 个不占位；SkillHub rising 头部 aigc*/招投标批量条目与下载百万安装为零的头部整批排除；sickn33 新品中 suprsonic-watch-video（付费 SaaS key）、foliyo/kdp-latex-book-typesetting（与栈无关）未选；Registry 增量 600 条里相关项多为 SaaS 远程服务（3droomdesign/aistlabs/kolbo 等），按厂商包装降权未选。

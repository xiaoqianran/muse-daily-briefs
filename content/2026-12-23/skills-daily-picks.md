# Skills 每日推荐 · 2026-12-23

**扫描范围**：LinklyAI/best-skills 今日 CSV（README 标注 Last updated 2026-12-23 UTC；trending-7d / rising-stars / best-100 / top-installs / official-100 各 100 条 + skills.sh 原始三榜 1,800 条）+ skills.sh 原站审计子页复核 14 个候选 + 增量池四源（sickn33/agentic-awesome-skills v23.1.0、VoltAgent/claude-code-skills、github/awesome-copilot、腾讯 SkillHub rising 榜）+ MCP 三源（Glama、官方 MCP Registry API、mcp.so 未见近三天相关新品）。今日入选 skill 8 个（5 个三方审计全过主推、1 个审计 Warn 标注入选、2 个增量池新品未经三方审计只借思路/收藏），MCP 单独一格 2 个。

**榜单状态变化**：与昨日不同，今日 skills.sh 三榜（All Time / Trending / Hot 各 600 条）中 `*.surge.sh` 与 `*-kit` 刷量源为 **0 条**——JFrog 报告后下架已落到数据层。但头部周增速普遍为负（find-skills −9.8%、grill-me −10.1% 等），正增长且周量 ≥500 的只有约 20 条，今日增速仍按 All Time 周安装序列（本周 vs 上周）计算。rising-stars 头部仍是 SkillHub 的 aigc*/招投标批量条目，整批排除；其中腾讯官方 weixin-docs（SkillHub 下载量 520,351，下载量口径有刷量嫌疑）机制只是微信开放文档 MCP 只读检索，与你当前栈无关，未选。

## 主推（skills.sh 三方审计全过）

### 1. tailwind-design-system — Tailwind v4 CSS-first 设计系统
- **名称+来源**：[tailwind-design-system](https://www.skills.sh/wshobson/agents/tailwind-design-system/tailwind-design-system)，源仓 wshobson/agents（社区大仓，非 Tailwind 官方）
- **关键数字**：skills.sh 安装量 80,679（整仓口径，同仓多 skill 共享计数）；本周 1,444，周增速 **+19.4%**（上周 1,209，Linkly 今日 CSV 周序列）；源仓 44,046★、最近 push 2026-12-22（GitHub API，源仓 star 口径）
- **机制**：纯 SKILL.md 文档。教 agent 用 Tailwind v4 的 CSS-first 配置建设计系统：`@import "tailwindcss"` + `@theme` 定义 OKLCH 语义色 token、圆角/动画 token，`@custom-variant dark` 做暗色，组件变体与响应式/无障碍模式；含 v3→v4 对照表（`tailwind.config.ts`→`@theme`、`theme.extend.colors`→`--color-*` 等）。触发场景：建组件库、定设计 token、统一 UI 模式、v3 迁移。依赖项目已用 Tailwind v4，无外部 CLI/API
- **适用 agent 与审计**：skills.sh 通用安装；Gen SAFE、Socket Pass（2026-12-22）、Snyk LOW（2026-12-22）——三方全过
- **与你的栈+动作**：**收藏借思路**。AgentScape 前端和你的 UI/UX 效果图鉴若切 Tailwind v4，这份 token 命名与暗色写法可直接抄；现在没用 Tailwind 就不用装。门槛：只适用于 v4，v3 项目照它写会写错

### 2. typescript-advanced-types — 泛型/条件类型/映射类型速查
- **名称+来源**：[typescript-advanced-types](https://www.skills.sh/wshobson/agents/typescript-advanced-types/typescript-advanced-types)，源仓 wshobson/agents（与上条同仓）
- **关键数字**：安装量 110,578（整仓口径）；本周 2,600，周增速 **+15.8%**（上周 2,246）；源仓 44,046★（源仓口径，与上条重复记账）
- **机制**：纯文档。系统讲泛型与约束、条件类型、`infer` 提取返回类型、映射类型、模板字面量类型、工具类型，配可运行小例；触发场景：写类型安全的库/API client、复杂类型推导、表单校验、强类型配置、JS→TS 迁移。无依赖
- **适用 agent 与审计**：skills.sh 通用安装；Gen SAFE、Socket Pass（2026-12-15）、Snyk LOW（2026-12-21）——三方全过
- **与你的栈+动作**：**可装到 CodeBuddy/Claude Code**。AgentScape 是 TS 大仓（SDK beta.6），能力系统/几何证据的类型建模正吃这一套；纯文档无代码，装的成本只有上下文。门槛：内容是通用知识速查，不含你仓的约定，别指望它懂 AgentScape 的类型

### 3. workers-profiling — 线上 Worker CPU/堆内存 pprof 热点定位
- **名称+来源**：[workers-profiling](https://www.skills.sh/cloudflare/skills/workers-profiling/workers-profiling)，源仓 cloudflare/skills（Cloudflare 官方）
- **关键数字**：安装量 62,922（整仓口径）；本周 6,901，周增速 **+10.9%**（上周 6,221）；源仓约 3,728★、最近 push 2026-12-17
- **机制**：先确认账号/Worker/环境/已部署版本，再用 `cf` CLI 采集 CPU 或堆内存 profile，读 pprof 把热点映射到函数与源码位置（注明缺失符号），最后只提证据支持的最小改动并写明验证方法；每项发现报文件、函数、位置、带单位指标。触发：已部署 Worker CPU 高/延迟大/Durable Object 内存涨。依赖 Cloudflare 账号与 `cf` CLI；不适用于未部署的本地代码
- **适用 agent 与审计**：skills.sh 通用安装；Gen SAFE、Socket Pass（2026-12-15）、Snyk LOW（2026-12-22）——三方全过
- **与你的栈+动作**：**借思路**。你现在没有线上 Worker，不用装；但「先采 profile、热点映射源码、最小改动、写验证法」这条纪律可平移到 Modal 容器和 AgentScape 性能门（P95/soak 你已推迟，真做时照这个形状）。门槛：真用时它会碰线上账号，先在非生产 Worker 上试

### 4. sandbox-stable — Cloudflare Sandbox 稳定版的「门+契约+检索图」skill
- **名称+来源**：[sandbox-stable](https://www.skills.sh/cloudflare/skills/sandbox-stable/sandbox-stable)，源仓 cloudflare/skills（官方）
- **关键数字**：安装量 119,088（整仓口径）；本周 6,918，周增速 **+9.6%**（上周 6,314）；源仓约 3,728★（与上条同仓，star 重复记账）
- **机制**：不自带手册，三段式：①Gate——写代码前先核 npm 依赖与容器镜像是不是 stable 线，发现 `@next` 立即停并转 `sandbox-next`，禁止 stable 包配 next 镜像；②Contract——不可谈判项（`sandbox.exec` 传命令字符串等完成、长任务用 startProcess/execStream、密钥留 Worker 不进 sandbox env、出站走 outbound handler）；③Retrieve——按任务给官方文档 `.md` 直链表，要求先取文档、已装类型优先于记忆。依赖 `@cloudflare/sandbox` stable 包与 Cloudflare Containers
- **适用 agent 与审计**：skills.sh 通用安装；Gen SAFE、Socket Pass（2026-10-28）、Snyk LOW（2026-12-22）——三方全过
- **与你的栈+动作**：**借写法**。你不用 Cloudflare Sandbox，但这正是昨日 turborepo「路由到版本对齐文档」的进阶版：先验版本线再动手、契约写死、知识外置检索。给 AgentScape SDK（beta.6 与 @beta 错位）和 Modal 镜像（cu130/cu134 之争）写 skill 时照这个三段式。门槛：无，纯借结构

### 5. gsap-frameworks — GSAP 在 Vue/Svelte 的生命周期与清理（官方）
- **名称+来源**：[gsap-frameworks](https://www.skills.sh/greensock/gsap-skills/gsap-frameworks/gsap-frameworks)，源仓 greensock/gsap-skills（GSAP 官方；12-17 推过同仓 gsap-core、12-20 推过 gsap-scrolltrigger，这是框架姊妹件）
- **关键数字**：安装量 101,400（整仓口径）；本周 5,712，周增速 **+4.2%**（上周 5,483）；源仓 20,332★、MIT
- **机制**：纯文档。原则三条：DOM 就绪后（onMounted/onMount）才建 tween/ScrollTrigger；卸载时 kill/revert 防泄漏与游离节点；选择器用 `gsap.context(scope)` 限定在组件根内。给 Vue 3 Composition API 与 script setup 的完整写法，React 明确分流到 gsap-react。触发：Vue/Nuxt/Svelte/SvelteKit 里写或审 GSAP 动画。依赖项目已装 gsap
- **适用 agent 与审计**：skills.sh 通用安装；Gen SAFE、Socket Pass（2026-12-21）、Snyk LOW（2026-12-22）——三方全过
- **与你的栈+动作**：**收藏**。你的前端主要是原生 Three.js/React 侧，Vue/Svelte 暂时用不上；但「context 作用域+卸载 revert」对 AgentScape 里动画/监听的清理纪律是同一件事。门槛：真切 Vue/Svelte 再装，现在装只占上下文

## 审计 Warn 标注入选

### 6. web-perf — Core Web Vitals / Lighthouse 审计，先测后改
- **名称+来源**：[web-perf](https://www.skills.sh/cloudflare/skills/web-perf/web-perf)，源仓 cloudflare/skills（官方，与 3/4 同仓）
- **关键数字**：安装量 164,686（整仓口径）；本周 7,320，周增速 **+9.2%**（上周 6,706）；源仓约 3,728★（重复记账）
- **机制**：五阶段清单：性能 trace→Core Web Vitals→网络请求→无障碍快照→代码库分析；阈值与工具 API 要求先检索 web.dev/Chrome DevTools 文档不靠记忆；纪律是「先验证再建议、量化收益、0ms 的不推、具体到『hero.png 450KB 压 WebP』」。依赖 Chrome DevTools MCP（trace 工具）；SKILL.md 里给了 `npx -y chrome-devtools-mcp@latest` 的配置示例——未锁版本，照抄前先锁版
- **适用 agent 与审计**：skills.sh 通用安装；Gen SAFE、Socket Pass、Snyk **Warn** MEDIUM（2026-12-22，W011 第三方网页内容进上下文——审计任意 URL 的固有面；W013 可能改 MCP 配置）
- **与你的栈+动作**：**可装到 CodeBuddy，锁版后用**。AgentScape 的加载与交互性能、简报 Pages 站都能用它过一遍；门槛是把 `@latest` 换成锁定版本、改 MCP 配置前先确认，审计陌生 URL 时注意注入面

## 增量池新品（未经 skills.sh 三方审计，只借思路/收藏）

### 7. riglint — 给 agent 配置文件做只读 lint（上下文税/触发词碰撞/规则矛盾）
- **名称+来源**：riglint，[sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) v23.1.0（2026-12-22 新增，目录 3,899→3,913）；上游 tony-sha/riglint，MIT，版本 pin 在 0.1.1
- **关键数字**：源仓 54,255★（源仓口径，单 skill 无安装量）；v23.1.0 一批 14 个新 skill
- **机制**：零依赖、本地、严格只读的静态审计：18 条确定性规则四类——上下文预算（冷启动 token 税、重复段落、MCP schema 开销估算、CJK 公平的描述长度）、触发清晰度（EN+CJK 触发描述碰撞用 TF-IDF+Jaccard、缺负边界提示）、规则卫生（跨文件政策矛盾、死引用、缺失的 package.json script）、同步结构（frontmatter 坏、跨 agent skill 漂移、MCP 配置不一致）；出 100 分与按省 token 排序的 Diet Plan，支持 SARIF 2.1.0 进 CI、中英双语报告。依赖 Node ≥20，`npx @tony-sha/riglint@0.1.1 audit`（已锁版）；运行时零网络。注意其 frontmatter 自标 `risk: critical`
- **适用 agent 与审计**：Claude/Cursor/Codex/Gemini/Copilot；**未经 skills.sh 三方审计**，owner 为社区贡献者
- **与你的栈+动作**：**借思路，试用先隔离**。你有 MEMORY/AGENTS/SOUL 加十几个 skill 的常驻上下文，上下文税和中英触发词碰撞正是你的真实问题；但它自标 critical 且未经审计，门槛是先读上游仓代码、在 cnb 一次性环境对单个仓跑，只读也先核它读哪些全局配置

### 8. ffmpeg-screen-recording-zoom-polish — 录屏转 16:9+9:16 演示片的 ffmpeg 流水线
- **名称+来源**：ffmpeg-screen-recording-zoom-polish，[sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) v23.1.0 同批（date_added 2026-12-21）；上游 rhinorescuejason-cpu/ai-video-agent-skills，MIT
- **关键数字**：源仓 54,255★（源仓口径）；单 skill 安装量查不到
- **机制**：纯本地 ffmpeg/ffprobe：先 probe 并用 silencedetect 标死气停顿；把录屏放进 1920×1080 深色 slate 画布（lanczos 缩放），split-crop-overlay 做定时 1.35× UI 放大 punch-in，旁白响度归一到 −14 LUFS，再出 9:16 竖版预告；全部新文件写 `./demo_work/` 且 `-n` 不覆盖源文件，最后验编码/尺寸/响度。依赖本地 ffmpeg；frontmatter 同样自标 `risk: critical`
- **适用 agent 与审计**：Claude Code 系 skill；未经三方审计
- **与你的栈+动作**：**收藏借参数**。AgentScape 宣传片（≤30s、概念设想标注）和短剧后期都要录屏/竖版导出，−14 LUFS、lanczos、-n 不覆盖、竖版安全区这组参数可直接抄进你自己的 ffmpeg 命令；门槛：发布前自查录屏里有没有 key/私人标签页，skill 原文也这么提醒

## 淘汰说明（增速达标但审计不过）
- **browser-use**（browser-use/browser-use，本周 502、周增速 **+58.4%** 全场最高，源仓 124,141★）：Snyk **Fail** CRITICAL（2026-12-22，E004 prompt injection、W007 凭证处理、W013 改系统服务——它会启停浏览器 daemon、改 Chrome Local State 并重启 Chrome）。机制再强也淘汰；要浏览器自动化你已有 agent-browser 路线。
- **stripe-best-practices**（stripe/ai，+23.5%、本周 1,773）：Snyk **Fail**，淘汰。
- **weread-skills**（tencent/wechatreading，+3.6%、本周 3,059，微信读书官方仓）：Snyk **Fail**，淘汰——官方仓也不豁免。
- **better-auth-best-practices / neon-postgres**：昨日已因 Snyk Fail 淘汰，今日状态未变（better-auth 周增速仍 +24.0%），不重推。
- 增量池其余：VoltAgent/claude-code-skills 最后 commit 2026-12-21（封面/徽章文档，无新 skill）；github/awesome-copilot 今日仍在合并 PR（42,368★），但多为插件版本更新，未见值得单推的新 Agent Skill；SkillHub 头部刷量整批排除（见开头）。

## MCP 相邻生态（单独一格）
官方 Registry 今日按 comfyui/threejs 检索无近三天新品（threejs-devtools 仍是 12-21 推过的 0.2.1）；mcp.so 无相关新品。以下两条来自 Glama。

### M1. foundry3d — 一句话到游戏可用 GLB 的本地流水线（Pixal3D+TRELLIS.2）
- **链接/owner**：[glama.ai/mcp/servers/ethancorn21/foundry3d](https://glama.ai/mcp/servers/ethancorn21/foundry3d)，ethancorn21；源仓 github.com/ethancorn21/foundry3d，MIT
- **关键数字**：源仓 **0★**、2026-12-13 建仓、最近 push 2026-12-23（GitHub API）——全新小仓，热度为零，靠机制入选
- **机制**：八个开源权重模型串成一条命令：文本/图片进，减面、闭合、UV 展开、烘 PBR 贴图的 `.glb` 出，附质量报告与七视角 contact sheet 供人/agent 验收；链路含 Qwen-Image 2.1、BiRefNet、MoGe-2、DINOv3、Pixal3D、TRELLIS.2、Blender。依赖 CUDA GPU、ComfyUI ≥0.43（Pixal3D/TRELLIS.2/MoGe 节点内置，无需 custom node）、Blender（5.2 实测）；setup 下载 9 个 checkpoint 共 27.2GB；有 Web Studio（Three.js 查看器，资产在视口里实时成形）、CLI、Python API 与 MCP server；Glama 页称在 RTX 3090 Ti 24GB 上冷启动实测（具体耗时未在摘要中给出，不编造）
- **与你的栈+动作**：**收藏看后处理段**。正对你 12-22 的结论——TRELLIS.2/Pixal3D 约 85% 时间在 mesh 后处理、~1M 面要减面才游戏可用；它把减面/UV/PBR 烘焙/质量报告做成了现成流水线，值得读它 Blender 段怎么处理薄叶与 chart 边界。门槛：0★ 新仓、27.2GB 下载、要本地 Blender，未经审计，不在主力机直接跑，先读代码

### M2. guaardvark — 本地 GPU 自托管 AI 工作室（ComfyUI+H3+编码 swarm）
- **链接/owner**：[glama.ai/mcp/servers/guaardvark/guaardvark](https://glama.ai/mcp/servers/guaardvark/guaardvark)，guaardvark；源仓 github.com/guaardvark/guaardvark，MIT
- **关键数字**：源仓 429★、最近 push 2026-12-22（GitHub API）；Glama 图像生成榜列为 community favourite，star 周增约 +100（Glama 榜单口径）
- **机制**：一个安装包把本地 LLM（Ollama）、RAG、桌面/浏览器 agent、并行编码 agent、LoRA 训练、ComfyUI 图像/视频/音乐/语音全塞进自有 GPU，单卡编排器在 job 间交接 GPU 防 VRAM 打架；自述一张 16GB 卡可跑除两个大 MiniMax H3 构建外的全部图像/视频模型（H3 Int8/BF16 分别要 24/48GB），15 个本地视频模型含帧插值，ComfyUI 一键进节点编辑器；给 Claude Code/Cursor 提供 MCP server；自述无遥测。安装是 `curl -fsSL https://guaardvark.com/install.sh | bash`——管道装脚本，风险面自明
- **与你的栈+动作**：**只看 GPU 编排思路，不装**。它和你的「双 ComfyUI 实例（生成图的同时跑视频）」是同一个问题——单卡多 job 的 VRAM 交接；但你是 Modal 云端路线、本地无 16GB+ 卡，且 curl|bash 未经审计。门槛：真要试只在一次性 Linux 环境，且先读 install.sh

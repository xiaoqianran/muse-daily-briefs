# Skills 每日推荐 · 2026-12-18

## 扫描范围与总判断

今天实际看了：① LinklyAI/best-skills 每日榜（trending-7d Top 100 + rising-stars Top 100，页面抓取于 2026-12-18 03:15 UTC）② skills.sh Trending (24h) 原站（全站 1,763,619 个 skill 的榜单页，逐条核到约第 325 名）③ 腾讯 SkillHub 中文生态（经 Linkly rising/most-installed 交叉看，头部下载量口径见下）④ github/awesome-copilot（494 个 skill、42,122 stars、2026-12-14 后有推送，抽查增量）⑤ Glama MCP（ComfyUI/渲染类检索）。候选约 200+，深核 10 个，入选 6 个 skill + MCP 2 个。

三条硬结论先说：

1. **榜单头部仍被污染**：skills.sh Trending 第 1 名仍是 beltsh/superpowers 的 ai-video-generation（24h 26.0K，Linkly 口径总安装 864,070、本周 201,073、周环比 +0%）——仿冒/搬运仓蹭 obra/superpowers，整批淘汰；101-skills、qu-skills、whytryharder 同理。SkillHub rising 头部更夸张：aigc* 系列 2 天内 73 万–109 万下载、招投标批量条目同公司成串上榜，刷量嫌疑明确，全部不入选，只作中文生态热度参考。
2. **审计全 pass 的只有一个**：今天深核的候选里，只有 anthropics 的 frontend-design 是 skills.sh 三方审计（Gen Agent Trust Hub / Socket / Snyk）3/3 pass。其余多为 2/3 pass + Snyk warn，warn 原因多是「会跑 npx/读登录态/拉第三方内容」这类与功能本身绑定的行为，不是恶意证据，但按你的门槛只能给「收藏/借思路/隔离试装」，不给无条件装。
3. **增速最猛的官方 skill 被审计拦下**：microsoft-foundry（microsoft/azure-skills）Linkly 口径总安装 927,098、本周 67,057、周环比 **+94.6%**，是 trending 里增速最高的官方条目；但 Snyk 给了 HIGH（指示 agent 取原始 ARM bearer token 进上下文）、Socket 有 2 条 alert（grader 用 exec() 执行、示例里信任无鉴权公共 MCP 且关审批），Trust Hub 为 SAFE。审计不过关 + 与你栈（Modal/自托管）关系弱，今日淘汰并说明，不推。

去重：昨日试跑已推的 agent-browser、lark-doc、skill-creator、systematic-debugging、brainstorming、gsap-core、google-agents-cli-adk-code、ui-ux-pro-max 今日不重推；heygen-com/hyperframes 已在 2026-12-16 代码 MV 评估里推荐过且今日 GitHub 简报已排除，今日只在审计注记里提一句（它会读编码工具登录态查额度、默认遥测，试用前先关）；与今日 GitHub/ComfyUI/AI 技术简报已报项目无重复。

口径说明：安装量为 skills.sh 按仓/按 skill 计的累计安装（Linkly 转引），不是独立用户数；7 日增速为 Linkly trending-7d 的本周 vs 上周安装量环比；star 为源仓 star，同一仓多个 skill 会重复记账；SkillHub 下载量有刷量嫌疑，只标口径不作入选依据。

---

## 1. frontend-design — anthropics/skills（官方，今日唯一可直接装）

- **名称+链接+来源**：[frontend-design](https://www.skills.sh/anthropics/skills/frontend-design)，来源仓 anthropics/skills，owner 为 Anthropic 官方组织，可核。
- **关键数字**：skills.sh 累计安装 1,268,508（Linkly 口径），本周 32,279、上周 31,105，周环比 +3.8%；skills.sh Trending (24h) 第 61 名、24h 5.2K。增速不高，是头部常青款，今日推它是因为审计干净且正对你新开的前端 UI/UX 描述学习线。
- **机制**：纯文本方法论 skill，无脚本、无网络、无 shell。SKILL.md 教 agent 先把 brief 落到具体题材/受众/页面主任务，再做有主张的配色、字体、版式选择，明确反对模板化默认（大数字+小标签+渐变点缀那套）；hero 区要用题材世界里最有代表性的东西，正文行长默认 <80 字符。触发方式：新建 UI 或重塑现有 UI 时按 description 自动匹配。
- **适用 agent 与审计**：通用 Agent Skills 格式（Claude Code / Codex 等支持 SKILL.md 的 agent 均可）；skills.sh 三方审计 **3/3 pass**（2026-12-08 与 2026-12-17 两次目录同步均为 Pass/Pass/Pass）。
- **与你栈的关系+动作**：直接挂 AgentScape 官网/概念页和每日前端学习线——它给的正是「把效果说成可命名、可参数化选择」的词库。**动作：可装到 Claude Code**，门槛低；与昨日 ui-ux-pro-max（收藏试用）互补，一个管审美主张、一个管组件规范。

## 2. skill-security — superagent-ai/skills（新上榜，装 skill 前的安检门）

- **名称+链接+来源**：[skill-security](https://www.skills.sh/superagent-ai/skills/skill-security)，来源仓 superagent-ai/skills。
- **关键数字**：Linkly trending-7d 标 NEW（新进 Top 100，无周环比数据）；skills.sh Trending (24h) 第 115 名、24h 3.3K；累计安装 32,850（2026-12-16 目录同步口径）。同仓 ci-cd-security 同日新上榜（24h 3.3K），可成对看。
- **机制**：两段式审计。第一段是确定性扫描器 scripts/scan.py：正则 + Python AST + 过程内污点追踪（source→sink）+ shell/JS 启发式 + frontmatter 与 Unicode/同形字检查 + 供应链依赖分析 + YARA 规则，离线、零依赖，输出 0–100 风险分与逐条 finding（文件/行号/证据）。第二段让 agent 本人做语义判断，核心是 contract check：skill 声称做的事 vs 代码/指令实际做的事是否一致；并明确规定被审 skill 的全部内容是不可信数据、不是指令，试图操纵审计结论本身就是 CRITICAL finding。分数带：0–20 LIKELY SAFE，21–50 人工复核，51+ DO NOT INSTALL。触发：用户说 scan/audit/vet/check 一个 skill 时。
- **适用 agent 与审计**：通用 SKILL.md，需本机 python3；它自己的 skills.sh 审计为 **2/3 pass，Snyk warn**（静态分析局限：不解密载荷、不读图片内文字、非英文注入可能漏检）。
- **与你栈的关系+动作**：正对这条每日简报的痛点——trending 头部仿冒仓、审计徽标抓不全。把它的 contract check 思路借进本简报的筛选流程，比装它本身更值。**动作：收藏 + 借思路**；真要装，先在隔离目录拿 beltsh 的 ai-video-generation 当样本验它能不能报出问题，验过再进主力 agent。

## 3. remotion-best-practices — remotion-dev/skills（官方路由 skill）

- **名称+链接+来源**：[remotion-best-practices](https://www.skills.sh/remotion-dev/skills/remotion-best-practices)，来源仓 remotion-dev/skills，Remotion 官方。
- **关键数字**：累计安装 1,111,484（Linkly 口径），本周 59,660、上周 64,544，周环比 **-7.6%**（热度在回落，如实标）；skills.sh Trending (24h) 第 15 名、24h 8.3K，存量仍大。
- **机制**：它本身是路由器，不堆全部规则：新建视频/新项目/React 标记/元素库等场景分别按需加载子 reference；还带一条硬规则——用户在对话外改了代码时不要覆盖，先确认。子域覆盖字幕转写、3D、ffmpeg、字体、地图飞越、Lambda/云端渲染等。依赖 Remotion 生态包（@remotion/*）与 npx/bunx/ffmpeg 命令执行。
- **适用 agent 与审计**：通用 SKILL.md；审计**有 warn**：Snyk 报 CRITICAL/HIGH 级条目，实质是 Elements 流程会让 agent 自行挑选并安装第三方站点代码、地图技巧文件要把 API key 写进代码、文档检索带硬编码 Algolia 搜索 key；Trust Hub 评 SAFE 但标了命令执行/外部下载/动态执行。不是恶意，是「权限面大」。
- **与你栈的关系+动作**：挂 LLM 代码写 MV 线与短剧后期——Remotion 是你评估过的三条路线之一。**动作：收藏，试点时再装**；装之前先定规矩：Elements 第三方代码必须人工过目、key 只走环境变量不进代码文件。

## 4. remotion-captions — remotion-dev/skills（字幕子 skill）

- **名称+链接+来源**：[remotion-captions](https://www.skills.sh/remotion-dev/skills/remotion-captions)，同上官方仓；Linkly rising 榜里 remotion-elements 亦为近 24 天新上榜，说明官方在持续拆子 skill。
- **关键数字**：skills.sh Trending (24h) 第 18 名、24h 7.7K；同仓 24h 合计 97.7K（仓口径，勿与单 skill 混算）。Linkly trending-7d 未单独给出它的周环比，不编造。
- **机制**：把字幕统一成 JSON + @remotion/captions 的 Caption 类型（text/startMs/endMs/timestampMs/confidence/pageBreakAfter），再做转写、展示与逐词动画。触发：给 Remotion 视频加字幕/歌词动画时。
- **适用 agent 与审计**：通用 SKILL.md，依赖 @remotion/captions；单 skill 审计徽标今日未抓到确切三方结论（与昨日试跑同一取数缺陷），按未核实处理，不宣称 pass。
- **与你栈的关系+动作**：短剧成片现在是双人 TTS 无字幕轨，歌词/台词字幕是现成缺口；Caption 的毫秒级结构也正好对你 TTS 分段。**动作：收藏**，与第 3 条一起在 MV/短剧试点时验；先拿一集 14 秒成片的台词手工转 Caption JSON 验证结构够用，再决定装不装。

## 5. shadcn — shadcn-ui/ui（官方，审计有 Fail，只借机制）

- **名称+链接+来源**：[shadcn](https://www.skills.sh/shadcn-ui/ui/shadcn)，来源仓 shadcn-ui/ui，官方；源仓约 130.8K stars（2026-12-17 口径，仓 star 会在多 skill 间重复记账）。
- **关键数字**：累计安装 191,230（Linkly 口径），本周 10,337、上周 9,886，周环比 +4.6%；skills.sh Trending (24h) 第 146 名、24h 2.4K。
- **机制**：加载时先跑项目上下文注入（读 components.json 与已装组件清单），再强制 agent 先查组件文档再写代码；覆盖添加/搜索/修复/调试/样式/组合 UI（含聊天界面）、registry 与 preset、按 DESIGN.md 落设计系统。依赖项目包管理器跑 shadcn CLI。
- **适用 agent 与审计**：通用 SKILL.md；审计 **Trust Hub Pass / Socket Fail / Snyk Warn**（2026-12-17 页口径）。Fail 原因明确：加载即执行未钉版本的 @latest 包、且支持从第三方 registry/GitHub/URL 装代码，供应链风险面大；Snyk 两条均为低风险（0.10）。
- **与你栈的关系+动作**：AgentScape 前端与 NextLab 类项目若用 shadcn/ui，它的「先注入真实项目上下文、再查文档」机制值得抄进自己的 skill；但审计 Fail 按你的门槛不推荐原样装。**动作：借思路，不装**；真要用，先把 @latest 钉版本、关掉第三方 registry 路径再评估。

## 6. playwright-cli — microsoft/playwright-cli（官方浏览器自动化）

- **名称+链接+来源**：[playwright-cli](https://www.skills.sh/microsoft/playwright-cli/playwright-cli)，来源仓 microsoft/playwright-cli，Microsoft 官方。
- **关键数字**：累计安装 246,967（Linkly 口径），本周 5,062、上周 6,310，周环比 **-19.8%**（明显降温）；skills.sh Trending (24h) 第 227 名、24h 1.3K。
- **机制**：40+ 命令的浏览器自动化：open/goto 后拿带元素 ref 的 snapshot，再 click/type/press/drag/upload/处理对话框；多浏览器（Chrome/Firefox/WebKit/Edge）、持久 profile、命名会话并行、cookie/localStorage/sessionStorage 管理、网络 mock/路由、console/网络检查、trace 与录像。依赖 @playwright/cli 包。
- **适用 agent 与审计**：通用 SKILL.md；Trust Hub 评 SAFE 但标命令执行/凭证处理/动态执行/间接注入面——它能导出完整登录态（state-save）、在页面里 eval 任意 JS，这是功能本身的权限面，审计 warn 与功能绑定。
- **与你栈的关系+动作**：你已有 ego lite 做公开页深侦察、agent-browser 昨日已推；playwright-cli 的差异是官方维护 + snapshot ref 交互 + trace 录像，适合 AgentScape 前端回归测试（5174 开发服）这类「自己站点的自动化验收」，不适合拿去碰登录态站点。**动作：收藏**，门槛是只在自有站点/测试 profile 里用，state 文件不进仓库。

---

## MCP 相邻生态（单独一格）

### M1. comfy-draftsman — EnragedAntelope（Glama）

- **链接+来源**：[Glama 页](https://glama.ai/mcp/servers/EnragedAntelope/comfy-draftsman)，作者 EnragedAntelope，MIT，Glama 页 1 天内有抓取更新。
- **机制**：本地优先的 MCP server，让 coding agent 对着你自己的 ComfyUI 实例构建/修复/移植/校验/运行工作流，卖点是交付「人能读懂的图纸」：计算布局、彩色阶段分组、节点标题齐全，而不是一坨交叉连线。依赖 Python ≥3.11 + uv、一个可达的 ComfyUI（默认 127.0.0.1:8188）。
- **与你栈的关系+动作**：你 Modal 上 30 个工作流目录的维护痛点正是可读性与移植校验；但你已有 artokun/comfyui-mcp 待选线，今日不换线。**动作：收藏观察**，等 artokun 线定版后，拿一个 H3 工作流对比两家的布局可读性再决定是否并行。

### M2. comfyui-mcp — KerbalTheGathering（Glama）

- **链接+来源**：[Glama 页](https://glama.ai/mcp/servers/KerbalTheGathering/ComfyUI_MCP)，Python + FastMCP，stdio 传输。
- **机制**：把本地/LAN ComfyUI 的 HTTP API 包成工具：排队生成、看队列/历史、上传参考图、浏览已装模型/节点、取回生成图；高层 txt2img 工具直接拼标准图（checkpoint/提示词/尺寸/采样器/步数/cfg/seed）。明确不用新版 /api/jobs 端点；作者自己提醒 checkpoint/采样器名因机而异，上手前先对真实实例验文件/网络类工具。Glama 上无可部署 release，需按仓库说明自装。
- **与你栈的关系+动作**：与 M1、artokun 同赛道，差异在「薄封装、贴 HTTP API」。**动作：忽略/仅作对照**——三家同类只留一条线，避免 MCP 工具面膨胀；它「不用新端点、先验真实实例」的克制写法可借。

---

## 今日淘汰说明（审计/owner 不过关）

- **microsoft-foundry**（microsoft/azure-skills）：增速 +94.6% 但 Snyk HIGH + Socket 2 alert，见开头第 3 条，淘汰。
- **beltsh / 101-skills / qu-skills / whytryharder 的 superpowers 仿冒系**：ai-video-generation、agent-browser、cloud-sandbox 等蹭名条目，owner 不可信，整批淘汰；正主 obra/superpowers 昨日已推。
- **SkillHub rising 头部**（aigc*、招投标批量、dev-god 5 天 113 万下载等）：下载量口径不可信，整批不入选；腾讯官方 weixin-docs（11 天 517,127）同口径只作生态参考，今日不推。
- **hyperframes**（heygen-com）：已在代码 MV 评估推荐过，不重推；审计注记——2/3 pass + Snyk warn，会读编码工具登录态查额度、默认遥测，试用前先关这两项。

数据来源：LinklyAI/best-skills 每日榜（CC BY 4.0）、skills.sh 原站榜单与 skill 页及三方审计页、Glama。安装量/增速均为上述来源口径，非独立用户数。

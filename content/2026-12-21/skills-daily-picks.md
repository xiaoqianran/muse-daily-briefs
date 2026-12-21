# Skills 每日推荐 · 2026-12-21

**扫描范围**：LinklyAI/best-skills 今日 CSV（2026-12-21 01:01 UTC 更新；trending-7d / rising-stars / top-installs / best-100 / official-100 / most-active 各 100 条）；skills.sh 原站 All Time 榜解析 600 条、剔除 surge.sh 仿冒源与 beltsh/101-skills/qu-skills/magentosh/skills-shell 搬运系后剩 416 条算周增速，并逐个核 30+ 候选的三方审计；增量池 sickn33/agentic-awesome-skills（52,889★，12-20 仍在推）、VoltAgent/claude-code-skills（38,364★，12-15 后无新提交）、github/awesome-copilot（42,299★，今日仍在推）；周一辅助扫官方哨兵 anthropics/skills（210,288★，12-17 推）、openai/plugins（12,471★，12-18 推）、vercel-labs/agent-skills（36,176★，12-11 推）、microsoft/skills（3,362★，12-18 推）、huggingface/skills（11,542★，12-17 推）与中文线 laolaoshiren/claude-code-skills-zh（947★，12-18 推）、yzfly/awesome-skills-zh（80★，12-11 推），无新增且审计全 Pass 的条目压过下面入选者；腾讯 SkillHub 经 Linkly rising 榜扫，头部仍是 aigc*/招投标批量条目（疑刷量整批淘汰）；MCP 侧官方 Registry 按 comfyui/blender/threejs/gpu/huggingface/video 六类检索 + Glama 扫 three.js/ComfyUI。**入选 7 个 skill（全部三方审计全 Pass、近 7 日周增速为正、30 天内未推过）+ 2 个 MCP。**

**污染仍在**：Linkly trending-7d 今日 100/100 全部是 `*.surge.sh` 仿冒源（vercel-react-kit.surge.sh 把 vercel-react-best-practices 克隆到 200,419 安装、周量 16,280 排第 1），rising-stars 里也有 7 条 surge。今日继续不用 Trending/Hot/trending-7d 选品，只用 All Time 周序列 + owner/审计复核；skills.sh 上 surge.sh 源条目一律别装。

口径提醒：skills.sh 安装量按 skill 计但整仓打包计数明显——mattpocock/skills 每条都约 100 万、larksuite/cli 每条约 43–52 万、rigorpilot 每条约 38 万（源仓只有 471★），单条安装量不可横向比，只看周增速方向；star 是源仓 star，同仓多 skill 重复记账；SkillHub 下载量有刷量嫌疑。审计 Pass 指 Gen Agent Trust Hub=safe、Socket=safe（0 alerts）、Snyk=low，审计日期在各条标注，过旧的已点明。

## 1. safe-debug — 深度学习报错先定位、改前要批准（CUDA OOM / shape / checkpoint 专用）
- **链接/来源**：https://www.skills.sh/lllllllama/rigorpilot-skills/safe-debug ，owner lllllllama（rigorpilot-skills，471★，MIT，11-20 后无新提交；owner 为个人小仓，已核非仿冒热门名）
- **关键数字**：安装 383,340（skills.sh 整仓打包口径，与 471★ 严重不匹配，勿当真实用户数），近 7 日 8,761、周增速 +20.4%（同仓 analyze-project +20.5%、explore-run +20.4% 集体上行，是整包热度）
- **机制**：触发写死在 description：用户贴 traceback / 终端错误 / CUDA OOM / checkpoint 加载失败 / shape 不匹配时用。流程是保守诊断：先读共享的 agent-operating-principles 参考、缩小根因、给最小补丁建议，**改代码前要显式人工批准**；明确区分「先定位」与「直接改」，不许拿猜测当修复
- **适用 agent/审计**：Claude Code / Codex / CodeBuddy 等 skills 生态通用；Gen/Socket/Snyk **三方全 Pass**（审计 2026-09-15，较旧）；同仓 ai-research-reproduction / minimal-run-and-audit 是 Socket critical、run-train 是 Gen medium，均已淘汰，只取这一条
- **与你栈/动作**：正对你的 Modal/ComfyUI 日常——H3 加载 OOM、torch/CUDA 版本对不上、shape 报错都是它的触发面；「改前批准」也合你「先不要改、选项先行」的习惯。**建议装到 CodeBuddy（CNB）试一周**：`npx skills add https://github.com/lllllllama/rigorpilot-skills --skill safe-debug`；门槛：小仓 471★、审计已过 3 个月，装后先拿一个已知 OOM 日志验它是否真按流程走，不对就删

## 2. vercel-react-view-transitions — React 原生 View Transition 动效五模式
- **链接/来源**：https://www.skills.sh/vercel-labs/agent-skills/vercel-react-view-transitions ，owner vercel-labs（官方 agent-skills 仓，36,176★，12-11 推）
- **关键数字**：安装 232,337（skills.sh 口径），近 7 日 9,466、周增速 **+23.3%**，今日入选里增速最高
- **机制**：教 agent 用浏览器原生 `document.startViewTransition`：声明用 `<ViewTransition>`、触发用 `startTransition`/`useDeferredValue`/Suspense、样式用 CSS 类与伪元素，`addTransitionType` 做方向感知（层级导航滑动、横向 tab 淡入）。五种模式按优先级排：共享元素变形 > Suspense 揭示 > 列表身份重排 > 状态进出 > 路由切换；硬规则是每个转场必须能说清它传达的空间关系，说不清就不加。Next.js App Router 开箱可用，独立 React 需 react@canary；Chromium 111+/Firefox 144+/Safari 18.2+，不支持的浏览器优雅降级
- **适用 agent/审计**：skills 生态通用；**三方全 Pass**（审计 2026-12-11，较新）
- **与你栈/动作**：AgentScape 是浏览器 Three.js + React 壳，场景切换/面板进出/列表重排正是它的五模式；NextLab 也是 Next.js App Router。**建议装到 CodeBuddy**，下次给 AgentScape 做 UI 转场时直接触发：`npx skills add https://github.com/vercel-labs/agent-skills --skill vercel-react-view-transitions`

## 3. ponytail — 「懒高级工程师」最小完整改动模式
- **链接/来源**：https://www.skills.sh/dietrichgebert/ponytail/ponytail ，owner DietrichGebert（ponytail，217,272★，MIT，12-14 推）
- **关键数字**：安装 178,021（skills.sh 口径），近 7 日 9,283、周增速 +15.6%
- **机制**：`/ponytail lite|full|ultra` 三档强度。写代码前先读任务与被触及的代码，列全改动必须到达的每一处（调用方、测试、fixture、config、exports）并检查会不会毁数据/暴露数据；然后取**第一个能完整解决问题的最小方案**，回复要忙的人一遍读懂。治的是 agent 过度工程：小修大改、顺手加功能、长篇解释
- **适用 agent/审计**：skills 生态通用；**三方全 Pass**（审计 2026-10-16）
- **与你栈/动作**：你 12-19 嫌 CodeBuddy 里 DeepSeek 思考久、步骤多，又长期要求「简约稳定改动、只做命名的那一片」——ponytail 是这条纪律的现成 skill 形态，且 217k★ 是真热门不是刷的。**建议装到 CodeBuddy 并默认 lite 档**，与 Karpathy 常驻规则叠加不冲突：`npx skills add https://github.com/dietrichgebert/ponytail --skill ponytail`

## 4. lark-markdown — 飞书原生 Markdown 文件的增删改查与版本 diff
- **链接/来源**：https://www.skills.sh/larksuite/cli/lark-markdown ，owner larksuite（飞书官方 CLI 仓，18,447★，MIT，12-17 推）
- **关键数字**：安装 430,851（整仓打包口径），近 7 日 6,059、周增速 +15.8%（同仓集体 +15%~18%，整仓热度）
- **机制**：依赖 `lark-cli` 二进制 + 同仓 lark-shared（认证/权限，开始前必读是硬规则）。五条核心命令：`+create` 建原生 .md、`+fetch` 读远端、`+overwrite` 覆盖、`+patch` 局部文本/正则替换（下载全文→本地替换→重传，拒绝空结果）、`+diff` 比历史版本或远端 vs 本地草稿。身份路由写清：用户云空间资源优先 `--as user`，自动化/应用持有权限才 `--as bot`，失败先判身份与 ACL、禁止来回切身份盲重试；文件名必须带 .md，内容可传字符串/`@file`/stdin。明确不触发纯本地 Markdown 操作，改名/移动/权限归 lark-drive
- **适用 agent/审计**：skills 生态通用，需先装 lark-cli 并完成飞书授权；**三方全 Pass**（审计 2026-09-16）；同仓 lark-apps 是 Socket critical + Snyk high、lark-note 是 Snyk high，均淘汰
- **与你栈/动作**：你已有 lark-doc/lark-sheets/lark-whiteboard（12-17/12-20 推过）；这条补的是「简报/文档草稿进飞书后与本地版 diff」这一格，daily-briefs 的 markdown 归档流可借它的 diff 纪律。**有飞书文档协作活再装**，连 lark-shared 一起：`npx skills add https://github.com/larksuite/cli --skill lark-markdown`

## 5. codebase-design — 深模块设计词汇表（小接口、大行为）
- **链接/来源**：https://www.skills.sh/mattpocock/skills/codebase-design ，owner mattpocock（skills，353,941★，MIT，12-19 推）
- **关键数字**：安装 1,095,276（整仓打包口径），近 7 日 38,595、周增速 +14.0%
- **机制**：给 agent 一套写死的术语，不许替换：Module（有接口+实现的东西，尺度无关）、Interface（调用方必须知道的全部：签名+不变量+顺序约束+错误模式+配置+性能特征，不只是类型）、Depth（单位接口能撬动的行为量，深=小接口大行为）、Seam（不改此处就能改行为的位置，借 Michael Feathers）、Adapter（在 seam 处满足接口的具体物）。目标三词：调用方的 leverage、维护者的 locality、所有人的可测性。触发：设计/改进模块接口、找深化机会、决定 seam 放哪
- **适用 agent/审计**：skills 生态通用；**三方全 Pass**（审计 2026-10-29）；同仓 improve-codebase-architecture / domain-modeling 是 Snyk critical、code-review / teach / grilling 是 Snyk medium，本轮不推
- **与你栈/动作**：AgentScape 六系统 + 四个 SDK 包的边界划分、CNB Manager 的薄层设计，都是「seam 放哪」的活；这套词汇能让 agent 汇报架构时不再自创词。**建议装到 CodeBuddy**，与已推的 grill-me/grill-with-docs 同仓成套：`npx skills add https://github.com/mattpocock/skills --skill codebase-design`

## 6. diagnosing-bugs — 硬 bug 先建红/绿反馈环，再谈根因
- **链接/来源**：https://www.skills.sh/mattpocock/skills/diagnosing-bugs ，owner mattpocock（同上仓）
- **关键数字**：安装 1,066,043（整仓打包口径），近 7 日 34,921、周增速 +9.3%
- **机制**：触发：用户说 diagnose/debug this，或报告 broken/throwing/failing/slow。核心一句：**这个 skill 本身就是建反馈环**——先造一个对这个 bug 变红的紧 pass/fail 信号，二分、假设检验、插桩都只是消费这个信号；没有信号，盯代码再久也没用，所以要在建环上花不成比例的力气。开工前读 GLOSSARY.md 与相关 ADR 建心智模型；展示命令/输出/捕获物前必须脱敏（`<REDACTED>` 占位、凭证只走环境变量、捕获物只引带信号的行），脱敏后不够诊断就明说并问用户
- **适用 agent/审计**：skills 生态通用；**三方全 Pass**（审计 2026-10-07，较旧）
- **与你栈/动作**：与第 1 条 safe-debug 分工：safe-debug 管深度学习报错的保守定位，这条管通用硬 bug/性能回归的反馈环（AgentScape 5174 那类、Modal 冷启动慢这类都适用），且脱敏纪律合你的凭证习惯。**建议与第 5 条一起装到 CodeBuddy**：`npx skills add https://github.com/mattpocock/skills --skill diagnosing-bugs`

## 7. durable-objects — Cloudflare Durable Objects 状态协调（含 WebSocket/闹钟/SQLite）
- **链接/来源**：https://www.skills.sh/cloudflare/skills/durable-objects ，owner cloudflare（官方 skills 仓，3,747★，Apache-2.0，12-17 推）
- **关键数字**：安装 162,161（skills.sh 口径），近 7 日 6,251、周增速 +5.4%（增速不高，靠官方仓 + 与你栈相关入选）
- **机制**：教 agent 建/调试/评审 Durable Objects：SQLite 存储同步 `sql.exec()`、KV、alarms 做 per-entity 定时、WebSocket 支持；RPC 方法调用优先于 fetch handler、`blockConcurrencyWhile()` 做初始化、父子 DO 做分片；覆盖 wrangler 配置、migrations、Workers 集成、Vitest 测试。硬规则是**检索优先于预训练知识**：先抓官方 docs/API/best-practices 的 .md 页再动手，因为 API 可能已变
- **适用 agent/审计**：skills 生态通用；**三方全 Pass**（审计 2026-10-30）；同仓 cloudflare / workers-best-practices / agents-sdk 是 Snyk medium，本轮不推
- **与你栈/动作**：AgentScape「人类与 AI 同一交互状态」的多人协调、daily-assets 的云端映射索引，都是 per-entity 强一致状态的形状；DO 是现成的边缘方案候选。**先收藏借思路**，真要给 AgentScape 上多人状态或给素材映射做在线索引时再装：`npx skills add https://github.com/cloudflare/skills --skill durable-objects`

## MCP 相邻生态（单独一格）

### M1. threejs-devtools-mcp — 实时检视/编辑 Three.js 场景、材质、shader、灯光
- **链接/来源**：https://github.com/DmitriyGolub/threejs-devtools-mcp ，owner DmitriyGolub（155★，MIT，10-14 后无新提交；官方 MCP Registry 名 io.github.DmitriyGolub/threejs-devtools，Glama 上有十余个同名克隆条目，认准这个原仓）
- **关键数字**：155★（源仓 star）；Registry 2026-03-16 更新，近期无新版，热度靠 Glama 克隆数侧面证明需求、非新发布
- **机制**：MCP server 让 agent 实时 inspect/edit Three.js 场景图、材质、shader、灯光，而不是改完代码刷新页面猜效果
- **适用 agent/审计**：MCP 客户端通用；无 skills.sh 三方审计（MCP 不走该体系），MIT 开源、代码可自查
- **与你栈/动作**：AgentScape 调试的正是这类活（场景/材质/灯光实时看）。**收藏待试**：门槛是 2 个月没更新，先在 AgentScape 的 dev 环境接一次验证与当前 Three.js 版本兼容，再决定常驻

### M2. gpu-price-tracker（United-Compute）— 70+ GPU 跨云租赁价与可用性
- **链接/来源**：https://github.com/United-Compute/gpu-price-tracker ，owner United-Compute（34★，CC-BY-4.0，今日 12-21 仍在推；官方 Registry 名 ai.unitedcompute/gpu-prices，11-26 更新）
- **关键数字**：34★（源仓 star，小仓）；Registry 描述称覆盖 70+ GPU（H100/B200/RTX 5090）、50+ 云厂商的实时租赁价与可用性（厂商自述，未独立核价）
- **机制**：MCP 工具查各云 GPU 小时价与现货可用性，agent 可在选卡前先比价
- **适用 agent/审计**：MCP 客户端通用；无三方审计，数据口径未核实
- **与你栈/动作**：你常在 Modal 上选卡（RTX-PRO-6000/B200/B300），跨云比价可作 Modal 定价的参照系。**只借数据、不接常驻**：先手动查一次 B200/5090 报价与你已知价格对不对得上，对得上再考虑接入

**今日淘汰说明**：stablyai/orca 三条（orchestration +59.5%、computer-use +235.2%、orca-cli +37.0%）增速最高但审计全不过（Snyk critical / Gen high·medium），整批淘汰；anthropics/webapp-testing +17.2% 但 Socket critical + Snyk medium，淘汰；remotion-elements 是 Snyk critical，淘汰；SkillHub rising 头部 aigc*/招投标批量条目与 surge.sh 仿冒系整批淘汰（见开头）。

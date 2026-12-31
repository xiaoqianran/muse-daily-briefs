# Skills 每日推荐 · 2026-12-31

## 扫描范围

今天实际看了：①LinklyAI/best-skills 每日 CSV（2026-12-31 版，提交 `075ba489`，9 榜共 796 行 + raw/skills-sh.csv 1,800 行），skills.sh 复核详情页 32 个、审计子页 8 个、SKILL.md 原文 6 份；②sickn33/agentic-awesome-skills v23.8.0 的 16 个新增逐条核、VoltAgent/claude-code-skills（停在 12-27，近 3 天 0 新增）、github/awesome-copilot（12-29 以来 54 提交，真正新增插件 3 个）、腾讯 SkillHub 四组各 20 条；③MCP 侧官方 Registry 近 3 天增量 8,261 条二次过滤、Glama 网页检索、mcp.so 检索。入选 skills 6 个 + MCP 3 个。

先说清今天的池子质量：trending-7d 与昨日名单完全相同、新上榜 0 个，100 条里周增速为正的只有 12 条，头部普遍负增速；正增速池几乎全是整仓共享计数的家族（lark、higgsfield）。`*.surge.sh` 仿冒源今日 0 条。审计 Fail 直接淘汰 11 个（pptx、media-use、reverse-any-video、higgsfield-generate、notion-api、lark-base、lark-im、neon-postgres、supabase、weread-skills、sentry-cli）。SkillHub 头部下载/安装脱钩实锤整批排除：Agently Mail 下载 744,515/安装 0、WPS Office 全家桶 1,973,729/0、PPT创意库 133,328/0。口径提醒：lark/remotion 家族同仓各 skill 安装量与周量高度接近，是整仓共享计数，单 skill 数字不能当独立热度；star 是源仓 star，同仓重复记账。

## 1. lark-slides — 飞书幻灯片生成

- **名称+链接+来源**：[lark-slides](https://www.skills.sh/larksuite/cli/lark-slides)，来源仓 larksuite/cli（飞书官方 CLI 仓，owner 可核），SKILL.md v1.0.0。
- **关键数字**：安装量 477,068、周量 7,307 vs 上周 5,089（**+43.6%**），均为整仓共享口径（Linkly skills-sh.csv）；源仓 star 18,539。
- **机制**：教 agent 用 `lark-cli slides` 创建/编辑飞书幻灯片：960×540 画布、XML 式页面描述、`<img>`/`<chart>`/`<table>` 元素语法与硬约束（禁止无图交付、封面必须生图主视觉、字号显式设置、图表走原生 `<chart>`），含高信息密度卡片布局原则；触发词为创建/编辑幻灯片、读改单页，doubao.com 的 /slides/ URL 也路由进来；依赖本机 `lark-cli` 与飞书授权。
- **适用 agent 与审计**：通用 Agent Skills 格式；Gen/Socket/Snyk **3/3 pass**（Gen 与 Snyk 为 2026-12-22）。
- **与你的栈+动作**：飞书线补齐（此前推过 lark-doc/sheets/whiteboard/markdown/skill-maker，未推 slides），做汇报或短剧方案 deck 可直接生成。动作：**装到主力 agent**，门槛是本机已装 lark-cli 并完成飞书授权；未授权前只借版式约束清单。

## 2. lark-shared — 飞书 skill 共享安全底座

- **名称+链接+来源**：[lark-shared](https://www.skills.sh/larksuite/cli/lark-shared)，larksuite/cli 官方仓，SKILL.md v1.1.0。
- **关键数字**：安装量 532,680、周量 7,432 vs 5,203（**+42.8%**），整仓共享口径；源仓 star 18,539（与上条同仓重复记账）。
- **机制**：所有 lark-* skill 的共享底座：user vs bot 身份选择（bot 查用户资源会空成功不报错）、授权 URL 必须配二维码原样转发、`--format json` 成功判定用 `ok==true` 而非 `code==0`、退出码 10 是高风险写确认门禁（必须向用户确认后才追加确认 flag，禁止静默绕过）、路径只接受相对路径；触发于 auth/权限/scope/身份诊断；依赖 `lark-cli`。
- **适用 agent 与审计**：通用 Agent Skills；Gen/Socket/Snyk **3/3 pass**。
- **与你的栈+动作**：之前推的 lark 系列都默认依赖它，但从未单独推过。动作：**与 lark-slides 一起装**；即使不装，退出码 10 确认门禁与 `ok==true` 判定两条可借到自家 CLI 封装里。

## 3. gsap-timeline — GSAP 多步动画编排

- **名称+链接+来源**：[gsap-timeline](https://www.skills.sh/greensock/gsap-skills/gsap-timeline)，greensock/gsap-skills（GSAP 官方仓），MIT。
- **关键数字**：安装量 121,813（skills.sh 口径）；周量 6,005 vs 6,572（**-8.6%**，非增速入选，靠周量与未推过——仓内 8 个 skill 此前已推 7 个，timeline 是漏网的一块）；源仓 star 20,738。
- **机制**：教 agent 用 `gsap.timeline()` 编排多步动画：position 参数（绝对秒数、`+=`/`-=` 相对、label、`<`/`>` 对齐）、timeline defaults 继承、嵌套 timeline 组合、播放控制（play/pause/reverse/seek/kill）；触发于多步动画编排、关键帧式 sequencing 提问；无外部依赖，纯知识型 skill。
- **适用 agent 与审计**：通用 Agent Skills；Gen/Socket/Snyk **3/3 pass**。
- **与你的栈+动作**：AgentScape Three.js 场景里做物体动画编排、相机走位、UI 动效时直接可用，与已推的 gsap-core/scrolltrigger 配套。动作：**装到写 AgentScape 的 agent**，零门槛。

## 4. code-review — 双轴并行审查（规范轴 × 规格轴）

- **名称+链接+来源**：[code-review](https://www.skills.sh/mattpocock/skills/code-review)，mattpocock/skills（原作者仓，owner 可核）；Linkly social-buzz 榜第 1。
- **关键数字**：安装量 1,059,764（skills.sh 口径）；周量 18,374 vs 25,449（**-27.8%**，靠 social-buzz 第 1 + 周量入选，非增速）；源仓 star 362,382（top-repos 第 1，单日 +1,586）。
- **机制**：先钉 fixed point（commit/branch/merge-base，`git diff --merge-base` + 未跟踪文件），再找 spec 来源（issue 引用→用户给的路径→docs/specs→问用户）与 standards 来源（仓内规范 + 内置 Fowler 代码坏味道基线 12 条，仓内规范优先、坏味道只作判断性提示），然后 Standards 与 Spec 两个子 agent 并行 fresh-context 审查、汇总对照；触发于「review 分支/PR/自 X 以来的改动」；依赖 git 与可派子 agent 的宿主。
- **适用 agent 与审计**：需支持并行子 agent 的宿主（Claude Code 等）；Gen Pass、Socket Pass、**Snyk Warn**（MEDIUM W011），2/3 pass。
- **与你的栈+动作**：AgentScape/tools 大改动后自查可用，「规范轴与规格轴分开、互不污染上下文」与已有的 verification-before-completion 互补。动作：**借思路优先**（双轴拆分直接搬进现有 review 流程）；要装的话门槛是先配 setup-matt-pocock-skills 的 issue tracker，否则 Spec 轴降级为「无 spec 可查」。

## 5. game-design — 把意图写成「信息—动作—后果—触发」关系

- **名称+链接+来源**：game-design，2026-12-31 合入 [github/awesome-copilot](https://github.com/github/awesome-copilot) external 目录；上游 [Muratovnik/gamedesign-skills](https://github.com/Muratovnik/gamedesign-skills)（owner Nikolai Muratov），MIT，版本 0.3.0，含 7 个 SKILL.md。
- **关键数字**：上游 **0★**、最后 push 2026-12-25；无安装量数据，查不到。
- **机制**：主 skill 教 agent 把意图转成「玩家能看见什么、能选什么、能做什么」：先建立现有游戏的关系与约束，再把方向写成「信息—动作—后果—触发条件」四元关系；触发于整体概念未定、跨系统改动、glTF/GLB 资产检查、导入游玩观察，孤立小任务跳过；依赖 references/ 下关系与环境契约文档。
- **适用 agent 与审计**：Agent Skills 通用格式（Copilot/Claude Code 等）；**未经三方审计**，0★ 新仓，owner 可核但无社区验证。
- **与你的栈+动作**：**AgentScape 直接相关**——「一切可交互」正是信息/动作/后果关系，且含 glTF/GLB 检查触发。动作：**只借思路**（四元关系表 + 跨系统改动先读现有材料），门槛：上游有真实使用者或 star 破百再考虑装；现在装等于给 0★ 仓背书。

## 6. tunesmith — 文本写音乐、渲染后给测量报告

- **名称+链接+来源**：tunesmith，sickn33/agentic-awesome-skills v23.8.0（12-29 新增），上游 [7h30th3r0n3/tunesmith](https://github.com/7h30th3r0n3/tunesmith)；index 标 license NOASSERTION，上游仓 GitHub 识别为 MIT，口径不一致已标注。
- **关键数字**：上游 **0★**、最后 push 2026-12-29；sickn33 自标 **risk: critical**；无安装量，查不到。
- **机制**：把音乐/音效写成短文本文件，本地 Node 引擎渲染 WAV/MP3/MIDI/MP4，每次渲染返回测量报告（响度、低中高频平衡、各轨电平、调外音）——因为 agent 听不见自己的产出；触发于 BGM/jingle/游戏循环/精确卡点音效；依赖 Node 20+，原文要求 `npx -y github:...` 联网拉取执行前先征得用户同意，MP3 等需 ffmpeg；可离线下单文件 `tunesmith.mjs`。
- **适用 agent 与审计**：任意能跑 Node 的 agent；**未经三方审计**，npx 拉远程代码执行是主要风险面。
- **与你的栈+动作**：中文短剧 BGM/卡点音效、AgentScape 游戏循环音都对口，且「渲染后给测量报告」与你的可验证偏好同构。动作：**收藏、隔离试**，门槛：只用离线单文件版、先读 `tunesmith.mjs` 源码再跑，禁止 npx 直拉执行；0★ 仓不进生产管线。

## MCP 相邻生态（单独一格）

### MCP 1. Threesmith — Three.js 静态 review + 画面占比测量

- **名称+链接+来源**：Threesmith，owner laaielichter，[源仓](https://github.com/laaielichter/Threesmith)，[Glama](https://glama.ai/mcp/servers/laaielichter/Threesmith)，Registry `io.github.laaielichter/threesmith`。
- **关键数字**：Registry v0.13.0 发布 2026-12-31T02:05Z（npm `threesmith`，stdio）；源仓 **0★/19 fork**（fork 与 star 倒挂异常，热度打折、不作口碑证据）、608 commits、16 releases、MIT；README 自述 49 工具、165 条 review 规则（作者口径）。
- **机制**：按项目实际安装的 three 版本做静态 review（删改 API/资产 404/shader include）、headless Chromium 跑页面逐对象量画面占比与不可见原因、layout 三角形级浮空/穿插/z-fight 检查、feel/play 帧率依赖测量、代码生成 lint 过的 .glb；写操作 journal 可 undo，有 `--read-only`/protect 目录。
- **适用 agent 与安全**：任意 MCP 宿主（`npx -y threesmith mcp`），需 Node 22.12+、项目装 three，浏览器工具需 playwright-core+Chromium；无账号无 key、本地运行；无三方审计，Glama 等级查不到。
- **与你的栈+动作**：直击 AgentScape「可验证」——claims pass/fail 与 layout 检查可借作验证层。动作：**隔离试**，门槛：先在 AgentScape 副本只跑 doctor/review 只读档、核对 three 版本兼容，再决定装 core（18 工具）或 lean（2 工具）档，勿 49 工具全量常驻。

### MCP 2. ooxml-integrity — Word 编辑后完整性验收

- **名称+链接+来源**：ooxml-integrity，owner Dmitry-Kov，[源仓](https://github.com/Dmitry-Kov/ooxml-integrity)，Registry `io.github.Dmitry-Kov/ooxml-integrity`。
- **关键数字**：Registry v0.17.0 发布 2026-12-30T09:45Z（PyPI `ooxml-integrity`，uvx stdio）；源仓 1★/0 fork、582 commits、33 releases、MIT；README 自述语料 50 源+220 标注对、636 次回放（作者自测口径，作者明说真实文档准确率未测）。
- **机制**：编辑后对比原稿查丢批注锚点/修订/脚注/样式/编号/关系，0.17 查批注被挪位，milestones 声明必改项防「没改也过」；MCP 4 工具 check/compare/doctor/fix，fix 只做 3 种唯一解修复且写副本复检；本地无网络无模型调用。
- **适用 agent 与安全**：Claude Code/Codex/OpenCode，Python 3.9+、核心依赖 lxml；无账号 key；无三方审计；fix 会写文件，默认只用 check/compare。
- **与你的栈+动作**：正补 Word 黄绿标记定向编辑的验收层——改完后用 compare+milestones 验批注/修订没丢、必改项真改。动作：**先小试**，门槛：拿一份脱敏 before/after 对跑 CLI 看误报，再决定是否接 MCP。

### MCP 3. Inference-AIops — vLLM 延迟 RCA（只借指标口径）

- **名称+链接+来源**：Inference-AIops，owner AIops-tools，[源仓](https://github.com/AIops-tools/Inference-AIops)，[Glama](https://glama.ai/mcp/servers/AIops-tools/Inference-AIops)，Registry `io.github.AIops-tools/inference-aiops`。
- **关键数字**：Registry v0.13.5 发布 2026-12-31T02:30Z（PyPI `inference-aiops`，stdio）；源仓 0★/0 fork、56 commits、23 releases、MIT；工具数口径冲突（能力矩阵 39、仓描述仍写 30，以矩阵为准）；作者明说未在真实生产集群跑过、mock 测试为主。
- **机制**：直读 vLLM Prometheus `/metrics`（免 Prometheus 服务）做 TTFT/TPOT 延迟 RCA（队列/KV cache 压力/prefix cache 归因+给旋钮），SGLang/TGI 只读观测，Ray Serve 才有 scale/drain/LoRA 热换等写操作；每调用写审计 db、预算熔断、高危写 dry-run+双确认+undo 记录；但 risk tier 只是标签、不是权限门。
- **适用 agent 与安全**：Claude Code/OpenClaw 插件或独立 stdio MCP；需自备 vLLM/SGLang/Ray 端点；无三方审计；写工具能 scale-to-zero/drain，严禁直连生产。
- **与你的栈+动作**：对 Modal 上 vLLM/SGLang 主要是借 RCA 指标口径与审计/双确认模式，Modal 无 Ray 控制面、写工具基本用不上。动作：**只收藏借思路**；若试只连本地 mock/单卡只读 5 个 engine_* 工具，写工具不启用。

## 扫过未选

- lark-drive（+43.6% 整仓口径、Snyk Warn）：与本期两个 lark 同仓占位，云空间整理用到再装，留作下期候选。
- remotion-studio（3/3 pass 且审计最新、周量 -9.5% 整仓共享）：机制只有 1.7KB，「生成后主动开预览让用户 steer」一条可搬到 ComfyUI 产物验收，不占位。
- podcast-production（awesome-copilot 12-31 新增，4★）：词级时间戳剪切计划与 -14 LUFS 审计可借给短剧配音后处理，含 setup.sh 须逐行审，真做口播类内容再说。
- blueprint-review/secure-coding（9★ 厂商自荐）：三问（敏感数据/读写分离/绕 UI 入口）手抄进 review 清单即可，不装。
- editroom 竖屏工作流（本体 3,663★）：Mac-only，Windows 装不了，只借 -14 LUFS 本地审计命令。
- hyperframes-animation（3/3 pass、+15.3%）：源仓当前树已无此 SKILL.md，机制无法核实淘汰；animation-performance 同理。
- 已推而近 3 天又更新未重推：paprika3d、three-live 2.2.1、artokun/comfyui-mcp 1.3.3、Docxodus 17.4.0、ffmpeg-skill。

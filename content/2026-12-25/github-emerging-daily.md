# GitHub 新兴项目每日推荐 · 2026-12-25

扫描范围（2026-12-25 10:36 CST 实查）：GitHub Trending daily 全榜约 22 个 + Python / Rust / TypeScript 分语言榜各约 15–22 个（去重后候选约 55 个）；Trendshift 首页动量榜约 25 条（抽取丢仓库名、只剩描述与分数，靠描述与 Trending 交叉认仓）；EvanLi/Github-Ranking 当日版未出（仍为 2026-12-24T04:07:45Z 版，本任务早于其约 12:07 更新，榜首为存量大仓，只作存量对照）；HelloGitHub 首页抽取无条目，未能确认当日新内容。入选 7 个。今日增量除 demolab 外 Trending 抽取大多未给出，逐条明说，不编造；最近提交日期抽取未给出的也明说。

先说排除：NOCA、reverse-api-engineer、open-code-review、anarlog、effectcraft、op-studio 近几日已推；ui-ux-pro-max-skill、google/skills、anthropics/skills 为 skills 合集，与 Skills 简报重叠；pingdotgg/t3code（111,097★）、OpenBMB/VoxCPM（44,619★，VoxCPM2 是 2026-04 的事）、Vincentwei1021/video-shotcraft（28,865★，最近大更新在 2026-10）、wanshuiyin/Auto-claude-code-research-in-sleep（21,299★ skills 合集）均为存量大仓，不当新兴推；x119/OpenIHU 今日 +37，未达日增 50 门槛。

## 1. sgl-project/sglang-omni — 多阶段语音/全模态 serving 运行时，本期最小、最对你栈

- ① https://github.com/sgl-project/sglang-omni · Python · Apache-2.0
- ② 2,422★ / 1,003 forks / 2,801 commits（仓库页，2026-12-25 抓取）；今日增量 Trending Python 榜抽取未给出；最近提交日期抽取未给出，commits 页首条为 TTS 排队音频修复（#6028），提交流密集。README News：2026-12 发 v0.3.0（PyPI，需 `--prerelease=allow`）与 Voxt 2.2.0。
- ③ 机制：把 omni/TTS/ASR 生成拆成异构阶段（预处理、编码器、自回归引擎、talker、解码器、vocoder、聚合器），每阶段配匹配其负载的调度器；Stage–Process–GPU（SPG）拓扑把阶段分组进进程、放到指定 GPU，不改模型代码；阶段间走 shared-memory / NCCL / NIXL / Mooncake 传张量；自回归部分复用 SGLang 的调度与执行，对外是 OpenAI 兼容的 `/v1/audio/speech`、`/v1/audio/transcriptions`、`/v1/realtime`。已接 Qwen3-Omni、MiniCPM-o 4.5、Qwen3-TTS、Fun-CosyVoice3、Fish Speech S2-Pro、VoxCPM2（XPU 列表内）等一长串。与 vLLM-Omni 的差别在定位：它主打多阶段流水线拓扑与全双工/级联语音助手（ASR→LLM→TTS、打断时回 `heard_prefix`），不是单引擎吞吐。
- ④ 为什么现在火：12 月 v0.3.0 上 PyPI + Voxt（Mac 语音输入）2.2.0 同月发布，进了 Trending Python 榜；确切引爆点未查到，不猜。
- ⑤ 与你栈：短剧的配音轨现在是「丢弃生成音频、只用语音轨」——TTS 正是那条轨的来源。动作：**收藏+借拓扑，不急装**。门槛：它服务的是语音/omni 模型，不是 H3 视频生成，别和 ComfyUI 线混；真要试，先在 Modal 上单卡跑一个 Qwen3-TTS 或 CosyVoice 的 `/v1/audio/speech` 小样，和你现有配音方案比延迟与音色一致性，再谈常驻。注意 v0.3.0 是 prerelease 安装方式，API 还在动。

## 2. google-gemini/demolab — Gemini 团队的 4 个前端/研究 skill，今日 +560 有实数

- ① https://github.com/google-gemini/demolab · JavaScript · Apache-2.0
- ② 9,472★ / 595 forks / 仅 12 commits（仓库页）；**今日 +560★（Trending 全榜实数，本期唯一拿到确切日增的）**；建仓 2026-10-20；最近提交日期抽取未给出，12 个提交说明是整包放出、不是持续开发仓，近 30 天有无提交未能确认。
- ③ 机制：不是框架，是 4 个可单独装的 agent skill：`deep-research`（并行子 agent 搜索+核一手源+带引用合成）、`gemini-frontend-design`、`nano-banana-parallax`（用 Nano Banana 3 原生透明通道做 4K 多平面 2.5D 视差滚动站，Node+sharp RGBA 流水线+Playwright 像素对比 QA）、`research-visuals`（把核实过的证据做成减法图表/硬件剖面/地图，HTML/SVG+生图、表格保持原生）。作者自报盲评：deep-research 输出被偏好 >90%（数百次盲评）、frontend-design 对无 skill 胜率 67%、对热门第三方 skill 75%——都是 Gemini 团队自测口径，未独立验证。README 明说「不是官方支持的 Google 产品」。
- ④ 为什么现在火：查不到确切事件；形态上像 Gemini 新模型配套的 demo 工艺包被集中放出后在 Trending 榜上爬升（今日 +560、总星 9,472，增量占比约 6%）。引爆源未确认。
- ⑤ 与你栈：`research-visuals` 的「表格保持原生、图只做减法」和 `nano-banana-parallax` 的透明分层+像素 QA，对 AgentScape 宣传片的概念图/落地页、以及你每日简报配图都有借鉴价值。动作：**借，不整装**——只挑 research-visuals 的规则读一遍；门槛是它为 Gemini 模型调校，换到你现在的 agent 上胜率数字不成立，别按 90% 预期。

## 3. pydantic/monty — Rust 写的 Python 沙箱，池中取用 <1ms（作者口径）

- ① https://github.com/pydantic/monty · Rust（Python/JS/Rust 三端包）· MIT
- ② 9,889★ / 586 forks / 1,244 commits / 44 releases（仓库页）；今日增量 Trending 全榜与 Rust 榜抽取均未给出；最近提交日期抽取未给出，commits 页首条为修 main 编译错误（#1693），且近期有「安全策略与威胁模型」提交（#1569）。建仓 2023-05-28，是老仓新热，不是新仓。
- ③ 机制：不用容器跑 LLM 生成的 Python——Rust 实现的 Python 3.15 子集解释器，沙箱内没有文件系统、环境变量和网络，只能通过你传入的函数与挂载够到宿主，外部函数在宿主执行、沙箱只看到返回值。作者口径：运行池中取一个新沙箱 <1ms，托管版约 20ms，容器类沙箱服务约 1,500ms。它是 Pydantic AI 里 Code Mode 的执行底座。代价写在明处：是 Python 子集，有 limitations 文档，标准库覆盖不全。
- ④ 为什么现在火：同时进 Trending 全榜与 Rust 榜；确切事件未查到。近期补威胁模型文档、bytearray/lazy import 等子集补齐，像是为 agent 代码执行场景做生产化收尾。
- ⑤ 与你栈：AgentScape 的主张是「AI 操作正确且能证明」——AI 写 Three.js/场景代码后要验证，Monty 这类「能力只给白名单函数、其余不存在」的模型正是可验证执行的一种形态，但它跑的是 Python 子集、不是 JS。动作：**借设计，不装**；真要试的场景是 tiny ML / 数据处理类 agent 小代码的隔离执行。门槛：子集限制先查 limitations，你常用的库大概率不在里面。

## 4. anthropics/sandbox-runtime（srt）— OS 级沙箱包任意进程，Windows alpha 是新面

- ① https://github.com/anthropics/sandbox-runtime · TypeScript · Apache-2.0
- ② 8,411★ / 759 forks / 908 commits / 47 releases（仓库页）；今日增量 Trending 全榜与 TypeScript 榜抽取均未给出；最近提交日期抽取未给出。建仓 2025-10-20，README 自标 Beta Research Preview、API 与配置格式可能变。
- ③ 机制：和 Monty 相反的路线——不限制语言，用 OS 原语包整个进程树：macOS `sandbox-exec` Seatbelt、Linux bubblewrap+网络命名空间、Windows（alpha）专用 `srt-sandbox` 本地账号+WFP 出口围栏+写受限 token。双隔离：文件系统（写默认全禁、白名单放行；读 deny-then-allow）+网络（默认全禁，流量强制走宿主 HTTP/SOCKS5 代理按域名白名单放行）。可作 CLI（`srt "curl ..."`）也可作库，典型用法是把 MCP server 的启动命令前面加 `srt`。还有 `--control-fd` 运行时热更新网络名单。
- ④ 为什么现在火：进 Trending 全榜与 TypeScript 榜；README 里 Windows alpha 整章（安全模型、凭据可读面、TLS 终止、MXC 后端实验）是相对新的面，确切引爆事件未查到。
- ⑤ 与你栈：你让 agent 在 PC1/PC2（Windows）上跑命令、装来路不明的 skill/仓库时，这正是缺的那层——但 Windows 还是 alpha，且 README 明说同机共享、凭据文件可读面等限制。动作：**收藏观察，暂不装到 PC1/PC2**；门槛：先在一次性环境验证它对 PowerShell/gh/Node 工具链的拦截误伤率，再谈常驻。Linux 侧（CNB）bubblewrap 路线相对成熟，可先在那儿试。

## 5. Thysrael/Horizon — 个人 AI 新闻雷达 v2.0，三源交叉最齐的一个

- ① https://github.com/Thysrael/Horizon · Python · MIT
- ② 17,052★ / 2,463 forks / 456 commits（仓库页）；今日增量 Trending 抽取未给出，但同时出现在 Trending 全榜、Trendshift 动量榜（描述可认），README 挂 HelloGitHub Featured 与 Trendshift 徽章——本期交叉证据最齐。最近提交日期抽取未给出；建仓 2026-02-20，存量不小，入选理由是 v2.0 大版本而非新仓。
- ③ 机制：多源采集（RSS、HN、Reddit、Telegram、X、GitHub releases、GDELT、Google News）→ 按 Processing Profile 路由：每个 profile 是一套可复用编辑规则（收什么、0–10 评分 rubric 与阈值、输出结构），Markdown+JSON 块定义、不用改 Python；再做主题去重、分类配额平衡、历史简报检索（`history_search`）与社区讨论补全，输出多语言 Markdown / GitHub Pages / 邮件 / 微信 / 飞书等 webhook。v2.0 的变化就是从「一套评分走天下」改成「每类内容自己的 rubric 与版式」，内置 tech-news / tech-blog / finance-news / ai-creator 等 profile。
- ④ 为什么现在火：README What's New 首条即 v2.0.0 Custom Processing Profiles，大版本+三源同现是合理解释；具体哪天发布、被谁带火未查到。
- ⑤ 与你栈：你已有十四条简报在跑，Horizon 解决的正是同一问题——它的 profile/rubric/配额/去重是把你现在写在任务正文里的编辑规则结构化。动作：**借结构，不换系统**：值得对照的是它的评分阈值+分类配额+历史去重三件套，看哪件能补你简报的重复与注水；整套搬过来等于重建已有流水线，不值。门槛：X 源走 Apify（付费）、微信推送有回复限制，这些通道你未必需要。

## 6. dmtrKovalenko/fframes — Rust 代码渲染视频，1.5.0 后进 Rust 榜

- ① https://github.com/dmtrKovalenko/fframes · Rust · MIT
- ② 7,738★ / 311 forks / 357 commits（仓库页）；今日增量 Trending Rust 榜抽取未给出；**最近提交 2026-12-23**（commits 页实数），1.5.0 发布于 2026-12-16，1.4.4/1.4.3 在 12-07——近 30 天活跃确凿。建仓 2021-11-22，老仓被 agent 视频风口重新带热。
- ③ 机制：每帧是一个 Rust 函数返回的 SVG 树（`svgr!` 宏写 JSX 式标记），Skia GPU 渲染（Metal/Vulkan），原生播放器实时预览、逐帧步进、帧上评论/涂画后以 JSON 交回 agent 改。作者宣称比 Remotion 快 30 倍以上——自报口径、无第三方复测，且对比条件未在 README 给全。带 shader/3D 示例（Shadertoy 光追裁进卡片、GPU 3D 机器人、SVG-in-3D 四层全 GPU）、字幕、Lottie、硬件编码（VideoToolbox/QSV/Media Foundation）。入口是给 agent 装 skill（`npx skills add https://fframes.studio`），定位就是「让 agent 写、让人实时看」。
- ④ 为什么现在火：12-16 发 1.5.0（帧评论+可调预览时间线、NV12 帧留 GPU 做 Vulkan Video 导出），12-23 又上 landing 展示；进 Trending Rust 榜与此吻合，引爆帖未查到。
- ⑤ 与你栈：AgentScape ≤30 秒概念宣传片、LLM 代码 MV 的混合路线都用得上「代码出帧+逐帧 QA」；和 video-shotcraft（Remotion 路线、存量 28,865★，本期未推）的差别是原生 Rust 渲染与预览速度，代价是生态与模板量小得多、要写 Rust。动作：**收藏，宣传片开工时和 Remotion 路线二选一实测**——同题 10 秒片比渲染时长与改帧往返次数，别信 30 倍宣称直接定。门槛：Windows 需 FFmpeg 9.0 归档包等环境拼装（commits 里有专门的 Windows setup 修正）。

## 7. jazzenchen/agent-hud-open — 多 agent 配额/会话 HUD，支持 CodeBuddy

- ① https://github.com/jazzenchen/agent-hud-open · Rust + Tauri · Apache-2.0
- ② 1,876★ / 195 forks / 1,873 commits / 45 releases（仓库页）；今日增量 Trending Rust 榜抽取未给出（Rust 榜第 3 位）；最近提交日期抽取未给出，commits 页首条为 0.7.19 桌面 feed 更新，版本迭代密。建仓 2026-10-22，是本期第二新的仓。
- ③ 机制：本机起一个服务，把 25+ coding agent 的会话、配额、token 用量收进一个浏览器工作台+屏幕边缘 HUD（Mac 刘海/任意屏边）+iPhone/Apple Watch；能直接在 HUD 里批准/拒绝工具调用、回答问题、跳回原会话；内置 MCP server 让 Claude Code 调 Codex 会话审改动、交接任务（只传消息不传对话，项目本身是共享上下文）。支持表分档很细：Claude Code/Codex/DeepSeek Harness 全功能，CodeBuddy 为 tokens/会话+审批+提问+跳回（无配额列）。作者对 Antigravity 的警告写得很直白：走内部 Language Server 接口可能被 Google 停号，推荐只用 `agy` CLI 路线。
- ④ 为什么现在火：进 Trending Rust 榜前列、README 挂 Trendshift 徽章、0.7.x 高频发版；确切引爆点未查到。
- ⑤ 与你栈：你的主开发面是 CNB 上的 CodeBuddy、副面 Windows——它支持 CodeBuddy 的审批/提问/跳回，但配额列为空，且 HUD 形态偏 Mac（刘海/手表），Windows/Linux 是浏览器工作台形态。动作：**收藏观察，不急装**；真要试先在 PC2 装 `npx @agenthud/install` 看它认不认你现有的 CodeBuddy/DeepSeek Harness 会话、审批回路是否真通。门槛：它要读各 agent 的本地会话与配额接口，装之前先看它的数据存放与 Remote 通道说明，别把凭据面放大。

---

一句话收束：本期真正「新+小+对栈」的是 sglang-omni（2,422★、12 月 v0.3.0）和 agent-hud-open（1,876★、10 月建仓）；demolab 有今日 +560 实数但只是 4 个 skill 的整包放出；monty 与 sandbox-runtime 是一对对照（语言子集沙箱 vs OS 进程沙箱），对 AgentScape 的可验证执行都值得借设计；Horizon 与 fframes 是老仓大版本/复热，借结构与渲染路线即可。增量数字除 demolab 与 OpenIHU 外今日抽取普遍缺失，已逐条标注，未用估算填空。

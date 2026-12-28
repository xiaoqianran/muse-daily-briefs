# GitHub 新兴项目每日推荐 · 2026-12-28

扫描范围：GitHub Trending 日榜（抽取到 13 条）+ Python 语言榜（21 条）；Trendshift 每日动量榜（约 25 条描述，仓库名靠描述反查）；EvanLi/Github-Ranking（当日版未出，仍为 2026-12-27T04:07Z 版，本任务 10:36 早于其约 12:07 更新，只作存量对照）；HelloGitHub 网站首页抽取无条目，但月刊第 129 期今日 08:13 已发（40 个项目，周一辅助一并扫）；ruanyf/weekly 第 425 期工具栏 11 条。候选合计约 70 个，去重（近 30 天已推、同日 AI/HF/ComfyUI 简报已报）并按增速门槛筛后入选 8 个。增量数字逐条注明来源与时点，第三方榜单口径不等于 GitHub 官方。

## 1. HeyPuter/everything — 一个仓重写 52 个专有软件

- 仓库：https://github.com/HeyPuter/everything ｜ JavaScript ｜ MIT（README 注明「unless explicitly stated otherwise」，个别应用/第三方库有各自许可证，借代码前逐个看）
- 关键数字：14,731 star（GitHub 页，2026-12-28 02:38 UTC 抓取）；2026-12-27 日增 +1,465（Trending 日榜多源一致）；近 7 天 +2,430（GitRank 快照至 12-27）；最近 push 2026-12-18，0 releases。Trending 与 Trendshift 双源在榜。
- 机制：单仓 monorepo，52 个浏览器应用分九大类（Office、协作、创意、工程等），每应用在 `src/[app-name]` 独立目录，`npm install && npm run dev`（Node ≥22.12），另有 `*.puter.com` 在线试用。与 LibreOffice/GIMP 这类成熟单品不同，它是广度打法；成熟度参差，CAD、Building Design、Circuits、Music Studio 等 README 自称 early alpha。
- 为什么现在火：不是新发布（无 release、代码 12-18 后未更新）。12-27 开发者 @midudev 发帖推介「52 个应用重写 Photoshop/Excel/Slack/AutoCAD/Zoom」，当日冲进 Trending。
- 与他栈关系+动作：**收藏、借思路，不装**。对 AgentScape 的价值在「浏览器里跑完整应用」的产品形态和 3D Studio/CAD/Parametric 的实现参考；对 Word 保真编辑线，Documents/Spreadsheet 的浏览器编辑器实现可对照，但成熟度远未到可依赖。门槛低（clone 即跑单个应用），但别把 alpha 应用当生产工具。

## 2. NVIDIA/warp — Python 函数 JIT 成 GPU kernel

- 仓库：https://github.com/NVIDIA/warp ｜ Python ｜ Apache-2.0（自建时下载的 libmathdx 等第三方组件另受 NVIDIA 许可证）
- 关键数字：8,131 star（GitHub 页，2026-12-28 02:38 UTC）；12-27 +208、12-28 +230（Trending 日榜口径，聚合站抓取）；最近 push 2026-12-22；最新版 v1.20.1，官方 changelog 记 2026-12-11。Trending 全榜与 Python 榜双在榜。
- 机制：`@wp.kernel` 标记普通 Python 函数，JIT 编译为 CPU/GPU kernel；自带物理仿真、机器人、几何原语，kernel 可微（`wp.Tape`），可嵌入 PyTorch/JAX 流水线。只做 CUDA+CPU（macOS 仅 CPU、无 Metal），强在 NVIDIA 生态与可微物理；它不是开箱物理引擎，现成引擎是建在其上的 Newton / MuJoCo Warp。门槛：Python ≥3.11，PyPI wheel 需 CUDA Toolkit 13.4、R580+ 驱动、Turing sm_75+。
- 为什么现在火：不是新发布，仓库 2022 年即公开，1.20.1 只是小 bugfix。一则病毒式帖子宣称「NVIDIA 开源了约 20 行模拟一百万粒子的 Python 工具包」带火——该 demo 每粒子只受中心引力、互不作用，不是百万体相互作用，别按标题理解能力。
- 与他栈关系+动作：**收藏，AgentScape 物理层候选**。AgentScape 的 physics→verification 环节若要 GPU 加速的碰撞/刚体原语，Warp 是现成底座；Modal 上跑需注意 CUDA 13.4 与现有 cu130 镜像的冲突，先静态核对再谈装。T4 线无关。

## 3. dkaraush/tinyasr — 30 多 MB 的 INT4 多语种语音识别

- 仓库：https://github.com/dkaraush/tinyasr ｜ Rust（库+C API+WebAssembly；个别榜单误标 HTML）｜ GPL-3.0 or later（含 models/ 模型文件，分发带此库的应用须开源应用源码）
- 关键数字：1,363 star（GitHub 页，2026-12-28 02:38 UTC）；近 7 天 +826、12-27 单日 +634（Upstar 榜单口径）；最近提交 2026-12-23；仓库 2026-11-09 创建。Trendshift 在榜。
- 机制：INT4 量化模型单包 30–38 MiB（gzip），加载 RAM 约 40–46 MB 且权重保持 INT4；覆盖 75 种语言及文字变体，另带 78 语言语种识别（约 4 MiB）、Silero VAD、标点/词级时间戳；流式实时+全上下文二次精修，SIMD 内核覆盖 ARM/x86_64/WASM，零依赖。速度与精度均为 README 作者自报、未独立复现：M5 Pro 4 线程约 155× 实时，英文 FLEURS WER 7.8、简体中文 10.0。
- 为什么现在火：模型以 TelegramMessenger 名义发布在 Hugging Face（二手报道称 12-17 上线），12-27 集中出现多篇报道，与单日 +634 吻合。查不到 Telegram 官方公告，别断言官方背书。
- 与他栈关系+动作：**收藏，tiny ML 线的现成样本**。端侧小模型+INT4+WASM 的完整工程（量化格式、SIMD 内核、流式滑窗）值得拆；短剧配音质检若要本地转写对台词，这是轻量候选。GPL 是硬门槛：自用没问题，嵌进要分发的产品须开源。

## 4. LewisOrton/tailremote — 0.5 MB 宿主、浏览器直连的远程桌面

- 仓库：https://github.com/lewisorton/tailremote ｜ C（自研 pure-C WebRTC 引擎 TailRTC）｜ AGPL-3.0
- 关键数字：18,628 star（GitHub 页，2026-12-28 抓取）；近 7 天 +5,872～+6,018（不同源）、12-27 单日约 +792～+879；最近 push 2026-12-26，v2.5.1 同日发布；仓库 2026-12-02 创建。Trendshift 与 HelloGitHub 第 129 期双源出现。
- 机制：被控端装约 0.5 MB 原生宿主，控制端用浏览器打开链接即可操作，无需客户端；经 Tailscale 或局域网点对点传输，最高 120 帧，带虚拟显示器、文件传输、远程解锁，支持 macOS/Windows/Linux。与 RustDesk/向日葵比，卖点是宿主体积和零客户端。
- 为什么现在火：12-02 建仓后三周多冲到 1.8 万 star，HelloGitHub 今日月刊收录又推了一把；具体首发传播源查不到，不编造。
- 与他栈关系+动作：**可装来试，替代 AgentDock 的一块**。你 12-26 刚说 AgentDock 问题多、在找更稳的远程方案——tailremote 只解决「看屏幕+操作」这一层，不解决 MCP/命令执行，但正好补 Tailscale+SSH 方案缺的 GUI 层。AGPL 自用无碍。门槛：三端各装宿主、走 Tailscale 组网。

## 5. wrong-nebula/sculta — 给 agent 用的无界面 3D 建模引擎

- 仓库：https://github.com/wrong-nebula/sculta ｜ Rust ｜ GPL-3.0（维护者曾提议改 MIT/Apache，未落地）
- 关键数字：约 40k star（12-27 快照；12-24 为 37,447，GitHub API 口径）；12-13→12-27 约 +8.5k/周；最近 push 2026-12-24；最新版 v0.4.7（12-14）；仓库 12-02 创建（原名 Forma，12-07 改名）。HelloGitHub 第 129 期收录，月增榜在列。
- 机制：约 1.7 MB 纯 Rust 无界面建模引擎，agent 写声明式管道语言（Sculta-Pipe）描述模型，按语义名（top_rim、sides）选边选面而非易漂移的顶点下标；支持布尔、倒角、抽壳，输出水密网格、渲染预览、导出 20 多种格式；提供 CLI、WASM 和 4 工具 MCP server（eval/inspect/tx/export）。strict 模式布尔失败直接回滚报错退出，不写半成品。性能/通过率数字全是作者自报基准，无独立复现；PR 关闭、只收 issue。
- 为什么现在火：12-02 建仓两周多到 2.5 万 star，是 12 月增长最快的仓库之一，HelloGitHub 今日再推。首发传播源查不到确切说法。
- 与他栈关系+动作：**重点收藏，AgentScape 直接对位**。它的「语义名选面+strict 回滚+inspect 验证」正是 AgentScape 的 object→geometry→capabilities→verification 思路在建模侧的现成实现，值得拆它的 MCP 工具面和验证环。GPL 决定只能借思路/当外部工具调用，不能嵌进要分发的闭源产品；版本 <1.0，接口会变。

## 6. elie222/rakazo — 自托管的 Grok Bot 替代品

- 仓库：https://github.com/elie222/rakazo ｜ TypeScript ｜ Apache-2.0
- 关键数字：约 12,702 star（12-27 18:16 UTC 快照）；近 7 天 +502、24 小时 +56（快照差口径）；最新版 v0.46.0（12-27 发布）；仓库 2026-08-13 创建，近 30 天 +3,289。Trending 延伸榜出现。
- 机制：每个 bot 有自己的任务、记忆、例行程序和一台电脑（浏览器+shell+图形桌面），模型与沙箱自选；内嵌 Pi agent 核心，外围是 API server、Graphile Worker、Postgres 和沙箱 supervisor；本地 Docker 电脑默认开启，也可接 E2B/Daytona 等远程沙箱。与 Grok Bot 托管服务比，控制权在自己手里；代价是部署和运维自己扛，项目仍在 beta。
- 为什么现在火：v0.46.0 昨日发布，版本迭代极快（12 月内多个版本）；Grok Bot 替代品赛道整体在涨，它是服务端最完整的一个。
- 与他栈关系+动作：**收藏观察，不装**。和你的 AgentDock 替代选型、ds-api-proxy 线是同一问题域（自托管 agent 运行时），它的「每 bot 一台沙箱电脑+记忆+例行程序」架构值得对照；但现在装等于再养一套重型基础设施，等 AgentDock 替代方案定版再说。

## 7. HBAI-Ltd/Toonflow-app — 开源 AI 短剧创作平台

- 仓库：https://github.com/HBAI-Ltd/Toonflow-app ｜ TypeScript（Bun/Vue 3/Electrobun）｜ MIT（v1.0.8 前老版本为 AGPL-3.0，不溯及既往；升级时重读许可证）
- 关键数字：25,407 star（GitHub 页抓取）；近 7 天约 +67/日均值（第三方榜单口径）；最近 push 2026-12-19；最新版 v2.1.0（12-18）；仓库 2026-01-29 创建。HelloGitHub 第 129 期今日收录。
- 机制：无限画布上放剧本、角色、场景和视频片段：三视图锁人、3D 白模预演搭景定机位、按镜头生成视频，支持本地部署、自选模型、MCP 与插件。软件本身免费，生成费用走自接的模型 API 或本地 ComfyUI。
- 为什么现在火：v2.1.0 12-18 发布后持续涨，HelloGitHub 今日月刊收录是最新一推。
- 与他栈关系+动作：**可装来对照短剧线**。它把你短剧流程里最痛的「资产锁定+机位预演」做成了产品功能，和你现在 p005 锚点图重锚+逐镜生成的土法流程正好对照；但它默认接 Seedance/Wan 等外部模型，你的 H3/Modal 链路要自己接。先看它的 3D 导演台和资产管理设计，再决定借不借。

## 8. oy-ai/konyok — Rust 写的 Mac 本地推理引擎（证据弱，观察项）

- 仓库：https://github.com/oy-ai/konyok ｜ Rust ｜ Apache-2.0（部分代码移植自 llama.cpp，NOTICE 须保留）
- 关键数字：251 star（GitHub 页，2026-12-28 02:39 UTC）；精确日增/周增查不到统一口径，快照显示绝大部分 star 来自 12-27 首发后约一天（145→251）；仓库 12-22 创建，仅 4 个 commit，v0.1.0 为首个公开版。Trendshift 在榜。
- 机制：面向 Apple Silicon 的本地 LLM 推理，OpenAI 兼容服务，读 GGUF/safetensors，支持 Qwen4 等模型、continuous batching、prompt cache、MTP 草稿。作者自报（未独立复现）：Qwen4-35B-A3B UD-Q4_K_XL、M5 Ultra、64 并发含 prompt 时间 1,036 tok/s vs llama.cpp 492 tok/s（约 2.1×）；单请求 172 vs 118。作者自曝短板：20 并发以上一项精度检查不达自设目标、内存比 llama.cpp 高约 20%、小 dense 模型和 Vulkan 更慢、CUDA「barely works」、M1–M4 上 llama.cpp 可能更快。
- 为什么现在火：12-27 首发 v0.1.0，主打「64 并发 2x llama.cpp」；被谁转发带火查不到。
- 与他栈关系+动作：**只收藏观察**。你没有 Apple Silicon 推理需求，Modal 上是 SGLang/Basalt 双档；它的价值仅在「continuous batching+MTP 在消费级硬件的打法」可作推理系统阅读材料。4 个 commit 的新仓，数字全是作者自报，别当选型依据。

## 扫过未选

- Thysrael/Horizon（今日 +1,579）、0x0funky/agent-sprite-forge（+770）、google-gemini/demolab（+504）、agegr/pi-web、lusor-ai/lusor、future-agi/future-agi、microsoft/agent-lightning（19,347 star、近 7 天约 +256、v1.0.4 为 12-09）：近几日已推或同日其他简报已报，不重推。
- Panniantong/Agent-Reach（约 12.7 万 star、今日约 +1,913）、opendatalab/MinerU（约 8.7 万）、google/or-tools、openai/whisper：存量大仓，不当新兴推。
- BaaRai/ARTEX（约 5.5 万 star、今日约 +1,090）：fork 占 star 约 36%（典型约 11%），比例异常且存量大，过滤刷榜嫌疑，不推。
- sergebulaev/linkedin-skills 等 skills 合集：与 Skills 每日推荐重叠。
- loxilb-io/loxilb-inference-gateway（190 star、Apache-2.0、最近提交 12-25）：KV-cache 感知路由给 vLLM/SGLang 做 L4/L7 负载均衡，机制对你双档服务有参考，但增量只有快照差（约 +99/1–2 天，非官方口径），证据弱，作观察项不入选。
- Popcornnnnnnnn/chatvault-mcp（232 star）、EthanYoQ/Pagekin（3,656 star、近 7 天约 +130）：增速或相关性未达门槛。
- EvanLi 榜单为存量大项目榜（rea、orca 等），无新进榜新兴项目；ruanyf 第 425 期工具栏（Stalwart、Dropflow、Corvus 等）与他栈弱相关，无入选。

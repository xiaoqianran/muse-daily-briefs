# GitHub 新兴项目每日推荐 · 2026-12-18

## 扫描范围（2026-12-18 10:36 北京时间起查）

- **GitHub Trending**：daily 总榜抽到 10 个，另切 Python 9 个、TypeScript 15 个、JavaScript 11 个、Rust 8 个、CUDA 9 个；weekly 总榜 15 个、weekly Python 18 个。部分榜单页抽取丢 star 增量数字，下文只引用实际读到的增量，读不到的明说「增量未查到」，不编造。
- **Trendshift**：首页每日动量榜约 25 条 + topics/ai-agent 约 25 条。抽取丢仓库名、只剩描述与数字，靠描述反查定位；其中 ACE Music、mattpocock/skills、openai/plugins 等为已报/已排除项。
- **EvanLi/Github-Ranking**：README 标注 Last Automatic Update Time 为 2026-12-17T04:07:44Z，即昨日北京时间 12:07 版，今日版尚未出（本任务 10:36 跑在其更新前）。只作存量交叉核对，未把存量老项目当新兴推（如 C 榜的 JustVugg/colibri 56,849 stars、rea 501,966 stars 均未入选）。
- **HelloGitHub**：hellogithub.com 首页文本抽取只有导航、无条目，未能确认当日有新内容，本期不提供候选。
- 候选池去重后逐仓深核 17 个（GitHub API + README + releases），入选 9 个。与同日 ComfyUI / AI 技术 / HF / vLLM-SGLang 简报已报项目无重复；昨日已推的 nexu-io/opentv、azakhary/humanoit、BitterSecurity/Decepticon、openai/plugins、Zaneris/passenger 未重推。淘汰示例：elder-plinius/T3MP3ST 最后 push 停在 2026-09-08，不满足近 30 天有提交；HiveForensics-AI/knolo-core 226 stars 却有 200 forks、923 open issues，比例异常降权；google-gemini/gemini-skills 今日 +265 stars 但属 skills 合集、与 Skills 每日推荐重叠且与你的栈关系弱，未推；hindsightai/hindsight 74,562 stars 为存量大仓加改名迁移，未按新兴推。

## 1. Leonxlnx/cinetic — 代码写电影级发布片，agent 当导演

- **链接/语言/许可**：https://github.com/Leonxlnx/cinetic · TypeScript · MIT
- **关键数字**：3,055 stars / 217 forks（GitHub API，2026-12-18 查）；**今日 +812 stars**（GitHub Trending TypeScript daily）；created 2026-09-28，pushed 2026-12-16。
- **机制**：不是扩散视频生成，而是给 coding agent 的 motion-design skill/plugin（Cinetic Studio）：agent 按 brief 写脚本、做字形/版式动画、按音乐节拍剪辑、做导出检查，交付影片**和可改的源代码**。v3 是可移植 skill 文件夹、渲染器自选，自带本地工具用 Python 3.10+ 与 FFmpeg，含 8 种合成转场、字距/基线测量、音频电平匹配与 pace review；旧版 Cinetic 2 是 React/Remotion kit，插件同时打包。差异点：对 Remotion/HyperFrames 这类「代码写视频」框架，它卖的是导演方法论+检查流程层，不是渲染引擎本身。
- **为什么现在火**：证据确凿——2026-12-16 刚发 v3.0.0 大版本并配 60 秒 1080p60 launch film，pushed 同日，今日增量 +812 与之吻合。无第三方带火证据。音乐素材为外链、各自许可证，商用需逐条核。
- **与你栈的关系+动作**：**借/试**。正对你 2026-12-16 的 LLM 代码编写视频/MV 线与 AgentScape 30 秒概念片：H3 出真人镜头、cinetic 管字幕/转场/节拍剪辑与导出质检，是现成的混合型拼图。门槛低（本地 Python+FFmpeg），建议先拿一段短剧成片的字幕包装层试跑，不要一上来替换整条流水线。

## 2. xzx34/PaperDraw — agent 画论文图与表，多稿并行人选一

- **链接/语言/许可**：https://github.com/xzx34/PaperDraw · Python · Apache-2.0
- **关键数字**：648 stars / 39 forks（GitHub API）；**2026-12-16T21:50Z 才建仓**，不到两天涨到 648，即近 7 天增量约等于总量、远超周增 200 门槛（由建仓日期+总量推得，Trending 今日增量未单独查到）；pushed 2026-12-16。Trendshift topics/ai-agent 榜首条即此仓（描述反查定位）。
- **机制**：给 Claude Code / Codex 的 harness，覆盖 LaTeX 论文的 Figure 1、实验图、实验表与附录：主对话与作者沟通、派任务、展示成图，多模型独立并行画同一张图，人选一稿后精修、校对并装回论文。需要 Python 3.10+、Chrome/Chromium 与 tectonic 或 latexmk；重计算在模型服务侧。差异点：不是单次文生图，而是「并行多稿+人工挑选+装回源文件」的完整回路。
- **为什么现在火**：新发布即爆——建仓两天 648 stars、Trendshift ai-agent 头部。README 自述示例四稿各花 4–20 分钟、合计约 20 万 output tokens 与 870 万 input tokens（作者自报，未独立核），成本不低。
- **与你栈的关系+动作**：**收藏/借思路**。你有 WJG 论文与 Word 保真编辑线，PaperDraw 的「多稿并行、人选、装回源文件」正是大纲树黄/绿映射之外的另一块拼图；但它只做 LaTeX、token 消耗大，先收藏观察，等有真实论文图需求再试，不要为试而试。

## 3. jesdga95/basalt — 只做 Blackwell 的本地推理引擎

- **链接/语言/许可**：https://github.com/jesdga95/basalt · C++ · MIT（fork 自 Strata，kernel 改编自 Infernix、ggml/llama.cpp、NInfer，README Credits 明示）
- **关键数字**：8,055 stars / 1,287 forks / 533 open issues（API）；GitHub Trending weekly 在榜，**周增具体数字未查到**；created 2026-10-06，pushed 2026-12-18 凌晨。v0.8.0（2026-12-15）资产下载：windows-x64 zip 20,186 次、linux-x64 5,863 次（API 原样），下载量是真实热度证据。
- **机制**：只做 NVIDIA Blackwell（sm_120 桌面卡、sm_121 DGX Spark/RTX Spark）的本地 LLM 引擎：装不进 VRAM 的 MoE 专家放系统 RAM、可多卡；自有 `.basalt` 模型包（NVFP4、STQ-Trellis 混合比特率 1.50–4.00 bpw 逐专家量化）；每模型配 drafter（MTP/DFlash 2/DSpark 等）推测解码；server 同时讲 OpenAI 与 Anthropic API。v0.8.0 加分片 pack（DeepSeek-V4.1 原生包 511 GB 超 HF 500 GB 单文件上限）、多模型常驻、`--kv-pool`、`--gpu-plan`。差异点：相对 llama.cpp 全平台通用，它砍到单一架构换专用 kernel+专用打包；相对下条 Magnitude 跨厂商三级流式，它是 Blackwell 单点深挖。
- **为什么现在火**：12-15 发 v0.8.0、三天 windows 包下载破 2 万，且主线是 DeepSeek-V4.1-Flash 新模型适配。性能数字为作者自测（如 Qwen4-35B-A3B decode 618.4 tok/s），无第三方复现，引用须标口径。
- **与你栈的关系+动作**：**收藏盯**。你的 RTX PRO 6000 正是 sm_120 目标卡，Modal 上 vLLM/SGLang 之外多一条本地 Blackwell 专用路线；但它只跑 LLM 不跑 H3 扩散、模型包是自有格式要重新下载，T4（sm75）完全用不上。建议等你有本地大 MoE 需求时再拿 Qwen 小包验速，现在不装。

## 4. magnitudedev/magnitude — GPU/RAM/SSD 三级流式的本地推理引擎

- **链接/语言/许可**：https://github.com/magnitudedev/magnitude · Rust · Apache-2.0
- **关键数字**：21,808 stars / 1,796 forks（API）；GitHub Trending weekly 在榜，**周增数字未查到**；created 2026-06-12，pushed 2026-12-18 凌晨，今日刚发 cli 0.3.38（仓库共 132 releases）。
- **机制**：本地推理引擎，主打超大稀疏 MoE：VRAM 放共享层+最常用专家、RAM 放次常用、NVMe SSD 放其余，逐 token 预测并预取专家 SSD→RAM→VRAM；下载模型时按本机芯片自动调优/编译 kernel，配 speculative decoding drafter；flexing KV 内存+共享 prefix cache 面向并发 agent；支持 GGUF 与 OpenAI 兼容 API。README 明说 VRAM 至少要装下 active experts，SSD 用 direct uncached reads 而非 swap。差异点：相对 llama.cpp/Ollama 的通用 kernel+整模型驻留，它做三级存储流式+逐机 kernel 调优；相对 vLLM/SGLang，它是消费级单机定位。
- **为什么现在火**：无单点事件证据，可见的是高频发版+今日 push；是否被某模型或传播带火，README/API 无证据，不编。「faster than other local engines」与基准图均链自家站点，厂商自测口径。
- **与你栈的关系+动作**：**借思路**。三级专家流式与你 T4 线的「M≈600 任意形状 GEMM」、Modal 显存分层是同一类问题（把热数据留在快层）；但它不解决 H3 视频、也不上 Modal。适合 PC2 4060 本地跑大 MoE 时与 basalt 二选一实测，现在只收藏。

## 5. mksglu/context-mode — 工具输出不进上下文，本地沙箱+FTS5 按需检索

- **链接/语言/许可**：https://github.com/mksglu/context-mode · JavaScript · **ELv2（source-available，不是标准开源许可证，API 显示 NOASSERTION）**
- **关键数字**：42,161 stars / 2,781 forks（API）；GitHub Trending weekly 在榜，**周增数字未查到**；created 2026-02-23，pushed 2026-12-17，v2.2.21 于 2026-12-16 发布（纯 fixes）。存量大项目持续迭代型，不是本周新爆点，按此口径入选。
- **机制**：给 11 个 coding agent 的本地插件（hooks+MCP server+skills，Node 24.15.0+）：工具调用在本地 sandbox 执行，完整输出存本机 SQLite 并 FTS5 索引，只把 agent 检索到的片段回上下文；Code Mode 让 agent 写短脚本处理数据、只回 print 结果。差异点：相对压缩/摘要类工具，它是「输出根本不进上下文、按需检索」；相对单 agent 插件，它跨 11 个 agent 统一。另有付费托管 Gateway，与免费插件分开卖。
- **为什么现在火**：当前时点无新事件证据；README 自述 2026-02-28 HN 前页 570+ points、年内 14 天上 Trending。「99% fewer bytes」为作者自有 bench，未独立复现。
- **与你栈的关系+动作**：**借机制、不直接装**。你的十四条每日简报与长任务最吃工具输出上下文，这套「落盘+FTS5+只回片段」正是可抄的机制；但 ELv2 条款未逐条核、且与 Muse 自身上下文管理重叠，先借设计，装之前须核许可证与数据落盘位置。

## 6. truefoundry/trueforge — 打包好的 agent harness 运行时层

- **链接/语言/许可**：https://github.com/truefoundry/trueforge · TypeScript · MIT（需 Node.js >=24）
- **关键数字**：7,237 stars / 623 forks（API）；GitHub Trending TypeScript daily 在榜且 README 带 Trendshift daily 榜 badge（两源出现），**今日增量数字未查到**；created 2026-07-23，pushed 2026-12-18 凌晨，昨日发子包 ui 0.190.0（monorepo 多包独立发版，357 releases 多为 patch，不能当大版本看）。
- **机制**：代跑 agent 执行环——模型调用、MCP 工具、skills、sandbox、审批、context 管理、session 状态——以 chat UI+HTTP API/TS SDK+可嵌入 UI SDK 暴露。模型/MCP/skills/sandbox 用 YAML catalog 预配置；skills 是 git-backed `SKILL.md` 按需加载；sandbox-as-tool（当前仅 Daytona）按需开通、密钥留 harness；human checkpoints；context engineering 含 subagents、deferred tool loading、Code Mode、大结果 offloading、compaction。local 模式单进程 SQLite 一条 `npx` 起，hosted 模式 Postgres+Redis。差异点：卖点是「harness 层打包好」而非又一个 agent 框架，对标 Claude Managed Agents 与 deepagents（同准确率更低成本为自述 benchmark，未核）。
- **为什么现在火**：两源在榜+迭代极快（今日仍 push、昨日发版）；具体引爆事件未查到。
- **与你栈的关系+动作**：**收藏对照**。正对你 2026-12-16 的 Dify 评估与网页端大模型 Agent 接入线：Dify 缺的执行内核（sandbox/审批/session 恢复）正是 trueforge 打包的东西，可作自研 harness 的对照样本；sandbox 只有 Daytona 一家是硬门槛，先读其 catalog 与审批设计，不急着部署。

## 7. MiniMax-AI/minimax-code — MiniMax 官方 agentic coding harness

- **链接/语言/许可**：https://github.com/MiniMax-AI/minimax-code · TypeScript · MIT（README 徽章口径，仓库另有 LICENSE-STATUS.md，例外条款未细读）
- **关键数字**：3,770 stars / 442 forks / 251 open issues（API）；GitHub Trending weekly 在榜，**周增数字未查到**；created 2026-06-01，pushed 2026-12-12（近一周无 push），v0.8.5 于 2026-12-07 发布。
- **机制**：MiniMax 官方开源 harness+本地 runtime（`mcode`）：终端 TUI、headless CLI、TypeScript & Python SDK、ACP server（Zed/JetBrains/Neovim 等）。核心 PTC：agent 在内嵌 QuickJS WASM worker 里写 JS 批量编排 read/grep/glob/web_fetch、本地过滤大输出、只回紧凑结构化结果，配 session store/load 与 cache-friendly 自动压缩；Bunny coordinator（Preview）做多工作线+SQLite 工作状态账本；可 BYOK 四协议接别家模型，远程 MCP OAuth+tool_search 按需披露。差异点：相对 Claude Code/Codex 等单模型 harness，主打同模型 token 效率+多表面 SDK/ACP 嵌入且可换模型。
- **为什么现在火**：可见近期事件是技术报告 arXiv:2612.13801《MiniMax Code: Harness Engineering for Agent Efficiency》挂 README 头部，加 v0.8.5；无第三方传播证据。「同 M4 checkpoint 与 Claude Code 同质而 token 少 57%」为 MiniMax 自家报告口径，非独立评测。release notes 自承 Windows 与 live-service acceptance 未跑。
- **与你栈的关系+动作**：**收藏读报告**。你重度用 MiniMax H3、又在比 M4 与 DeepSeek V4.1-Flash，这份 harness 效率报告的方法论（PTC 本地过滤+紧凑回传）可直接借到你的 agent 流水线；Windows 未验收，PC1/PC2 先别装。

## 8. jaisurya-dev-art/rigby2d — 开源 2D 骨骼动画编辑器，带 MCP

- **链接/语言/许可**：https://github.com/jaisurya-dev-art/rigby2d · JavaScript（另含 Rust 等 runtimes）· MIT OR Apache-2.0 双许可（根目录有 LICENSE-MIT 与 LICENSE-APACHE，API 只识别 Apache-2.0）
- **关键数字**：607 stars / 75 forks（API）；GitHub Trending JavaScript daily 在榜，**今日增量数字未查到**，总量小、是否达日增 50 门槛未证，按相关性入选并明示；created 2026-10-13，pushed 2026-12-17，703 commits、21 releases，public beta。最新 v0.6.2 于 2026-11-30 发布。
- **机制**：2D 骨骼动画编辑器，对标 Spine/DragonBones/Live2D：AutoRig 把分层 PSD/SVG/Aseprite 一步变可编辑 rig（骨骼、弯曲网格、IK）；加权网格、2.5D turn/warp、dopesheet+贝塞尔 graph editor、Film 工作区（4K、Whisper 本地转写做 viseme 口型、GPU 渲染 PNG/WebM alpha/MP4）、Scene 多角色合成。导出 skeleton JSON+二进制 `.skel`+图集，9 个开源 runtime（JS/Phaser/PixiJS/Rust/C++/Unity/Godot 等）。浏览器版免装+Tauri 桌面；可选 MCP server+CLI 自动化。差异点：明确「no generative AI, ever」——不生成、不上传、离线手工，MCP 只是可选自动化接口；免费开源对 Spine 付费授权是主要卖点。作者自述单人业余开发，「九 runtime 逐帧一致」为自述未核。
- **为什么现在火**：README 自述被 Trendshift Top Game Engine 等收录（未逐一核），pushed 昨日；具体引爆点未查到。
- **与你栈的关系+动作**：**试浏览器版**。AgentScape 若要 2D 角色/NPC 或短剧要口型对齐的 2D 贴纸层，这是现成管线且带 MCP 可被 agent 驱动；beta 且单人维护，先用浏览器版拿一张分层图验 AutoRig 质量，不要先投入生产资产。

## 9. storytold/pdfcraft — 纯 Rust 从零写的 PDF 阅读/编辑器

- **链接/语言/许可**：https://github.com/storytold/pdfcraft · Rust · MIT OR Apache-2.0 双许可（API 单值 Apache-2.0 不完整；ArtCraft 名称/logo 为商标不开源，fork 须移除）
- **关键数字**：23,792 stars / 8,116 forks / 4,426 open issues（API）；GitHub Trending Rust daily 在榜，**今日增量数字未查到**；created 2026-09-30，pushed 2026-12-18，9,881 commits、38 releases。建仓不到 3 个月 23.8k stars，fork 率异常高（约 34%），值得警惕刷量或批量 fork，未证。最新 v0.23.2 于 2026-12-02 发布。
- **机制**：纯 Rust 从零写（非 pdf.js 套壳），macOS/Windows/Linux/FreeBSD/Web(WASM)，无账号无遥测可离线。卖点：增量保存（普通保存只追加、原字节不动）+原子写+深 undo+CI 用 qpdf 独立校验；合并/拆分/提取时链接与命名目标重布线、表单保持交互、图层/附件保留；完整标准安全处理器（40-bit RC4 到 AES-256）；复杂脚本/竖排 CJK/彩色 emoji 渲染、坏文件隔离修复。另有 `pdfcraft-cli` 与「Built for agents」接口。「983 文件语料 0 崩溃、合并页像素一致」为 README 自报。
- **为什么现在火**：当日仍在 push、半月前新版、增速总量惊人；今日增量与引爆事件未查到。
- **与你栈的关系+动作**：**借保真机制**。增量保存+原字节不动+qpdf 独立校验，正是你 Word 保真编辑线（保留原始 XML、只改文字）的 PDF 版同构思路，值得读其保存与校验设计；fork 率异常，先不把真实文档交给它，试也只用副本。

## 一句话结论

今日最值得动手的是 cinetic（+812、v3 刚发、正对代码视频线）与 PaperDraw（两天 648 stars、多稿人选回路）；推理侧 basalt 与 magnitude 是 Blackwell 本地与三级流式两条对照路线，先收藏等本地需求；context-mode、trueforge、minimax-code 三件都是 harness 层拼图，借机制为主、注意 ELv2 与自测口径；rigby2d 与 pdfcraft 分别对 AgentScape 2D 与 Word 保真，相关性高但增量证据弱，已明示。

# GitHub 新兴项目每日推荐 · 2026-12-23

**扫描范围**：GitHub Trending 总榜日榜 + Python/Rust/TypeScript/C++ 语言日榜 + 总榜周榜（候选约 85 个，去重后约 55 个；今日增量数字 Trending 页抽取只给出少数条目，下文查不到增量的逐条明说，不编造）；Trendshift 每日动量榜（抽取约 25 条描述，仓库名多被剥离，靠描述反查确认了 ZDTaichu5.1-4B、FAST-Evolve 两条）；EvanLi/Github-Ranking（当日版未出，仓库 pushed 仍为 2026-12-22 版，本任务 10:36 早于其约 12:07 更新，只看存量结构）；HelloGitHub 网站首页（抽取无条目，未确认当日新内容）。最终入选 7 个。已排除：Leonxlnx/cinetic（今日 +1,949、周 +8,028，但 12-18 已推）、openhackai/OpenHack（今日 +1,089，12-21 已推）、NVIDIA/NOCA、google/GNM、deepseek-ai/3FS、NVIDIA/garak（均 12-20/22 已推）、fastrepl/anarlog、1jehuang/jcode、ag-ui-protocol/ag-ui、shadijhade/glint（12-21 已推）、skills 合集类（google/skills、sickn33/agentic-awesome-skills、MengTo/Skills、nextlevelbuilder/ui-ux-pro-max-skill，与 Skills 简报重叠）、存量大仓（earendil-works/pi 128,589、stablyai/orca 205,250、pbakaus/impeccable 129,776、ruvnet/RuView 109,751、colbymchenry/codegraph 80,885、THU-MAIC/OpenMAIC 48,779、can1357/oh-my-pi 41,821、trycua/cua 36,835）、QwenLM/Qwen3-TTS 与 google-research/harness2（最新提交超 30 天，僵尸再发现）、harry7557558/spirula-studio（3DGS 训练器，今日仅 +23 未达门槛，观察）、openJiuwen-ai/FAST-Evolve（Trendshift 在榜，但总 star 仅 130、增速证据不足，观察）。

## 1. NVIDIA/hyperflare-inference — 面向 SM120/SM121 的本地推理服务器，Rust 运行时零 Python
- 链接/语言/许可证：https://github.com/NVIDIA/hyperflare-inference · Rust · Apache-2.0
- 关键数字：1,078 stars、212 forks（GitHub API，2026-12-23 抓取）；今日增量 Trending 抽取未给出，明说；Trending Rust 榜在榜；v0.7.9 于 2026-12-22 发布（v0.7.8 为 12-21，连日发版），最近提交 2026-12-23，2026-10-20 建仓，小仓高频迭代。
- 机制：为 NVIDIA SM103/SM120/SM121 GPU（工作站与 DGX Spark 类紧凑系统）做的本地推理服务器，目标场景是长对话、coding agent、反复工具调用。分工很特别：构建期用 PyTorch/Transformers/FlashInfer 做模型加载、内核调优、编译 forward、捕获 CUDA graph，产出一个 runtime core；服务期由 Rust 运行时 Helios 直接跑这个 core，**不需要 Python**。和 vLLM/SGLang「Python 引擎常驻」的路线正好相反，是把编译期与服务期彻底切开。
- 为什么现在火：12-21/22 两连发 v0.7.8/v0.7.9 带起上榜；具体传播渠道未查到，明说。
- 与他栈关系+动作：**收藏重点观察**。SM120 正是 RTX PRO 6000 所在的架构代际，这条线若成熟，「编译好 core + Rust 服务」对 Modal 上长驻 agent 端点是另一种形态；但现在是 0.7.x 早期版、模型覆盖面未核实，先读 QUICKSTART 看支持哪些模型，别急着装进镜像。

## 2. Taichu-AI/ZDTaichu5.1-4B — 4B 具身多模态模型，输出可执行 Python 机器人控制代码
- 链接/语言/许可证：https://github.com/Taichu-AI/ZDTaichu5.1-4B · Python · 代码 Apache-2.0（权重随上游：Qwen3.5 Apache-2.0 + NVIDIA C-RADIOv4-H 的 NVIDIA Open Model License；数据集 CC-BY-NC-4.0 非商用）
- 关键数字：552 stars、1 fork（GitHub API）；Trendshift 动量榜在榜；12-21 第三方核查时 GitHub 仅 12 stars，两天涨到 552（周增远超 200 门槛）；2026-12-18 建仓、12-20 最近提交、12-21 正式发布。权重约 11.3GB（BF16，含独立 video 分片）。
- 机制：中科院自动化所+武汉人工智能研究院紫东太初团队。Qwen3.5-4B 语言解码器 + 动态分辨率 C-RADIOv4-H 视觉编码器，输入文本/单多视角图像/视频，输出自然语言推理、结构化计划和**可执行的 Python 机器人控制代码**（code-as-policy，不直接吐关节角）；PyRUA 执行框架两种模式：调用 VLA 技能工具，或直接驱动末端执行器。随附完整 SFT（MS-SWIFT）+ 在线 RL（verl）管线与四套仿真评测。作者自报（未独立复现）：LIBERO-PRO 带 VLA 85.00%、直控 83.10%，14 项视觉/空间基准均分 71.06 胜过自家 9B 前代 69.36；注意 RoboDojo 高分是未开源的 specialist 权重，公开权重只有 17.62% 成功率。
- 为什么现在火：12-21 发布 + 第一财经/Pandaily 报道带起，HF 同步上权重与 Space。
- 与他栈关系+动作：**收藏借思路**。他没有机器人硬件，装了也跑不了真机；价值在「计划与执行分离、动作写成可检查代码、失败后改策略」这套分解，与 AgentScape 的可验证操作同题。4B 权重本身可在 PRO 6000 上跑空间推理 VQA，想试先玩 HF Space，别下权重。

## 3. ZSeven-W/op-studio — AI 原生设计编辑器，可逐部件编辑的 3D 场景 + 内置 MCP
- 链接/语言/许可证：https://github.com/ZSeven-W/op-studio · Rust · MIT
- 关键数字：7,869 stars、679 forks（GitHub API）；今日增量抽取未给出，明说；Trending Rust 榜前五；v0.10.1 于 2026-12-22 发布（v0.10.0 为 12-20），最近提交 2026-12-22，2026-02-17 建仓（原名 OpenPencil）。
- 机制：一个编辑器三件事：矢量界面设计、交互原型、**可逐部件编辑的 3D 模型/场景**，Rust + Jian 框架，原生桌面 + WebAssembly 双形态，内置 MCP server 与 GLB 导出。区别于 Figma 类工具只做 2D、Blender 类工具 agent 难以驱动，它的卖点是 agent 经 MCP 直接改设计与 3D 部件、产物可导出 GLB 进引擎。
- 为什么现在火：v0.10 系列两连发（12-20/22）+ 改名 OP Studio 后的持续上榜；具体触发源未查到。
- 与他栈关系+动作：**可小试**。与 AgentScape 正面相关——「3D 场景逐部件可编辑 + MCP 驱动 + GLB 导出」正是他一切可交互的编辑端形态，值得装桌面版看它的部件模型与 MCP 工具面怎么设计；门槛低，MIT 可借代码，但先确认 3D 编辑深度是不是演示级。

## 4. alibaba/open-code-review — 阿里内部代码审查工具开源，确定性管线 + LLM Agent 混合架构
- 链接/语言/许可证：https://github.com/alibaba/open-code-review · Go · Apache-2.0
- 关键数字：60,042 stars、4,656 forks（GitHub API；存量大仓，非新项目，因大版本+双源在榜入选并点明）；今日增量抽取未给出，明说；Trending 总榜日榜在榜，README 带 Trendshift 徽章（两源同现）；v1.15.0 于 2026-12-22 发布（v1.14.17 为 12-21），最近提交 2026-12-22，2026-05-18 建仓。
- 机制：自称在阿里规模实战过的混合架构：确定性管线先做规则层（内置多语言规则集查 NPE、线程安全、XSS、SQL 注入），LLM Agent 再做需要上下文的判断，产出行级精确评论；兼容 OpenAI 与 Anthropic 接口。和纯 LLM 审查（如把 diff 塞给模型）差在「规则能定的不烧 token、模型只管语义层」，仓库级上下文是其 topics 主打。
- 为什么现在火：v1.15.0 发布次日上总榜；更早的传播节点未查到，明说。
- 与他栈关系+动作：**可小试**。他主开发面是 CodeBuddy on CNB、代码改完直推，审查环节目前靠自己；这个工具可接自有模型端点跑在推送前当第二双眼睛。门槛：Go 二进制、需配模型 API，先在 AgentScape 一个 PR 上试误报率，误报高就只借规则集。

## 5. chatfire-AI/huobao-drama — 一站式 AI 短剧生成平台（剧本到成片全自动）
- 链接/语言/许可证：https://github.com/chatfire-AI/huobao-drama · TypeScript · 许可证 API 显示 NOASSERTION（自定义条款，未核实商用边界）
- 关键数字：18,605 stars、3,464 forks（GitHub API，存量仓）；今日增量抽取未给出，明说；Trending TypeScript 榜在榜；最近提交 2026-12-18，2026-01-05 建仓，无 GitHub release 信息（API 限流未查到）。
- 机制：TypeScript 全栈的短剧自动化生产平台，主打「一句话生成完整短剧，从剧本到成片全自动化」，中英日韩四语 README，背后接自家 firemux API。需要打折看：这类平台的生成质量与可控性通常远不如手工锚定角色图+逐镜生成的流程，且核心能力在云端 API、开源部分可能只是壳（未深读代码，明说）。
- 为什么现在火：短剧赛道热度 + TypeScript 榜持续在榜；具体触发源未查到。
- 与他栈关系+动作：**只借流程不装**。他已有顾总/沈清晚的锚定图+逐镜流程，质量与角色一致性是手工流程的命根子，全自动平台替代不了；可看它剧本拆镜/分镜表的数据结构给自家管线参考。许可证未清、API 绑定，商用与自托管都先别押。

## 6. Jakubantalik/transitions.dev — 43+ 精制 UI 过渡动效库，附 agent skill
- 链接/语言/许可证：https://github.com/Jakubantalik/transitions.dev · HTML · 许可证 API 显示 NOASSERTION（未核实）
- 关键数字：7,511 stars、357 forks（GitHub API）；今日增量抽取未给出，明说；Trending 总榜日榜在榜；最近提交 2026-12-22，2026-04-21 建仓。
- 机制：作者 Jakub Antalik（即他关注的 Libraries.dev / Mood Recognition 作者）做的 UI motion agent：一套 43+ 手工打磨的过渡动效库，配一个能嵌进 coding agent 工作流的 skill，让 agent 生成界面时直接套用成型动效而不是现编 CSS。和纯动效片段合集差在「给 agent 用的选型+适配层」。
- 为什么现在火：作者本人在设计/前端圈的持续曝光 + 近日提交带起上榜；具体触发源未查到。
- 与他栈关系+动作：**收藏/学习线素材**。正对他前端 UI/UX 描述学习线——43 个过渡效果是现成的「名字+长相」样本，可对照他 40 效果图鉴补动效类；许可证未核实，借思路与描述词没问题，整库搬进产品前先查条款。

## 7. storytold/effectcraft — 纯 Rust 从零写的动效图形与合成工具
- 链接/语言/许可证：https://github.com/storytold/effectcraft · Rust · Apache-2.0
- 关键数字：10,103 stars、4,897 forks、1,771 open issues（GitHub API；fork/star 比异常高，热度数字打折看）；今日增量抽取未给出，明说；Trending Rust 榜在榜；nightly 版 v0.27.0 于 2026-12-22 连发两版，最近提交 2026-12-23，2026-10-01 建仓。与 12-18 推过的 storytold/pdfcraft 同一组织。
- 机制：不用现成引擎、纯 Rust 从零实现的 motion graphics + compositing 工具，定位是开源版动效合成（对标 After Effects 的图层合成与动效工作流）。细节（节点/图层模型、渲染管线、导出格式）README 本次因 API 限流未读到，明说，不替它编。
- 为什么现在火：nightly 高频发版 + Rust 榜在榜；fork 比例异常，不排除有刷量或批量 fork 活动，增速证据打折。
- 与他栈关系+动作：**收藏观察**。与他视频创作线（短剧后期、cinetic 式代码动效）同族，但成熟度与真实可用性未核实、数字有水分；先看其演示与导出能力再决定是否试装，别因 star 数投入时间。

---
归档：本期全文已写入 muse-daily-briefs 仓库 content/2026-12-23/github-emerging-daily.md 并同步推送（结果见最终报告）。

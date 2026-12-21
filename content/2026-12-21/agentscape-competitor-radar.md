# AgentScape 竞品雷达 · 2026-12-21

本期窗口 2026-12-15 至 12-21。已知参照 codepawl/crucible、Spline 2.5 本周无大版本，不重复；pascalorg/editor 已在 12-20 GitHub 新兴项目与每日十问里从语义场景图角度报过，本期不重复占条。以下四条按与 AgentScape 的直接程度排序。

## 1. Oda — 口号与 AgentScape 最撞的「agent 原生 3D 世界构建器」，但官网还只是占位页

- **①链接/发布方/日期**：官网 http://overthe.xyz ；发布者为个人开发者 Jo（X 账号 @JofcoTero，据聚合站转述），2026-12-16 20:43 UTC 在 X 发布介绍。**证据等级要说清**：我今天实开官网，页面只有标志和一句「To be announced」，无文档、无版本、无发布者署名；下面功能全部是发布者自述、未经产品实测。另纠正一处聚合站误传：有中文聚合站标题写「Three.js 推出 Oda」，没有任何证据表明这是 Three.js 官方项目，只是它基于 three.js。
- **②关键数字**：无公开数字——没有 star、版本号、用户数。发布者称免费、构建跑在用户自己的 agent 订阅上（Claude Code / Codex 等）、不另收 credits；模型选项自述含 GPT-6.3-Astra、Claude Opus 5.5。
- **③机制（发布者自述）**：走 code-native 路线——世界的代码、场景、资产全部对 agent 开放；agent 经 MCP 接入用户已有的编码 agent，用 TypeScript + three.js 写世界逻辑、建模、摆放，在无头浏览器里运行并截图，按「所有世界共享的规则」自检、修掉不通过项；3D 模型由 agent 无头脚本驱动 Blender 生成再以 GLB 导入；人可同时手动挪物、改代码，Studio 实时渲染代码变更；一键 Publish 上 Web 并进入共享 feed。
- **④与 AgentScape 逐项对照**：真实状态——声称人与 agent 共建共操作同一世界，代码即状态，但无权威状态层/事务证据；物理验证——**没有**，自检是截图 + 规则检查，未提物理模拟或交互结果验证；任意代码——是，完全开放；浏览器原生——声称 Web 发布，但构建端形态（桌面/本地）官网未证实。
- **⑤动作建议**：这是本周叙事上最直接的竞品——「humans and AI agents build, modify, and operate entire 3D worlds」几乎就是 AgentScape 的定位句。能借两个具体件：一是「自带 agent 订阅 + 一键发布进共享 feed」的分发形态（落到 Studio 导出/发布路径，属产品层小活）；二是把自检规则做成对外可命名的共享规则集。不用学它的自检深度——截图+规则正是 AgentScape 要切开的层。动作以观察为主：等官网脱离占位页再实测，现在不投入对标开发。

## 2. AuraWorld — agent 写可执行世界，再给每个世界训一个专属视频渲染 LoRA

- **①链接/发布方/日期**：GitHub https://github.com/NoizAI/AuraWorld ；论文 arXiv:2612.26709（2026-12-16 提交）；权重 https://huggingface.co/NoizAI/AuraWorld 。发布方：香港科技大学 + Noiz AI + 上海大学上海电影学院，2026-12-17 发布论文、代码与四个世界专属 LoRA，代码 MIT。
- **②关键数字**：GitHub 今日口径 286 stars、55 forks、仅 3 次提交。四个 LoRA 均为 MiniMax-H3 Ref2VA BF16 的 rank-128 适配器；首轮目标 200 对被接受的训练对 + 20 个评估 proxy；共享权重约 124 GB；每个 LoRA 用 4 张 NVIDIA H800 训练（以上为仓库/README 口径）。效果分为作者口径：三个 LLM 评估器下 Overall Score 91.18 / 92.35 / 85.39，强基线 EdenLive 为 86.48 / 87.21 / 82.17；第三方综述指出它在 Visual Quality 上并不领先、基线算力与条件未对齐——当方向性证据看，不当定论。
- **③机制**：三段自进化回路。Build：Scene Builder 从单张参考图建可执行世界（Three.js 场景程序），Planner 定交互任务，Proxy Builder 在 harness 检查下实现粗糙 proxy 视频；Review：Reviewer 与 Proposer 审查候选生成、修复生成条件，筛出被接受的 proxy–video 对；Train：在冻结的 MiniMax-H3 上训该世界专属 LoRA，下一轮从上一轮选中的适配器续训，并按失败点定向生成更难任务。Studio 模式可在浏览器里打字给动作或 WASD 录相机路径。构建需 Codex CLI + 外部图像服务，场景构建与 proxy 预览可纯 CPU，视频生成与训练要 GPU。
- **④与 AgentScape 逐项对照**：真实状态——有可执行 proxy 世界作中间层，但最终呈现是视频模型生成，状态不对用户权威、不可交互改写；物理验证——有 harness 检查与 proxy 验证，但验证的是生成条件与画面忠实度，不是物理引擎的交互结果验证；任意代码——是，agent 写世界程序（Bubblewrap 沙箱）；浏览器原生——部分，Studio 在浏览器，构建/训练是 GPU 服务端流水线。
- **⑤动作建议**：能借的是回路设计、不是渲染路线：①「失败定向下一轮」——把 Bench/验证失败按类型聚类，自动生成针对性新任务，落到 Bench 第二布局与四负例的任务生成侧，小工作量；②「接受/拒绝样本对沉淀」与你已落地的语义纠正闭环同构，可把被拒样本的拒绝理由结构化存档。不用学逐世界 LoRA 训练：4×H800/世界、124 GB 权重、H3 权重还有地域许可限制，且它把世界锁进视频呈现、与「真实状态可交互」方向相反；至多将来作皮肤层渲染选项。

## 3. unblender — 把未改动的 Blender 4.3 塞进浏览器标签页，agent 经 WebMCP 跑任意 bpy

- **①链接/发布方/日期**：GitHub https://github.com/taeold/unblender ；演示 https://unblender.unoci.dev 。个人开发者 taeold 的社区项目（明确声明与 Blender Foundation 无关），仓库创建于 2026-12-17，GPL-3.0-or-later。
- **②关键数字**：GitHub 今日口径 0 stars、0 forks、30 次提交——纯技术演示、无社区量。Blender 4.3 无头版；对外暴露 7 个 WebMCP 工具。
- **③机制**：用 unkernel 把 Linux 内核编译到 WebAssembly，在浏览器里跑未改动的 ARM64 无头 Blender（Alpine Linux 3.21），常驻一个 bpy 进程；Three.js WebGL2 做视口渲染。在 `document.modelContext` 上暴露 7 个工具：`inspect`、`search_assets`、`import_asset`、`run_bpy`、`snapshot_view`、`read_image`、`undo`，资产来自 Poly Haven 的 CC0 模型/PBR 纹理/HDRI；agent 经 agent-browser CLI 或 Chrome DevTools MCP（实验性 WebMCP）接入，可跑含几何节点、修改器、绑定、关键帧的任意 bpy Python。
- **④与 AgentScape 逐项对照**：真实状态——是，Blender 场景本身就是真实可编辑状态，agent 改的是真场景不是画面；物理验证——没有，Blender 有物理系统但项目未做任何交互结果验证；任意代码——是，`run_bpy` 即任意 Python；浏览器原生——是，全部在本地标签页运行、零安装。
- **⑤动作建议**：能借的是接入面、不是引擎：WebMCP（`document.modelContext`）是继 MCP server 之外的新入口形态，Studio 可低成本加一层 `inspect`/`snapshot`/`undo` 式工具，让浏览器内 agent 直接操作已打开的世界——小 spike 级工作量。不用学把 Blender 嵌进产品：GPL 传染、体积与性能未经验证，且它解决的是资产创作、不是世界运行时；AgentScape 的资产管线继续走 GLB 导入即可。

## 4. HappyOyster 1.5 — 阿里实时视频世界模型拉到 720p、三分钟以上

- **①链接/发布方/日期**：官网 https://www.happyoyster.cn 。阿里巴巴 ATH 官方发布，2026-12-15；官网体验 + 阿里云百炼 Open API/SDK 接入，无权重、无开源。
- **②关键数字（均为官方口径、无第三方复测）**：720p 连续生成三分钟以上、同步音画；新增实时文本指令，官方称指令到画面响应快至 1 秒；三种模式（世界探索、实时导演、角色互动）。
- **③机制**：文本提示 + 首帧图输入，输出可实时进入的视频流；移动/视角控制之外新增文本指令引导角色行动、编辑场景，动作建议随场景更新；引入「3D 增强型时空记忆」，改善镜头折返、主体重新入镜时布局与身份一致性。官方同时承认长程生成与多轮互动仍有许多待解难题，物理模拟是「继续提升」项。
- **④与 AgentScape 逐项对照**：真实状态——没有，状态活在模型隐空间与时空记忆里，不可读、不可改、不可断言；物理验证——没有，只有生成侧的物理一致性追求；任意代码——没有；浏览器原生——只是 Web 体验与 API 消费端，不是浏览器内运行的世界。
- **⑤动作建议**：架构上不用学任何东西。它值得记的是一条体验标杆线：三分钟一致性 + 1 秒指令响应，是用户对「可进入世界」的预期下限；AgentScape 对外叙事应直接切开——那边是「能看的世界」，这边是「能改、能验、能交接的世界」。无开发动作，观察其 API 定价即可。

## 本期格局

一周内三条线同时推进：code-native 世界构建（Oda、AuraWorld）把「人与 agent 共建同一世界」喊成了标配口号，语义场景图 + MCP 编辑（Pascal，上期已报）证明了编辑器形态的市场，视频世界模型（HappyOyster 1.5，继上期 Seed-World）把时长与响应继续往上推。但四条里**没有一条**做到人与 agent 共用同一权威真实状态、且交互结果经物理验证并可出示回执——Oda 的自检停在截图+规则，AuraWorld 验证的是画面忠实度，unblender 有真状态但不验证，HappyOyster 两者皆无。差异化仍站得住，但已被侵蚀的是叙事层：「agent 操作世界」不再是独有卖点，对外必须把卖点从口号换成可出示的证据——已验证交互回执与 Bench 结果。

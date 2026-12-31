# GitHub 新兴项目每日推荐 · 2026-12-31

**扫描范围**：GitHub Trending daily 榜（镜像抽取约 40 个候选，含今日增量）、Trendshift 每日动量榜（抽取丢仓库名，靠描述反查，数字口径未标注）、EvanLi/Github-Ranking（当日版未出，仍为 2026-12-30T04:07:42Z 版，存量榜只作交叉）、HelloGitHub（最新为第 129 期，2026-12-28 发布，今日无新内容）。入选 7 个。榜首的 agent-sprite-forge（+2,326/日）、Decepticon（+2,052）、agent-wechat（+1,024）、nv-uefi-unlocker（+1,170）、Moltskin-Browser（+520）、raea（+1,489）、fframes（+248）、tinydroid（+179）近 14 天内已推，不重推；mattpocock/skills、impeccable、superpowers、marketingskills 等 skills 合集与 Skills 简报重叠；VoxCPM、ragflow、MinerU、firecrawl、hermes-agent、ai-pose-gallery-zh 为存量大仓，未推。增量数字以 Trending 镜像（2026-12-31 02:37 UTC 抓取）为准，逐条注明；最近提交查不到确切日期的明说。

## 1. cursor/plugins — Cursor 官方插件规范与插件市场

- 链接/语言/许可证：https://github.com/cursor/plugins ｜ TypeScript ｜ README 称 MIT、各插件目录自带 MIT LICENSE，但仓库根目录无 LICENSE 文件，GitHub 许可证识别为空——整仓复用前按「逐插件看许可证」处理。
- 关键数字：32,614★，今日 +2,574（Trending 镜像）；Trendshift TypeScript 页亦在榜（口径未标注，约 +1.2k），两源交叉。最近提交日期本次未查到确切值。
- 机制：一个仓库同时是规范和市场：每个插件一个文件夹，`.cursor-plugin/plugin.json` 清单（仅 name 必填）+ skills/、rules/、agents、commands、hooks、mcp.json；根目录 marketplace.json 登记全部插件（12 月初约 166 个，其中约 149 个是 third_party 的 SaaS MCP 集成）。和 skills 合集的区别是它定义了「插件」这个打包单位和审核上架流程。
- 为什么现在火：今日 Trending 第一名、增量为全榜最高；具体触发事件（新插件批次/官方推广）本次未查到，不编造。
- 与他栈关系+动作：**收藏+借格式**。对 AgentScape 和自有 skills 的打包分发有参考价值：manifest 最小字段、marketplace 登记表、hooks 声明式触发，都可借。门槛：第三方插件多为远程 MCP，装等于把账号 token 交给对方服务器，只装第一方、且先读 hooks 脚本。

## 2. tiann/iDroid — 不用模拟器，在安卓 App 里原生跑未修改的 iOS

- 链接/语言/许可证：https://github.com/tiann/iDroid ｜ C++ ｜ GPL-3.0。
- 关键数字：24,104★，今日 +546（Trending 镜像）；2026-12-09 建仓，约三周涨到 2.4 万★。最近提交日期本次未查到确切值（仓库近 30 天持续更新，第三方报道称版本迭代频繁）。
- 机制：安卓和 iPhone 同为 arm64，所以不模拟 CPU，只换内核：自研 ikernel 用 Linux seccomp 拦截 iOS 的每一次系统调用，冒充 Apple 的 XNU 回答 BSD 调用、Mach IPC、IOKit；每个 iOS 进程是安卓沙箱里的真实 Linux 子进程；图形走 Metal→Vulkan 转译。仓库不含任何 Apple 代码，固件（约 11GB）首次运行时从 Apple 服务器直下。
- 为什么现在火：12 月 9 日开源后五天破万★，演示视频（iOS 27.2 在安卓上进主屏幕）持续传播，今日仍在 Trending。
- 与他栈关系+动作：**收藏看机制，不装**。和 Modal/ComfyUI 无关，但「同指令集只换系统调用层」是 Wine 路线的极端样本，对理解 AgentScape 的隔离/沙箱边界有启发。门槛硬：arm64 带 LSE 原子、6–8GB 内存、50GB 空闲，且 Apple EULA 只授权 iOS 跑在 Apple 硬件上，法律状态未定，不要当主力机方案。

## 3. jub0t/Concat — 带 MCP 的开源 CapCut 替代，Rust 原生视频编辑器

- 链接/语言/许可证：https://github.com/jub0t/Concat ｜ Rust ｜ AGPL-3.0-or-later（另有商业授权）。
- 关键数字：30,832★，今日 +308（Trending 镜像）；第三方快照称近 7 天约 +1,232；v0.2.15 于 2026-12-27 发布，最近推送 2026-12-29 前后。
- 机制：本地优先的非线性编辑器：多轨、自动字幕、语音隔离、TTS+克隆、去背景、关键帧、4K60 10-bit 导出，AI 模型下载一次后离线跑；关键差异是二进制内嵌 MCP server（`concat --mcp`）和 JSON-RPC API，agent 能建工程、剪辑、加字幕、导出，不用模拟点击 GUI。v0.2.15 新增按文稿剪辑（删字即剪片）。
- 为什么现在火：12 月 27 日 v0.2.15 发布后持续在榜，月内从约 2.7 万涨到 3.1 万★。
- 与他栈关系+动作：**可试装（短剧后期）**。H3 出片后的人工/agent 剪辑、字幕、导出可走它，MCP 接口对口他的 agent 工作流。门槛：beta、Windows/macOS 构建未签名；AGPL 只影响分发改版，自用无碍；先拿一集 p 系列素材试导出质量再决定是否进流水线。

## 4. superplanehq/superplane — 给 coding agent 用的「软件工厂」工作流引擎

- 链接/语言/许可证：https://github.com/superplanehq/superplane ｜ Go ｜ 核心引擎 Apache-2.0（仓库许可证识别为 NOASSERTION，企业版另行授权）。
- 关键数字：11,200★，今日 +167（Trending 镜像）；Trendshift 12 月 29 日榜亦出现该描述（口径未标注），两源交叉。最近更新 2026-12-23（第三方目录口径）。
- 机制：把「agent 规划→写码→CI→评审」定义成 YAML 工作流，和代码一起进 Git 评审；内置 coding agent runner，连接源码、CI、评审工具，强调可重复、可审批。区别于单个 agent harness：它管的是多步流水线的编排与留痕，不是模型本身。
- 为什么现在火：具体触发事件本次未查到；其在 Trendshift 与 Trending 双榜出现，属持续爬升而非单日爆款。
- 与他栈关系+动作：**借思路，暂不装**。他的十四条简报+归档推送本质是同类流水线，可借「工厂定义进仓、变更走 PR 评审」一点；但自托管要 Docker Compose 起一台 Linux VM，且企业功能分层未摸清，先收藏观察。

## 5. CopilotKit/OpenBot — 可自托管的 AI 同事工作台，动作先过策略网关

- 链接/语言/许可证：https://github.com/CopilotKit/OpenBot ｜ TypeScript ｜ 前端/适配器/Helm 为 MIT，但后端为预构建镜像、CopilotKit Intelligence（记忆/学习）单独授权——不是 100% 源码自建的开源栈。
- 关键数字：17,171★，今日 +190（Trending 镜像）；最近推送 2026-12-30；v1.4.3 于 2026-12-28 发布（第三方口径）。
- 机制：AG-UI 协议作者 CopilotKit 的参考实现：任意模型/任意 AG-UI agent 接入同一工作台，每个 Bot 有隔离的「电脑」（浏览器/文件/shell），所有浏览器点击、文件编辑、shell、MCP 调用先经 fail-closed 策略网关（Cedar/CEL 规则，deny 优先）并写审计日志，再转发执行。
- 为什么现在火：12 月下旬连续发版（v1.2.x→v1.4.3），今日进入 Trending 尾部；具体传播源本次未查到。
- 与他栈关系+动作：**借架构，慎装**。对 AgentScape「AI 操作正确且可证明」最有借鉴的是策略网关+审计先行这一层；但生产部署要 K8s+PostgreSQL+付费 Intelligence 授权，个人场景过重。动作：收藏，只读其 policy/audit 设计，不部署。

## 6. l0ng-ai/openidea — Rust 核心的开源 IDE，并行跑 coding agent

- 链接/语言/许可证：https://github.com/l0ng-ai/openidea ｜ TypeScript 为主（约 58%）+ Rust（约 40%）｜ Apache-2.0。
- 关键数字：18,148★，今日 +270（Trending 镜像）；最近推送 2026-12-30，v0.1.64 约 12 月 30 日发布；第三方快照称近 4 天 +705★。
- 机制：复刻 IntelliJ IDEA 的键位、工具窗口、全局搜索习惯，但核心原生 Rust：编辑器、代码智能、调试器、Git、终端、数据库与 HTTP 客户端覆盖 60+ 语言；工作区可并行跑多个 coding agent；插件以沙箱化 WebAssembly 组件运行（API 仍是 preview）。与 VS Code 系的区别是 IDEA 式工作流+原生性能路线。
- 为什么现在火：12 月下旬密集发版（90 天内 5 个 release），今日 Trending 在榜；具体触发事件本次未查到。
- 与他栈关系+动作：**收藏观察**。他主力在 CodeBuddy/CNB，换 IDE 成本高；价值在看「并行 agent 工作区+WASM 插件沙箱」的产品形态。门槛：插件 API 未稳定、与 JetBrains 无关联（商标/兼容性自担），不建议现在迁移。

## 7. KnifeLemon/Filee — 离线拖拽文件转换，319 种格式不用装 Office

- 链接/语言/许可证：https://github.com/KnifeLemon/Filee ｜ C#（.NET 10 + Avalonia）｜ MIT（捆绑组件保留各自许可证）。
- 关键数字：41,220★，今日 +331（Trending 镜像）；最近更新 2026-12-29（第三方快照口径）；2026-09-29 建仓，三个月涨到 4.1 万★。
- 机制：按住热键拖文件，光标处弹出环形格式菜单，松手即转、结果落在原文件旁；图片/PDF/Word/Excel/PPT/电子书/压缩包/3D 模型等 319 种格式全离线、无上传、不依赖 Office/LibreOffice；另有 `filee convert` 命令行同引擎。区别于在线转换站和格式工厂类工具：交互在光标处完成，且可脚本化。
- 为什么现在火：近期从 Windows 扩展到 macOS/Linux（构建未公证），今日 Trending 在榜。
- 与他栈关系+动作：**可装（工具箱补充）**。对 Word 保真编辑线是旁路工具：批量格式互转、HEIC/文档预处理可先过它，CLI 形式也能进脚本。门槛：转换保真度未测，重要文档不要用它做唯一副本；先在 PC2 试装验证中文文档转换质量。

---

**今日结论**：榜单被已推项目和存量大仓占满，真正的新面孔集中在 agent 基础设施（插件规范、工作流引擎、策略网关）和本地创作工具（Concat、Filee）。最值得动手的是 Concat 试剪一集短剧素材、Filee 在 PC2 试装；cursor/plugins 与 OpenBot 只借格式与架构，不部署。以上均为未获批准的候选，不自动安装。

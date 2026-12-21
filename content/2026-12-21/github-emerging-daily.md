# GitHub 新兴项目每日推荐 · 2026-12-21

**扫描范围**：GitHub Trending 总榜日榜 + Python/Rust/TypeScript 语言日榜（候选约 40 个，去重后约 25 个）；Trendshift 每日动量榜（抽取到约 20 条描述，仓库名多被剥离，只作交叉印证）；EvanLi/Github-Ranking（当日版未出，仍为 2026-12-20T04:07Z 版，本任务 10:36 早于其约 12:07 更新，只看存量结构）；HelloGitHub 网站首页（抽取仍无条目，未确认当日新内容）。周一辅助源：HelloGitHub 月刊最新仍第 128 期（2026-11-27）、ruanyf/weekly 最新第 424 期工具栏目扫过，无达标 AI/新兴科技项目入选。最终入选 7 个。已排除：Leonxlnx/cinetic（今日 +1,369 但 12-18 已推）、google/GNM 与 antirez/ds4（12-20 已推）、google-research/harness2（+357/日但最新代码提交为 2026-11-01，超 30 天门槛，属被转发带火的再发现）、HiveForensics-AI/knolo-core（比例异常）、skills 合集类、debpalash/VoiceStudio（131,633 存量大仓）、PrimeIntellect-ai/prime-agent（+44/日未达门槛）。

## 1. openhackai/OpenHack — 本地 AI 安全扫描 + 沙箱渗透
- 链接/语言/许可证：https://github.com/openhackai/OpenHack · TypeScript · AGPL-3.0
- 关键数字：3,051 stars（仓库页，2026-12-21 抓取）；今日 +511（GitHub Trending 总榜/TypeScript 榜）；v2.1.1 为当前安装版，近两日发布；172 commits，2026-05-23 建仓。
- 机制：两条线——源码扫描先建代码地图、分派聚焦审查、再由独立环节挑战每个候选发现并判定证据，确认项附可自跑的 PoC；Web 渗透在 Docker 沙箱里从外部打运行中的应用，每个发现由另一个 agent 复现并写 PoC。历史、发现、配置全留本地工作区，可复用 Codex/Claude Code 登录或任意 OpenAI 兼容端点（含本地 vLLM/Ollama），扫描有花费上限（默认 $50）。
- 为什么现在火：v2.1.1 发布（macOS 签名公证 + Linux 独立包，Windows 因签名未就绪暂缓）后连续数日日增 500+，12-18 单日曾 +1,201。
- 与他栈关系+动作：**收藏/可小试**。AgentScape 部署后、Modal 网关上线前，拿它扫自己授权的站点比手写检查清单强；门槛是渗透需 Docker、且源码片段会发给所选模型提供方，私有仓先想清楚再接云端模型。AGPL 注意勿并入闭源分发。

## 2. fastrepl/anarlog — 本地优先 AI 会议笔记（Granola 开源替代）
- 链接/语言/许可证：https://github.com/fastrepl/anarlog · Rust（GPUI 原生 UI）· MIT（enterprise 目录另有商业许可）
- 关键数字：11,855 stars（仓库页）；今日约 +533（Trending 快照），此前 12-19 +598、12-20 +532，连续三日 500+；10,816 commits，2024-12-09 建仓，desktop_v2.0.20 于 2026-12-18 发布。
- 机制：不派 bot 入会，直接抓本机音频；转写可选本机 Whisper（批处理）或自选提供方，笔记与转写存本地 SQLite、可导出 Markdown，摘要走 BYOK 或本地 OpenAI 兼容服务。2.0 用 GPUI 原生 UI 替换 Tauri/WebView，官方数据冷启动 4,404.8ms→248.7ms、空闲内存 985.1MiB→52.2MiB（macOS 自测）。自带 CLI+MCP，可让 agent 直接检索本地会议库。
- 为什么现在火：2.0 GPUI 重构版发布带起连续三日爆发；此前 12-19 本简报曾因 +24 排除，如今增速证据确凿故入选。
- 与他栈关系+动作：**可装小试（Windows 版仍 beta）**。对他主要是「本地 SQLite + MCP 给 agent 读」的形态参考，可借鉴到 daily-assets/素材映射的本地索引设计；会议场景本身非刚需，不必为装而装。

## 3. NVIDIA/physicsnemo — Physics-AI / SciML 框架
- 链接/语言/许可证：https://github.com/NVIDIA/physicsnemo · Python（PyTorch）· Apache-2.0
- 关键数字：4,334 stars（仓库页）；今日 +326（Trending Python 榜快照），近一周约 +619；最近提交 2026-12-19，最新 release v2.3.0（2026-11-21），2023-01-26 建仓（老仓新热，非新项目）。
- 机制：用神经网络代理替代慢速物理仿真：FNO/Transolver/GeoTransolver/MeshGraphNet 等按数据表示（规则网格/点云/网格图）选模型族，配气动、天气（StormCast）、碰撞、数据中心气流等端到端 recipe；`ShardTensor` 域并行把单个高分辨率样本切到多 GPU，区别于只切 batch 的 DDP/FSDP2。`pip install "nvidia-physicsnemo[cu13]"` 有 CUDA 13 变体。
- 为什么现在火：v2.3.0（11-21）后近一周突然被 Trending 带起，日增从约 38 跳到 300+；具体触发源未查到，明说。
- 与他栈关系+动作：**收藏借思路**。与 Modal/H3 无直接关系，但「单样本切分到多卡」的域并行与 tiny ML 学习线（神经算子 FNO）值得看；真要跑 recipe 需自备仿真数据，现阶段不装。

## 4. kalil0321/reverse-api-engineer — 把网站逆向成类型化 API 客户端
- 链接/语言/许可证：https://github.com/kalil0321/reverse-api-engineer · Python · MIT
- 关键数字：6,462 stars（仓库页）；2026-12-20 Python 榜 +256/日，近 8 日约 +681；最近提交 2026-12-19/20，647 commits，2025-12-23 建仓。
- 机制：浏览器（手动、Playwright MCP、Chrome DevTools MCP 或 agent-browser）访问目标站并抓网络流量为 HAR，模型读流量后生成 Python/TS/Go 等 10 种语言的类型化客户端 + 示例；可装成 skill 让 Claude Code/Codex/Cursor 直接驱动。注意 chrome-mcp 模式不存 HAR、无法事后重生成；生成代码需人工审。
- 为什么现在火：近一周从约 1.9k（12-17 记录）冲到 6.4k，桌面预览与 agent 模式传播所致，具体首发渠道未查到。
- 与他栈关系+动作：**可小试**。他常要摸清站点真实接口（提示词源、素材站、模型目录），这比手翻 DevTools 快；门槛是强反爬站会拦、且只应对有权访问的站点使用，生成客户端先审再跑。

## 5. 1jehuang/jcode — Rust 高性能多 agent 编码 harness
- 链接/语言/许可证：https://github.com/1jehuang/jcode · Rust · MIT
- 关键数字：23,110 stars（仓库页）；今日 +180（Trending Rust 榜），本周日均约 208；最近推送 2026-12-20，v1.11.8 于 2026-12-19 发布；13,982 commits，2026-01-05 建仓。
- 机制：多会话共享一个后台进程，官方 2026-12-20 脚本化测试 10 个 headless 会话共 62.02MiB、每增一会话中位 0.67MiB；同仓多 agent 由服务端自动协调（文件被改时通知读过它的 agent、agent 间可 DM/广播、可自组 swarm）。支持 Claude/Codex OAuth 与多提供方，自带 self-dev 模式改自身源码并热重载。
- 为什么现在火：v1.11.8 发布 + 内存 benchmark 传播，周增速约为此前 26/日的 8 倍。
- 与他栈关系+动作：**收藏观察**。他已有 CodeBuddy/CNB + Muse 多线并行，jcode 的「共享进程 + 文件变更通知」是多 agent 协作的好参照；真切换编码工具成本高，先不装，等有并行会话内存痛点再试。

## 6. ag-ui-protocol/ag-ui — Agent 到前端的事件协议（1.0 冻结）
- 链接/语言/许可证：https://github.com/ag-ui-protocol/ag-ui · TypeScript（另有 Python/.NET SDK）· MIT
- 关键数字：23,406 stars（仓库页）；今日 +91（Trending 总榜快照，另一快照 +57，口径为抓取时刻差异），近 7 日约 +272；最近提交 2026-12-19，最新 release/2026-12-18；2025-05-07 建仓（存量协议仓，因 1.0 里程碑入选并点明）。
- 机制：MCP 管 agent↔工具、A2A 管 agent↔agent，AG-UI 管 agent↔用户界面：一次 RunAgentInput 进、类型化事件流出（文本、工具调用、共享状态 JSON Patch、human-in-the-loop interrupt、子 agent），传输无关（SSE/WebSocket/Protobuf）。1.0 规范冻结并以 JSON Schema 生成 TS/Python/.NET SDK，0.x 与 1.0 双向兼容。README 称 Google/Microsoft/Amazon/Oracle 已采用（官方自述，未独立核实）。
- 为什么现在火：1.0 冻结后各框架持续加适配器，属慢热协议的里程碑热度，非单日爆发。
- 与他栈关系+动作：**借设计**。AgentScape「人类与 AI 同一交互状态」正需要 agent 事件到前端的标准化通道，AG-UI 的事件分族与 interrupt/resume 语义可直接对照自家 SDK；不必整体引入，先读 spec 事件表。

## 7. shadijhade/glint — Rust/GPUI Windows 原生文件管理器
- 链接/语言/许可证：https://github.com/shadijhade/glint · Rust（GPUI）· MIT
- 关键数字：412 stars（仓库页）；2026-12-20 Rust 榜 +73/日，Trendshift 同日亦在榜；最近提交 2026-12-21，0.25.0 于 2026-12-19 发布；2,648 commits，2025-11-22 建仓。
- 机制：读 NTFS 主文件表（MFT）建索引实现 Everything 式全盘即时搜索（官方数据 300 万文件名中查 kernel32.dll 7.7ms），文件夹大小直接进列表、磁盘占用 treemap、ripgrep 内容搜索同框、压缩包当文件夹开、标签/注释写进文件本身随移动保留。无 WebView2、原生窗口；安装包未代码签名（SmartScreen 警告），商店版签名但不能注册资源管理器集成。
- 为什么现在火：0.25.0 发布 + GPUI 原生应用浪潮（与 anarlog 同源趋势），小仓快速迭代（36 个 release）。
- 与他栈关系+动作：**可装小试（PC1/PC2）**。他两台 Windows 机器素材与仓库多，文件夹大小+全盘内容搜索正对 daily-assets 本地缓存清理痛点；门槛是未签名安装包，介意就走 Microsoft Store 版并接受集成受限。

---
归档：本期全文已写入 muse-daily-briefs 仓库 content/2026-12-21/github-emerging-daily.md 并同步推送（结果见最终报告）。

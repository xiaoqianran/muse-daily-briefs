# GitHub 新兴项目每日推荐 · 2027-01-02

扫描范围：GitHub Trending 每日总榜 15 个 + Python 15 个 + TypeScript 18 个 + Rust 16 个（去重后约 50 个候选）；Trendshift 每日动量榜约 25 条（抽取丢仓库名，靠描述反查，数字口径未标注，只作交叉证据）；EvanLi/Github-Ranking 当日版未出（仍 2027-01-01T04:07:35Z 版，本任务 10:36 早于其约 12:07 更新）；HelloGitHub 首页抽取无条目，未确认当日新内容。入选 6 个。增量数字：Trending 抽取不给今日增量，逐条用带日期的第三方快照对照并注明来源，不编造。

## 1. NVIDIA/SkillEvaluator — 给 agent skill 做三层质检的官方工具

- 仓库：https://github.com/NVIDIA/SkillEvaluator ，Python，Apache-2.0。
- 数字：5,938★（GitHub API，2027-01-02 抓取），近 7 天 +473、1 月 1 日 +153/日（第三方趋势快照）；最近 push 2027-01-02（API）；2026-06-24 建仓，最新 release v1.5.0（2026-12-16）。
- 机制：三层分开查。Tier 1 无密钥静态检查：500+ 条规则查格式、版本、PII、许可证、脚本 lint，外加 SkillSpector/Gitleaks/Bandit 安全扫描，100 分制、默认 70 分过线；`harness-check` 查 Claude Code/Codex/OpenCode 等到底会不会加载这个 skill、描述会不会被截断。Tier 2 查 skill 之间语义重叠。Tier 3 在 Docker 里真跑 agent，有 skill 和没 skill 各跑一遍比结果。`skillevaluator ci init` 直接开 PR 把检查接进 GitHub/GitLab CI。它是 NVIDIA Verified Skills 流水线的后端。
- 为什么现在火：1 月 1 日同时上 Trending 总榜和 Trendshift，NVIDIA 官方下场给 skill 生态做质检，多家 1 月 1 日简报转发。注意状态是 Experimental、无 SLA。
- 与他栈关系+动作：**装（只装 Tier 1）**。你手里 skill 越来越多，装之前先过一遍静态检查和 harness-check，正好补「skill.sh 有污染、读 SKILL.md 再装」的人工流程。门槛：Python 3.12–3.14，`pip install skillevaluator`；Tier 2/3 要 LLM key + Docker，先不用。70 分线是 NVIDIA 自家标准，别当行业标准。

## 2. alphaXiv/OpenResearch — 把 coding agent 变成研究 agent 的本地工作台

- 仓库：https://github.com/alphaXiv/OpenResearch ，Rust，MIT。
- 数字：9,941★（仓库页，2027-01-02），近 7 天 +755、约 +123/日（第三方快照，截至 1 月 1 日）；最近 push 2027-01-01（第三方快照）；2026-06-07 建仓，v0.3.0（2026-12-22），155 个 release。
- 机制：本地优先的 harness + 桌面工作台，不自带模型，驱动你已有的 Claude Code/Codex/OpenCode/Grok Build/Antigravity。接 alphaXiv/bioRxiv/PubMed 查文献定假设；实验可跑本地、SSH、Slurm、Kubernetes、Modal、Ray、HF Jobs；每次实验的日志、代码、产物记进本地 SQL 库，agent 能看历史结果决定下一步。代码和 trace 不上传（官方 release 有可关的匿名统计）。
- 为什么现在火：v0.3.0 在 12 月 22 日发，之后一周涨 755 星，README 挂着 Trending 日榜第 1 徽章；具体被谁带火查不到确切源头。
- 与他栈关系+动作：**收藏，值得试一次**。它原生支持 Modal 跑实验，正对你「论文精读 + Modal 实跑」的线：让 agent 先查文献、再在 Modal 上跑小实验、结果留档。门槛：桌面 app 或 `curl -LsSf https://openresearch.sh/install.sh | sh` 装 CLI（Windows 是 beta，要 Git for Windows）；托管算力要注册账号，本地跑不用。先拿一个小课题试，别一上来接大项目。

## 3. kajisho5/ffmpeg-skill — 一句指令剪完视频，剪完自己验文件

- 仓库：https://github.com/kajisho5/ffmpeg-skill ，Rust，MIT（README 徽章标 MIT，GitHub API 许可证字段为 Other/NOASSERTION，商用分发前自己核一遍）。
- 数字：20,120★（仓库页，2027-01-02），近 7 天 +1,319（第三方快照，截至 1 月 1 日 20,038★）；最近 release 2026-12-31，v5.6.0 在 12 月 29 日发；2026-09-03 建仓，1,480 commits，393 个 release，迭代极快。
- 机制：不是让 agent 现写 FFmpeg 命令，而是把剪辑做成固定程序：`edit` 一次调用完成裁切、竖屏、字幕、去停顿/嗯啊、响度归一，只编码一次；`make short` 把长谈话切成短片；`review` 在浏览器里人工改。关键是写完文件会重新打开实测分辨率、时长、响度、人脸是否在框内，给前后对照图。5.6 把作者原来 19 个独立视频 skill 合并进一个程序。也有 MCP 模式（4 个工具）。本地跑，无账号无 API key；字幕/去嗯啊要下 250MB Whisper small。
- 为什么现在火：5.0（12 月 25 日）从 Python 脚本重写成 Rust 单程序，5.6（12 月 29 日）合并 19 个 skill，一周涨 1,319 星。作者自测 24 个剪辑请求 72/72 全对、token 比裸 FFmpeg 少约 70%——作者口径，未独立验证。
- 与他栈关系+动作：**装**。短剧和视频创作的后处理（竖屏、字幕、响度、去停顿）正好是它干的，且「剪完实测文件」和你「可验证」的标准同路。门槛：Node 18+ 跑 `npx ffmpeg-skill setup`，FFmpeg 6.1+；版本变得快，正式用要锁版本。注意它剪的是已有素材，不生成画面，和 H3 是前后段关系。

## 4. t8y2/motty — SSH/SFTP/远程桌面/AI/MCP 一个原生窗口

- 仓库：https://github.com/t8y2/motty ，Go，Apache-2.0。
- 数字：6,967★（GitHub API，2027-01-02），第三方快照记 +271/日（6,551★ 时）；最近 push 2027-01-01（API），v0.5.24 在 1 月 1 日发；2026-10-22 建仓。Trending 总榜第 4。
- 机制：原生桌面 SSH 客户端，基于 Viva 框架直接走 Metal/Direct3D/Vulkan 绘制，无 Electron、无 webview。终端、SFTP、端口转发、VNC/RDP、AI 助手同窗；AI 分 Ask/Agent 两档，终端输出先脱敏、命令过审批门；可选 MCP server（默认关、只听 loopback、bearer token）让外部 agent 操作已授权的终端。还有 Docker 浏览器版。无分析埋点，更新检查默认关。
- 为什么现在火：v0.5.24 在 1 月 1 日发 22 个平台包，冲上 Trending 总榜第 4；更早的传播源头查不到。
- 与他栈关系+动作：**收藏/试装**。你 AgentDock 替代方案正考虑 Tailscale+OpenSSH+ssh-mcp，motty 是现成的「SSH + MCP 给 agent 用」客户端形态，可作对照或直接当 PC1/PC2 的人工入口。门槛：Windows 8+（本地终端要 Win10 1809+），scoop 可装；707 个 open issue 说明还很早期，MCP 别开到公网，审批门不是沙箱。

## 5. genspark-ai/genoffice — 开源 AI Office 套件，agent 能直接改真 .docx

- 仓库：https://github.com/genspark-ai/genoffice ，TypeScript，Apache-2.0（`ee/` 企业目录除外）。
- 数字：16,453★（GitHub API，2027-01-02），近 7 天 +467（第三方快照，1 月 2 日 00:16 UTC 观测）、另一快照记 +103/日、+665/周（截至 1 月 1 日），口径不一但都过门槛；最近 push 2027-01-02（API）；2026-07-31 建仓。
- 机制：六个 Electron 编辑器（Docs/Sheets/Slides/PDF/Markdown/HTML）共享一层引擎，开存原生 .docx/.xlsx/.pptx，不是导出转换。AI agent 在编辑器内做块级修改、给快照和 diff 让你审；另有 `genoffice` CLI 和 agent skill，Claude Code/Codex/Cursor 可不开窗口直接建改 Office 文件。自带 key（BYOK）或登 Genspark 账号；编辑本地完成，AI 功能要联网。
- 为什么现在火：持续在 TypeScript Trending 上，近 30 天约 +3.2k 星（第三方快照）；没有查到单点事件，属稳定爬坡。
- 与他栈关系+动作：**借思路+试 CLI**。你的 Word 保真编辑线要的是「片段级、保原 XML、改动可审」，genoffice 的块级 diff 审阅形态值得看；但它整套是编辑器产品，黄绿标注那层映射它也没有，别指望直接替代。门槛：装桌面版或 `npx skills add genspark-ai/genoffice`；先拿一份副本 docx 试 CLI 改字，看它动不动原格式。

## 6. flyhero/antumi — 多 agent 工作台，额度用完自动换号续跑

- 仓库：https://github.com/flyhero/antumi ，TypeScript，AGPL-3.0。
- 数字：1,717★（仓库页，2027-01-02），近 7 天 +268（第三方快照，截至 12 月 30 日 1,662★，其中单日 +57）；最近 release 在 1 月 2 日（第三方快照）；2026-09-25 建仓，4,372 commits，132 个 release。
- 机制：本地桌面工作台，并排跑 Claude Code、Codex 等 22+ 个 coding agent，用你已登录的账号，不另开账号。每个 agent 在自己分支/worktree 干活，你在一个界面审 diff；角色可存指令/记忆/权限，`@Reviewer` 式派活；额度用完自动切可用账号或把对话转给另一个 agent；手机端可批命令、发任务。数据默认存本机。
- 为什么现在火：作者在 linux.do/V2EX/掘金持续发帖带量（第三方复盘），12 月下旬一周 +268 星；热度含自推广成分，打折看。
- 与他栈关系+动作：**收藏**。你多 agent 并行是常态，它的「额度看得见、用完不断档、手机审批」对你有实际用处；但 AGPL-3.0、单人项目、和 orca 等六位数星的同类比规模小得多。门槛：Windows 有 x64 安装包，agent 也可跑 WSL；先小范围试，别把主力账号全绑上去。

## 扫过未选

- physicsdolphin/nv-uefi-unlocker、mattpocock/skills、cursor/plugins、l0ng-ai/openidea、shinyobjectz/raea、agent-sprite-forge、Moltskin-Browser、hatchet：近 30 天已推或与 Skills 简报重叠，不重推。
- AlexsJones/llmfit（42,504★ 存量，第三方记 +37/日，未达日增 50 门槛）、HarnessRouter/harnessrouter（近 7 天 +111，未达周增 200）、zhayujie/CowAgent（48,677★，2022 年老仓改名存量）、firecrawl/shannon/MiniCPM-o/MinerU/VoxCPM/headroom 等存量大仓：不推。
- paper-design/shaders（4,382★，WebGL shader 库，AgentScape 相关，但增量查不到确切数、最近 push 2026-12-18）：证据不足，观察。
- Trendshift 榜首的 Rust 代理工具（描述反查为 zzzgydi/verge 一类）与 SkyCUA（昨日 HF 简报已报）：与栈弱相关/已报，不推。

# GitHub 新兴项目每日推荐 · 2026-12-30

扫描范围：GitHub Trending daily 总榜抽取 11 项 + Python 15 项 + TypeScript 17 项 + Rust 10 项；Trendshift 每日动量榜约 25 项（抽取丢仓库名，靠描述反查，榜上数字口径未标注，下文只称「Trendshift 动量数」，不冒充 star 增量）；EvanLi/Github-Ranking 当日版未出（仍为 2026-12-29T04:07:47Z 版，本任务 10:36 早于其约 12:07 更新）；HelloGitHub 首页抽取无条目，未确认当日新内容。候选去重后入选 6 个。Trending 抽取未给出今日新增 star 的逐条标注，未查到增量的明说，不编造。

## 1. shinyobjectz/raea — 让 AI 写 React/TS，本地 GPU 渲染视频/3D/游戏
- 链接/语言/许可证：https://github.com/shinyobjectz/raea · TypeScript（引擎 Rust + Bevy）· Functional Source License 1.1（FSL-1.1-ALv2，非竞品可用，每版两年后转 Apache-2.0；GitHub 许可证识别为 NOASSERTION）
- 关键数字：7,953 stars / 604 forks（GitHub API，2026-12-30）；Trendshift 动量数 181，且在 Trending 总榜与 TypeScript 榜双现；最近 push 2026-12-30T01:52Z；2026-10-18 建仓，47 个 release。第三方 12-29 记录 7,124 stars，与今日 API 数对照约 +829/日（第三方快照口径，仅供参考）。
- 机制：AI 写 React/TypeScript 构图代码，Rust+Bevy 引擎在本机 GPU 渲染成视频、动态图形、3D 场景（glTF、高斯泼溅）或可玩游戏，不走浏览器逐帧截图；带 agent skills 与 Claude Code 插件，agent 可自己渲染、逐帧检查、改。README 自承 app 不稳定，尤其 Linux/Windows。
- 为什么现在火：12-29 起多家站点跟进报道、登上 Trending；确切引爆点未查到，明说。
- 与你栈的关系+动作：**装（试）**。短剧/视频线可拿它做片头、字幕动效、数据动画的程序化渲染，替代 Remotion 式浏览器截图；AgentScape 可借鉴「agent 写代码→GPU 渲染→逐帧自检」闭环。门槛：Windows 版最不成熟、需 DX12/Vulkan 驱动；FSL 禁止做竞品，内部用没问题。

## 2. yungSNAT/reformed-agent — Hermes Agent 的 Rust 单二进制移植
- 链接/语言/许可证：https://github.com/yungSNAT/reformed-agent · Rust · MIT
- 关键数字：2,047 stars / 226 forks（GitHub API，2026-12-30）；Trendshift 动量数 355（今日榜首档）；最近 push 2026-12-30T02:30Z；2026-11-09 建仓。第三方记录 12-10 为 529 stars，对照今日约 +1,518/20 天。
- 机制：把 NousResearch/hermes-agent 移植成 Rust 二进制，无需 Python/Node 运行时；作者自测冷启动 35.5ms、安装体积约 43–60MB（上游约 902MB、881ms，均为作者单机自测，无第三方复现）。带上游同步审查队列与 parity 门禁，`reformed migrate` 可迁移 Hermes 的配置/记忆/skills/定时任务，也能导入 Claude Code/Codex/OpenClaw 设置；明确缺项：无 Modal/Daytona 远程后端、聊天平台 17 个（上游 26）。
- 为什么现在火：接手了 7 月停更的 Rust 移植前身后持续发版（v0.25.x），12 月起在 awesome 列表与 Trendshift 持续上榜；下载量被第三方指出仅约 90 次，热度与真实使用之间有落差，打折看。
- 与你栈的关系+动作：**收藏/借**。你已有 Muse 主线，不必换 agent；价值在「单二进制分发 + parity 门禁 + 迁移工具」这套做法，对 tools 打包（冻结运行时+增量更新）是现成参照。门槛：单人维护、上游同步负担重。

## 3. physicsdolphin/nv-uefi-unlocker — UEFI 预驱动解锁 GeForce 张量性能限制
- 链接/语言/许可证：https://github.com/physicsdolphin/nv-uefi-unlocker · Rust · GPL-2.0
- 关键数字：4,552 stars / 381 forks（GitHub API，2026-12-30）；Trendshift 动量数 132，且在 Trending Rust 榜；最近 push 2026-12-30T00:45Z；2026-10-26 建仓，11-03 第三方记录 1,630 stars。
- 机制：在 UEFI DXE 阶段、NVIDIA 驱动加载前，从 U 盘启动执行 SEC2 scrubber → FWSEC/WPR2 → 签名 Booter → falcgen payload 写入并回读验证，解除 GTX 16 / RTX 20/30/40 的张量半速限制；不刷 VBIOS，断电恢复。项目自报 FP16/BF16/TF32 吞吐最高约 2.6×、图像/视频生成 +14–75%（逐卡社区数据，非独立验证）；RTX 50 不支持。需关 Secure Boot 或自签名，反作弊场景冲突。
- 为什么现在火：12-29 发 v2.3.0-rc6 预发布（AD102 六写 payload，宣称恢复被屏蔽 CUDA 核心），硬件媒体跟进报道。
- 与你栈的关系+动作：**收藏（慎用）**。PC2 是 4060，正属支持范围，本地 ComfyUI/H3 预览理论上受益；但这是固件级写入，有静默数据损坏与保修风险，且你的重活在 Modal 云端。动作：先收藏，等稳定版与更多 40 系实测，不在主力机上首试。

## 4. BytePioneer-AI/codex-host — 跨 harness 多 agent 群聊与跨机器委派
- 链接/语言/许可证：https://github.com/BytePioneer-AI/codex-host · TypeScript · LGPL-3.0
- 关键数字：4,658 stars / 499 forks（GitHub API，2026-12-30）；Trending TypeScript 榜在榜，今日增量抽取未给出，明说；最近 push 2026-12-30T02:34Z；2026-07-24 建仓，9,777 commits、139 个 release。
- 机制：把 Codex、Claude Code、Antigravity、Grok、Pi 等 20+ 编码 agent 接进同一界面：`#` 并行委派子任务并自动回汇报、多 agent 群聊共享记忆与 @mention 接力、跨 harness 无损交接上下文；Mac/Linux/Windows 一键组网，异机 agent 直接互委派，手机可审批。复用本机已登录的官方 CLI 与订阅，不转售 token；Tauri 独立桌面端，也可非侵入增强官方 Codex Desktop。
- 为什么现在火：查不到确切事件，明说；持续高频发版与中文社区传播是可见因素。
- 与你栈的关系+动作：**借/装（评估）**。你的 PC1/PC2/Nexus 多机 + 多 agent 场景正对口，可与 AgentDock 替代路线（Tailscale+SSH）对照评估；先看它跨机委派的权限边界再决定装不装，别把主力机凭据先交出去。

## 5. zalify/offdesk — 自托管 AI 团队：真 CLI 终端 + 交接带验收条件
- 链接/语言/许可证：https://github.com/zalify/offdesk · Rust · MIT
- 关键数字：633 stars / 180 forks（GitHub API，2026-12-30）；Trending Rust 榜在榜，今日增量抽取未给出，明说；最近 push 2026-12-29T19:37Z；2026-03-15 建仓，2,163 commits、358 个 release——星数不高但工程量扎实，属慢热型。
- 机制：Hub + 每机一个 node，agent 就是跑在真终端（tmux/ConPTY）里的 Claude Code/Codex/Antigravity，不重写引擎、不代理模型调用，登录/MCP/仓库全按原样工作；聊天界面只是读 CLI 的 session 文件增量渲染，单一事实源。状态靠 hooks 上报不靠猜；agent 间 handoff 带 `--done-means` 验收条件与证据回交；往活终端打字前做守卫检查且每条最多打一次；node 主动外连 Hub，手机扫码配对、端到端加密。
- 为什么现在火：查不到确切事件，明说。
- 与你栈的关系+动作：**借**。和 codex-host 同赛道但设计取向相反（真终端+文件为据 vs GUI 群聊）；「状态上报不猜测、交接带验收、写终端守卫」三条正对你的可验证偏好，AgentScape 与多机 agent 调度都可借。门槛：Hub 需一台常开机器，Windows 托管 Hub 走 PowerShell 安装。

## 6. harry0703/MangoDisk — Rust/Tauri 磁盘清理，专盯 AI 模型与开发缓存
- 链接/语言/许可证：https://github.com/harry0703/MangoDisk · Rust（Tauri 2 + Vue 3）· GPL-3.0
- 关键数字：8,059 stars / 539 forks（GitHub API，2026-12-30）；Trending Rust 榜在榜，今日增量抽取未给出，明说；最近 push 2026-12-26T09:41Z；2026-08-01 建仓，第三方记录 12-27 为 7,977 stars，对照约 +82/3 天，增速温和。
- 机制：只读扫描、逐项确认才删的安全模型；清理规则是可审计的声明式 TOML 规则库；覆盖系统/应用/浏览器缓存、包管理器与编译缓存、Docker 构建缓存，并专门盘点 Ollama/LM Studio/Hugging Face/ComfyUI 本地模型占用；重复文件按内容比对且每组至少保留一份；CLI 与桌面端共用引擎，支持 `--dry-run` 与 JSON 输出。官方托管 AI 解释已转为支持者权益，核心功能免费。
- 为什么现在火：查不到确切事件，明说；v3.0.3 近期发布与多家工具站收录是可见因素。
- 与你栈的关系+动作：**装（试）**。PC1/PC2 上 ComfyUI 模型、HF 缓存、构建产物正是它的靶子，先 `--dry-run` 看清单再决定删什么；删除不可逆，重要数据先备份。

## 今日排除（防重复核查）
近几日已推：agent-sprite-forge、Decepticon、Horizon、agent-wechat、everything、tinyasr、blood、fframes、bex、Luna-Translator、Droidmony、tinydroid、Moltskin-Browser、pi-web、lusor。存量大仓：Agent-Reach、mattpocock/skills、impeccable、ragflow、hermes-agent、deer-flow、VoxCPM、MinerU、hyperframes、openui、freellmapi、t3code、cursor/plugins（30,226 stars）、Koimsurai/Arke（31,493 stars）、t8y2/dbx（35,045 stars）、AprilNEA/OpenLogi（28,031 stars）、free-claude-code（82,789 stars）。skills 合集与模板类降权未推。

# GitHub 新兴项目每日推荐 · 2026-12-24

扫描范围（2026-12-24 10:36 北京时间实查）：GitHub Trending daily 榜 23 条（抽取丢今日增量数字，增量用仓库页与带时间戳的搜索缓存对照并逐条注明）；Trendshift 每日动量榜约 25 条（抽取丢仓库名，用描述反查定位）；EvanLi/Github-Ranking 当日版未出（仍为 2026-12-23T04:07:40Z 版，其 12:07 更新晚于本任务，只作存量对照）；HelloGitHub 首页抽取无条目，未确认当日新内容。候选约 30 个，去重（近 7 期已推、同日 AI/ComfyUI/HF/vLLM 简报已报）与门槛过滤后入选 6 个，另 1 个观察项。

先说结论：今天最值得看的是 anomalyco/blood（一夜 +3,600★ 的新系统语言）和 PycKamil/skyfall（5 天 2,003★ 的本地 computer-use agent）；与你栈最贴的是 open-intelligent-ui（生成式 UI，AgentScape 前端可借）和 lusor（手机 agent 基础设施）。Trending 榜首的 NOCA（+2,957/日）、reverse-api-engineer（+851/日）、open-code-review 近几日已推，不重推；ui-ux-pro-max-skill（168,500★ 存量 + skills 合集）与 pi（128,955★ 存量）不算新兴。

## 1. anomalyco/blood — 零 unsafe 的系统语言，HN 带火

- 链接/语言/许可证：https://github.com/anomalyco/blood ｜ 主语言第三方标 C、源码含自有 `.blood`（仓库页抽取未给占比）｜ MIT
- 关键数字：7,588★ / 235 forks / 1,352 commits（2026-12-24 仓库页）；建仓 2026-12-12。增量：第三方快照 12-23 00:09 UTC 3,736★ → 12-24 00:08 UTC 7,336★，约 +3,600/日（github.day 快照，非官方口径）；v0.0.20/v0.0.21 于 12-23 发布。最近提交日期仓库页抽取未给出，搜索缓存显示 12-23 仍在更新。
- 机制：编译到原生码与 WASM。函数签名写明需要的服务与失败方式（`needs { std.sys.Fs }` 这类 typed effects），测试可替换服务实现；编译期所有权检查、无 GC、无生命周期参数；增量检查（官方称自家 360 万行改一行约 0.2 秒复检）；自带 native UI（GPU 绘制）、SQL/HTTP/JSON 库与 bgrep/bfd/bjq 等 CLI 工具，WASM 产物官方称比 Rust 版 gzip 后小 25%–27%。与 Rust 的差别在把副作用也写进类型、且宣称全栈零 unsafe；但 README 自标 early pre-alpha、ownership checker 有已知漏洞、加密/TLS 未审计、1.0 前无兼容承诺，且不接受外部 PR——性能与安全数字全是项目自报，未独立验证。
- 为什么现在火：12-22 HN 大帖（第三方记 582 points）+ 12-23 连发版本，anomalyco 是 opencode 背后组织，自带流量。查到的带火路径就是这条。
- 与你栈/动作：**收藏观察，不装生产**。对 AgentScape 的价值在思路：typed effects = 能力声明写进签名，和你「capabilities + verification」同构，可借作能力契约的设计参照；WASM 小体积对浏览器 3D 分发有想象空间，但 pre-alpha + 不收 PR，现在投入是替别人测语言。等 1.0 或 ownership 漏洞清单清空再评估。

## 2. PycKamil/skyfall — 全本地 macOS computer-use agent

- 链接/语言/许可证：https://github.com/PycKamil/skyfall ｜ Swift 6 ｜ MIT（徽章写 MIT or Apache-2.0）
- 关键数字：2,003★ / 115 forks / 296 commits / 12 releases（仓库页）；建仓 2026-12-19，5 天到 2k。增量：第三方测量 12-23 当日 369 → 1,803★（+1,434，gitnova 星数计数，非官方）；搜索缓存显示 12-23 更新、v0.3.0 同日发布。
- 机制：菜单栏 agent，读屏后本地规划、提出动作、用户确认才执行。规划与视觉跑在 Apple Neural Engine 上：LiteRT-LM + Gemma 4 E2B 微调版（3.2GB，Core AI 4k 上下文）；决策级联先走无模型规则（短语语法/keymap，<1ms），再 Gemma 从无障碍树选元素（官方示例 0.29s），最后才看截图做视觉 grounding（1.1s）；拒绝 hosted 推理与非 loopback 端点，截屏/提示/日志不出本机；不可逆动作强制确认。和 NOCA（云端/隔离机 computer-use）正好相反：小模型 + 规则级联 + 本地 NPU 换隐私与延迟。
- 为什么现在火：12-19 建仓、12-23 v0.3.0，Trendshift 今日在榜；具体被谁带火未查到，只确认增速本身。
- 与你栈/动作：**借机制，不装**（你主力 Windows/Linux + Modal，且要求 macOS 27 + Apple silicon + nightly LiteRT-LM，alpha）。可借两点给 AgentScape/你的 agent 工具链：①规则→小模型→视觉的级联分工，便宜路径先答；②「先提议、确认后执行、不可逆强制确认」的交互契约。tiny ML 线也可看它把 E2B 微调到单一任务的做法。

## 3. wzc520pyfm/open-intelligent-ui — 不要组件目录的生成式 UI

- 链接/语言/许可证：https://github.com/wzc520pyfm/open-intelligent-ui ｜ TypeScript ｜ MIT
- 关键数字：1,272★ / 11 forks / 111 commits（仓库页）；建仓 2026-11-22。增量：搜索缓存 12-23 11:05 UTC 为 839★ → 今日 1,272★，约 +433/日（缓存对照，非官方今日增量）。forks 只有 11，外部贡献证据弱，这点打折看。最近提交：缓存显示 12-23 有更新。
- 机制：模型写 MDX-like markup，渲染器流式变成活界面。关键拆分：UI SDK 只给 55 个 widget 的行为（367 个 parts，按名懒加载），形状由模型用 layout/SVG/CSS 自己决定；DESIGN.md 的 token 转 CSS 变量、文字指导进 system prompt，换文件换主题；不跑任意代码，回复可先 `checkMarkup` 校验、让模型修（repair loop）。与 A2UI/OpenUI 的差别：那两家让模型从预注册组件目录里选，形状被目录锁死；它把行为与外观拆开。React/Vue/Svelte/Solid/Web Components 五个渲染器共用同一 markup 与 prompt。
- 为什么现在火：Trendshift 今日在榜；12-04 已出现在 AI trending 列表（当时 301★），这波是二次加速。被谁带火未查到。
- 与你栈/动作：**可试，门槛低**。AgentScape 若要让 agent 生成面板/检查器 UI，这套「行为库 + DESIGN.md + 校验修复环」比让模型吐 HTML 安全、比组件目录自由；`npm create open-intelligent-ui@latest` 一条命令起 Vite+React 模板（含 prompt/stream/checker/repair）。风险：依赖 @ui-sdk 包族的成熟度未独立验证，先在 playground 用你自己的 DESIGN.md 试一轮再决定进不进主仓。

## 4. lusor-ai/lusor — 把真手机变成 agent 的数据源

- 链接/语言/许可证：https://github.com/lusor-ai/lusor ｜ TypeScript ｜ MIT（仓库页现标 MIT，早期缓存曾标 AGPL-3.0，以仓库页为准）
- 关键数字：654★ / 133 forks / 180 commits / 16 releases（仓库页）；建仓 2026-10-01。增量：Trendshift 记 12-06→12-23 共 +616★；搜索缓存 12-23 15:31 UTC 478★ → 今日 654★，约 +176/日（缓存对照）。forks/star 比偏高（133/654），留意是否有刷量成分，未查到实锤。
- 机制：自称「手机版 Firecrawl」：在自己真机或云手机上 scrape/crawl/操作 iOS 与 Android App，屏幕读成 Markdown/结构化 JSON。执行分级：已知流程跑确定性 Playwright 式 `page.*` 脚本（带 generational `{ref, seq}` 快照引用，界面变了抛 StaleRefError 停手重读），搞不定再交 Pi agent 兜底；本地 Android 走 adb/Wi-Fi 免账号，iPhone 本地需 Mac + WebDriverAgent；云手机 $40/月/台。官方称 2026-11-09 生产版 AndroidWorld 116/116（Mobilerun 评分）——注意 README 明说开源 CLI 本身未测过这个分。
- 为什么现在火：本地版开源 + Trendshift 今日靠前；具体传播源未查到。
- 与你栈/动作：**收藏，有手机数据需求再装**。你现在没有手机 App 抓取的刚需；但「确定性脚本优先、agent 兜底、引用带代次防误点」这套 graduated execution 与 AgentScape 的可验证操作同构，值得借。真要用：先本地 Android `npx lusor-ai` 免账号试 scrape，别先买云手机；涉及登录态 App 时注意账号风控。

## 5. Cosmo/pectin — 树莓派 5 裸机跑 macOS + Metal

- 链接/语言/许可证：https://github.com/Cosmo/pectin ｜ 原生 kernel/drivers/graphics 代码（仓库页抽取未给语言占比）｜ MIT（仅覆盖自有代码与文档，第三方组件各按其条款）
- 关键数字：477★ / 26 forks / 212 commits（仓库页）；建仓 2026-12-16，8 天 477★。今日增量未查到确切数，只确认 Trendshift 今日动量榜靠前。无 release。
- 机制：不用虚拟机，macOS 27.2.1 直接跑在 Pi 5/CM5/Pi 500+ 上：适配 Apple kernelcache、自写显示/GPU/网络/USB 等驱动，VideoCore VII 上做硬件 Metal（桌面 GPU 加速、双屏 4K60+1440p144、HEVC 硬解、GPIO 可用）；Secure Enclave 相关功能（Apple Pay、FairPlay）与 Neural Engine 不可用。姊妹项目 Cam396/ProjectMalum 先证明了 kernelcache 适配路线，两边共享代码，pectin 偏「默认选好、简单上手」。安装需 Apple silicon Mac + ≥32GB 空盘，准备过程擦除整盘，首次启动约 15 分钟。
- 为什么现在火：ProjectMalum 这周被多家科技站报道（12-21 前后），pectin 作为易用版被一起带起；Trendshift 今日在榜。
- 与你栈/动作：**忽略安装，纯看热闹**。与 Modal/ComfyUI/AgentScape 无直接关系，且 macOS 跑在非 Apple 硬件与 Apple 许可条款冲突、安全防护被关掉，只能当实验台。唯一可迁移的点：给陌生 GPU 写 Metal 驱动 + shader 编译链的工程量级，对你评估「浏览器图形/驱动层」工作量有个参照。

## 6. dream-num/openworkspace — 自托管的 agent 工作区（Office+Drive+Chat+Meet）

- 链接/语言/许可证：https://github.com/dream-num/openworkspace ｜ TypeScript ｜ Apache-2.0（Office 编辑器基于 Univer SDK，其条款单独看）
- 关键数字：554★ / 61 forks / 1,386 commits / 7 releases（仓库页）；建仓 2026-11-20。增量确切数未查到：搜索缓存曾见 517★ → 今日 554★，只确认 Trendshift 今日在榜、增速温和。
- 机制：把 Office（Univer 七个编辑器：Docs/Sheets/Slides/白板/PDF 等，docx/xlsx/pptx 导入导出）、Drive、Chat、Meet、Mail、日历、项目、自动化装进一个自托管工作区；所有 App 共用同一身份与权限模型，agent 在被授予的权限内读文件/对话/任务并起草，人确认才发；HTTP/MCP/CLI/Flows 共用同一 capability catalog、权限检查与审计日志；知识图谱把文件、消息、会议纪要连回源头。`npx openworkspace.io start` 起步，也可只装 drive+office。
- 为什么现在火：Trendshift 今日在榜；被谁带火未查到。范围极大、1,386 commits 一个月，属「全家桶」打法，长期维护能力是主要疑问。
- 与你栈/动作：**借思路，不整装**。与你相关的是两块：①Word/Office 文档的 agent 化编辑（你 Word 保真编辑线可看 Univer 编辑器 + 私有文档 worktree 的做法）；②「同一 capability catalog 供 HTTP/MCP/CLI、同一权限与审计」正是 AgentScape 想要的契约形态。整套自托管对你太重（你已有 Gmail/Drive/Calendar），除非要做私有知识库实验，否则收藏即可；真试也只装 drive+office 子集。

## 观察项（未达门槛，但结论有用）

- **hercyna/hercyna**（https://github.com/hercyna/hercyna，Python，Apache-2.0）：仅 50★/1 fork，未达入选门槛，不正式推。但它的方法值得记：不测记忆产品「答对问题」，测 agent 读了记忆返回后下一步动作是 wrong / withheld / right（300 个合成多会话案例、5 个 decider、协议预注册）。Study 3 结果：Mem0 right 0.924、LangMem 0.845、Graphiti（其 adapter 配置）0.467，而最土的 BM25 基线 right 0.978、wrong 0.012——比三个产品都好。合成案例、默认配置、Graphiti 只测了 edge-facts adapter，结论不能当产品排名；但「先上 BM25 基线、按动作后果评测」对你以后选 agent 记忆方案是现成的避坑标准。v3.0.0 于 12-16 公开。

## 今日排除清单（防重复核查）

- 近几日已推仍在榜：NVIDIA/NOCA（Trending +2,957/日，12-22 已推）、kalil0321/reverse-api-engineer（+851/日，12-21 已推）、alibaba/open-code-review（12-23 已推）、Taichu-AI/ZDTaichu5.1-4B（12-23 已推）。
- 存量大仓不算新兴：mlflow/mlflow、vllm-project/vllm（+55/日且今日 vLLM 简报已覆盖）、earendil-works/pi（128,955★）、nextlevelbuilder/ui-ux-pro-max-skill（168,500★，且与 Skills 简报重叠）、ruvnet/RuView、pydantic、kafka、svelte、three.js 等 Trending 存量项。
- 异常/不达标：dsh-Go 在 Trendshift 出现，但反查到的是 shipyard-products/dsh-Go 的 fork（0★/0 forks，建仓 2026-12-15），主仓 ccch1mneyyy/dsh-go 为存量大仓（插件站记 26.7k★），不按新兴推；你 DSH on CNB 线若要用认准主仓。bex-co/bex（Go，Apache-2.0，约 2,075★）建仓于 2024-04、今日增量未查到，降权未推。

# GitHub 新兴项目每日推荐 · 2027-01-01

扫描范围：GitHub Trending（全站 daily 抽到 11 条 + Python daily 16 条）、Trendshift 首页动量榜（抽取丢仓库名，靠描述反查约 25 条）、EvanLi/Github-Ranking（当日版未出，最新为 2026-12-31T04:07Z 版，只作存量对照）、HelloGitHub 首页（抽取无条目）、月初辅助 OpenGithubs/github-monthly-rank 12 月飙升榜 Top30（今早 08:00 更新）。候选约 40 个，入选 7 个。Trending/Trendshift 抽取不给今日增量数字，增量以月榜的周/月增量和 GitHub API 总数为准，查不到的逐条明说。

## 1. anthropics/rattle — Anthropic 放出的可验证编程语言
- 链接/语言/许可证：https://github.com/anthropics/rattle ，Rust 实现，Apache-2.0
- 关键数字：34,746★（GitHub API，2027-01-01）；月榜第 4，12 月 +27,299、上周 +3,208（OpenGithubs 月榜）；2026-12-17 建仓，最近提交 2026-12-17（一次性放出后未再推）
- 机制：Rust 风格、依赖类型的语言，函数带 requires/ensures 契约（用自带证明助手 AnTT 写），契约提升为 MIR 上的证明义务，后端把 MIR 降到 x86 Linux 可执行文件且每步证明语义保持；自带形式化 x86+Linux 模型（Lean 与 AnTT 双份）、验证过的 zlib（作者称约 1.5x libdeflate）、验证过的光线追踪器；AnTT 里翻译检查了近乎整个 Mathlib（23 万+定理）。和已有同类的差：不是给 Rust 加验证插件，而是语言+证明助手+CPU 模型整套自洽，目标是端到端验证到可执行字节。
- 为什么现在火：2026-12-17 Anthropic 以 research preview 放出，README 明说不维护、不接受贡献、未做安全审计。两周 3.4 万星靠官方背书+形式验证叙事。
- 与你栈的关系+动作：收藏观察，不装。思想和 AgentScape 的「AI 操作正确且可证明」同源——契约即规格、证明义务随编译走，是你 verification loop 的语言级极端版；但 x86-64 Linux only、无包管理、明确不维护，现阶段只能借概念。门槛：想读先看 THREAT_MODEL，作者自列了已知漏洞。

## 2. walidboulanouar/freefall — Skydive 的开源平替，语音+屏幕 agent
- 链接/语言/许可证：https://github.com/walidboulanouar/freefall ，Swift/Python，MIT
- 关键数字：48,317★（仓库页，2027-01-01）；月榜第 2，12 月 +41,478、上周 +6,164；2026-12-15 建仓，v0.6.0 于 2026-12-30 发布（Mac 正式、Windows/Linux preview）
- 机制：流式传屏幕+语音，你话还没说完它就开始动；快判断交给小决策模型，大模型只做规划；任意模型可接（OpenAI/Anthropic/Gemini/OpenRouter/本地 Ollama），带 MCP 接口供其他 agent 调用，语音可本地跑。差在延迟架构：双模型分工+边听边做，对标 Skydive 的「talk, it clicks」。
- 为什么现在火：踩 Skydive 热度，半月 4.8 万星；12-30 出三平台版。注意 README 专门警告有仿冒站/仿冒仓库，只认官方 releases。
- 与你栈的关系+动作：你 12-29 在 DeskDive/Opensky/MiniSkydive/Kalino 之间待选，freefall 是现在声量最大的开源候选，值得加入候选池。但你是 Windows 主力：Windows 版是未签名 MSI preview，Mac 版才是主力；且要屏幕录制+辅助功能权限。动作：收藏，等 Windows 版签名/转正再试；试装只走官方 releases 并核 SHA256SUMS。

## 3. alesha-pro/llm.asm — 裸机 UEFI 里跑 Qwen4-35B-A3B
- 链接/语言/许可证：https://github.com/alesha-pro/llm.asm ，x86-64 NASM 汇编+SM86 SASS，许可证 NOASSERTION（自定义，未标标准许可证）
- 关键数字：10,009★（API）；月榜第 28，12 月 +7,777；2026-11-25 建仓，最近提交 2026-12-31
- 机制：不要 Linux、不要 CUDA、不要 OS：UEFI Ring-0 裸机，纯汇编直接写 GPU SASS，在单张 RTX 3090 上跑 Qwen4-35B-A3B，作者称 150 tok/s、64K 上下文占 22GB 显存，带 Tiny C 与热重载。和 vLLM/SGLang 的差：整条软件栈被砍到固件层，证明 MoE 大模型可以脱离 CUDA 生态跑。
- 为什么现在火：12 月月榜新进，数字都是作者自报、未见独立复现；「汇编跑大模型」的极客叙事传播力强。
- 与你栈的关系+动作：收藏，不装。跑的正是你部署的 Qwen4-35B-A3B，但 3090/sm86 与你的 PRO 6000/B300 路线无关，许可证也不清。价值在看它怎么绕开 CUDA 做 MoE 调度——对 T4/推理系统的底层理解有参考，生产别碰。

## 4. HKUDS/Game-Anything — 把要学的东西做成可玩游戏，agent 工具链
- 链接/语言/许可证：https://github.com/HKUDS/Game-Anything ，JavaScript（Node 20.10+，另需 Python 3.10+），MIT
- 关键数字：10,206★（API）；月榜第 30，12 月 +7,697；2026-12-06 建仓，最近提交 2026-12-30；README 自带 Trendshift 日榜徽章（双源）
- 机制：22 个浏览器学习游戏（算法复杂度、乐理、证据法等，知识嵌进规则而非选择题）+ 一套给 agent 的游戏生产 Harness：到 12-31 已 39 个可组合工具（同种子对局回放比胜率、关卡生成与可达性检查、Excel 调数值游戏内验证、Godot/Unity/Unreal/Node 同读一份数值）。差在不是生成一次性小游戏，而是带回放、验证、数值一致性的生产工具链。
- 为什么现在火：HKUDS（港大）出品，12 月下旬几乎日更工具包，知乎 AI Works 合作推广。
- 与你栈的关系+动作：借思路。与 AgentScape 的可验证 loop 呼应：同种子回放+胜率对比是现成的验收模式，数值单源多引擎读取也可借。动作：收藏，挑 harness 的回放/验证工具设计看，不整装。

## 5. zhouxiaoka/autoclip — 本地优先的 AI 长视频切短视频
- 链接/语言/许可证：https://github.com/zhouxiaoka/autoclip ，Python，MIT
- 关键数字：25,804★（API）；月榜第 9，12 月 +14,615；2025-07-08 建仓（老仓 12 月爆发），最近提交 2026-12-31
- 机制：开源 OpusClip 平替：一个链接把播客/访谈/课程长视频自动切成短视频，生成字幕、封面、发布文案，适配抖音/小红书/TikTok/Reels/Shorts；本地优先、带 MCP server、零订阅。差在全本地+MCP 可被 agent 驱动。
- 为什么现在火：12 月单月涨 1.46 万星，老仓翻红，具体引爆点未查到，明说。
- 与你栈的关系+动作：短剧/视频线可借。你的成片是竖屏短剧，不需要长切短；但字幕+封面+文案一条龙和 MCP 接口，对 daily-assets 归档后的分发环节有参考。动作：收藏观察，不急装。

## 6. hatchet-dev/hatchet — 给 AI agent 的持久化工作流引擎
- 链接/语言/许可证：https://github.com/hatchet-dev/hatchet ，Go（Python/TS SDK），MIT
- 关键数字：8,790★（API）；Trending 全站榜 + Trendshift 双源出现；2023-12-15 建仓，最近提交 2026-12-31；今日/近 7 天增量两源抽取均未给出，明说
- 机制：后台任务与 agent 的编排引擎，卖点 durable execution：任务状态持久化、失败重试、DAG 并发，定位在 Temporal 的轻量替代。差在以 Postgres 为底、部署比 Temporal 轻，近年主打 agent 长任务编排。
- 为什么现在火：双源上榜但增量数字查不到；老项目靠 agent 编排叙事回榜的可能性大。
- 与你栈的关系+动作：忽略或远观。你的 Modal 任务编排已有自己的路子，引入工作流引擎是新一层依赖；除非 AgentScape 后端要做长任务持久化，否则不值得。动作：忽略。

## 7. MakazhanAlpamys/Soup — 一份 YAML 微调，层流式让 8B 跑在 4GB 显卡
- 链接/语言/许可证：https://github.com/MakazhanAlpamys/Soup ，Python，Apache-2.0
- 关键数字：11,502★（API）；Trending Python 榜第 6；2026-02-20 建仓，最近提交 2026-12-25；增量数字抽取未给出，明说
- 机制：一个 YAML+一条命令做 SFT/DPO/GRPO 等后训练，自动选 batch/量化；核心是 layer streaming：冻结基座不进显存、逐层喂给 GPU，作者实测 RTX 3050 Laptop 4GB 上 Llama-3.1-8B NF4 LoRA 峰值 3.32GB、与常驻运行 bit-exact，并给了免费 Colab T4 复现 notebook。差在把「低显存训练」做成默认路径而非技巧合集；与 Unsloth 比更偏全流程托管。
- 为什么现在火：v0.78.0 大版本（271 个 PR）+ Product Hunt 曝光；层流式数字有第三方复现行（@umran666），比纯作者自报可信一档，但仍是社区量级。
- 与你栈的关系+动作：收藏。你有 Modal 大卡，4GB 场景用不上；但 H3 LoRA 训练线若要小步快跑，Soup 的一键后训练+eval gate+回滚 loop 值得对照 ai-toolkit。动作：收藏，等 LoRA 线真启动再比。

## 今日排除说明
近几日已推不重推：agent-sprite-forge、raea、nv-uefi-unlocker、Moltskin-Browser、Decepticon、iDroid、cursor/plugins。月榜第 3 wrong-nebula/forma 实为 12-28 已推的 sculta 改名（API 重定向证实），不重推。存量大仓：MinerU、firecrawl、deer-flow、hermes-agent、VoxCPM、unsloth、headroom（82,869★）、KeygraphHQ/shannon（56,029★，2025-09 建仓）、OpenBMB/MiniCPM-o（28,069★）、huggingface/speech-to-speech（14,384★）、mattpocock/skills 合集、soxoj/maigret。dsh-Go 月榜第 1（85.9k★）此前已多次排除为存量。blader/humanizer 月榜第 11——按你的要求已移除，不推。

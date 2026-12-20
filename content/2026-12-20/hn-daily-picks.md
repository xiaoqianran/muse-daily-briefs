# Hacker News 每日精选 · 2026-12-20

扫描范围：front 30（缓存约 20 分钟）+ newest 30（新鲜）+ best 48h 30（新鲜）+ show 30（缓存约 20 分钟）+ ask 30（新鲜）+ active 30（缓存约 20 分钟）+ news p2 30（缓存约 14 小时，多为昨日条目，仅补候选并标注时点）；best?h=24 缓存为 12-17 旧页已弃用。合计约 210 个标题含重叠。深读 10 篇、速览 20 条，已避开 12-17 至 12-19 推过的条目（Gemini Helium、Muse Glimmer 1.5、Rattle、Immich v4 等不再重复）。今天的主线很集中：Anthropic 安全护栏的反噬（拒答、抗议许可证、API 价格三连），加 DeepSeek 1214 的廉价高速托管。

## 深读 10 篇

### 1. Don't pay Claude API rates——按任务算钱，Claude API 不在前沿上
- 原文：https://lukasschwab.me/blog/gen/dont-pay-claude-api-rates.html ｜ HN：https://news.ycombinator.com/item?id=50971112 （793 分 / 367 评论，12 小时前）
- 关键数字：作者用 Artificial Analysis 智能指数重画「每任务成本」线性图——$0.25–$25/任务区间 OpenAI 模型性价比最高；Claude Fable 5.2 只比 GPT-6.3 Astra 高 +0.74 指数点，任务成本却是 4.3 倍。两家旗舰每 token 价相同（文中口径 $40/M 输入、$8/M 输出），差距来自 Claude 完成同一任务烧更多 token。
- 核心论点：作者自费跑个人基准时因 API 太贵把 Claude 整个剔除；对数坐标把成本差距压扁了，应按每任务线性成本选模型；结论他自称「dubious」，承认换 Vals Index 口径 Claude 排名更好、竞品可能有补贴。
- 评论区（评论观点）：有人用自己编码会话数据反驳——Opus 每任务 $2.08 并不比 Neon $1.54 贵多少、还比 Astra $2.65 便宜；也有人指出基准应计入墙钟时间。分歧主要在基准口径与订阅补贴。
- 对你的动作：只读图表与结论节。你正在 pi / DeepSeek 网页路线上抠成本，这篇的「每任务成本而非每 token 价」正是你评估 ds-api-proxy vs 官方 API 时该用的口径——把失败重试也计入。

### 2. compute.cheap：812 tok/s 的「无审查」DeepSeek V4.1 Flash 1214
- 原文：https://compute.cheap/blog/deepseek-v4-1-flash-uncensored ｜ HN：https://news.ycombinator.com/item?id=50972876 （431 分 / 190 评论，8 小时前）
- 关键数字：abliterated（权重编辑去拒答）版 1214，1M 上下文，定价 $0.0938/M 输入、$0.003/M 缓存输入、$0.375/M 输出；厂商自测 12-19 一小时中位 812 tok/s/流、27.2% 请求 ≥1000 tok/s、峰值 2567 tok/s。去拒答效果：100 条有害提示拒答从 99/100 降到 4/100（checkpoint 作者口径）。
- 核心论点：卖点是缓存价只有新输入的 3.2%，典型流量 95.2% 缓存命中时混合「真实成本」$0.0094/M；OpenAI/Anthropic 双兼容端点，可直接塞进 Claude Code / Cursor / OpenCode。
- 评论区（评论观点）：质疑声很重——有在 B300 上跑推理的工程师说 800 tok/s 很难且贵，怀疑「用户即产品」；隐私只承诺自家网关零留存，实际推理是子处理商在跑、不作保证；最低充值 $25 被嫌不适合尝鲜。也有人问 abliteration 是否会抬高无关问题的幻觉（文中数据：不可答问题编造率 18% vs 14%）。
- 对你的动作：收藏备查，先别充钱。它正好是你 DeepSeek 路线的第三选项（网页反代 / 官方 API / 第三方托管），但数据去向不明，拿它跑 pi 之前先想清楚哪些代码不能出门；速度与价格都是厂商自报，未独立验证。

### 3. MIT + NO CLAUDE License (MITNC-1.0)——抗议 Anthropic 的许可证
- 原文：https://github.com/the-shop/mitnc ｜ HN：https://news.ycombinator.com/item?id=50966598 （1933 分 / 450 评论，18 小时前）
- 关键数字：12-19 发布，16.6 小时内 3694 star；许可证文本 5168 字节（MIT 的 4.8 倍），69.4% 是排除 Anthropic 的那一节。背景是 Anthropic 12-18 宣布下一代 Opus 拒绝帮公众做 LLM 预训练研究（昨日深读的 safeguards 公告）。
- 核心论点：对所有人给 MIT 式权利，唯独把 Anthropic 及其员工、爬虫、训练管线列为 Excluded Party，禁止爬取/训练/蒸馏/评测，并附 EU 文本与数据挖掘 opt-out；作者明说这是 source-available 不是 OSI 开源（OSD 第 5 条禁止歧视特定对象），SPDX 只能写 LicenseRef-MITNC-1.0。
- 评论区：本期未读到讨论正文（抓取只拿到帖子页），不转述。
- 对你的动作：只读 README 的定位节。你的 AgentScape 是公开 npm 包，换这种许可证等于退出开源生态、依赖扫描器报未知许可证——当情绪信号看，别真换；但它说明「护栏反噬开发者好感」已到写进 LICENSE 的程度。

### 4. Tell HN: Opus 5.5 拒绝一切「生物学相邻」代码
- 原文即 HN 帖：https://news.ycombinator.com/item?id=50968353 （1502 分 / 470 评论，16 小时前）
- 关键句：发帖人是生物医学博后，用 Claude for Science 约两个月后「Opus 5.5 just refuses to touch any of my code with a stick」，只回 safeguards flagged、Details: [bio]；他做的是健康供体稳态血细胞的深度学习分析，连写个通用生信工具的基金申请查算力都被拒；Fable 5.2 暂时还能用。
- 核心论点：这是昨日 safeguards 公告的落地实证——分类器误伤正常科研，且无申诉通道、无细节说明；发帖人结论是「对任何 AI 厂商零忠诚，他们随时能停」。
- 评论区：本期未读到讨论正文，不转述；与之并列的还有 best 第一名「Anthropic is becoming one of the greatest threats to scientific freedom」（2481 分 / 836 评论，见速览）。
- 对你的动作：读全文（很短）。你自己的 WJG 论文建模、以及任何生物医学相邻代码，别把单一厂商当唯一后端——这正是你保留 DeepSeek 本地/网页多路线的理由。

### 5. Safe C / Safe C++：编译期查内存安全，像 Rust 一样拒编译
- 原文：https://safe-c-project.github.io （项目站）/ https://github.com/safe-c-project/safe-c ｜ HN front 第 1（89 分 / 27 评论，2 小时前；该项目 12-13 已上过一次 HN，本次为新帖）
- 关键句：目标是「if safecc or safec++ compiles it, it is as safe as Rust」——Clang fork 加 -fsafe-c / -fsafe-cxx，只接受可验证的 ISO C/C++ 子集，裸 new/delete、指针算术、悬垂引用直接拒编译，且每个错误都指向安全替代写法（如指针+长度改 std::span）。
- 核心论点：不改语言、不改 ABI，通过检查的代码仍是标准 C++11–23、能被 GCC/MSVC 编；C 靠 safec.h 注解（_Owned、__counted_by 等，别的编译器上展开为空）；越界是运行时 trap（-fbounds-safety + hardened libc++），所有权/生命周期是编译期查。alpha 阶段，12-12 至 12-14 连发 0.5.10–0.5.14。
- 评论区（评论观点，来自 12-13 旧帖讨论）：有人拿 v[100]=5 测它「最简单案例都翻车」，反驳者指出 Rust 同样是运行时查越界、README 明说了 bounds 例外；也有人质疑 vibe coded 的可信度。
- 对你的动作：收藏备查。你的 T4/CUTLASS 是 C++/CUDA 存量代码，这条「-fsyntax-only 只分析、先不换生产编译器」的渐进路线值得记住；但 alpha + vibe coded，先别进 CI 门禁。

### 6. OpenAI 的 abc 猜想与扩展黎曼猜想「证明」——Lean 机器检查通过，数学界未接受
- 原文：https://github.com/openai/math/blob/main/preprints/The-abc-conjecture-December-11-2026/paper.pdf ｜ HN：https://news.ycombinator.com/item?id=50867875 （front 显示 544 分 / 515 评论；原帖 12-12，今天仍在 front 活跃，时点标注：非今日新发）
- 关键数字：12-12 OpenAI 在 openai/math 一次加 12 篇稿：82 页 abc、145 页扩展黎曼（每个数域的 Dedekind zeta，有理数情形即经典黎曼猜想）、Schanuel。MIT 的 Andrew Sutherland 在无网络 192 核沙箱重跑 Lean 检查：扩展黎曼 1081 模块 / 199,784 行全过，abc 4 个 challenge 先过 3 个、第 4 个是 comparator 技术性不一致，12-15 修正后全过；27 个 challenge 共 22 个全过（12-14 口径）。
- 核心论点：与 Anthropic Alpöge 用 Claude 的路线（传统数学技巧、标识符混淆）不同，OpenAI 走「张量几何」新框架；README 口径：约 4000 题、每题平均 3 小时 ChatGPT Pro 思考算力、约 42% 形式化。关键保留：Lean 查的是 challenge 文件里的陈述，陈述是否等于论文宣称是另一回事，Sutherland 本人明说未定。
- 评论区（评论观点）：「三周内两个黎曼猜想证明」；质疑 Lean 陈述与原猜想是否 1:1（abc 在 DeepMind Formal Conjectures 里有现成陈述可对照）；也有人担心 AI 证明造成「无人能确认真伪」的认识论危机。
- 对你的动作：只读 Sutherland 检查页的结论与保留意见，别读 82 页正文。这是「机器可验证产物」对你的 AgentScape「可验证」主线的极端样本：验证通过 ≠ 陈述正确，验证器查什么必须先说清。

### 7. Google SpannerCG：代码图 MCP 工具，宣称省 50% token、65% 工具调用
- 原文：https://cloud.google.com/blog/products/databases/cut-ai-coding-agent-token-costs-with-code-graphs-on-spanner ｜ HN active 第 30（104 分 / 31 评论，17 小时前，未取到 item id）
- 关键数字：Google 称编码 agent 40–60% 的轮次与 token 花在找代码上；内部 A/B（大型多文件开源仓）SpannerCG 让 agent 最多省 50% token、65% 工具调用——是上限不是均值，且未披露仓数、模型、harness。MIT 许可，源自开源 CodeGraph；索引存你自己的 Spanner 实例，源码不出环境。
- 核心论点：把语法结构、符号定义、调用路径、跨仓依赖建成可查询图，经 MCP 接 Claude Code / Antigravity / Codex，用确定性图遍历替代多轮扫文件；早期塞进上下文的 5 万 token 原始文件会在每轮被当缓存重复计费，图查询避开这笔复利。
- 评论区：本期未读到讨论正文，不转述。
- 对你的动作：收藏备查，别装。你的 CodeBuddy 已装 file-search + ast-grep（结构搜索），SpannerCG 还要绑 Google Spanner 企业实例；可借鉴的是机制——给 DeepSeek 减步数靠的是「先定位再读」，你 12-19 装的那套正是平民版。

### 8. 1Password 因假面试入侵退役公司 Linux 设备
- 原文：https://tollbit.theregister.com/security/2026/12/18/1password-to-ditch-corporate-linux-devices-after-bogus-job-interview-led-to-breach/5317662 ｜ HN：https://news.ycombinator.com/item?id=50965782 （381 分 / 347 评论，19 小时前）
- 关键数字：11-14 开发者在个人电脑跑了假招聘者的恶意编码题，攻击者借现成 SSH 连接跳到缺全套安全工具的公司 Linux 机，偷 GitHub token，11-17 起下载私有源码，并借发布管线把恶意代码推上生产 24 分钟，拷走美国环境 users 与 file_references 两表（姓名、邮箱、账号元数据、邀请/恢复 token）。
- 核心论点：官方称加密保险库未被访问、被盗数据单独不足以登录；恢复码从 6 位数字升到 10 位字母数字；公司 Linux 机全部退役、入站远程连接从政策禁止改为技术封锁；CrowdStrike 独立复核进行中，未归因（假面试是朝鲜 Contagious Interview 的常用手法，但这不是归因）。
- 评论区：本期未读到讨论正文，不转述。
- 对你的动作：读全文。你用 1Password 存登录——要确认的是：你的账号在哪个环境（US/EU/CA 分开）、恢复码是否已升级；另外这条链（个人机跑来路不明的代码 → SSH 跳板 → GitHub token）正是你 PC1/PC2 + gh 登录的同构风险，来路不明的仓库别在主力机直接跑。

### 9. TableTop-Beamer：天花板投影仪给实体桌游加实时特效层
- 原文：https://github.com/McFredward/TableTop-Beamer ｜ HN front 第 9（332 分 / 65 评论，15 小时前，未取到 item id）
- 关键数字：GPL-3.0，12-14 发 v2.2.2；双浏览器视图（手机控制面板 / 投影仪全屏输出）实时同步，WebGL 网格扭曲做投影映射，摄像头拍投影测试图案自动校准；Nemesis 的 24 类本地 EdgeCrafter 检测器读棋子与轨道；参考配置 BenQ TH671ST + 树莓派 5 8GB + 4K USB 摄像头。README 明说 hobby project、AI 重度参与开发、有 bug。
- 核心论点：把短焦投影仪变成实体桌面的活图层——房间多边形绑动画（警报、火焰、雪暴、战争迷雾），手机点房间触发；可选 AI 对手按官方规则扮演入侵者（默认关，照片发给你接的模型服务商）。训练图全来自作者一张桌子，换桌子识别可能翻车，作者明说。
- 评论区：本期未读到讨论正文，不转述。
- 对你的动作：只读 README 的架构节。这是「浏览器双视图 + WebGL 扭曲 + 摄像头校准」的完整小系统，和 AgentScape 的浏览器原生 3D 同源；它把 AI 参与开发与已知缺陷写在门面上，也值得学。

### 10. TypeScript 7.1 Content Mappers：tsc 的真插件系统
- 原文：https://colinhacks.com/essays/typescript-content-mappers ｜ HN：https://news.ycombinator.com/item?id=50974454 （active 显示 146 分 / 29 评论，2 小时前）
- 关键句：「Yes, you really can import .sql, .toml, and more directly from a .ts」——tsc 与编辑器经 JSON-RPC/stdio 调外部可执行文件，把非 TS 文件变成虚拟 TS 模块，还带 diagnostics（错误定位到源文件行列）与 span mappings（hover/跳转/重命名在源文件里可用），改完保存类型立即更新，不落 .d.ts、不跑 watcher。
- 核心论点：终结十年 workaround——codegen watcher（陈旧产物、合并冲突）、包装编译器（vue-tsc 等猴子补丁 tsc）、把 DSL 重写成 TS 模板字符串。起因是 TS 7 的 Go 编译器需要 Vue/Svelte/Astro 不再各维护一份 *-tsc。限制明说：只管类型检查不 emit，运行时仍要 bundler 插件；执行外部代码，CLI 要 --runExternalCode、VS Code 要 workspace trust。
- 评论区（评论观点）：主要争「这和十年前的 TS Language Service 插件 API 有何不同」——回复指出旧插件不在命令行类型检查时加载、也不能加新语法；mapper 同样不能加语法，赢在 tsc 本体集成。
- 对你的动作：读全文。AgentScape 是 TS 项目且有原生 Three.js Code Projects——将来让 AI 写的场景文件/资产描述获得 tsc 类型检查，Content Mapper 是现成通道；WGSL 已有社区 mapper，和你的图形线直接相关。

## 速览 20 条

1. **Anthropic 成为科学自由的最大威胁之一**（2481 分 / 836 评论，best 第一）：https://news.ycombinator.com/item?id=50965083 ——与深读 3、4 同一波反噬的舆论顶点，原帖是 X 帖，细节以深读 4 的一手自述为准。
2. **Anna's Archive Torrent Swarm Triage**（1453 分 / 386 评论）：https://news.ycombinator.com/item?id=50955002 ——档案站关停后的种子群抢救分诊，和你关注的资料保全同类；昨日速览已报其关停确认，本条是后续行动。
3. **Wix 退款域名转移、锁账号并宣称所有权**（1136 分 / 361 评论）：https://news.ycombinator.com/item?id=50962809 ——注册商扣域名的完整自述，你的域名与 Pages 资产提醒：注册商别和托管绑死。
4. **Tell HN: LinkedIn 用欺诈卖 Premium**（705 分 / 123 评论）：https://news.ycombinator.com/item?id=50968901 ——与深读 8 的假招聘同源生态，LinkedIn 上的「机会」一律先验真。
5. **阿兹海默论文里约一百张复用图片**（489 分 / 223 评论）：https://science.caseyhandmer.com/alzheimers/ ——不到 $100 token + 一张桌面 GPU 几天，查出被引最高 200 组里 17 组图片复用；12 月扩大到约 1.9 万篇开放获取论文再添 77 例。你的医学论文线 + 图像管线都相关，方法（同作者全部图两两匹配）可迁移。
6. **石墨烯 JoFET 晶圆良率 99.86%**（72 分 / 12 评论）：https://quantumcomputingreport.com/s-transistors-reports-99-86-pilot-line-wafer-yield-for-graphene-based-superconducting-transistors/ ——150mm 中试线 2178 个器件过 2175 个，但只是室温探针、非毫开尔文超导表征，公司口径未同行评审；新兴科技信号，数字别当产品。
7. **PWA 安装变简单：Web Install API**（168 分 / 59 评论）：https://www.howtogeek.com/microsoft-edge-web-app-install-button/ ——Edge/Chrome 158 默认开，站点可放自己的安装按钮、目录站可跨站触发安装，浏览器仍掌控确认框；你的网页工具将来分发到 PC1/PC2 可用。
8. **Hypura 在 24GB Apple Silicon 上跑 33.6GB Qwen4 与 48K Gemma4**（newest，2 分，刚发）：https://guthlabs.ai/news/story/hypura-0-3-4-shrinks-gemma-4-cache-on-apple-silicon-2026-12-20 ——存储分层推理调度：张量按访问模式放 GPU/RAM/NVMe；0.3.4 把 Gemma4 滑窗 KV 缓存 5100MiB 压到 212.5MiB（24 倍，是该项不是总内存）；Qwen 存储版 9–13.8 tok/s。本地推理机制参考，非 Mac 用户看思路。
9. **ESP-DECT：$5 ESP32-S3 做 DECT 基站、无 DECT 芯片**（92 分 / 28 评论）：https://github.com/gianklug ——纯软件实现无绳电话基站，嵌入式极客活，和你的硬件好奇心对口。
10. **OriDomi：把 DOM 像纸一样折**（28 分 / 1 评论）：https://dmotz.net ——CSS 3D 折纸库，前端描述训练的好素材：折痕、面板、透视如何用语言说清。
11. **Zinc：FPGA 上的 OCaml 字节码 CPU**（118 分 / 5 评论）：https://tunbury.org ——把语言运行时做成硬件，和你的系统学习线（Treasure-Questions）同族。
12. **教分布式 SQLite 统一「现在几点」**（38 分 / 8 评论）：https://philipotoole.com ——rqlite 作者讲时钟一致性，分布式基础课的实战版。
13. **2020 iPad Pro（A12Z）跑 Debian Linux**（93 分 / 14 评论）：https://github.com/pauli1go ——苹果硅平板刷 Linux 的进展，旧设备再利用参考。
14. **Assert：评审软件的新方式**（show，31 分 / 21 评论）：https://news.ycombinator.com/show ——10k 行 PR 时代的评审工具，和 Whiteboard 同赛道（昨日速览报过 Whiteboard，本条是另一家）。
15. **一张实时地图看你的 agent 在干什么**（show，25 分 / 7 评论）：https://github.com/ktataa ——多 agent 可观测性小工具，你的并行子代理工作流正缺这种总览。
16. **语义化版本死了吗**（64 分 / 78 评论）：https://daless.io ——AgentScape npm beta.6 的版本策略讨论背景，观点文，扫一眼即可。
17. **Signal Desktop 删聊天后仍保留联系人信息**（85 分 / 34 评论）：https://resident.ngo ——本地残留取证，你的隐私自查清单加一项：删了不等于没了。
18. **我们过 Electron 了吗**（122 分 / 116 评论）：https://areweoverelectronyet.com ——桌面应用框架选型舆情，你的 BACal 是 PySide6、AgentScape 是浏览器原生，这条看生态风向。
19. **Claudnt：拒绝一切请求的聊天机器人**（307 分 / 57 评论）：https://daniellitt.com ——讽刺护栏过度的整活站，和今天主线同题，图一乐但说明情绪强度。
20. **YouTube 认为自托管媒体有害（2025）**（334 分 / 101 评论）：https://jeffgeerling.com ——自托管视频被平台打压的记录，你的 daily-assets 云端素材库诉求（本地只留缓存）的反面教材：云端也要防平台。


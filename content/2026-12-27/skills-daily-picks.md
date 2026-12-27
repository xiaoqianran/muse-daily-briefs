# Skills 每日推荐 · 2026-12-27

**扫描范围**：LinklyAI/best-skills 今日 CSV（2026-12-27 UTC 更新；trending-7d/best-100/rising-stars/top-repos/official-100 各 100 条）+ skills.sh 候选页与三方审计复核 + 增量池（sickn33/agentic-awesome-skills v23.5.0 于 12-26 新增 11 个、总数 3,967→3,978，逐条筛过；VoltAgent/claude-code-skills 最后提交 12-21、今日零新增；github/awesome-copilot 12-26/27 无新合并 skill；腾讯 SkillHub 公开 API 实抓 total 293,845 条核形态）+ MCP（官方 Registry 近 3 天增量、Glama、mcp.so；Registry 仅前 60 页就扫到 6,000 条 latest 记录未扫完，日增约 1,800–2,050 条，灌水严重已二次过滤；Glama Directory API 现需 key 未授权返回 401，改网页收录页核验；mcp.so 为 JS 空壳本期无法核新品）。今日入选 skill 8 个（2 个三方审计全过、3 个审计 Warn 标注入选、3 个增量池新品未经三方审计只借思路/隔离试），MCP 单独一格 3 个。

**榜单状态**：今日 trending-7d 头部普遍负增速（按周量排序），入选靠周量绝对值+偏向命中，不是增速达标——唯一正增速的 prisma-client-api（+2.5%）是厂商件且与你栈无关，未占位。rising-stars 头部仍是 SkillHub aigc/招投标刷量件（aigccertspro、aigc-agt-*、cc-bid-*），整段排除；trending/best 头部未见 surge.sh/-kit 仿冒件。SkillHub 头部形态今日 API 实锤：腾讯文档下载 3,358,195/安装 8,107、全国电子印章互认平台下载 3,232,638/安装 0/star 8、育儿专家下载 2,762,548/安装 0——downloads 与 installs/stars 严重脱钩，下载量口径不可信，今日 SkillHub 不出推荐。ComfyUI/GPU/推理/公众号/小红书线在 skills.sh 头部今日无干净新品，中文与视频增量靠 sickn33 新版补。同日其他简报（AI 技术、ComfyUI、GitHub、HF、vLLM/SGLang）已报内容本期不重复。

## 主推（skills.sh 三方审计全过）

### 1. remotion-interactivity — 让 agent 把 Remotion 代码写成 Studio 里可点选拖动的结构
- **名称+来源**：[remotion-interactivity](https://www.skills.sh/remotion-dev/skills/remotion-interactivity)，源仓 remotion-dev/skills（Remotion 官方；此前推过同仓 remotion-best-practices/remotion-captions，这是可编辑结构姊妹件）
- **关键数字**：skills.sh 安装量 645,315（按仓计口径）；本周 49,005，上周 54,249，周增速 -9.7%（Linkly 今日 CSV 周序列）——靠周量入选；源仓 10,312★（Linkly top-repos，源仓 star 口径）
- **机制**：教 agent 把 Remotion JSX 写成 Studio 可编辑形态：图层/时序/样式可点选、拖动、裁剪；可编辑值内联写死，只有外部数据驱动部分才程序化生成。依赖同仓 remotion-markup 的时间线结构参考。触发：写/改 Remotion 组件、要让成片结构能在 Studio 里手调时
- **适用 agent 与审计**：skills.sh 通用安装；Gen Pass、Socket Pass、Snyk Pass LOW（Snyk 直读 Risk Level LOW、No issues，2026-11-24）——三方全过
- **与你的栈+动作**：**可装到 CodeBuddy**。你短剧/竖屏线若走 Remotion 出图文版或片头片尾，agent 默认写出的程序化结构在 Studio 里是改不动的，这条把「哪些值必须内联」一次定死。门槛：只管 Remotion 结构，真人短剧生成管线用不上；Remotion 本身有许可口径（个人/小团队免费，大组织需商业许可）

### 2. caveman — 极简电报体输出省 token，与 ponytail 分工：一个少说话、一个少写代码
- **名称+来源**：[caveman](https://www.skills.sh/juliusbrussee/caveman/caveman)，源仓 juliusbrussee/caveman
- **关键数字**：安装量 696,611（按仓计）；本周 10,562，上周 10,635，周增速 -0.7%（Linkly 周序列）；源仓 128,895★（源仓 star 口径）
- **机制**：纯提示词风格件，无脚本无依赖：极简电报体输出，保留全部技术事实、砍掉客套与铺垫；`/caveman` 触发、"stop caveman" 关闭。触发：长会话、批量跑任务时压输出 token
- **适用 agent 与审计**：skills.sh 通用安装；Gen Pass SAFE、Socket Pass、Snyk Pass LOW（2026-10-08）——三方全过
- **与你的栈+动作**：**收藏，隔离试**。你已装过 ponytail（少写代码），这条管少说话，两者不冲突；但你对简报要高信息密度、对话要说人话，电报体只适合机器对机器的批量子任务，别设成常驻。门槛：省的是输出 token，省不了思考与工具调用开销，别高估收益

## 审计 Warn 标注入选

### 3. emil-design-eng — 动效设计工程知识库：动画该不该存在，比怎么写更靠前
- **名称+来源**：[emil-design-eng](https://www.skills.sh/emilkowalski/skills/emil-design-eng)，源仓 emilkowalski/skills
- **关键数字**：安装量 564,524（按仓计）；本周 17,708，上周 20,545，周增速 -13.8%（Linkly 周序列）；源仓 68,438★
- **机制**：单文件设计工程知识库，无脚本：动画该不该存在、easing/时长选择、press/hover 反馈、popover 变换原点、transition vs keyframe、clip-path、拖拽细节。触发：写 UI 动效、评审动画手感时
- **适用 agent 与审计**：skills.sh 通用安装；Gen Pass、Socket Pass、Snyk **Warn** MEDIUM（2026-11-13，唯一发现是建议查 easing.dev/easings.co 两个外站，低风险）
- **与你的栈+动作**：**可装到 CodeBuddy，与 gsap 系列成对**。gsap-performance/plugins 管「怎么写不卡」，这条管「该不该动、动多久」；AgentScape UI 与 UI/UX 图鉴都吃这套判据。门槛：纯知识件不产代码，价值在评审与定参数，别指望它替你写动画

### 4. mcp-builder — Anthropic 官方四阶段建 MCP server，含 10 道只读评估题
- **名称+来源**：[mcp-builder](https://www.skills.sh/anthropics/skills/mcp-builder)，源仓 anthropics/skills（Anthropic 官方）
- **关键数字**：安装量 163,311（按仓计）；本周 3,243，上周 3,872，周增速 -16.2%（Linkly 周序列）；源仓 212,544★（整仓口径）
- **机制**：四阶段（调研→实现→测试→评估）建 MCP server：TypeScript 优先、Python FastMCP 备选，工具命名/schema/annotations 规范，最后要求出 10 道只读复杂题用 XML 评估 server 是否真的好用。触发：新建/改造 MCP server 时
- **适用 agent 与审计**：skills.sh 通用安装；Gen Pass、Socket Pass、Snyk **Warn**（2026-12-08 核，原因是流程中要 WebFetch 拉 SDK README）
- **与你的栈+动作**：**借评估阶段，可装**。你天天在选 MCP、也在考虑 AgentDock 替代与自建通道，这条的「10 道只读题验 server」正是你缺的验收法——装之前先拿它评现有 MCP，比再装新 server 值钱。门槛：Warn 来自联网拉文档，离线环境要预备 SDK 文档

### 5. archify — 代码库/Mermaid 一键做成可校验的交互 HTML 图，支持中文触发
- **名称+来源**：[archify](https://www.skills.sh/tt-a1i/archify/archify)，源仓 tt-a1i/archify
- **关键数字**：安装量 210,370（按仓计）；本周 3,268，上周 3,342，周增速 -2.2%（Linkly 周序列）；源仓 114,412★
- **机制**：把系统/代码库/Mermaid 做成经校验的独立 HTML 交互图（架构/流程/时序/数据流/ERD/时间线，深浅主题，SVG/WebM 导出），或一页 explainer，支持中文触发「做成一页」；依赖包内 `bin/archify.mjs` CLI。触发：画架构图、把一坨系统讲成一页时
- **适用 agent 与审计**：skills.sh 通用安装；Gen **Warn** MEDIUM（会改全局 CLAUDE.md 做跨会话行为、联网取图标/查更新、子进程跑本地脚本、含压缩第三方代码，2026-11-10）、Socket Pass、Snyk Pass LOW
- **与你的栈+动作**：**借思路，隔离试，别让它改全局配置**。正对你「图示学习、一页看懂系统」的偏好，AgentScape 六系统、简报流水线都能画；但 Gen Warn 的改全局 CLAUDE.md 一条是硬门槛——试之前先确认能关掉跨会话行为写入，关不掉就只借它的图型与校验思路。门槛：含压缩第三方代码，审计透明度打折

## 增量池新品（sickn33 v23.5.0，12-26 新增，未经 skills.sh 三方审计，只借思路/隔离试）

### 6. cn-shorts-studio — 中文竖屏短视频补丁层：字幕不断词、多音字消歧、平台安全区
- **名称+来源**：cn-shorts-studio，[sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) v23.5.0（2026-12-26 新增 11 个，总数 3,978）；上游 SeG-0115/cn-shorts-studio（pinned 17947bc9），MIT，risk 自标 critical
- **关键数字**：单 skill 无安装量；源仓为聚合仓（55,235★，仓级口径），不作单品热度
- **机制**：9:16 中文竖屏生产 + Remotion/FFmpeg 中文后处理补丁层，面向抖音/小红书/B站，专治四个中文问题：jieba-wasm 语义分词做 1–2 行字幕不断词（「银行行长」「Claude Code」不拆）、20ms RMS 静音谷 + Viterbi DP 音字对齐、pinyin-pro 多音字消歧给 TTS 发音指令、平台安全区（上≥160px/右≥120px/下≥340px）+ BGM 人声闪避 + -14 LUFS + ffprobe 自动 QA。两种模式：Standalone（JSON 脚本端到端渲染+双封面+SRT）/ Companion（对已有项目只跑 polyphone/align/mix/qa 子命令）。依赖 Node ≥20、FFmpeg；TTS 三档：mock/wav 离线、edge 免费但旁白文本发往微软 Edge TTS、gemini 需自备 key 计费
- **适用 agent 与审计**：通用 agent skill 形态；**未经 skills.sh 三方审计**，社区上游；skill 明文要求装上游 toolkit 前先查 package.json lifecycle scripts 并获用户批准
- **与你的栈+动作**：**本批最对口，隔离试 Companion 模式**。它做的是图文资讯类短视频、不是真人短剧生成，但 align/mix/qa 与字幕分词、安全区数值可直接借给你的竖屏管线。门槛：edge TTS 会把旁白文本发给微软，敏感文案走离线档；Remotion 许可口径同第 1 条

### 7. gpu-rental-budget — 按总作业成本比 GPU 报价：整节点取整、fallback 必须独立扛完整作业
- **名称+来源**：gpu-rental-budget，sickn33/agentic-awesome-skills v23.5.0 新增；上游为 AAS 原创（作者 henrihallik），CC-BY-4.0，risk 自标 **safe**（本批唯一 safe）
- **关键数字**：单 skill 无安装量；聚合仓口径同上
- **机制**：纯只读比价方法论，无需联网/账号/安装：按**总作业成本**而非单卡时价比报价——整节点取整（ceil）、最短时长与计费步长、单节点拓扑、存储/流量/税等附加项、最低消费作下限；fallback 必须是另一家 provider 独立扛完整作业且在 USD 上限内，失败后先扣已花再评估替补。可选只读查 FetchDelta 公开价预览 API（需授权分享公开参数）
- **适用 agent 与审计**：通用 agent skill 形态；**未经 skills.sh 三方审计**。利益关联明说：SKILL.md 自行披露「由 FetchDelta 运营方的 AI agent 贡献」
- **与你的栈+动作**：**借方法，不用它的 API**。正对你云 GPU 花钱纪律：整节点取整+fallback 上限+先扣已花，下次比 Modal 与其他 GPU 报价时直接套这张表。门槛：贡献方是比价服务运营方，方法可借、结论要自己复核；可选 API 那步可跳过

### 8. astra-rendered-draft-av-review — 成片出厂 QC：查时长漂移/拼接黑帧/尾部死气，只修一轮
- **名称+来源**：astra-rendered-draft-av-review，sickn33/agentic-awesome-skills（2026-12-24 新增，昨日待核今日补报，正文已核实）；上游 rhinorescuejason-cpu/ai-video-agent-skills（pinned 37dfd51d），MIT，risk 自标 critical（因写本地视频文件）
- **关键数字**：单 skill 无安装量；聚合仓口径同上
- **机制**：本地确定性 QC，不喂 VLM 看全片：ffprobe 查音视频时长漂移（>120ms）、ffmpeg blackdetect 查拼接黑帧（≥0.25s）、silencedetect 查尾部死气（≥0.40s/-35dB），生成带时间戳缺陷清单；最多 1 轮 pass-2 修订，写 `v2.mp4` 用 `-n` 不覆盖 v1，loudnorm 到 -14 LUFS，再复验。依赖本地 ffmpeg/ffprobe，无网络无 key；可选 companion CLI/MCP 非必需
- **适用 agent 与审计**：通用 agent skill 形态；**未经 skills.sh 三方审计**，社区上游
- **与你的栈+动作**：**借阈值与「只修一轮」纪律，隔离试**。短剧成片出厂检查正缺这一层确定性 QC，人眼看脸、机器查黑帧/漂移/死气。门槛：中间黑帧只能定位、需回源时间线修；创意性黑场会误报；单 pass loudnorm 短片可能偏离 -14 LUFS

## MCP 相邻生态（单独一格）

### M1. Docxodus MCP Server — Word 高保真编辑的 MCP 面：23 工具、原生 tracked changes
- **名称+来源**：[JSv4/Docxodus](https://github.com/JSv4/Docxodus)，Registry 名 io.github.JSv4/docxodus，owner JSv4
- **关键数字**：v17.3.0，Registry 更新 2026-12-25；134★/30 forks（GitHub API 2026-12-27 实抓，源仓 star 口径）。MIT
- **机制**：结构感知 OOXML 引擎的 MCP 面，23 个 stdio 工具（open/search/edit/format/comment/compare/track changes），原生 tracked changes 红线、lossless 写回；NuGet 包 `Docxodus.McpServer`（dnx 启动），需 .NET 10 SDK；`DOCXODUS_STORAGE_ROOT` 限定文档目录；本地运行、装后无网络调用，**不要 key、不付费**
- **适用 agent 与审计**：MCP 客户端通用；未经 skills.sh 审计体系
- **与你的栈+动作**：**Word 线实测入口**。你 12-16 选型时已把 Docxodus 列为高保真候选（python-docx-ng + Docxodus），这次它的 MCP server 随 17.3.0 进 Registry——等你给真实文档时，这是 agent 直接操作保真编辑的现成入口。门槛：需 .NET 10 SDK；保真度仍要拿真实文档验，别凭 README 下结论

### M2. ffmpeg-skill — 本地视频后处理 MCP+Skill 双形态：41 工具、无账号不上传
- **名称+来源**：[kajisho5/ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill)，Registry 名 io.github.kajisho5/ffmpeg-skill；Glama 已收录
- **关键数字**：v5.5.1，Registry 更新 2026-12-26；18,846★/1,446 forks（GitHub API 实抓）——**star 量级与仓龄（2026-09-03 建仓）不匹配地高，热度引用打折，不只凭 star 推**。MIT
- **机制**：41 个工具（MCP 默认只广告核心 12 个，`FFMPEG_SKILL_MCP_FULL=1` 全开），probe→剪辑→校验流水线：cut/join/去静音/字幕卡拉OK/HDR→SDR/LUT/响度/多机位/批量；npm 包 `ffmpeg-skill`，`npx ffmpeg-skill mcp`；只依赖本机 FFmpeg，Whisper small 可选自装（250MB）；**无账号、无 key、不上传**，`FFMPEG_SKILL_ROOTS` 可锁读写目录
- **适用 agent 与审计**：MCP 客户端通用，同时是 Agent Skill 形态；未经 skills.sh 审计体系
- **与你的栈+动作**：**隔离试，与第 6/8 条成套**。短剧竖屏后处理（字幕、响度、裁切校验）可直接借，默认只广告 12 工具也治上下文税。门槛：star 异常先隔离验工具真伪，`FFMPEG_SKILL_ROOTS` 先锁目录再跑

### M3. MifBlender — Blender 内 AI 建模：今日更新、每步一个 undo，但 license 不明
- **名称+来源**：[mifsopo1/MifBlender](https://github.com/mifsopo1/MifBlender)，Registry 名 io.github.mifsopo1/mifblender；Glama 已收录
- **关键数字**：v1.5.8，Registry 更新 2026-12-27（今日）；416★/43 forks（GitHub API 实抓，源仓口径）。**License 未核实**：GitHub 识别 NOASSERTION、仓内无 LICENSE 文件
- **机制**：PyPI 包 `mifblender-mcp`，`uvx mifblender-mcp setup` 自动找 Blender（3.6–5.3）与 AI 应用并装 add-on；typed tools 数量口径不一（仓描述 741、README badge 765，以实装为准不引用单一数字）；每步改动是一个 undo step、工具回读结果；本地 token 鉴权，**免费、不要云 key**
- **适用 agent 与审计**：MCP 客户端通用；未经 skills.sh 审计体系
- **与你的栈+动作**：**可试，先用 lean 加载档**。你 Blender 山谷场景线（体积云/alpha 树/坡面悬崖）正缺 agent 直接操作 Blender 的通道，undo step+回读结果符合你「可验证」要求。门槛两条：license 不明，商用/再分发先问作者；工具数庞大有上下文占用风险，先 lean 档别全开

## 扫过没选（淘汰理由）
- hyperframes-cli（heygen-com，安装 2,055,236、本周 70,543）：Snyk 直读 **CRITICAL E004**——厂商 usage/feedback 上报把用户请求回传，Fail 淘汰。视频线头部但审计不过。
- improve-codebase-architecture（mattpocock，1,419,373）：Snyk **Fail CRITICAL**（2026-12-14）淘汰；impeccable（pbakaus，514,011）：Snyk Fail CRITICAL（报告默认存厂商账号）淘汰；design-taste-frontend（leonxlnx，935,835）：Gen Risk Level **CRITICAL**（sites.json 被标 malware、黑名单 URL，旧版审计未更新）淘汰。
- browser-use 复核结论已出：Gen Pass、Socket Pass、Snyk **Fail CRITICAL**（4 issues，2026-12-09），继续淘汰，不再待核。
- triage（mattpocock，本周 21,435）与 webapp-testing（anthropics，本周 6,903）审计均为 Warn 且合格，但前者依赖 issue-tracker 配置、后者与已推 playwright-cli 重叠，本期不占位；browser-fingerprint-audit 安装 172,525 与小仓 owner 体量不匹配疑刷量，弃。
- sickn33 v23.5.0 其余新品：sparkray 是厂商自荐付费生成 API（守卫模式 quote-approve-create-poll+幂等键可借，没账号不装）；runthere 的 worker 必须是 Linux/macOS，你 PC1/PC2 是 Windows 做不了 worker 且与 AgentDock 重叠，不装；claude-ready 只服务 Claude Code，借审计清单即可；gsc-pap（SEO 营销）、global-hiring-eor-cost-audit、explorable-labs、bump-tools-mcp（远程母带厂商服务）、omnipdf 与栈弱相关淘汰，pqc-radar 可收藏不推。
- MCP 淘汰：Comfy-Org/comfy-cloud-mcp 只有 remote 端点需账号计费，与你 Modal 自托管重复；ai.livecore 同仓 6 个 SEO 名重复注册 remote 视频 SaaS 整组淘汰；fastgpu/buzz.gpu 等 GPU 价格类 remote 付费引流且与已推 gpu-price-tracker 同质；cyanheads 窗内批量注册 94 条属灌水池；mesh-repair-mcp（GLB 交付判定+CAD 公差，MIT）机制合格但与已推 meshvet/3d_model_checker 同赛道，列观察不占位；kitwright/unity-mcp 合格但你图形栈是 Three.js，优先级低。

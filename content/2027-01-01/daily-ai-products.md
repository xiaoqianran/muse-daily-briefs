# 每日新 AI 产品 · 2027-01-01

扫描范围：Product Hunt 美西 2026-12-31 跨年榜只有 8 个 featured（全榜中位约 158 票，hunted.space 2027-01-01 06:10 UTC 快照）；There's An AI For That Today 28 条，过滤版本更新/Ad/新闻后无新品入选（plori v2.1.0、PalaPili v2.0 等均为版本更新）；Uneed 12-31 上架抽查十余条（365vox、Lastbrowser、BugTape 等），只有 BugTape 与你的 agent 栈直接相关；ai-bot.cn 最新收录抽查（Qwen-Audio-4、Flova Koda、SciDraw、updream 等），Qwen-Audio-4 属模型线不重复报，Flova Koda 昨日因定价未核未入选、今日核清后补入；Future Tools 当日条目未抽取到可用校准结果。入选 8 个。

## 1. Unsloth Creative Studio — 本地一站式图/视频/音频生成
- 链接与来源：https://unsloth.ai/download（PH #4）
- 关键数字：PH 165 票 / 10 评论（hunted.space 2027-01-01 06:10 UTC，12-31 榜）；12-30 随 v0.1.944-beta 发布；GitHub 约 8.6 万 stars（第三方 12-31 核查）。
- 做什么：Unsloth Desktop 新增 Images/Video/Audio 三页，本地跑 FLUX.3 Image Klein、Qwen-Image-2.1、MiniMax-H3、LTX-2.5、Wan、Kokoro/PocketTTS、ACE Music 等，带 LoRA、inpaint、超分、声音克隆，并对外提供 OpenAI 兼容端点。机制是 GGUF 本地推理、新装不再默认下 PyTorch（省 1–2GB）；与 ComfyUI 的差是零节点、零订阅的成品工作台，代价是可控性远不如节点图。门槛数字：语音纯 CPU；图片约 8GB 显存或 16GB 内存 Mac；H3 有声视频号称 8GB 显存 + 约 40GB 空闲内存（53GB 下载，作者口径未实测）。
- 定价/开源：应用免费开源（核心 Apache-2.0、Desktop/Studio 界面 AGPL-3.0），无遥测、可离线；但每个模型许可证独立，H3 社区许可证排除美/英/欧盟/韩，Qwen-Image-2.1 仅研究用，FLUX.3 Klein 商用限年收 <500 万美元——「应用免费≠模型随便商用」。
- 与你栈的关系+动作：**试用（有门槛）**。它把 H3 本地低显存路线做成一键产品，正好对照你 Modal PRO 6000 上的 H3/Pika 方案；先在 PC2 用小模型验速度与画质，别拿它替代 ComfyUI 节点工作流，更别在未读模型许可证前出商用片。

## 2. 0security — 开源 AI 安全 agent：找洞、写修复、跑你的测试
- 链接与来源：https://www.producthunt.com/products/0security（PH #2，官网 0.security）
- 关键数字：PH 177 票 / 17 评论（同上快照）；GitHub 约 2,067 stars（12-31 核查），v0.49 于 12-29 发布；作者称其 agent 找到 30+ 个未知 Linux 内核漏洞（作者口径，无独立复现）。
- 做什么：审查代码、依赖和 AI agent 配置（隐藏字符、过宽权限、未锁定 MCP 启动器），给出证据、在分支上写修复、跑你的测试，有 Docker/Podman 时在隔离容器里真跑 exploit 验证；还能红队你的 AI 应用。差在传统扫描器只给告警清单，它给「证据+修复分支+测试结果」闭环，且自带预算闸（`--plan` 预估、`--budget` 封顶，GitHub Action 默认 $5）。
- 定价/开源：核心 MIT/Apache-2.0 免费，自带模型 key/Codex 登录/本地模型；enterprise 目录需付费 key，托管版约 $5/PR。文档写的 `npx 0security` 实际未上 npm，别照抄。
- 与你栈的关系+动作：**收藏，值得小试**。AgentScape 和 tools 都是 agent 写的代码多，先对一个小仓设 $2 预算跑 PR 模式，看误报率再决定是否进 CI；注意它报告里 Confirmed 只是模型判断、Verified 才是真跑过 exploit。

## 3. ActionMeshV2 by Meta — 视频动作驱动 3D mesh/3DGS
- 链接与来源：https://github.com/facebookresearch/actionmeshv2（PH #7，破格入选：票数低于中位，但与 AgentScape 3D 线强相关）
- 关键数字：PH 92 票 / 2 评论（同上快照）；代码与权重 12-21 公开，HF 有在线 demo；作者称端到端比 ActionMesh 快 11 倍（8s 对 91s，作者口径）。
- 做什么：给一段视频生成会动的 3D 资产，或把视频动作套到你自己的 textured mesh/3D Gaussians 上，输出 glTF（每顶点 ≤4 关节）或逐帧 morph target。机制是把身份与姿态解耦、每帧只用 128 个形变节点描述动作，长片段不易漂移；与纯视频生成模型的差是产物是可进引擎的 3D 资产，不是像素。
- 定价/开源：代码权重免费公开，但 FAIR 非商用研究许可证，产物也不能商用；需 NVIDIA GPU + PyTorch ≥2.4。
- 与你栈的关系+动作：**收藏/原型验证**。这正是 AgentScape「视频→可交互 3D 实体」缺的一环，可与 HY-World 替代方案对照：先用 HF demo 喂一段 H3 生成的角色视频，看导出 GLB 的拓扑与动作质量；许可证决定它只能做预研，不能进产品。

## 4. Flova Koda — 桌面 AI 视频剪辑台，可接本地 Claude Code/Codex
- 链接与来源：https://koda.flova.tv/（ai-bot.cn 收录，无热度字段；12-28 发布，昨日定价未核、今日核清）
- 关键数字：ai-bot.cn 无票数/Saves；官方发布帖浏览量超 135 万（第三方转述，未独立核）；支持 Apple 芯片 Mac 与 64 位 Windows。
- 做什么：自然语言下指令完成素材语义搜索、多机位声音同步、采访精剪、卡点快剪、圈选局部修改、复刻 AE 特效，时间线仍可手改；集成 Seedance/Kling 等生成模型，并能通过 ACP 接入本地 Claude Code、Codex、Antigravity、WorkBuddy。与云端一键成片的差是「桌面多轨时间线 + 本地 agent 驱动」，剪辑决策可回退、可手改。
- 定价/开源：闭源；软件免费下载，云端模型耗积分，Starter 约 $20/月（新人首月 $12，年付约 $17/月等值，约 2,000 积分/月，12-28 页面口径，活动价会变），订阅积分 30 天过期。
- 与你栈的关系+动作：**试用**。短剧线正缺「生成之后怎么剪」这一环，它能接你已有的 Codex/Claude Code；先用一集已有素材试粗剪，重点验中文素材语义搜索和时间线导出是否可控，积分过期规则先算清再订阅。

## 5. Firecrawl People Search — 在 ChatGPT/Claude 里搜 2.5 亿+ 人物档案
- 链接与来源：https://www.producthunt.com/products/extract-by-firecrawl（PH #1）
- 关键数字：PH 230 票 / 20 评论（同上快照，跨年榜第一）；12-28 上线，覆盖 250M+ 档案、65+ 数据源自动 fallback（官方口径）。
- 做什么：通过 Firecrawl Alexandria 数据目录，把 Apollo、FullEnrich、Hunter 等人物/公司数据源做成 ChatGPT 插件与 Claude 连接器，一句 prompt 按角色/公司/地点找人并解锁工作邮箱。差在 Clay 类工具要学工作流界面，它把 enrichment 塞进 agent 对话；但数据是转售第三方 broker 的，不是 Firecrawl 自有。
- 定价/开源：闭源；Free 1,000 credits/月免卡，Hobby $19/月起；搜索免费、解锁一人联系方式约 30 credits，即免费额度约够 25–33 个带邮箱联系人/月。
- 与你栈的关系+动作：**忽略（除非要找人）**。与你的开发/3D/视频栈弱相关，唯一可借鉴的是「把数据目录做成 agent 工具 + 按 credits 计量」的产品形态；真要找合作者时用免费额度即可，别为它开订阅。

## 6. blood-dav — 单二进制 WebDAV，给每个 agent/CI 一个临时文件服务
- 链接与来源：https://www.producthunt.com/products/blood-dav（PH #3，非 AI 本体、属 agent 基础设施）
- 关键数字：PH 170 票 / 24 评论（同上快照）；v0.7.0 作者基准称服务器 CPU 时间比 Apache 少约 30%、启动 <2ms、包约 1.1–1.2MB（作者口径，未独立复现）。
- 做什么：用新系统语言 Blood 写的独立 WebDAV 服务器，一个二进制、零运行时依赖，macOS/Linux 可用；`--memory --port 0` 每进程起一个隔离的临时文件服务，强 ETag 冲突检测、Class 2 锁、断点续传。与 Apache/Nginx 常驻配置的差是「用完即弃」：每个 coding agent/CI job 一个实例，不抢端口、不留状态。
- 定价/开源：免费开源（MIT）；但 Blood 语言本身 pre-alpha、加密/TLS 未审计，作者明说只放可丢弃数据。
- 与你栈的关系+动作：**收藏观察**。多 agent 并行时给每个 worker 一个隔离 scratch 文件区是个好原语，AgentScape 的资产交换可借鉴；现在别上生产，等 Blood 过 1.0 或有独立审计再评估。

## 7. Notion Custom Blocks — 描述一句话，在 Notion 里长出小工具
- 链接与来源：https://www.producthunt.com/products/notion（PH #5；12-16 beta 发布，延后上榜）
- 关键数字：PH 150 票 / 13 评论（同上快照）；仅 Business（$20/席/月年付）与 Enterprise 可用，Workers 需开启。
- 做什么：custom block 是跑在 Notion 页面内、连着实时数据库的小 web app，可做仪表盘、组织图、自定义表单/视图/全屏页；三种造法：Notion AI 描述生成、Claude Code/Codex 等外部 coding agent 构建部署、或 `ntn` CLI 手写。差在普通 embed 是静态的，它能读写工作区数据；外部 agent 构建不耗 Notion credits。
- 定价/开源：闭源；Business $20/席/月（年付）起，beta 期 Workers 免费，之后按 credits 计（$10/1,000）；查看/使用 block 不耗 credits。
- 与你栈的关系+动作：**忽略**。你不在 Notion 里做产品，为它升 Business 不值；可借鉴的只有形态——「agent 造的小工具住在数据旁边」，与 AgentScape 的 capability 思路同源，看一眼即可。

## 8. BugTape — 生产 bug 证据直达你的 coding agent（MCP）
- 链接与来源：https://bugtape.ai/（Uneed 12-31 上架；Uneed 票数未抽取到，无热度证据，凭与栈相关性破格）
- 关键数字：Uneed 12-31 上架（票数未核）；Free 档 100 个新 issue/月、150 credits/月；产品 10 月已公开、MCP 10-01 上线，非全新首发、是新上 Uneed。
- 做什么：把用户上报与自动捕获的浏览器错误/失败请求按同一故障合并成一个 issue，带 DOM 事件回放（非视频）、网络请求、console 与堆栈，Node/Python SDK 补服务端错误；coding agent 经 MCP（`npx -y bugtape connect claude`）读证据、开 PR，你审。与 Sentry 的差是它不做 tracing/logs/APM，专做「给 agent 的可复现证据包」，且不自己生成修复。
- 定价/开源：闭源托管；Free $0 免卡，预付 $10/2,000 credits（不过期），Pro $29/月含 10,000 credits 与免费 agent 读取；Free/预付档 agent 读一个 bug 耗 2 credits。
- 与你栈的关系+动作：**收藏**。tools/tools-002 若上线给真实用户，这类「bug 证据→agent 修复」闭环比堆日志有用；先用免费档接一个小站验回放质量，别与 Sentry 二选一、它定位是并行补充。

未入选备忘：Murror: Practice Care（PH #6，120 票，与栈弱相关）；Stem Fission by Meta（PH #8，70 票，HN 线已深读不重复）；TAAFT 的 PalaPili v2.0/plori v2.1.0 为版本更新且多为模型聚合，不算新品；ai-bot.cn 的 Qwen-Audio-4 属模型线、SciDraw 无热度且与栈弱相关；Uneed 的 365vox/Lastbrowser/Next U 等无票数证据且多为套壳/营销向。

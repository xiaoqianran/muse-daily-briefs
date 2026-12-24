# 每日新 AI 产品 · 2026-12-24

扫描范围（2026-12-24 14:10 CST）：Product Hunt 美西 12-23 榜 26 个 featured（HuntMonitor 12-23 18:21 PT 快照，榜单仍在更新；前十中位约 110 票）；There's An AI For That 当日流以版本更新为主（Claude Code、Kimi Code 等），过滤后无新品入选；Uneed 12-23 抽查约 10 条（最高 Hyper Fast 27 票，多为营销/SEO/套壳，Monid 为付费 API 聚合按规则淘汰）；ai-bot.cn 只有马良写作等付费收录、无热度字段，未入选；Future Tools 12-23 校准为大厂模型/新闻线（GPT-Ada 等已在其他简报覆盖）。入选 7 个，全部来自 PH；其中 Bob 票数低于中位，靠 GitHub 多源热度破格，理由写在条内。Mistral 5（215 票）、Muse Glimmer 1.5（92 票）是模型线，已在 AI 技术/HF 线覆盖，不重复报。

## 1. Playyy — 一块画布出帖子、deck、网站，生成完还是可编辑图层

- 链接/来源：https://playyy.ai（定价页 playyy.ai/pricing）；Product Hunt 美西 12-23 榜 #1，254 票 / 39 评论（HuntMonitor 12-23 18:21 PT 快照）。
- 做什么：给一句 brief，它在同一块无限画布上生成社媒帖、产品图、PPT、文档、表格、网站；结果不是拍扁的 JPEG，而是真实图层——点某个元素说「改成蓝色」只改那一处，背景/主体/文字可拆层；贴上你的网址自动建品牌包（logo、配色、字体）套到全套素材；PDF/Word/PPT/Excel 可导入成可编辑设计。导出 PNG/JPG、可编辑 PPTX、PDF、XLSX，网站发分享链接。底层跑 GPT Image、Nano Banana 等现成模型，它卖的是「生成后可编辑 + 一套素材同风格」，不是新模型。
- 定价：免费 25 credits/天、最高 2K、无水印、同时 1 个任务，但仅限个人用途、无商用授权；Basic $18/月（年付 $15/月，1,800 credits + 100/天）、Pro $48/月、Mega $98/月，付费才有商用授权和 4K（12-24 读其定价页的第三方核查口径；单图约 4–30 credits 随模型浮动）。
- 与你的关系/动作：**收藏，免费档先试**。你做短剧封面、daily-assets 素材时，「生成完改一个字不用重抽」正是现在 GPT Image 流程最痛的点；但免费档不能商用、credits 消耗不透明，先拿 25/天验证拆层质量（尤其中文文字图层），过关再考虑 Basic。注意它和下面 Ideogram Layerize 是同一趋势的两种打法：Playyy 是整套工作台，Layerize 是单点 API。

## 2. Claude 3D Builds — 聊天里描述物体，出可打印的 STL/3MF/STEP（12-21 发布，PH #5）

- 链接/来源：Claude 内 beta 功能（定价 claude.com/pricing）；Product Hunt 美西 12-23 榜 #5，126 票 / 2 评论（HuntMonitor 快照同上）。
- 做什么：Anthropic 12-21 随 Opus 5.6 一起上的新 artifact 类型：用文字、照片、草图或已有 CAD 文件描述物体，Claude 在聊天里生成可编辑 3D 模型，带物理模拟的「Try it」视图（推拉测试），可要求做应力测试估哪里会弯/断，最后导出 STL（只有形状）、3MF（带颜色和打印设置）、STEP（给 CAD 软件，无特征历史）；导入支持 STEP（最大 400MB）、STL、3MF、OBJ，聊天里可附 DXF/SVG。限制写得很直白：应力测试一次只看一个零件，不算关节、倾倒、冲击，填充率也未必算准；STEP 导出可能残留已删零件的数据，保密设计官方建议改用 STL/3MF。
- 定价：无单独收费，含在 Pro $20/月（年付 $17/月）、Max $100/月、Ultra $200/月里；Free、Team、Enterprise 没有。每个设计消耗的用量额度明显高于普通聊天（12-22 官方定价页口径）。
- 与你的关系/动作：**有 Pro 就试，没有不为它开**。对 AgentScape 的价值不在打印，而在对照：大厂把「生成→物理验证→导出」做成聊天内闭环，正是你「AI 操作真实状态且能证明」那条线的消费级版本；但它的验证是估算、不可复现、STEP 无特征树，和你要的证据链不是一回事。试的时候只测一件事：导出的 STEP 进 Blender/Three.js 后几何是否干净。

## 3. Devin for iPhone and iPad — 手机上派活、收推送、审 PR 直接 merge（12-22 上架，PH #4）

- 链接/来源：https://devin.ai（App Store 免费下载）；Product Hunt 美西 12-23 榜 #4，128 票 / 4 评论（HuntMonitor 快照同上）；TechCrunch 12-22 报道。
- 做什么：Cognition 的云端 coding agent Devin 出了原生 iOS/iPad app（9-28 起 waitlist beta，85 天后正式上架）。手机只是遥控器：语音或打字派任务，Devin 在云端自己的机器上跑，关 app 不中断；需要你决策时推送到「Needs」队列；PR 可以在手机上看 diff、让 Devin 先审、然后直接 merge。带实时语音会话。云端有 macOS 虚拟机，能构建 SwiftUI 并跑 iOS 模拟器测试。
- 定价：app 免费；**别在 app 内订阅**——iOS 内购 Pro $25.99/月、Max $259.99/月，官网同档 $20 / $200，每月多付约 30%（Max 一年多 $719.88）；Free 档有轻量额度，Teams $80/月。Bots（常驻 agent 团队）在 Max/Teams，Pro 没有（12-22 定价页口径）。
- 与你的关系/动作：**忽略产品，记住形态**。你已有 PC1/PC2 + CNB 的 agent 派活链，Devin 的云端沙箱替代不了你本地机器上的真实环境；但「派活→推送决策→手机 merge」这个闭环，和昨天报的 Google Antigravity Mobile 是同一周的同类动作——移动端正在变成 coding agent 的审批终端。真要试只用 Free 档，且订阅走官网。

## 4. Lelu — 给 Claude Code / Codex 的工具调用加一道授权闸（PH #10，开源）

- 链接/来源：https://github.com/Lelu-ai/lelu ，官网 lelu-ai.com；Product Hunt 美西 12-23 榜 #10（票数未抽取到，介于 #9 的 92 票与 #11 之间）。
- 做什么：开源授权引擎，插在 agent 和真实世界之间：每次工具调用执行前先过 Lelu，返回四种决定之一——放行、拦截、转人工批准、改走更安全的沙箱动作。`npx -y lelu-mcp setup` 给 Claude Code/Codex 装 hook，拦递归删受保护路径、force-push、读 `.env` 和 SSH 私钥；默认 shadow 模式只记录不拦截，确认无误再开 enforce。人工批准绑定到被审的那次确切调用参数，agent 不能拿批准去执行改过参数的版本；读过敏感文件后会话被标记，后续外发自动转人工审。策略可用 YAML、OPA/Rego、Cedar、CEL 写，它定位是补在 OPA/Cedar 旁边（加人工批准 + 审计），不是替代。也有 MCP proxy/gateway 模式给任意 MCP server 把关。短板它自己写了：它只给决定，agent 那侧必须真的服从；Codex 的 hook 不能「询问」，只能直接拦。
- 定价：自托管 MIT 开源、免费、无限调用、无需账号；云版 Free 1,000 次授权/月，Starter $20/月（10 万次），Growth $99/月（100 万次），超量 $0.50/千次（12-23 厂商口径）。
- 与你的关系/动作：**值得在 PC2 上 shadow 模式试一周**。你的 agent 经常在 PC1/PC2 上跑 shell、推 GitHub、碰密钥文件，Lelu 的「先记录一周看它会拦什么」正好零风险验证；shadow 日志如果全是误报就删，是真拦截就开 enforce。门槛：只装 PC2、不装 PC1，enforce 前先看满一周日志。

## 5. Ideogram 4.6 Layerize — 一张扁平图拆成背景 + 透明前景层 + 可编辑文字（12-22 发布，PH #12）

- 链接/来源：https://ideogram.ai/models/ideogram-4.6-layerize ；Product Hunt 美西 12-23 榜 #12（票数未抽取到）。
- 做什么：把一张成品图（海报、缩略图、广告）拆回图层：重建的干净背景（被物体挡住的部分靠模型补画，是猜的不是恢复的）、每个前景物体一张透明层、按后到前顺序带精确坐标和旋转角返回，可选把文字拆成可编辑文本（结构化 JSON）。API 是 `POST https://api.ideogram.ai/v2/design/layerize/ideogram-4-6`，12-22 同时上了 fal.ai 和 ComfyUI 官方 partner 节点 `IdeogramLayerizeApi`（ComfyUI v0.50.0，PR #18642）；注意 ComfyUI 节点版是纯栅格、会丢输入透明度、没有 editable_text 开关，要文字层得走直连 API。层数由模型自己决定（最多 130 层），同一张图跑两次层数可能不同。
- 定价：API $0.04/图（含背景）+ $0.03/前景层，计费到 30 层封顶 $0.94/图，1K 和 2K 同价；8 层典型广告 $0.28/张。无免费额度，pay-as-you-go 最低充 $10、credits 有效期 365 天（12-22/23 官方模型页口径；其 API 定价页当时还没列 4.6 这一行，批量前先用 dry_run 拿报价）。
- 与你的关系/动作：**收藏，ComfyUI 节点先白嫖验证**。短剧海报、封面图改字改构图时，拆层比整图重抽稳；但背景补画质量和中文文字拆分都没实测。动作：先在 ComfyUI 里拿一张自己的海报跑 partner 节点看拆层质量（按层计费，单张几毛钱），中文文字拆不准就只用它拆物体层、文字自己重排。

## 6. Cherrypick — 把截图参考圈选标注，变成 coding agent 能读的设计简报（PH #13，开源）

- 链接/来源：https://cherrypick.tolgahanbora.com ，仓库 https://github.com/tolgahanbora/cherrypick ；Product Hunt 美西 12-23 榜 #13（票数未抽取到）。
- 做什么：免费、开源、local-first 的视觉参考板：把截图/网页参考拖进来，圈选你想要的区域、加标注、标出「不要抄」的 ignore 区域，本地提取色板和尺寸等 design tokens，导出成结构化简报（PNG、复制 prompt，或经只读 MCP server 给 Cursor/Claude Code/Codex 读导出的备份文件）。有 Chrome 扩展从任意网页圈选区域送进板子，还有参考图 vs 实现的视觉对比页。它不调任何外部视觉 API，数据只在浏览器 IndexedDB 里——代价是没有云同步，MCP 读的是你手动导出的文件、不是实时板子，loopback 同步还是实验性。版本 1.0.0-beta.1，粗糙是明说的。
- 定价：MIT 开源，完全免费，无付费档、无需账号。
- 与你的关系/动作：**直接试，零成本**。你给 agent 派前端活时经常是「照这个截图做」，agent 抄错区域是常事；Cherrypick 的圈选+ignore+token 提取正好把「像这样」变成结构化指令，和你 12-21 学的那套 UI/UX 描述词是互补的——词说不清的用圈的。门槛：先用网页版手动导出 prompt 试一次，MCP 那条链等 beta 稳了再接。

## 7. Bob — 1.16MB 单文件 3D 引擎，专为 agent 写脚本驱动（PH #16，破格入选）

- 链接/来源：https://github.com/Bndrwe/bob ，PH 页 https://www.producthunt.com/products/bob-6 ；Product Hunt 美西 12-23 榜 #16，72–78 票（两个第三方快照口径不一，低于当日中位）；破格理由：GitHub 12-20 已约 1,900 stars / 175 forks，多源热度成立，且与你的 3D 线直接相关。
- 做什么：一个 1.16MB、无依赖的单文件程序，建模+打光+CPU 路径追踪渲染全在里面，MIT 开源。用法不是给人点界面：coding agent 写几行 Bob 脚本（`bob spec` 一屏讲完整个语言，约 1,300 tokens），Bob 执行后逐部件回报检查结果——是否闭合实体、几个洞、体积、包围盒、部件是否贴太近——agent 据此自己改错再跑。输出图片/GIF/视频和 GLB/STL/OBJ/3MF。shell 直接跑，也可作 MCP server，安装脚本顺带装 Claude Code 的 SKILL.md。脚本语言仿 Sculta 的 Sculta-Pipe（README 称 719 个 Sculta 示例里 596 个结果一致）。原生只支持 64 位 Linux，macOS/Windows 走 Docker 或 WSL。作者自测 32 个小零件全流程约 2.9ms vs Blender 4.0.2 约 637ms（约 220 倍）——这是作者在共享 4 核 Xeon 上的自测、且对应旧版本，只当量级参考。背景也要知道：它蹭了 Anthropic 12-17 开源 Rattle 语言的热度，repo 12-18 建、两天 1.9k stars，stars 里有多少是叙事红利说不清；版本还是 0.1.x。
- 定价：免费，MIT 开源。
- 与你的关系/动作：**在 CNB Linux 上隔离试，别装 PC1/PC2**。它和 AgentScape 是同一种思想的最小实现：「agent 操作 → 引擎回结构化证据 → agent 自纠」，它的逐部件几何报告（闭合/洞/体积/包围盒）值得对照你的 PartCollider/验证环看字段设计；但它做的是脚本化建模、不是交互场景，替代不了 Three.js 那条线。试的门槛：CNB 上跑通一个 `bob eval` 出 GLB + 读它的 JSON 报告，半小时内完事，不行就弃。

## 扫过没选

- RunEvr Collaborative Boards（177 票/107 评论，评论量全场最高）：通话里的协作白板，与你的栈弱相关。
- Speechless（117 票）：Mac 摄像头静默口型听写，Mac-only 且场景窄；Things MCP（110 票）：给 Things 待办接 AI，你不用 Things；YoLearn Live Tutor（108 票）：教育消费品；Osaurus（87 票）：手机打电话给本地 agent，形态有趣但票数在中位下、无开源/定价证据，观察。
- Statefold（#17）：云端跑 Claude Code/Codex、用你自己的订阅、机器 $0.10–0.55/小时、链接 GitHub 送 $10——东西对你的 CNB 派活链有参考，但它是 11-25 首发、本次是 PH 复推，不是新品，不占新品名额；真想试它的 $10 免费额度还在。
- Uneed 的 Monid（一个 skill 接 5,000+ agent 工具 API、按次付费）：API 聚合转售，按规则淘汰；ai-bot.cn 马良写作（长篇小说 agent）：付费收录无热度，且与你短剧线不重合。

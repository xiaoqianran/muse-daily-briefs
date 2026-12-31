# 每日新 AI 产品 · 2026-12-31

## 扫描范围

- **Product Hunt**：美西 2026-12-30 榜，19 个 featured（PHLL/hunted.space 口径），票数取美西 12-30 22:11 PST 抓取、尚未定榜；featured 中位 84 票（第 10 名），AI 相关候选人工判定中位约 86–88 票（近似，非官方 AI 类中位）。入选 7 个，其中 5 个达中位以上、2 个破格并注明。
- **There's An AI For That**：Today 流 35 条混流，Ad 位至少 6 个、版本更新与新闻/融资/硬件条目占大半，Saves 数字抽取失败无法归属；过滤后无可验证新品，入选 0。
- **Uneed**：12-30 上线 24 个候选，SEO/营销向约 19 个淘汰；最高 Boil 47 票，未入选（见文末）。
- **ai-bot.cn**：「最新AI项目」第一页 10 条 + 首页最新收录 6 条，深读 6 个详情页；无热度字段，靠收录时间与介绍完整度。入选 1 个（破格，无热度证据）。Qwen-Image-3.5 已在今日 AI 技术简报、Concat 已在今日 GitHub 简报、MOBIUS-1 Flash 已在 HF 线报过，均去重不重推。
- **Future Tools 校准**：12-29/12-30 新闻 9 条，真正新产品只有 Idea Grasp（多模型 MCP 聚合网关，属聚合接入非新能力，未入选）；工具库新条目只有月份、无日期、票数均为 1，只能校准方向。

本期入选 **8 个**。

## 1. Bloodmotion — 不用浏览器把 HTML 转成视频（PH #3）

- **链接/来源**：https://github.com/bikinmotion/bloodmotion ；PH https://www.producthunt.com/products/bloodmotion
- **关键数字**：PH 美西 12-30 榜 #3，166 票 / 19 评论（12-30 22:11 PST 口径），远高于 featured 中位 84 票。
- **做什么/机制**：自研 HTML/CSS 引擎逐帧绘制 HTML、CSS、SVG、canvas、WebGL 与 GSAP 动画，命令行输出 MP4/WebM/MOV/GIF/PNG 并带声音，不依赖 Chrome、Puppeteer 或 GPU。卖点是增量重渲染：作者口径称 3,600 帧影片改一个词只重绘 300 帧、60 秒 1080p60 在 8 核机器 16.1 秒（作者自报，未独立验证）。与 Remotion/HyperFrames 的差别在渲染管线：那两家靠浏览器逐帧截图或 React 渲染，它自带引擎。
- **定价/开源**：免费开源，Apache-2.0；Linux、Apple Silicon macOS、Windows。
- **与你栈的关系+动作**：**试用**。短剧/ComfyUI 出片后加程序化片头、字幕、信息图包装层正对口，也适合 agent 自动生成说明视频。门槛：先拿一个简单 HTML/GSAP 场景验证 WebGL、字体与中文排版，再考虑进管线。

## 2. Left on README — 审计你怎么用 coding agent、花了多少钱（PH #4）

- **链接/来源**：https://www.producthunt.com/products/left-on-readme
- **关键数字**：PH #4，137 票 / 20 评论（12-30 22:11 PST 口径）。
- **做什么/机制**：读取本机已保存的 Claude Code、Codex、OpenCode、Gemini CLI、Copilot CLI 等聊天记录，统计你让 agent 等多久、重复问什么、哪些问题没被回答，汇总 tokens、subagents、MCP 调用，并按 API 价格估算成本。全部本地运行、不上传。差别：不是又一个 coding agent，而是对协作习惯本身的本地审计。
- **定价/开源**：免费开源（PH 价格 0 USD），`npx left-on-readme` 直接跑；许可证未在 PH 文本确认。
- **与你栈的关系+动作**：**试用**。你多子代理并行跑简报与开发，正好复盘 token 浪费与 MCP 调用分布。注意订阅制实际花费与 API 价估算不同，问题识别准确率未独立验证。

## 3. workflou — 把 AI 写的代码解释成业务流程图（PH #5）

- **链接/来源**：https://workflou.com/ ；PH 美西 12-30 榜
- **关键数字**：PH #5，130 票 / 27 评论（12-30 22:11 PST 口径）。
- **做什么/机制**：读取应用代码，把注册、支付等流程画成图：谁触发、检查什么、保存什么、哪里会拒绝用户；点步骤可看背后代码行并把代码行发给 AI。发布页称先追踪代码本身、AI 只负责说成人话。与 DeepWiki/GitDiagram 偏文件结构不同，它偏运行时业务流程、守卫条件与数据写入，解决「vibe coding 能跑但说不清为什么」。
- **定价/开源**：无免费版；在线版 $15/月含 AI，Mac 本地版 $99 一次性（可接 Claude/GPT/Gemini/Ollama/LM Studio），Enterprise $29/seat/月。未见开源证据。
- **与你栈的关系+动作**：**收藏观望**。对 AgentScape、tools、Modal 周边代码的流程理解有价值，但无免费额度；先看官网示例，真要审计一个 AI 生成的大仓库再付费。

## 4. Tesser — 每个 worktree 一台云机器（PH #8）

- **链接/来源**：https://tesser.sh/claude-code-cloud ；PH https://www.producthunt.com/products/tesser-2
- **关键数字**：PH #8，86 票 / 4 评论（票数 12-30 22:11 PST、评论 18:28 PST 口径），在 featured 中位线附近。
- **做什么/机制**：每个 git worktree 配一台独立 Linux VM，本地编辑、文件同步远端、测试构建在 workbench、dev server 在独立 box，避免多 agent 抢端口和本机 CPU；支持 Claude Code、Codex、Cursor、Copilot、Devin。差别：Codespaces 是整套工作流上云，E2B 是 API sandbox，Tesser 是本地编辑 + per-worktree 远端执行。
- **定价/开源**：Free $0（首个 org 一次性 $5 credit、无需卡、最多 3 台同时 awake）；Pro $20/月含 $20 usage，Max $100/月，Ultra $500/月；机器 small $0.045/小时起按秒计费、睡着不收费。未见开源证据。
- **与你栈的关系+动作**：**可小额试用**，与并行子代理、AgentScape 多分支验证相关；但先确认与现有 AgentDock/CNB 路线是否重复，且机器睡 16 小时会被删除，唯一副本不要放上面。

## 5. CPM-o Desktop — 全双工语音前台 + 后台 coding agent（PH #9，中文生态）

- **链接/来源**：PH 美西 12-30 榜 #9；参考 https://news.s3dat.com/stories/cpm-o-desktop-minicpm-55-local-voice-agent-mac
- **关键数字**：85 票 / 2 评论（票数 12-30 22:11 PST、评论 18:28 PST 口径），约在中位线。
- **做什么/机制**：前台是 MiniCPM-o 5.5 实时语音/视觉对话，后台经 AgentBus 把长任务交给 Claude Code、Codex 等 coding agent；agent 工作时你可继续说话、打断、改派。MiniCPM-o 5.5 为 35B-A3B MoE，12-29 开源权重。差别不在语音聊天本身，而在「全双工前台模型 + 后台强 agent」分工。
- **定价/开源**：桌面端与权重 Apache-2.0，本地无订阅；Apple Silicon 本地 Q4_K_M 约 23 GiB 下载、建议 32 GB 统一内存、预留约 50 GiB 转换空间。后台 agent 仍按各自订阅/keys 计费；托管 API 价格未公开。
- **与你栈的关系+动作**：**收藏跟踪**。中文、agent 交互、本地推理都对口，但硬件门槛高、Windows 成熟度未核；等 Windows/Linux 实测与 vLLM/SGLang 部署证据再试。

## 6. Anvil — 让 coding agent 在限额内驱动开放模型微调（PH #14，破格）

- **链接/来源**：https://www.producthunt.com/products/anvil-9 ；博客 http://anvil-ide.vercel.app/blog/introducing-anvil.html
- **关键数字**：PH #14，77 票（12-30 22:11 PST 口径），低于 featured 中位 84 票，因与 H3 LoRA/训练线强相关破格入选；评论数未抽取。
- **做什么/机制**：免费桌面应用，本机微调开放模型；Claude Code、Codex、Gemini CLI 等 agent 可在你设定的限额内启动训练、读指标、重复有效配置，终端/聊天/diff 与训练同工作区，checkpoint 留本机。差别：不是普通训练 UI，而是把 agent 放进训练闭环并对付费 GPU 运行设审批与预算上限。
- **定价/开源**：免费开源，MIT；无账号无云服务。支持 Apple Silicon Mac 与 Linux，NVIDIA 支持较新，Windows 未就绪；SSH/租用 GPU 多为模拟硬件测试，成熟度低。
- **与你栈的关系+动作**：**收藏并小规模试**。先用 tiny model 或小数据集验证 agent 限额、checkpoint 与指标回读，不要直接接付费 GPU——正合你云 GPU 先预检、设预算上限的规矩。

## 7. Ideogram Canvas — 图片/视频/3D 节点工作流画布（PH #15，破格）

- **链接/来源**：https://ideogram.ai/tools/canvas/
- **关键数字**：PH #15，76 票（12-30 22:11 PST 口径），低于中位；因视频/3D/节点工作流与 ComfyUI 直接可比破格入选。注：12-24 期报过 Ideogram 4.6 Layerize，这是另一个产品 Canvas。
- **做什么/机制**：无限画布节点图连接语言、图片、视频、3D 模型，工作流建一次可换输入批量重跑；官方列模型含 Ideogram 4.6、Nano Banana 3、Seedream 5.5、Seedance 2.5、MiniMax Hailuo 3、Kling 4.0、Tripo、Hunyuan 3D、Meshy 等。与 ComfyUI 同为节点图，差别是托管多模型聚合省部署，ComfyUI 本地/自托管可控性与成本结构更适合长期跑量。
- **定价/开源**：闭源托管；credits $0.01/个，pay-as-you-go $10 起（费率标注 2026-12-24）。示例：Ideogram 4.6 Medium 1K 图 $0.06，Seedance 2.5 720p $0.231/秒，Tripo 3.1 textured 3D $0.30，Meshy 7.5 textured $1.20。免费额度未抽取到。
- **与你栈的关系+动作**：**收藏/按需付费打样**。可作云端批量变体与 3D 快速打样对照；注意单图生成 3D 背面是模型猜测，输出格式/面数/绑定官方页未确认，进游戏前必须核。

## 8. Hyper3D Agent — 自然语言 3D 智能体，工作流可沉淀为小工具（ai-bot.cn，破格）

- **链接/来源**：https://3d.app/ ；ai-bot 收录页 https://ai-bot.cn/hyper3d-agent/
- **关键数字**：ai-bot.cn 无热度字段，收录相对时间约「24 小时前」（抓取于北京时间 12-31 14:11）；单一目录源、无热度证据，凭 3D/agent 强相关破格，证据等级低于 PH 入选者。
- **做什么/机制**：影眸科技 Hyper3D 的自然语言 3D 智能体，云端完成建模、局部修改、逐层拆件、低模、骨骼绑定、动作预览，并可把重复工作流固化为可分享的 3D 小工具。机制：自研原生 3D 大模型 Rodin 直接生成几何/材质/骨骼，专业功能原子化后由通用大模型规划、Agent 组合调用。差别在「工作流沉淀为工具+链接分享」，不只是文生 3D。ai-bot 称海外已上线、国内陆续开放，国内可用性需再核。
- **定价/开源**：收录页未给价；外部检索到的 Hyper3D 平台档位（Free $0、Creator $30/月、Business $120/月）是平台价，不能等同 Agent 本体定价。闭源云服务。
- **与你栈的关系+动作**：**收藏**。与 AgentScape「一切可交互」、3D 资产管线强相关，值得看它「拆件+绑定+工作流固化」做到什么程度；先确认国内可用与导出格式，再决定试不试。

## 扫过未选

- PH #1 Dingbat 212 票（Mac 提示音小组件）、#10 Magic Middle Click 84 票、TapeREC、git-jukebox：与 AI 栈弱相关。
- PH #2 Wislet 173 票：天气变 3D 小岛，免费 iPhone 应用，非 AI 产品；可作 3D 场景表达参考，收藏级未占名额。
- PH #6 GitHub Copilot Automations for JetBrains 102 票：IDE 内 cron 定时 agent，模式值得借鉴，但 JetBrains 限定+付费 Copilot 计划，与你 CodeBuddy/CNB 主力错位，忽略产品本身。
- PH #7 Remote for Aware Sessions 88 票、#11 Fumadocs Factory 84 票、#12 YapShelf 80 票：均在中位附近，分别因需换编辑器、绑定 Fumadocs、版本 0.1.0 太早期，降为收藏级未入选。
- PH #17 Tencent Hy Hypa：coding-agent harness 控制机器人，已在他线报过，去重；且代码/权重/许可证未公开，暂不可用。
- Uneed Boil 47 票（当日 #1，静态 logo 做手绘风动画、免费）、StageCraft 12 票（浏览器本地 3D mockup）、orke 4 票（多 coding agent 桌面工作台，相关性高但热度太低）：证据不足未入选，orke 可留意后续。
- ai-bot.cn Flova Koda（桌面视频剪辑 agent）：官网域名两说（.tv/.ai）、定价与积分消耗不透明，核实前不推；Qwen-Audio-4 与核心栈距离较远。
- Future Tools Idea Grasp：83 个创意工具的远程 MCP 聚合网关（$10=1000 积分），本质是模型接入聚合，与自建 ComfyUI/Modal 管线相比只买免订阅与预算护栏，未入选。

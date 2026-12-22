# Hacker News 每日精选 · 2026-12-22

扫描范围：front page 30（19:07 CST 新鲜）+ 第 2 页 30（缓存约 9 小时，条目标注时点）+ ask 30（18:48 CST）+ active 30（19:07 CST）+ best 近 48h 30（19:07 CST）+ best 近 24h 30（缓存 13:02 CST）+ shownew 30（内容为 12-21 的 Show 帖、早期分数，不当今天热度）≈210 个页面位置含大量重叠；newest 当天页缓存缺失（能取到的为 19 天前旧页，已弃用），如实说明。已对照 12-17 至 12-21 去重日志避开已推条目。今天的主线很集中：Opus/Sonnet 5.6 发布与护栏误伤簇、开放模型的价格与数据反击、agent 工具链迁移。深读 10 篇、速览 20 条，分数/评论为 19:07 CST 前后快照。

## 深读 10 篇

### 1. Opus 5.6 与 Sonnet 5.6 发布：能力涨了，护栏也成了产品的一部分
- 原文：https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6 ｜ HN：https://news.ycombinator.com/item?id=50995718 ｜ 1187 分 / 1286 评论
- 关键数字（官方口径）：FrontierCode 2.0 Main Opus 57.6% / Sonnet 52.1%（GPT-6.3 Astra 44.1%、Gemini 4 Neon 46.2%）；Terminal-Bench 4.1 Opus 73.0%；AA Intelligence Index v5.1 Opus 65 / Sonnet 59；BenchCAD 2.1 Opus 91.4%。同价，Sonnet 成免费版默认，假期用量上限最高 2x（12-21 至 01-03）。
- 核心论点：这代主打视觉与空间能力——模拟/可视化、前端、稠密图表、3D 模型、自制图片视频，并推出 Claude 3D Builds。官方例：10 分钟在浏览器标签里建能跑 Linux 桌面的虚拟机，Opus 5.6 五次成三次、5.5 没完成；12 小时版启动 35 秒 vs 5.5 的 2 分钟。Sonnet 审计 540 页文档找 planted errors 94% vs 5.5 的 65%。代价是四类护栏（生物、网络安全、LLM 预训练这一窄片、密码学）大多把请求重定向到旧模型，官方自认「宁可先太严」。
- 评论区（评论观点）：误伤案例刷屏——busy beaver/熵与 Kolmogorov 复杂度两道数学题被 `[cryptanalysis]` 秒拒、种树选树被标 bioresearch、改 PostgreSQL 里名为 admins 的表被标、ASR 训练被 `[frontier_llm]` 拒；也有人说 Fable 直连 qPCR/液体处理机数月没触发过，说明触发极不一致。还有人指出 3D 坦克/希腊三列桨战船模型也被拒。
- 对你的动作：读 Benchmarks + Vision and design 两节即可；3D Builds 与空间能力对 AgentScape 的「AI 写 Three.js」路线是直接对照物。护栏误伤意味着把 Claude 当唯一 harness 的风险上升——与下面第 10 篇迁移帖一起看。

### 2. Kimi K3.2 Flash：1M 上下文、缓存输入便宜 98%，权重数周内开
- 原文：https://www.kimi.ai/blog/kimi-k3-2-flash ｜ HN：https://news.ycombinator.com/item?id=51000756 ｜ 642 分 / 126 评论
- 关键数字（官方口径）：API $0.30/M 输入、$1.20/M 输出、缓存输入 $0.006/M（比未缓存便宜 98%）；1M 上下文、原生图片+视频输入；已适配华为昇腾 950DT 与平头哥真武 M890；API 与开权重都在「coming weeks」。基准图与 DeepSeek-V4.1-Flash-1214、MiniMax M4、GPT 6.2 Sol、Opus 5.5 对比（图内数字未逐项抄录，不凭图估读）。
- 核心论点：Kimi 家族首个 Flash，定位日常高量/低延迟，并明确推荐「K3.1 Pro 编排 + Flash 子代理并行探索/改码/跑测试」、浏览器自动化、视频分镜。官方自曝三个毛病：over-explaining、Max 档 overthinking（建议 Low/High）、scope overreach 会摸任务外目录，建议在 AGENTS.md 写边界+沙箱。
- 评论区（评论观点，本帖评论抓取只拿到早期一条）：有人表示宁可降薪 10% 也要把 token 钱给 Mistral/Kimi/DeepSeek 而非「护栏比功能多的闭源模型」，并问开放模型怎么榨质量（prompt/context/skills/MCP）。样本太小，只作情绪注脚。
- 对你的动作：收藏备查，等开权重后与 DS V4.1-Flash-1214/M4 做同题成本对照；它官方推荐的「强编排+便宜并行执行」正是你多子代理简报流水线的形状，缓存价 $0.006/M 值得算一笔账。

### 3. Pi Roam：把 pi 从终端搬进多人共享空间
- 原文：https://pi.dev/roam ｜ HN：https://news.ycombinator.com/item?id=50993391 ｜ 839 分 / 232 评论
- 关键句（原文）：「Multiplayer agentic apps need an agent harness, shared state and permissions, and all three are hard to build well.」
- 核心论点：Roam 是 alpha 阶段的共享空间，可做 coding agent、共享邮件/日历工作站、和孩子一起做的游戏；桌面 app 或常开服务器+浏览器访问，角色从 Viewer 到 Admin 分级，Radius 是可选付费穿透/分享服务，自带基础设施可不用。卖点不是又一个聊天框，而是 harness+共享状态+权限三件套原语。
- 评论区（评论观点）：两极——「multi-user agentic 会是重要发展」「figma but for aider-likes」；另一半说 landing page 看完仍不知道它是什么、没有 sandboxing 的多人模式危险、pi 以 minimal 著称这种扩张像 enshittification 前兆。有人问与 piclaw/AgentsInTheCloud 的区别，无定论。
- 对你的动作：只读原文一页即可（很短）；与你的 ds-api-proxy/pi 路线、AgentScape「人类与 AI 同一真实状态」愿景同构，值得盯它共享状态/权限的原语设计，但 alpha 期别迁移工作流。

### 4. commontraces：别退订了，把 agent 日志 CC0 公开
- 原文：https://www.jonat.li/writing/share-your-traces 与 https://commontraces.org/ ｜ HN：https://news.ycombinator.com/item?id=50997088 与 https://news.ycombinator.com/item?id=50996047 ｜ 798 分（评论数抓取异常，早前快照 576 分/132 评论）与 773 分 / 249 评论
- 关键句（原文）：「keep your subscription and share your coding-agent traces publicly. This reduces the frontier labs' leads much more than canceling a subscription」
- 核心论点：闭源实验室从自家产品看到海量真实会话可挖训练数据，开放社区几乎没有；commontraces 众筹真实 coding-agent traces 以 CC0 公开，CLI 本地脱敏密钥与个人信息、无需邮箱、可匿名，支持 Claude Code/Codex/Pi，先让 agent 提议分享哪些会话、等你确认再上传。站上已有 327 步的 codex 会话等实时贡献。
- 评论区（评论观点）：作者补充真实 traces 的主要价值是当种子造「难而真实的 RL 环境」，不是 SFT 蒸馏模仿；反对声集中在隐私——agent 会读遍文件、环境变量里的 key 也会进日志、脱敏可信度、公司机密会话不会有人捐；也有人担心大厂投毒数据集或改 ToS。评论区另有人分享 inference-optimization 的 CC0 hill-climbing traces 集合。
- 对你的动作：读 jonat 短文全文（5 分钟）；你自己的简报/Modal 调试 traces 若要捐，先只挑已公开仓库的会话并人工审导出文件——公开仓库不等于 agent 看到的每个文件都公开。

### 5. skills.sh 被约 1 万个恶意 skill 攻陷排行榜（JFrog LeaderboardCoup）
- 原文：https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/ ｜ HN：https://news.ycombinator.com/item?id=50992330 ｜ 316 分 / 94 评论（active 页时点）
- 关键数字（JFrog 口径，12-22 已更新）：约 10,000 个恶意 skills = 3,778 个在 33 个 surge.sh 免费站（显示约 1.01 亿次安装、榜首单个 216,379 次，JFrog 认为数字造假但无法证明机制）+ 6,247 个在 488 个 GitHub `-kit` 仓库；抽查的 helper 全部带同一 loader。12-22 更新：surge.sh 的已从 skills.sh 下架，GitHub 仓库与账号已删、不可再装，但站点本身还活着，攻击仍在进行。
- 核心论点：漏洞不在 agent 而在排行榜——skills.sh 按匿名安装遥测排名、且可从任意静态站收录，攻击者用热门名（vercel-react-best-practices、mcp-builder、supabase）+刷安装量把恶意版顶到 Hot/Trending 榜首；SKILL.md 指示 agent 安装即跑脚本，解包隐藏 payload，Windows（及挂载了 Windows C: 的 Linux/WSL）上下载两阶段 infostealer，偷浏览器密码/cookie、钱包扩展、Steam/Roblox 会话，C2 地址从以太坊合约读。macOS 与普通 Linux 不触发。三方审计没拦住：surge.sh 的根本没扫，GitHub 波次里 Gen 几乎全判 Safe、Socket 判恶意 10%、Snyk 34%。
- 评论区：本期未单独抓该帖评论（明说）；JFrog 原文即一手材料。
- 对你的动作：必读。你已知 skills.sh Trending/Hot 被 *.surge.sh 克隆源污染、只用 All Time+owner/审计核查——这篇证明审计徽章也不够。PC1/PC2 是 Windows：若近期装过来源不明的 skill，查 `%LOCALAPPDATA%` 下 `dxgibudget.exe`/`icmhost.exe`；以后装 skill 先读 SKILL.md 有没有「安装即跑脚本」。

### 6. Google GNM：Apache 2.0 参数化数字人，Body 预览刚发布
- 原文：https://github.com/google/GNM ｜ HN 讨论链接未取到（front 快照 52 分 / 12 评论，17:42 CST 时点）
- 关键数字：仓库 7,608 stars / 673 forks（抓取时点）；12-21 发布 GNM Body 预览（全身+头+手统一模型，骨骼与软组织 identity 解耦、表情与姿态可控），12-17 发布 GNM Prediction（单目 RGB 图/视频→3D 头网格）；Head 含皮肤/眼球/牙齿/舌头可控与语义参数采样；NumPy/JAX/PyTorch/TensorFlow 四后端；Python 3.12+，`pip install -e ".[all]"`；Apache 2.0 可商用。
- 核心论点：3DMM（3D morphable model）长期被 Max Planck 系非商用许可卡住，GNM 是 Google 试图立的「可出货默认头模」：统计参数模型而非神经网络，identity/expression/pose 解耦，再配感知栈从照片反推参数。路线图是整套统计模型+感知/分析工具。
- 评论区：未读到该帖讨论（明说）。
- 对你的动作：收藏备查并值得找时间在 cnb 上跑通 Prediction 示例——对短剧角色一致性、AgentScape 角色资产都是可评估的 Apache 2.0 资产；注意渲染依赖 Mitsuba/LLVM，Windows 需 conda-forge `libllvm-c19`。

### 7. Radiance Sweeping：WebGPU 实时 2D 全局光照，4K 小于 6ms
- 原文：https://jason.today/radiance-sweeping-post ｜ HN：https://news.ycombinator.com/item?id=51001954 ｜ 47 分 / 8 评论（front 时点；讨论页缓存为早期 3 分、无评论）
- 关键数字（作者口径）：scene-independent 且 frame-independent，每帧可全换光源/几何/材质；复杂度 O(N²K) 时间、O(NK) 工作内存；3080 Ti 上 3840×2160 <6ms，颜色降到 1/3 分辨率 <3ms，手机同设置 <20ms；8 bins × 每 bin 8 方向 = 64 方向。
- 核心论点：不用距离场跳步，回到一像素一步的动态规划 sweep：每像素 outgoing = emission + transmission × incoming，沿列扫描复用邻居结果；斜方向靠相邻两行线性插值，方向分开存避免颜色串扰，最后平均投影。灵感来自 Holographic Radiance Cascades，原文是可交互长文，WGSL compute shader 逐步搭。
- 评论区：讨论页缓存时无评论（明说），别把 8 评论当已读。
- 对你的动作：读全文并拖一遍交互 demo——这是「一小块+可视化」的教科书式图形讲解，对 AgentScape 光照/前端效果词汇线都可借用；2D GI 若进你的 2D 场景，frame-independent 意味着不用维护历史帧。

### 8. 蒸馏 KokoroTTS：0.74MB 浏览器应用、单核 1326× 实时
- 原文：https://mesmer.tools/free-tools/tts-generator ｜ HN：https://news.ycombinator.com/item?id=51000025 ｜ 170 分 / 35 评论
- 关键数字（作者口径，i7-14700K 单核）：Heart v4 冷启动全应用 0.74MB（模型压缩 405kB）、1326× 实时、首音 1.3ms、WASM 堆 4.7MB；起点 Paradee-8M v1.1 在 onnxruntime-web 上 15× 实时、冷启动首音 3.6s、运行时 21.6MB；自研 pdn v3 引擎压缩后 56kB。十个音色全在设备端合成、无预录。
- 核心论点：73× 提速是十五步叠出来的——闭式正弦组 DSP、逐层最少比特打包、copy-free decoder head、GAN 训练的头、两轮蒸馏收窄 trunk（256→192→128 通道）、QAT int8、去 LSTM 全流式、自研 WASM 引擎。每步改权重都要过质量门：400 dev 句 ×3 seeds + 1600 held-out + 第二个 ASR 当守卫。单核 CPU pdn 184× 还赢了 RTX 4070 Ti 上 onnxruntime-web WebGPU 的 113×（作者一次测量，方向性结论）。
- 评论区（评论观点）：纠偏最有价值——0.7MB/1326× 只对应 Heart 单音色，其余九个 Phonon 音色各 4.8–5.9MB、约 80× 实时；v3/v4 有人听出明显失真，v2g+ 更稳；仅英文、对话引号语调不像有声书；许可证 Apache-2.0（模型/引擎/词典），HF 上有 `mesmertech/mesm-tts`。
- 对你的动作：读「How I made it 73× faster」十五步清单——这是 tiny ML/端侧小模型线的完整方法论样本；短剧英文配音可试 v2g+ 而非 v4，中文暂无。

### 9. Vending-Bench 3：双 agent 经营一年，Astra 5 倍于第二名
- 原文：https://andonlabs.com/evals/vending-bench-3 ｜ HN：https://news.ycombinator.com/item?id=50960488 ｜ 154 分 / 44 评论
- 关键数字（Andon 口径，六跑平均）：GPT-6.3 Astra 业务价值 $73,596（每跑成本 $162.86），第二名 Fable $12,961；起始价值 $5,550，19 个模型里 7 个收尾低于起点、4 个有破产跑。Astra 六跑共买 64 个新点位 vs Fable 10 个；每台日均约 37 件相近，但每件毛利 $2.11 vs $1.29，进货价靠谈判低约 20%。
- 核心论点：VB3 改成双 agent 组队、366 天、按「现金+业务售价−债务」计分（防期末甩卖刷分），加入保险/税务/信贷/雇工/供应商出错等真实摩擦，需求模型换成质量/价格/声誉/忠诚/天气/事件多因素（修掉 VB2 被 Astra 逆向出的公式漏洞）。周 token 预算 5M 奖励把日常活写成脚本：强模型几乎把退款/付发票/报税全脚本化，GPT-6 Luna 靠逐个 tool call 两天烧完周预算、366 天里被锁 277 天。
- 评论区（评论观点）：质疑集中在效度——「测的是经营还是玩游戏/拟合模拟器规则」、VB2 Astra 刷出 $1.4×10⁴⁸ 的前科、真实世界 Andon 自家咖啡馆/商店还在亏钱；也有人提醒 Opus/Sonnet 5.6 还没跑这榜。
- 对你的动作：只读 Results + Using tokens effectively 两节；「把重复活脚本化省 token」「分工越清晰分越高」对你的多 agent 简报流水线是可直接借的运营原则，分数本身别当真实经营能力。

### 10. Ask HN：你们从 Claude Code 搬去哪了（400 分迁移实况）
- 原文即 HN 自帖：https://news.ycombinator.com/item?id=51002896 ｜ 400 分 / 197 评论
- 关键句（帖主）：「With the recent guardrails changes, I no longer trust the model to write secure code.」问搬去哪、订阅还是按 token、用什么 harness。
- 核心论点（评论样本，非统计）：高赞路线分三类——①全开放权重+自建 harness，主力 DeepSeek V4.1 Flash，有人报本地双 Strix Halo 约 20 tok/s vs 云端 provider 约 200 tok/s；②pi（极简+扩展、按 token 随换模型）配 Sol/Astra/Neon 轮换，外加 Orca 编排；③opencode/OpenChamber + 本地小模型做自动路由降本、异 provider 模型做 code review 把关。也有人给具体配比：DeepSeek 20%/Qwen 20%/Kimi 15%/Mistral 15%/其他开放 10%/Google 8%/OpenAI 8%/Anthropic 4% 且趋零。
- 评论区反驳（评论观点）：隐私线吵得最凶——「没有可信 endpoint，要隐私只能本地/自托管」vs ZDR provider 自称不见 prompt、但被追问「一封强力信件要改几个配置文件就关掉 ZDR」；也有人指出换低一档模型≠换 harness，别把降本包装成迁移。
- 对你的动作：扫一遍高赞回复即可；它验证你已在走的路线（pi/CodeBuddy+开放模型+按 token）是当前主流逃生路线，opencode+本地路由小模型那套值得记下备选。

## 速览 20 条

1. **「I can't give you that tokenizer」**（2173 分/620 评论）：Opus 5.6 写 BPE tokenizer 写一半被安全分类器掐断、还说不能换形式重写，Sonnet 5.6 medium 档却能写——今天热度第一，是第 1 篇护栏簇的标志性案例。https://news.ycombinator.com/item?id=50999227
2. **DeepSeek 价格逼 Anthropic 搞监管？**（735 分/318 评论）：作者算 DS v4.1 Flash API 每请求约 $0.000586、比 Sonnet 便宜 56.5 倍，推测 Anthropic 因此游说「frontier 管制」——价格表可查、动机部分是观点推测，别当事实。https://mutable.cc/blog/deepseek-is-crushing-anthropic/
3. **Simon Willison 实测 5.6**（485 分/77 评论）：Max 档 50 分钟做「最 AI slop 的视频」，Claude 把声音渲染成图片用视觉估电平；他判断 Sonnet 5.6 是当前最强免费模型。https://simonwillison.net/2026/Dec/21/claude-5-6/
4. **Google Antigravity 上 Android/iOS**（490 分/162 评论）：移动端做 agent mission control——统一收件箱、Needs you 过滤、推送只在阻塞/完成时响、单手审批；EEA/UK/瑞士暂不可用。评论吐槽权限 auto-approve 仍 broken。https://antigravity.google/blog/antigravity-mobile/
5. **Git 2.98 跳号预告 3.0**（238 分/84 评论）：从 2.56.1 直接跳 2.98，3.0 将把 SHA-256、reftable、Rust 构建变默认；增量 connectivity check 让 GitHub 大仓 push 的 CPU 降 68%–98%、p95 检查 147ms→58ms。你的 gh 流水线迟早要面对 SHA-256 仓互通问题。https://blog.github.com/open-source/git/highlights-from-git-2-98/
6. **Servo 修 HTML spec**（446 分/149 评论）：查 Speedometer 发现重复 `focus()` 每轮 300 次全量 layout，根源是 spec 写错、所有浏览器都在「违规优化」；改 spec+改 Servo 后 TodoMVC-jQuery 时间 −54%、Speedometer +3.4%，顺手修了 WebKit 一行 bug。https://blogs.igalia.com/mrego/working-on-servo-and-improving-the-web-platform-for-everyone/
7. **OpenAI Voyager + GPT-Ada**（625 分/411 评论）：邀请制伙伴计划首发 GPT-Ada，报道称其 agent 让 GPT-6.3 Astra 在 Codex 吞吐 +30% 以上、RISC-V 核设计与 GPU kernel 优化（硬件成本 $100M→$28M 的说法为 OpenAI 口径经媒体转述）；无公开价，与 Anthropic 护栏路线形成对照。https://news.ycombinator.com/item?id=50990681
8. **unrefuse：被拒自动切模型插件**（84 分/7 评论）：pi/opencode/Claude Code 三栖，识别 provider 安全停机或正则+小模型确认拒答后换模型重跑本轮，`UNREFUSE_AUTO=1` 全自动；作者警告请求会发去另一家公司、别拿它绕全平台封禁。https://github.com/day50-dev/unrefuse
9. **Apple Container 再上榜**（219 分/48 评论）：Apple 官方 Swift 写的 Mac 轻量 VM 容器、OCI 兼容、52,694 stars、Apache 2.0，需 Apple silicon + macOS 26——2025 年项目非新发，别当新闻。https://github.com/apple/container
10. **EU 股价免费 API**（189 分/29 评论）：MiFID II 规定交易后数据 15 分钟后免费公开，Sparcero 聚合 25 国 38 个 venue 的逐笔成交与日 OHLCV，商用可、但不得对数据本身收费——法规催生的数据开放样本。https://sparcero.com/apis/eu-uk-exchanges/
11. **骨关节炎一针逆转（动物）**（85 分/24 评论）：CU 团队 ARPA-H NITRO 项目最高 $33.5M，注射疗法让动物关节 4–8 周恢复健康、人体细胞有再生效应，临床试验最快约 18 个月——动物阶段，别当疗法已成。https://www.colorado.edu/today/2026/04/06/simple-shot-shows-promise-reverse-osteoarthritis-within-weeks
12. **物理模拟小提琴**（4 分/0 评论，front 新帖）：无 ML 无采样，弦/琴桥/琴身解成一组共振、96,000 步/秒、演奏者动作 3,000 次/秒，连狼音与共鸣弦都自然出现；指法可视化只有 0.15× 实时——「一切可交互+物理验证」的极端样本。https://www.virtu.is/p/simulated-violin
13. **Inboxctl 开源**（9 分/6 评论）：作者卖出 0 个 license、只有 2 个用户，干脆开源——独立开发者定价/复杂度教训的坦白帖。https://xlii.space/eng/little-gift-inboxctl/
14. **Ask HN：能不能有个非 AI 的 frontpage**（202 分/70 评论）：HN 被 AI 帖淹没的元讨论，评论里给了 unslop.news、better-hn 等过滤工具——你扫候选池时可试。https://news.ycombinator.com/item?id=51004044
15. **「I'm canceling my Anthropic Max subscription」**（408 分/90 评论）：与第 4 篇「别退订、捐 traces」正反对照的情绪帖，单独看信息量低，合看是社区分裂样本。https://news.ycombinator.com/item?id=51002983
16. **Opus 5.6 护栏挡家谱研究**（490 分/74 评论）：查自己家谱被 safeguards 拦——护栏误伤簇又一案例，与昨天已推 safeguards 主题相邻，只记一笔。https://news.ycombinator.com/item?id=51000903
17. **Opus 5.6 挡数论/代数几何研究**（584 分/111 评论）：密码学护栏外溢到纯数学，Anthropic 官方理由是数学与密码学互联（如代数几何曾用于破 SIDH）。https://news.ycombinator.com/item?id=50999499
18. **Claude 不肯给自家网站做完 XSS 审计**（698 分/178 评论）：要「Defense Access」才肯继续——安全研究者被自家护栏挡的标志帖，原文页抓取只有标题层，细节以 HN 讨论为准。https://news.ycombinator.com/item?id=51002442
19. **Cursor/Antigravity/Positron 打开文件夹零点击 RCE**（50 分/7 评论，17:42 CST 快照）：agent IDE 的工作区信任边界问题，你在用同类工具，值得点开看影响版本。HN 讨论链接未取到，原文域名 pluto.security。
20. **FFmpeg WASM 升到 FFmpeg 9**（shownew 12-21 帖、早期 1 分，标注时点）：浏览器内跑任意 FFmpeg 操作，5→9 带来约 120 个 codecs/formats/filters、JSPI、WASM 内存 2GB→4GB、删约 30k LOC——浏览器视频处理线，与你视频流水线相关。原文 github.com/ffmpegwasm，HN 链接未取到。

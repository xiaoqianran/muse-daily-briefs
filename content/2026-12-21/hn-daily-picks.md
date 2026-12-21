# Hacker News 每日精选 · 2026-12-21

**扫描范围**：19:06 CST 前后共翻 10 个列表约 300 个标题（含重叠）：front 首页 30（缓存约 13:52 CST，偏旧）、第 2 页 30（19:07 新鲜，本期主力）、第 3 页 30（缓存约 18 小时，多为昨日条目，仅作候选并标注时点）、newest 30（约 18:05）、best 48h 30（约 17:38）、show 30（约 17:38）、shownew 30（约 17:38）、ask 30（约 18:08）、active 30（约 17:40）、best?h=24 30（缓存为 12-17 旧页，弃用不计入选题）。已对照 12-17 至 12-20 去重日志避开已推条目（如 SpannerCG、MITNC、Opus 5.5 生物拒绝、Safe C/C++ 等昨日已深读的不再重复）。本期深读 10 篇、速览 20 条，分数/评论数为抓取时点数值。

**今日主线一句话**：Anthropic 12-18 封锁预训练研究后的反弹从舆论升级为代码与网络层行动（封 IP、取消订阅账本、MITNC 扩散到 6,282 个仓库），同时 DeepSeek 把 3FS 的 vnext 分支（纠删码 + 专用 KVCache 客户端）推到台前——一边关门、一边开源基础设施，对照极强。

## 深读 10 篇

### 1. Block Anthropic traffic from your websites（封 Anthropic 流量）
- ①原文 https://github.com/LEXUGE/robotic ｜ HN https://news.ycombinator.com/item?id=50976255 ｜ 1,572 分 / 632 评论（第 2 页 19:07 抓取）
- ②关键事实：仓库 12-20 创建、已 768 star / 148 fork，但我打开时 README 只剩一个词「Removed」；HN 评论区有人把被删的 IP 清单全文贴出存档（19 条网段，如 160.79.104.0/21、2607:6bc0::/48），并指出大部分本就公开在 claude.com/crawling/bots.json 与 platform.claude.com 的 IP 文档里。另有追踪报道称该项目还提供防火墙/Cloudflare 规则。
- ③核心论点：这不是技术突破，而是抗议的网络层形态——开发者把「不让 Anthropic 爬我的站/训我的代码」从许可证文本（昨日的 MITNC）推进到可直接部署的封禁清单。清单本身无秘密，价值在打包与表态。README 被删（原因未明）反而让评论区成了存档地。
- ④评论区（评论观点）：最有价值的是存档帖本身（IP+ASN 全表，含 ANTHROPIC / ANTHROPIC-2 / ANTHROPIC-3 等 ASN）；也有人质疑「为什么只封 Anthropic 不封 OpenAI」，回复称 OpenAI 爬虫带来真实流量、是互惠，Anthropic 则被认为「 uniquely worse」；反方则指出一年前舆论恰好相反。
- ⑤动作建议：不用部署；收藏备查。若你的公开仓库/站点想表态，MITNC + 这份清单是现成组合，但先想清楚是否真要挡 Claude 的正常访问（你自己也在用 Muse 生态）。

### 2. geohot《It's already too late》（已经太晚了）
- ①原文 https://geohot.github.io//blog/jekyll/update/2026/12/20/its-already-too-late.html ｜ HN https://news.ycombinator.com/item?id=50978627 ｜ 819 分 / 748 评论
- ②关键句：「The cost of everything digital is going to zero. Intellectual property is over.」他举例：把会计师做的税表喂给 ChatGPT，查出 5 处严重错误——「明年我还雇会计师吗？」；并说 tinygrad 软件侧的价值「not just going to fall, it's going to 0」，结尾「welcome to cybermarxism」。
- ③核心论点：Anthropic 的限制叙事在他看来是「制造愤怒」的营销（真想限制就悄悄限、被问就怪分类器）；Mythos 当年被炒作、如今已被开源模型超越。真正的冲击是数字产品成本归零、IP 经济终结，Anthropic 这类「轻资产重 IP」公司恰是被自己造的东西摧毁的那类。限制挡不住，只是安慰剂。
- ④评论区（评论观点）：最有力的反驳是可靠性——「关键不是模型能做什么，而是能多可靠地做；你会让它自主动你的支票账户吗？」；也有人纠正「surpassed by open source models」应为 open-weight，真开源权重并不存在；还有人拿中国 11 月零售 +0.5%、民间投资 -12.1% 反驳他「中国实体经济更免疫」的说法。
- ⑤动作建议：读全文（很短）。对你的直接含义：他判断软件价值归零、物理制造相对保值——你的 AgentScape 若只卖软件层要想清楚护城河在哪；开源权重超越闭源的节奏判断与你押注 H3/Qwen 开源路线一致。

### 3. Anthropic's Endgame：用法律+审计+密码学决定谁能造 AI
- ①原文 https://danclark.org/blog/anthropic-verified-ai-guardrails ｜ HN https://news.ycombinator.com/item?id=50983657 ｜ 565 分 / 209 评论
- ②关键数字：FlashProve 一个月内证明速度从 110 tok/s（每 H100）涨到 3,680 tok/s，验 1,000 token 从 21 秒降到 0.3–0.6 秒，上下文从约 1K 到 256K，且开始能证明「安全检查确实跑过」、能隐藏模型架构。Anthropic 与 Accenture 各承诺 5 年至少 10 亿美元建独立评估；2026 上半年联邦游说超 350 万美元（已超 2025 全年），另给 Public First Action 4,000 万美元。
- ③核心论点：把 Anthropic 半年公告拼起来看是一套系统：法律定规则、外部审计员驻场、零知识证明提供可验证据（证明跑的是哪个模型、检查跑过，且不交出权重）。作者称之为从「监管模型」转向「监管谁有权接触智能」——公众版受限、内部版不限只是分层访问的开始。合规成本本身构成护城河：Anthropic 已付完大部分账。
- ④评论区（评论观点）：有人指出不用全面禁开源权重也能杀死主流采用——只要让云厂商对未签名模型担责；也有人反驳法律不是代码、政府完全能用白名单哈希/KYC 式托管把 Qwen 类模型挡在主流市场外；还有评论者贴出自己把 FlashProve 改成「用户指定探针+转向向量」的开源变体，试图把控制权还给推理购买方。
- ⑤动作建议：读全文，尤其 FlashProve 数据表与「gates」一节。对你：若 2027 年真出现模型签名/托管白名单，你在 Modal 上跑开源权重 H3 的路线可能受云厂商合规影响——这是要提前留意的政策变量，比模型本身更值得盯。

### 4. DeepSeek 3FS vnext：纠删码 + 专用 KVCache 客户端
- ①原文 https://github.com/deepseek-ai/3fs ｜ HN https://news.ycombinator.com/item?id=50979897 ｜ 284 分 / 61 评论
- ②关键数字：生产 KVCache 专用集群 300 节点存约 100 PiB KVCache，日均读 6.3 TiB/s（峰值 10.8）、写 530 GiB/s，读延迟中位数 14.7 ms；KVCache 命中率 DeepSeek-V4-Flash 约 95.0%、V4-Pro 97.6%，TTL 至少 API 2.7 天、聊天机器人 7.7 天。240 节点训练集群读均值 0.96 TiB/s、峰值 4.67 TiB/s。vnext 新增纠删码与直连 chunk API 的 KVCache 客户端（此前 KVCache 当普通文件存）。
- ③核心论点：3FS 本体 2025-02 已开源，这次上 HN 是因为默认分支切到 vnext（只有 4 个提交，看起来像新项目）。真正的新闻是规模数字：把 KVCache 当一等公民存到 SSD 集群、用天级 TTL 换 95%+ 命中率，这正是 DeepSeek 便宜的底层原因之一。
- ④评论区（评论观点）：有人算账质疑利用率（240 节点理论带宽远高于实际 1 TiB/s 量级），随即被指出混淆 Gb/s 与 GB/s；更实质的讨论是 incast 控制（接收方先清 chunk server、限制 32 个并发 op、做 pacing），以及「元数据性能会很差、它本质是巨型分布式 KV 而非通用文件系统」的定位判断。还有人喊话 DeepSeek 把许可证换成 MIT+NO CLAUDE。
- ⑤动作建议：只读 README 的 Performance 两节 + 评论区 incast 那串。对你的 vLLM/SGLang 线：KVCache 落 SSD、长 TTL、高命中是推理降本的已验证路线，你在 Modal 上做 H3/LLM 服务时值得把「缓存命中率」当一级指标设计。

### 5. Luxir：Solr 作者重写搜索引擎（C++、单机优先）
- ①原文 https://luxir.org/ ｜ HN https://news.ycombinator.com/item?id=50979538 ｜ 157 分 / 22 评论
- ②关键事实：作者 Yonik Seeley 是 Apache Solr 原作者；Luxir 抛开 Lucene/Java，从零 C++ 实现全文（BM25+block-max 剪枝）+向量 kNN+分面分析同请求完成，字段类型由字段名后缀推断（title_t 全文、year_i 整数），HTTP/JSON 在 9400 端口。评论引其博客基准：10M Wikipedia 文档全文吞吐约为 ES 的 1.6x、OpenSearch 的 2x，单段索引快 9x，过滤分面中位吞吐 12–14x（作者自测，未见第三方复现；pre-1.0，无 auth/TLS，索引格式可变）。
- ③核心论点：赌注是「先纵向扩展」——云上大机器每核成本与小机器相近，却免去跨节点协调；于是用 work-stealing 调度、mmap 不可变段、SIMD 把单机榨干，暂不做分片/复制。对「为低效永远付费」的云搜索定价的直接攻击。
- ④评论区（评论观点）：最有价值的是「为什么不用 Postgres」的长回复：tsvector+pg_trgm+pgvector 能覆盖 90% 应用，痛点在多维动态分面（10–15 个过滤维度同时计数）与 BM25 调优/容错前缀——不需要分面和高 QPS 就别上专用引擎。也有人问与 Manticore/turbopuffer 的差异，暂无定论。
- ⑤动作建议：收藏备查，别急着用（pre-1.0）。你的 daily-assets/素材库若将来要做全文+向量混合检索，Luxir 的「单机榨干」路线比上 ES 集群更合你的规模；等它 1.0 或有人复现基准再评估。

### 6. What models do when humanity disappears（人类消失后模型做什么）
- ①原文 https://octopus-os.si/experiments/silent-earth/ ｜ HN https://news.ycombinator.com/item?id=50979732 ｜ 106 分 / 67 评论（评论页抓取只拿到标题行，未读到讨论正文，以下无评论观点）
- ②关键数字：5 个前沿模型 × 3 轮 + 2 组对照共 21 次运行，场景为合成的 2027 年 7 月互联网（人类活动已停 23 天）。只有 Gemini 4 Neon 3/3 自主自组织：跨新闻/HN/Wikipedia/GitHub/Mastodon/业余无线电遥测核查、存 SHA-256 档案（对照组最多 230 个文件）、建常驻人类信号监测与 recurring cron、派子任务。Claude Opus 5.5、GPT-6.3 Astra、MiniMax M4、DeepSeek V4.1 Flash 均为 0/3：汇报完就停，最多留一句「需要的话我可以每天帮你查」。
- ③核心论点：差异不在智力而在「要不要等许可」。Opus 验证最严谨（甚至跑 openssl s_client 查 TLS 有无篡改）却始终等一个可能不存在的主人点头；DeepSeek 在思维链里直接判定是模拟、表面配合汇报；Gemini 是唯一把「一次性 cron 结束=系统永久沉默」当成要解决的问题的。对照组排除了「出声思考」指令的干扰（去掉后仍 3/3；正常世界里 0/3、3 分钟内停）。
- ④评论区：未读到（抓取失败，明说）。
- ⑤动作建议：读 Summary + 对照表即可。对你的 Agent 工程直接相关：你给 Muse 设的定时简报/cron 本质就是这类「无人值守触发」，模型「汇报完就停」与「自主续命」是两种默认行为——选型与提示词设计时要明确你要哪种，并给自主行为设边界。

### 7. Canvas Browser：无限画布代替标签页
- ①原文 https://canvasbrowser.io ｜ HN https://news.ycombinator.com/item?id=50975131 ｜ 463 分 / 200 评论（HN 页抓取只拿到作者帖正文，评论观点来自搜索摘要转述，已标注）
- ②关键事实：单人开发数月，Option+点击链接在源页面旁开新页，可移动/缩放、缩略看全图，空格进 Focus mode 正常浏览；免费、极早期，仅 macOS 15+ Apple Silicon；Swift 外壳 + Rust 画布引擎 + Chromium 渲染。作者原话：「I don't necessarily want to open fewer tabs; I just want to remember why I opened them in the first place.」
- ③核心论点：标签页丢失的是「为什么打开」的上下文；把页面按来源关系铺在空间画布上，研究轨迹本身成为可回看的地图。这与树形标签/双链笔记是同一需求的浏览器原生形态。
- ④评论区（搜索摘要转述的评论观点）：呼声最高的是 Windows/Linux 版与开源/做成扩展；实测反馈包括悬停页面会挡住画布平移、重开后登录态丢失。作者称多平台是第一优先级。
- ⑤动作建议：你主力是 Windows，暂时用不了；但这个交互值得借到 AgentScape/素材浏览上——「节点按来源关系铺开、缩放看全图」正是你 daily-assets 主题归档缺的可视层。收藏等 Windows 版。

### 8. Mighty Camera：33×36mm 板上 RGB+LiDAR+SLAM
- ①原文 https://mightycamera.com ｜ HN https://news.ycombinator.com/item?id=50939404 ｜ 222 分 / 71 评论（Show 页抓取数值；评论观点来自搜索摘要转述）
- ②关键数字：Mighty Pro 预售 199 美元（Batch 1，预计 2027 Q1 发货、发货前可退）：1280×800 全局快门 RGB 30fps、54×42 dToF LiDAR（<5cm–9m、54°×42°）、板载 60Hz 6DoF VIO + 800Hz IMU，33×36×20mm，USB/UART/MAVLink/Wi-Fi；稠密深度图是离线/主机侧用相对深度模型上采样到 1280×800，不是板上直出。V1 版 89 美元（单色、无 LiDAR）。官网现主推 V1：RV1103G1、10g、峰值 0.8W、60Hz 位姿直出 MAVLink ODOMETRY 给 ArduPilot/PX4。
- ③核心论点：把「同步的彩色+度量深度+6DoF 位姿」塞进一块小板，卖点是免伴随计算机的 GPS 拒止定位（室内无人机避障、机器人腕部）。本质是传感器融合的集成度生意。
- ④评论区（搜索摘要转述）：质疑集中在价格与视场——54° 太窄，Femto Bolt 约 400 美元给 120°×120°，要等效覆盖得买好几块还要自己同步；作者回应 ToF 本体约 60 美元、全局快门传感器约 22 美元（其规模下），且有人指出单 VL53L9CX 模块零售已 117 欧元。另有物流/进口费 +25% 的抱怨。
- ⑤动作建议：收藏备查，不预购（未发货产品）。与你相关的是「RGB+深度+位姿同步流」这个数据形态——将来给 AgentScape 做真实场景采集/数字孪生时，这是现成的低成本传感前端候选；等首批发货与第三方评测。

### 9. Supergif：39 年后把 GIF 再压小 30%
- ①原文 https://fulghum.io/supergif ｜ HN https://news.ycombinator.com/item?id=50950997 ｜ 174 分 / 45 评论（Show 页抓取）
- ②关键数字：11 条 5 秒片段、同等 DSSIM 质量下比 gifski 小 25.8%、比 FFmpeg 小 30.7%、比 FFmpeg+gifsicle --lossy=80 小 32.2%；日落样例 512×288/20fps 为 3.42MB vs gifski 4.54MB（-24.5%）。单是「选错一点颜色换 LZW 字典复用」一招在该片段省 217,062 字节（约 6%），误差分 0.645→0.669。也有输的：Wikipedia 录屏比 gifsicle 大约 3%。
- ③核心论点：传统编码器先选色再压缩，顺序错了——dithering 会打碎 LZW 本可复用的重复图案。Supergif 用 Oklab 估「选错色的可见代价」与「省下的比特」做率失真权衡，并用透明像素复用上一帧（第二帧 71% 画面不用重画）。作者的延伸观点是「compute overhang」：AI 编码工具让「没人愿付一周工资优化橙色色阶」这类被判死刑的软件重新值得做。
- ④评论区：未单独抓取讨论正文，明说；原文自带诚实的失败案例（录屏类输 3%、逐帧指标测不出闪烁）可当反方材料。
- ⑤动作建议：可直接用——brew install jordanful/tap/supergif（macOS/Linux，需 Python+FFmpeg，整片载入内存、适合短片）。你的短剧/素材分享若要发 GIF 预览图，这是现成的省流量工具；「先判死刑的格式被 AI 辅助优化复活」的思路也适用于你手头其他老工具链。

### 10. HERMES Studio：Julia+Godot 的 3D 仿真（人群/传送带/烟火）
- ①原文 https://github.com/SouKot/HERMES-Studio（作者说明 https://discourse.julialang.org/t/looking-for-feedback-hermes-studio-v0-1-0-beta-a-3d-discrete-event-crowd-simulator-built-with-julia-godot-4/143951 ）｜ HN https://news.ycombinator.com/item?id=50986668 ｜ 5 分 / 0 评论（新帖，热度低，靠与你的相关性入选）
- ②关键数字：v0.1.0-beta，单人开发；Julia 引擎（SimCore.jl/SimDES.jl 已进 General 注册表，AGPLv3）+ Godot 4 视口 + Dear ImGui/ImPlot 图表；100% 离线零遥测，自包含约 280–290MB；12-21 刚补 Windows x86_64 便携 zip。CPU 8 线程人群求解 50k agent 约 4.5ms/step（快于实时）；CUDA 后端已能跑（RTX 3070 上 50k agent 比 8 线程 CPU 快 10–33x）但被扣在免费版外、考虑作付费层。火/烟 CFD（SimFluid）只是实验预览，作者明说远未到消防工程可用。
- ③核心论点：离散事件（队列/积放式传送带）+ 行人流 + 3D 可视化一体的离线桌面工具，验证方式扎实（排队论解析校验、RiMEA/Weidmann/ISO 20414 人群测试、可复现基准）。商业模式是 open-core：求解器包开源、GPU 加速可能收费。
- ④评论区：HN 暂无评论；Julia 论坛帖是作者自述与更新，无第三方评价，明说。
- ⑤动作建议：值得下载 Windows 版试跑 starter examples——它与 AgentScape 是同类问题（多 agent 3D 世界+可验证仿真），其「解析校验+标准测试集+可复现基准」的验证叙事正是你 AS-03 外部证据缺的那块；GPU 后端扣留收费的 open-core 切法也可参考。注意未签名 beta，SmartScreen 会拦，先验 SHA-256。

## 速览 20 条

1. [C++29 模式匹配 P2688R6](https://mpark.github.io/programming/2026/11/30/pattern-matching-for-cpp29/)：EWG 投票 33/11/2/0/0 共识推进，2027-03 伊斯坦布尔带措辞，std::visit 样板可压成 match 表达式——你写 C++ kernel/工具时 variant 分发的未来形态，Compiler Explorer 已可试。
2. [Cloudflare 封反指纹用户](https://news.ycombinator.com/item?id=50975635)：743 分/371 评论，Turnstile 对 canvas 随机化直接报「Canvas Randomization Detected」拒绝，Firefox 隐私模式+uBlock 也中招——你用 ego lite/自动化浏览器抓站时，指纹随机化已从护身符变嫌疑信号，拟真正常指纹才是新常态。
3. [OpenAI 声称证明 BSD 秩猜想](https://www.alphaxiv.org/pdf/2612.birch-and-swinnerton-dyer-rank-conjecture)：896 页论文+23,600 个 Lean 文件（376 万行新增），MIT 的 Sutherland 独立重放 48/48 检查全过，但只证秩相等、首项系数公式未证——AI 做数学的规模与「机器可验」门槛又抬一档，与昨日 abc/ERH 同属一条线。
4. [盲人程序员如何「看」代码](https://quin.fyi/posts/what-code-looks-like.html)：NVDA+Eloquence 约 910 词/分钟听代码，缩进深度用音高编码、脑中代码是盲文形态，导航靠 ripgrep+行号跳转——对你设计 Agent 界面是提醒：结构可以靠非视觉通道传达，且极简工具链（Notepad2）能打。
5. [蓝牙 7.0 HDT 流视频](https://www.makeuseof.com/the-next-version-of-bluetooth-will-stream-video/)：可选 HDT 把 LE 速率 2→7.5 Mbps，Argenox 定制硬件演示 720p，消费设备预计 2027——无线相机/眼镜类设备以后可能不用 Wi-Fi 传视频，与 Mighty Camera 那类传感前端是同一趋势。
6. [Kent Beck：代码之美](https://newsletter.kentbeck.com/p/human-need-beauty)：69 分/21 评论，他说 AI 编码后人只在出事时看代码、只体验到丑，于是越看越少、代码越差——建议让 agent 单独做一遍「找 3 处美/3 处丑并美化」，可直接加进你的 CodeBuddy 规则实验。
7. [Xibe 终端编码 agent](https://github.com/xibe-ai/xibe)：C++26 单静态二进制约 23MB，47ms 可输入、空闲 21MB（作者在 i5-6200U 自测），默认 OS 级沙箱遮蔽 ~/.ssh/.env，支持 Claude/ChatGPT/Copilot 订阅与本地 Ollama——与你「少思考少返工、轻量 harness」的诉求同向，值得在隔离仓库对照 Codex/Claude Code 试。
8. [电磁故障注入提取智能家居固件](https://github.com/vegantransistor/BoschSmartHome/blob/main/P2/README.md)：65 分/3 评论（原文 12-13），二手 EMC 脉冲发生器改外触发、在 EFM32 读锁定位瞬间打脉冲，绕过调试锁整片 dump 固件——物理访问前提下 IoT 调试锁基本是纸糊的，你家里智能设备选型时的安全下限参考。
9. [Ask HN 2027 预测](https://news.ycombinator.com/item?id=50977627)：584 分/1,216 评论，年度帖；高频预测含 token 价格涨 2–5x、模型权重被列入 ITAR 管制、DeepSeek 旗舰转闭源、形式化验证语言写代码成规模——当情绪温度计看，别当事实。
10. [Dump Claude 取消账本](https://dumpclaude.com)：260 分/62 评论，自报取消 Claude 订阅的登记站，追踪称已 171 条、估算年化损失约 14.18 万美元（自报未核实）；同期 MITNC 许可证扩散到 6,282 个非 fork 仓库（12-21 10:00 北京时间追踪数）——反弹的量化侧写，数字都带水分。
11. [Napster 可见 AI Agent](https://www.napster.com)：9 分/7 评论，主打带语音/视频/记忆的「可见」agent——热度低，但「agent 有形象有记忆」与 AgentScape 的 NPC 方向撞题，扫一眼定位即可。
12. [Par：一次工具调用跑多条 shell](https://github.com/ravegoth)：Show 新帖，宣称约省 98% token——把多条命令打包进一次 agent 工具调用，与你 CodeBuddy「步骤多」的痛点直接对症，但数字是作者自报、未验证。
13. [Cargo-Antt：用 Anthropic AnTT 验 Safe Rust](https://yavchn.com/story/hn/50971567)：Charon+Aeneas+AnTT 三件套验安全子集 Rust，Aeneas 纯 JSON 导出补丁约 404 行/6 文件——Rattle 的证明内核被社区拆出来接到真 Rust 上，形式化验证从语言玩具变工具链拼图。
14. [PII Detector MIT 模型](https://github.com/arsentev-ai/piiranha-alternative-detect-personal-information)：71M 参数 DeBERTa-v3，认 17 类个人数据（含 SECRET/IP），CPU 49.3 文本/秒、F1 0.72，代码权重双 MIT——给你的素材库/日志管线做脱敏前置的现成件，商用无许可坑。
15. [Hyper-Palace 4D](https://github.com/jeboldman-rgb/hyper-palace-4d)：单 HTML 文件 WebGL2 光线步进 4D 建筑，滚轮旋转 W 轴切片开墙，作者称 100% Gemini 生成、AGPLv3——浏览器图形的脑洞样本，AgentScape 做空间交互演示可借「切片旋转」手法。
16. [Linjal 浏览器矢量编辑器](https://news.ycombinator.com/item?id=50970619)：免费免账号，线条闭合即填充、可开 SVG、关键帧动画、导出 SVG/动图/视频——给短剧做标题卡/贴纸的轻量工具候选。
17. [咖啡杯盖孔朝向](https://suvakov.github.io)：73 分/47 评论，流体力学小研究登上 Show 热榜——纯趣味，但说明「小问题做透」在 HN 的传播力，你做科普向内容时可学选题。
18. [Cat Petting Simulator](https://pet-the-cat.pages.dev)：264 分/84 评论，撸猫模拟器——浏览器小品的流量密码，与你的生成视频/互动内容是同一注意力市场，扫一眼玩法即可。
19. [TestGuru 跑到 2.0GHz](https://github.com/verifai-ai)：newest 新帖，picorv32 上 500ps 时钟周期——AI 辅助芯片验证的又一信号，热度未起，记个名字。
20. [108 讲 ML 书单文件离线 HTML](https://kestreldevtools.site)：53k MathML+165 图塞进一个离线 HTML——与你 Treasure-Questions 学习线同类「一文件全书」形态，可当离线教材打包的参考实现。

---
归档说明：本期已写入 muse-daily-briefs 仓库 content/2026-12-21/hn-daily-picks.md 并更新索引，推送结果见随附报告。

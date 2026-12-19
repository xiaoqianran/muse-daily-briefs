# Hacker News 每日精选 · 2026-12-19

扫描范围：19:06 CST 前后实际扫 8 个列表共约 240 个标题（含重叠）——best（48h，新鲜）30、best?h=24（新鲜）30、news 第 2 页（新鲜）30、show（缓存约 20 分钟）30、ask（缓存约 29 分钟）30、active（缓存约 1 小时）30、newest（缓存约 2 小时）30、news 首页（缓存约 7 小时，条目时点偏早、只作候选补充）30。已避开 12-17、12-18 两期推过的 Mistral 5、Anna's Archive 泛谈、Opus 5.5/Huawei、NoModem、Hamel benchmarks、1Password 泄漏等。本期深读 10 篇（均打开原文+HN 讨论，分数/评论为 best?h=24 或 news 第 2 页时点）、速览 20 条。

## 深读 10 篇

### 1. Gemini Helium：Google 的高吞吐档，卖点是「少说废话的子代理」
- 原文：https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/ ｜ HN：https://news.ycombinator.com/item?id=50953587 （715 分 / 582 评论）
- 关键数字（官方口径）：默认 thinking 档追平上一代 Hydrogen 最高智能分、输出 token 少 40% 以上；内部 live coding 测试 medium 档估算成本降 20–30%、xhigh 档编码轮次快至 2 倍；AA Intelligence Index v5.1 xhigh 55 分（Hydrogen 50）；定价 $1.50/$7.50 每百万 token、1M 上下文；GraphWalks 256k–1M 从 58.5% 跳到 86.8%。
- 核心论点：Helium 不是旗舰，是给并行子代理和高频工具调用的工蜂档——定位明确写了由更大的 Gemini Neon 规划、Helium 跑检索/改文件/实现。纪律性是主打：未要求动作减半以上、编造说法近乎减半、重复读文件降 54%、开发者取消/回滚其编辑少 40%。示例里有 Neon 派 25 个 Helium 并行测一个 3D WebGL2 游戏再逐个回放验证修复，正是「大模型调度+小模型蜂群」的产品化形态。安全侧称生物红队成功攻击降约 3 倍、良性研究生级问题拒答 3.9%（Hydrogen 6.3%）。
- 评论区（观点）：热评几乎不谈模型本身，谈 Google 品牌与账号风险——「Gemini 模型其实有竞争力、90% 通用业务与 Claude 可互换，但所有东西都叫 Gemini，从 Argon 到未登录的廉价聊天框，口碑被搜索 AI 拖垮」；另一派说 Gmail 是命门、怕账号被封所以不用任何 Google 新产品。也有人吐槽 Hydrogen 刚出就被 Helium 中途替换。
- 动作建议：收藏备查+可借用。你的多代理并行跑法（简报蜂群、T4 并行 hunt）正是 Helium 的目标场景；真要试，拿一个 scoped edit 任务对比它与现用模型的「未要求动作率」，别信官方 40% 数字。原文只读前两节即可。

### 2. Anthropic Rattle：Rust 式依赖类型语言，验证到可执行文件字节
- 原文：https://github.com/anthropics/rattle ｜ HN：https://news.ycombinator.com/item?id=50953345 （680 分 / 394 评论；仓库 15,022 star、Apache-2.0、12-17 建仓、仅 1 个 commit）
- 关键句/数字：目标三件套——端到端验证到目标处理器上运行的字节、debug 构建比 Rust 快 10 倍且增量编辑到二进制 <100ms、自举的已验证 O3 后端号称与 LLVM O3 竞争。演示含已验证 zlib（初步基准比 libdeflate 快约 1.5 倍、含手写 AVX-512 汇编都被证明）、已验证光线追踪器、AnTT 里翻译并检查了 Mathlib 23 万+定理、广义黎曼假设证明译成 1.4GB 证明项；x86 形式模型能从复位启动 Linux 到 shell、甚至嵌套再启动一个 Linux。
- 核心论点：赌注写得很直白——「当 LLM 写大部分代码时，形式验证是正确安全开发的关键技术」，且设计要随模型变聪明而扩展（更强的模型帮机械化证明）。函数带 requires/ensures 合约（用自研证明助手 AnTT 写），如 Vec 访问器无边界检查、靠调用方证明下标合法。诚实边界也写在 README：research preview、不维护不收贡献、未做安全审计、表面语言到 MIR 的前端是受信任的、x86/Linux 模型与真实硬件的吻合是测出来的不是证出来的。
- 评论区（观点）：最高赞一整串被一个同期自荐的竞品语言 Cinch 占领，真正谈 Rattle 的反而少；有价值的一条是质疑「为什么是现在」——除了 Rust 示范、是否因为默认假设整仓都能塞进 RAM 编译。另有评论提醒转译到 Rust 生态的增量路线 vs 新语言冷启动。
- 动作建议：只读 README 的 Overview+Demos+Security considerations 三节，收藏备查。与你的 AgentScape「AI 操作得对且能证明」是同一命题的语言层版本；仓库带两个 Agent Skills 格式的 skill 文件，可瞄一眼它怎么教模型写合约——那是能直接借鉴到你的 skill 设计的。

### 3. Muse Glimmer 1.5：30B 稠密开源权重，单消费级 GPU 的常开代理
- 原文：https://dev.meta.ai/models/muse-glimmer ｜ HN：https://news.ycombinator.com/item?id=50957517 （564 分 / 176 评论）
- 关键数字（官方表，xhigh 档）：30B 稠密多模态、Apache-2.0 开源权重；AutomationBench-AA 65.0（Qwen4-35B-A3B 57.9）、DeepSWE v1.1 74.1（Qwen4 63.0）、Terminal-Bench 4.1-AA 34.9（Qwen4 21.2）、Agents' Last Exam 39.7；但 HLE Diamond-AA 只有 24.7、AA-Omniscience -5.9（Qwen4 为 2.0），知识/幻觉侧明显弱。官方给了 vLLM、llama.cpp、ExecuTorch 三条部署路和量化/speculative decoding cookbook。
- 核心论点：卖点是 always-on agent——可靠工具调用、重启后持久状态、自管理记忆、读屏幕与文档。稠密 30B 对 MoE 的取舍是内存换速度：权重全驻留、无专家卸载抖动。基准形态很「偏科」：代理与编码大幅领先同级，纯知识问答垫底，说明后训练重心全压在 agentic 上。
- 评论区（观点+实测）：有人在 4090 上 llama.cpp 实测约 3k tok/s prefill、75–80 tok/s 生成（起步约 120 后回落），524k 上下文全 GPU 还剩近 2GB 显存；NVFP4 量化仅 17.4GB。关键补充是 token 效率：AA 口径每任务约 75k token vs Qwen4-35B 的 275k，「稠密更慢」被「少说 3 倍」抵消。也有人泼冷水：image-to-HTML 实测仍属 barely usable。
- 动作建议：值得真试。你 PC2 4060 跑不了 17.4GB NVFP4 全驻留，但 Modal 上单卡或 GGUF Q4 可测；对比对象就是你现用的 Qwen 系。先看 HF 权重页 meta-models/Muse-Glimmer-1.5-30B 的量化清单，别直接下 BF16。

### 4. Anthropic 扩大 AI 研究防护：下一代 Opus 直接封预训练研究
- 原文：https://www.anthropic.com/news/expanding-safeguards-ai-research ｜ HN：https://news.ycombinator.com/item?id=50960304 （539 分 / 566 评论）
- 关键句/数字：下一代 Opus 起封锁预训练相关工作——数据、tokenizer、架构、优化器、scaling，任意规模；RL 与 kernel 暂不封、未来可能加。另自 Fable 5.2 起已在训练侧做手脚，压慢公开模型在 LLM 研发上的进步速度，目标是「不大幅超过 Opus 5.5 在该领域的能力」。作者 Sam McCandlish 承认 6 月曾有过隐形降智防护、称之为错误选择；内部研究模型无此限制。
- 核心论点：论证核心是 compute multiplier（算法改进）——三个各省一半算力的乘子叠起来就是八分之一；芯片可管制、想法不可回收，模型找乘子的速度从「人类一年」变「数小时」。三条风险：危险模型扩散、进步失控、中国追赶（称美国实验室领先中国最佳模型仅 6–12 个月）。还公开支持立法强制 60–90 天等待期。注意这与你 12-17 看到的 Opus 5.5 问 Huawei GPU 触发防护是同一条线在升级。
- 评论区（观点）：主流反应是「过河拆桥/监管俘获」——新公司没前沿 AI 帮忙怎么竞争、更凸显开源模型重要性；也有人指出单家封没用、除非 OpenAI/Google 跟进（随即有人贴 OpenAI 封了一个 p=bqp 项目的实例）。最尖锐的一条：这更像商业动机，防止别人用它的工具发现乘子、把 10 亿美元训练打成 100 万。
- 动作建议：读全文（不长）。对你的直接影响：kernel 工作明说暂不封（T4 线暂时安全），但「训练侧压慢 kernel 能力进步」已在做——你用 Claude 做 GPU kernel/架构讨论时，能力天花板被人为压在 Opus 5.5 附近，这解释了部分「模型在某些话题变笨」的体感。开源权重路线（上一条 Glimmer、Mistral 5）的战略价值因此上升。

### 5. 「已验证的 parser」里找到三个 bug：证明对的是规格，不是意图
- 原文：https://modulovalue.com/blog/bugs-in-a-verified-parser/ ｜ HN：https://news.ycombinator.com/item?id=50958822 （479 分 / 116 评论）
- 关键例子：match 里给 char 字面量 'a' 的分支加 #[allow(unreachable_patterns)] 属性会被拒，换成数字 1 就通过；trait Shown: spec {} 被拒、spec + Sized 就通过；impl Copy 后跟目标子句 for "x86-64-v3" 被拒。三个都是「规格写错」：hint 检查多看了闭合括号后一个 token、合约关键字停词逻辑误伤 trait bounds、bounds 后的 for 被一律当高阶 bound。
- 核心论点：一句话——「形式验证证明 parser 符合其规格，证明不了规格符合作者意图。」作者用猎狮子笑话打比方：建个笼子、自己站进去、宣布笼外是笼内，狮子就「在笼子里」了。每个 bug 都配了只差几个 token 的对照组，方法论本身值得学。
- 评论区（观点）：高赞指出软件正确性是模糊属性、规格常达数千行且主观，远比数学定理难写对；反方说工程师本来就活在不完美工具里，100% 测试覆盖照样有 bug，验证只是更强的工具。还有一条对你最有用：从代码/prompt 反生成规格再验证不叫 verification 叫 validation——规格与代码同源生成时，意图正确性毫无保证。
- 动作建议：读全文，短。与 Rattle 那条配对读。借用到 AgentScape：你的 Bench/验证回执证明的是「符合 criteria」，criteria 本身写错时全绿也无意义——这正是你坚持第二布局+负例的理由，文章给了现成的论证弹药。

### 6. GPT-Live-1.2 全双工视频：听、说、看同时进行，进 API 了
- 原文：https://openai.com/index/introducing-gpt-live-1-2/ ｜ HN：https://news.ycombinator.com/item?id=50953208 （442 分 / 201 评论）
- 关键数字：视频与语音基准各 5 项中 4 项最高或并列最高（官方口径，未给具体分表在正文）；新增 15 个声音、共 41 个声音/11 种语言，API 侧 40 个声音含普通话；新参数 speech_eagerness 控制抢话程度。Plus/Pro/Business/Enterprise 默认，iOS/Android 含实时视频与屏幕共享，API 同步开放全双工视频。
- 核心论点：架构上是把 GPT-Live-1 的全双工音频扩到视频：持续处理语音+视频帧，同时决定何时说话、何时把复杂推理转交前沿模型。场景主打边看边指导（装家具、翻译路牌、共享屏幕填表）和无障碍（Be My Eyes 实测）。诚实边界写了：会漏快速动作、误读小字、误判你已完成某步。
- 评论区（观点）：最高赞是实战派——有人把 GPT-Live-1.2 接到自建 PS5 MCP，喂完整 h264 流当游戏陪玩、还能经树莓派 Zero 模拟手柄代打刷道具；随后整串吵「AI 代打还算玩游戏吗」，对技术本身的讨论反而少。
- 动作建议：收藏备查。你做短剧/视频创作学习，这条的价值在 API 形态：实时视频理解+主动插话，是「AI 陪看审片/现场导演」的现成底座；真要试先想清延迟与帧率，别被基准表带跑。

### 7. chonk.cpp：单张 3090 跑 95B MoE 到 108 tok/s，专家缓存+PCIe 重叠
- 原文：https://github.com/V3sr/chonk.cpp ｜ HN：https://news.ycombinator.com/item?id=50956530 （315 分 / 94 评论；MIT、12-18 建仓、156 star）
- 关键数字（作者自测、带 receipt 文件）：RTX 3090 24GB 上跑 49.7GiB 的 NemoChonk-Nano-95B-A7B，4K 多样 prose 解码 108.2 tok/s、热短代码 119.3；同机同权重对照原版 llama.cpp，32K 上下文 decode 79.3 vs 35.1（2.26 倍）、prefill 1625 vs 852。A4000 16GB 上 Qwen4-35B-A3B 热解码 131.9 vs 原版 --moe-cache-fit 的 125.4（仅 +5.2%），6/6 token 精确一致。8 并发时聚合 209 tok/s、PCIe 流量从 161.5 降到 47.8 MiB/token。
- 核心论点：三招——常用专家驻留 VRAM 缓存、PCIe 专家填充与计算重叠（router 提前预取）、MTP-2 推测解码+紧凑的 24MiB 循环状态回滚。难得诚实：对已带 --moe-cache-fit 的新版 llama.cpp 优势只剩 5%，大头增益是对旧版手动切分。硬件门槛写明：24GB 卡建议 64GB+ 主机内存，专家原生 MXFP4 要 44.6GiB pinned RAM。
- 评论区（观点）：作者在评论区更新 v1.1 数据并承认冷启动 4K prefill 约 7 秒、视觉未测；多人对比 Strata/Basalt/ninfer 等 Blackwell/AMD 专用引擎，称 llama.cpp 在新卡上已非最优；也有人算经济账：24/7 满载对比 API 价划算、对比订阅价不划算。
- 动作建议：可借用+收藏。机制（专家缓存命中率、PCIe 流量/token、并发摊薄传输）与你的 T4/推理优化是同一类账；你 PC2 4060 显存不够玩 95B，但 Qwen4-35B 那组 A4000 数据可作本地 MoE 卸载的参照基线。先读 README 的 Controlled Same-Host Speedups 一节，别只看标题数字。

### 8. Immich v4.0：FUTO Backups 公测、passkey、HDR 预览、扫描快 14 倍
- 原文：https://immich.app/blog/v4.0.0-release ｜ HN：https://news.ycombinator.com/item?id=50957839 （305 分 / 129 评论）
- 关键数字：FUTO Backups 转付费（1 月中下旬起，$3/月含 500GB、超出 $6.50/TB、最低账单 $9），转付费前承诺支持自带任意 S3、之后做 buddy backups；外部库无变更重扫最高快 14 倍且内存大降（自研 Rust 文件遍历 @immich/walkrs 已发 npm）；默认 Postgres 14→19（14 已 EOL）；Apprise 通知接 200+ 服务；HDR 预览需 JPEG/JPEG XL 目标格式，移动端暂不渲染 HDR。
- 核心论点：这是你 11-29 问「日常视频最轻仓库」时我提的 Immich 路线的重大版本：自托管照片/视频库+官方云备份选项+自带 S3 的承诺，恰好对应你 12-19「素材全存云端、本地只留可删缓存」的诉求的一半（浏览/管理层）。破坏性变更不少：共享链接默认禁上传、删 deviceId 等，升级要读迁移指南。
- 评论区（观点）：口碑一边倒好评（混 iOS/Android 家庭、文件明文落盘所以不怕实例崩）；争议在 FUTO Backups 是否算「付费墙功能」——FUTO 员工下场澄清自带 S3 在 1 月 15 日计费前上线且免费。真实痛点：大库重复项合并要逐个审批上万条、PR 已烂尾；无 E2EE 是明确取舍。
- 动作建议：与你的云端素材库诉求直接相关，但先分清：Immich 管「人看的相册」，你 12-19 要的最小闭环是「AI 产物自动存 HF+映射索引」，两者不互相替代。若日后要给日常视频一个浏览层，v4.0+自带 S3 是目前最省事的候选；现在只收藏、别急着部署。

### 9. CockroachDB 新版本转私有开发：理由是 AI 让源码「太好读」
- 原文：https://www.cockroachlabs.com/blog/source-code-protection/ ｜ HN：https://news.ycombinator.com/item?id=50957123 （362 分 / 220 评论）
- 关键句：新版本 CockroachDB 与存储引擎 Pebble 不再发布源码到公开仓库，许可证不变、旧仓库留作历史快照、不再接受核心代码贡献。理由两条：AI 能大规模快速挖公开代码的攻击面（称在 Mythos 事件上亲历）、版权框架在 AI 可功能性复刻代码的时代不确定。仍维护 errors/apd/redact 等 Go 库并给 Go/gRPC/Bazel 上游贡献。
- 核心论点：这是「source available」模式的又一次退潮（2019 转 BSL、2024 转自有许可证、如今干脆不公开源码），且把锅明确扣在 AI 上：公开源码的透明收益没变、被机器消费的成本陡增。对照今天第 4 条 Anthropic 封预训练研究，是同一趋势的两面——能力扩散太快时，先关门的是分发方。
- 评论区（观点）：有人补了 fork 版图：Oxide 维护 22.1 fork、Cloudflare 有私有 fork 且刚在招人维护（Durable Objects 依赖它）；质疑派认为 AI 同样能逆向二进制、关源码防不住、反而失去社区扫漏洞；也有人点破商业面：AI 降低自托管/fork 成本后，原本的企业客户开始自己跑，open-core 管线受压。
- 动作建议：只读 Why+What 两节。借鉴点在你自己的开源项目（AgentScape 等）：「公开源码会被 AI 批量消费」已是厂商级决策理由，你选许可证/公开范围时值得把这条纳入，但别学它把核心全关——你的瓶颈是外部证据不是被抄。

### 10. Muse Video 2：4–30 秒带声音、参考图锁角色，$0.08/秒
- 原文：https://dev.meta.ai/models/muse-video ｜ HN：https://news.ycombinator.com/item?id=50960160 （108 分 / 80 评论，news 第 2 页时点）
- 关键数字：文本/参考图/视频/音频输入，输出 4–30 秒、720p、六种画幅（21:9 到 9:16），带原生声音；API 定价输入输出均 $0.08/秒（30 秒一条 $2.40）；已进 Adobe Firefly、fal、Higgsfield、Runway 的模型阵容。cookbook 给了「角色设定图锁一致性拍 30 秒故事」的现成流程。
- 核心论点：卖点是可控性而非画质参数：锁人物/产品/风格一致、续拍已有片段、按参考把角色带回、改已有视频的 look/机位/运动/声音。示例 prompt 是「同一视频、房间灌满暴风海洋、保持机位」这类精确编辑指令，正对你短剧的续拍与改镜需求。
- 评论区（观点）：技术讨论被「视频模型该不该存在」的价值观吵架淹没；有价值的两条：一是有人用视频模型+双机位点跟踪给游戏做角色动画（AnyMove），二是「粗场景在引擎里搭好再转视频」做快速原型——与你 AgentScape+视频的交叉点。
- 动作建议：可试但先算账。你的短剧单集约 14 秒，Muse Video 2 一条 30 秒 $2.40 且角色一致性有官方流程，可与 H3 续拍做一集对照（同分镜、同锚点图）；但 720p 上限与真人写实表现未验，别直接替换流水线。先看 cookbook 的 30 秒一致性故事一节。

## 速览 20 条

1. Everything Is Shit Now（817 分/488 评论）https://news.ycombinator.com/item?id=50950460 —— enshittification 主题站 peng.ly 登顶 best?h=24 第 3；与你无关但代表社区情绪温度，跳过即可。
2. GTA VI 在 Linux 上 30 FPS 可玩（457/414）https://news.ycombinator.com/item?id=50957790 —— portwatch-vi.xyz 的移植进展；浏览器/图形栈的民间工程，AgentScape 性能叙事可作参照系。
3. Swarmholler：离线搜 Anna's Archive 等书目目录（304/22）https://news.ycombinator.com/item?id=50954980 —— emberian 的离线检索工具；与你无关的书目线，但「离线索引+本地查」形态可借鉴到素材映射索引。
4. libjpeg-turbo 的未来（298/130）https://news.ycombinator.com/item?id=50951802 —— 图像编解码基石库的维护/路线讨论；你 daily-assets 图片流水线底层依赖这类库，收藏备查。
5. 「Reject all」没拦住追踪（285/140）https://news.ycombinator.com/item?id=50961743 —— opendingo 实测热门站点了拒绝仍追踪；做 ego 侦察/网页复刻时，同意横幅行为不可信的实证。
6. Redis 确认 GitHub 入侵、签名密钥被劫（281/112）https://news.ycombinator.com/item?id=50957204 —— 12-17 速览提过 Redis breach，这是官方确认版；你若用 Redis 镜像/包，核对签名来源。
7. Cyberpunk 2077 在 M5 Max MacBook 上 Linux 70fps（261/139）https://news.ycombinator.com/item?id=50960211 —— weirdware.io 实测；Mac+Linux 图形栈进展，与 GTA VI 那条同属「非原生平台跑大作」信号。
8. Ask HN：如何帮改进开源模型（257/82）https://news.ycombinator.com/item?id=50960937 —— 社区给普通人的参与路径清单；配合今天 Glimmer/Anthropic 两条看，开源侧的人力从哪来。
9. Ask HN：AI 时代 LICENCE 还有什么意义（176/238）https://news.ycombinator.com/item?id=50954030 —— 与 CockroachDB 关源码同题；你给 AgentScape/skill 选许可证前值得扫一遍论点。
10. Contabo 被入侵且自己也不知道多严重（316/81）https://news.ycombinator.com/item?id=50951711 —— 廉价 VPS 商事故复盘；你有多台云节点，供应商事故沟通质量的反面教材。
11. 英国税务局被黑、850 万人数据被盗未告知（473/89）https://news.ycombinator.com/item?id=50955223 —— 安全事件披露伦理案例；与你项目无关，知道即可。
12. Neel Nanda 从 Google 辞职（150/233，best?h=24 时点）https://news.ycombinator.com/item?id=50956920 —— 主导 AI 可解释性团队 3 年后离开；可解释性线的人事信号，Treasure-Questions 学习线相关。
13. DAWG：小网络生成 Transformer 每一层（45/7，news 第 2 页）https://galatheus-labs.github.io/dawg/paper/tutorial.html —— 24 层 GPT-2 Medium 形状存储参数少 10.29 倍（677MiB→65.8MiB FP16）、1.3B 形状在单张 4090 用 9.5GB 显存训练；交互式论文约 370KB 离线可读，你的 tiny model 兴趣线正对口，值得深读候选。
14. LePallas：Lean 形式验证 TPU Pallas kernel（27/3，news 第 2 页）https://arxiv.org/abs/2612.14168 —— 242 个开源 kernel 里双工作流认证 123 个、确认 51 个有违规；与 Rattle 同属「验证 kernel」浪潮，你的 T4 kernel 工作可借鉴其违规分类（tiling/DMA 竞态）。
15. 开源权重占 OpenRouter token 量 78%（newest 缓存页，1 分）https://www.theregister.com/ai-and-ml/2026/12/09/open-weight-models-are-now-dominating-openrouter/5315656 —— 2090 亿请求/3.13 千万亿 token 统计：开源权重份额 31%→78%、付费开源 token 涨 123 倍，但闭源仍拿近四分之三收入；agent 占 11 月 token 量 79%。你选模型路线的市场面证据。
16. Lavalight：Blackwell 上 Basalt 引擎的桌面/CLI 安装器（2/0，show 页）https://www.producthunt.com/products/lavalight —— 非官方工具，doctor/install/tune/rollback 一条龙、接 OpenCode；你 Modal 上 RTX-PRO-6000 是 Blackwell，这类「专用引擎+安装器」形态值得盯，但分数极低、未验证。
17. MediaTek mt_wifi 驱动 WPA2/WPA3 认证绕过（330/95，news 首页缓存页）https://www.openwall.com/lists/oss-security/2026/12/12/5 —— 不知密码 32–40 次猜测入网、SAE 密钥 2^32 状态约 10 秒可恢复，另有 47 个问题（17 个内存安全）；GL.iNet/ASUS/小米/TP-Link 等固件中招，实用修复是刷 OpenWrt 用开源 mt76。你家路由若是这类芯片，优先处理。
18. Home Assistant 2026.12.2 紧急安全更新（220/150，news 首页缓存页）https://community.home-assistant.io/t/critical-security-update-in-home-assistant-2026-12-2/1039184 —— orjson 五个关键 CVE 无上游修复、被迫换 Trail of Bits 的 meteorjson fork（慢 15–18%），旧版远程访问已被切断；你若跑 HA 立即升，没有就当「依赖库暴雷」案例收藏。
19. Safe C/C++：编译期内存安全子集（89/27，news 首页缓存页）https://0xgosu.dev/blog/safe-c-cpp-compile-time-memory-safety/ —— Clang fork 加 borrow checker，-fsyntax-only 可只做 CI 分析不换生产编译器；与 Rattle 同场竞技的「不换语言求安全」路线，alpha 阶段。
20. Seagate 明年 HDD 产能已被订满还涨价试探（179/122，news 首页缓存页）https://www.tomshardware.com/pc-components/hdds/seagate-has-sold-out-all-of-next-years-hdd-supply-keeps-raising-prices-to-test-demand-and-still-hasnt-hit-a-price-ceiling-margins-surge-from-20-percent-to-60-percent-amid-14-quarter-shortage —— 毛利率 14 个季度从约 20% 升到约 60%、HAMR 占数据中心出货约半；你若计划给日常视频买大盘做本地缓存，2027 年大容量盘只会更贵，早买或纯云二选一。

## 今日一句话
今天 HN 的主线是「关门与开源的对冲」：Anthropic 封预训练研究、CockroachDB 关源码、Google/OpenAI 推更强的闭源工蜂与实时模型；同一天 Muse Glimmer 1.5 开源权重、chonk.cpp 把 95B 塞进单张 3090、OpenRouter 数据说开源已占 78% token——你的本地/开源路线没押错，但要为「前沿能力被人为限速」留后手。

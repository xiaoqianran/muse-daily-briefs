# GitHub 新兴项目每日推荐 · 2026-12-22

**扫描范围**：GitHub Trending 总榜日榜 + Python/Rust/TypeScript/Go/C++ 语言日榜（候选约 70 个，去重后约 45 个，日增数字为 Trending 页面 2026-12-22 10:37 北京时间抓取）；Trendshift 每日动量榜（抽取约 25 条描述，仓库名多被剥离，只作交叉印证，NVIDIA/NOCA 两源同现）；EvanLi/Github-Ranking（当日版未出，仓库 pushed 仍为 2026-12-21T04:07Z 版，本任务 10:36 早于其约 12:07 更新，只看存量结构）；HelloGitHub 网站首页（抽取无条目，未确认当日新内容）。最终入选 7 个。已排除：Leonxlnx/cinetic（今日 +1,926 但 12-18 已推）、google/GNM（+1,839，12-20 已推）、openhackai/OpenHack（+1,134，12-21 已推）、fastrepl/anarlog 与 1jehuang/jcode、ag-ui-protocol/ag-ui、shadijhade/glint（均 12-21 已推）、jesdga95/basalt（+263，今日 AI 技术简报已报其 kernel PR）、skills 合集类（sickn33/agentic-awesome-skills +753、MengTo/Skills +505、RinDig/icm-architect +385，与 Skills 简报重叠）、debpalash/VoiceStudio（+1,640 但 133,263 存量大仓）、HiveForensics-AI/knolo-core（比例异常）、p-e-w/heretic（+894 但 49,528 存量且最新提交 2026-11-28）、lcy362/agnes-video-generator（+73，但为免费 Agnes API 套壳且 README 塞 SEO JSON-LD 给 AI 引擎看，营销味重）、google-research/harness2（+941 但最新提交超 30 天，僵尸再发现）。

## 1. NVIDIA/NOCA — 安全隔离的 computer-use agent 实验台
- 链接/语言/许可证：https://github.com/NVIDIA/NOCA · Python · Apache-2.0
- 关键数字：6,484 stars（GitHub API，2026-12-22 抓取）；今日 +3,282（Trending Python 榜，今日全场最高）；Trendshift 动量榜同日在榜（两源交叉）；v0.0.1 于 2026-12-16 发布，最近提交 2026-12-21，2026-07-21 建仓。
- 机制：把 agent 和被操作机器彻底分开——agent 跑在 NVIDIA OpenShell 沙箱里（文件系统/网络运行时策略），目标机是另一台隔离机器，控制器通过目标用户会话操作桌面/浏览器/终端；规划模型与执行模型可分别替换，工具审批、录制动作与结果都可事后检查。定位是给研究者测「沙箱策略、凭证隔离、工具审批如何约束 agent」，不是又一个桌面自动化助手。
- 为什么现在火：12-16 首个公开版 v0.0.1 发布后一周内爆发，今日单日增量占总 star 一半；具体首发传播渠道未查到，明说。
- 与他栈关系+动作：**收藏借设计**。AgentScape 的「AI 操作真实状态且可证明」与 NOCA 的审批/录制/回放是同一问题族，它的 tool approval 与 action recording 语义值得对照自家验证层；真要跑需要一台隔离目标机 + OpenShell，现阶段不装，先读其安全模型文档。

## 2. IPADS-SAI/Mobiinfer-Android — 手机 Hexagon NPU 本地跑 35B-A3B MoE
- 链接/语言/许可证：https://github.com/IPADS-SAI/Mobiinfer-Android · C++ · Apache-2.0
- 关键数字：772 stars（GitHub API）；今日 +328（Trending C++ 榜）；v0.5.10 于 2026-12-21 发布（v0.5.9 12-20、v0.5.8 12-18，高频迭代）；最近提交 2026-12-21，2026-10-15 建仓，小仓快速爬坡。
- 机制：35B-A3B 级 MoE 全端侧运行在骁龙 Hexagon NPU 上，专家权重从闪存流式加载 + 预取调度（弹性专家缓存、自适应 DMA 防掉帧），不把整个模型塞进内存。官方自测（README，未独立核实）：骁龙 8 Elite Gen 5 上 Qwen4-35B-A3B Q2_K 解码 60+ tok/s、长上下文 prefill 500+ tok/s；v0.5.9 新增 MiniCPM5-15B-A2.5B 称解码 100+ tok/s。v0.5.10 加了手机多模态 LLM API 服务与 HTP 失败降级保护。
- 为什么现在火：12-04 Day-0 适配 Qwen4-35B-A3B 后连续发版提速，近一周三连发带起增速。
- 与他栈关系+动作：**收藏/学习线素材**。与 tiny ML 兴趣同源——「专家流式加载 + 预取」是 MoE 端侧化的核心技巧，和他 T4 线的任意 M GEMM、量化学习（SmoothQuant/AWQ）互为镜像；门槛是需要骁龙 8 Elite 级安卓机才有完整速度，无此设备先看其专家缓存设计文档，不必装。

## 3. incoai/splash — Apple Silicon 本地推理引擎（DFlash2 投机解码）
- 链接/语言/许可证：https://github.com/incoai/splash · C++（Metal 内核）· Apache-2.0
- 关键数字：4,690 stars（GitHub API）；今日 +87（Trending C++ 榜）；1.9.1 于 2026-12-21 发布（1.9.0 12-20）；最近提交 2026-12-21（「Muse 4-bit KV、更快 prefill、prefix 复用」），2026-09-18 建仓。
- 机制：单 Mac 本地推理引擎，DFlash2 投机解码 + 专用 Metal 内核 + continuous batching + 自动内存管理，跨请求/会话复用缓存 prefix（内存压力下也不轻易丢）；对外提供 OpenAI/Anthropic 兼容接口，可直接喂 coding agent。区别于 llama.cpp 的通用路线，它是「围绕模型做专用内核」的单平台极致优化。
- 为什么现在火：1.9 系列两连发（12-20/21）+ DFlash2 草稿模型话题带热；增速温和但连续，属慢热型。
- 与他栈关系+动作：**收藏观察**。他没有 Mac 主力机，装不了；但 DFlash2 投机解码 + 4-bit KV + prefix 复用正是 vLLM/SGLang 线在追的同类优化，读其 release 说明可当推理系统学习材料。门槛：M3 以上 + macOS 26.4+。

## 4. deepseek-ai/3FS — AI 训练/推理的分布式文件系统（vnext 加纠删码与 KVCache 直连）
- 链接/语言/许可证：https://github.com/deepseek-ai/3FS · C++ · MIT
- 关键数字：11,665 stars（GitHub API）；今日 +396（Trending 总榜/C++ 榜）；最近提交 2026-12-21（Rust 最低版本升 1.95），无 GitHub release，2025-02-27 建仓（老仓新热，非新项目）。
- 机制：Fire-Flyer 文件系统，用现代 SSD + RDMA 网络拼出共享存储层：去中心化架构把数千块 SSD 吞吐与数百存储节点带宽汇到一处、位置无关访问，CRAQ 强一致性简化应用逻辑。当前 vnext 分支新增纠删码（EC）与专用 KVCache 客户端——KVCache 不再当普通文件存，而是直连存储服务的 chunk API，这正是推理服务 KV 分层卸载想要的接口形态。
- 为什么现在火：vnext 的 EC + KVCache 直连更新被 Trending 带起；具体触发源未查到，明说。
- 与他栈关系+动作：**收藏借思路**。Modal 上跑 H3/vLLM 用不上自建分布式存储，但「KVCache 直连 chunk API 而非走文件语义」与 SGLang/vLLM 的 KV 卸载设计同题，值得在学习线里对照；不装，部署门槛是 RDMA 集群。

## 5. microsoft/agent-governance-toolkit — agent 动作级策略/身份/沙箱治理
- 链接/语言/许可证：https://github.com/microsoft/agent-governance-toolkit · Python · MIT
- 关键数字：6,823 stars（GitHub API）；今日 +123（Trending Python 榜）；最近提交 2026-12-20（WebhookApprover 的 NAT64 内嵌 IPv4 筛查修复），最新 release v4.1.0 为 2026-06-09，2026-03-02 建仓（存量仓，靠持续提交与增速入选）。
- 机制：回答三个问题——这个动作允许吗（OAuth/IAM 只管能连哪些服务，管不了连上后做什么；它做动作级策略执行）、是哪个 agent 干的（多 agent 共享身份时的零信任身份）、出事怎么兜（执行沙箱 + 可靠性工程）。`pip install` 一行、框架无关，宣称覆盖 OWASP Agentic Top 10 全部 10 项（官方自述，未独立核实）。
- 为什么现在火：无新大版本，属治理话题慢热 + 近日安全修复提交被带起；具体触发源未查到。
- 与他栈关系+动作：**借设计**。与 NOCA 同题但层级不同：NOCA 是隔离执行环境，这个是策略/身份层。AgentScape 若开放第三方 agent 接入，动作级策略与身份归属正是要补的；先读其策略模型，不整体引入。

## 6. HuskerMinion/techo5 — Echo 智能屏刷成 Home Assistant 本地终端
- 链接/语言/许可证：https://github.com/HuskerMinion/techo5 · Go · MIT
- 关键数字：1,758 stars（GitHub API）；今日 +159（Trending 总榜/Go 榜）；v1.6.86 于 2026-12-22 发布（v1.6.85 12-21），最近提交 2026-12-22，2026-09-14 建仓。
- 机制：把 Amazon Echo Show/Dot/Spot 等智能屏的 Fire OS + Alexa 整体换成小体积 Alpine Linux + 一个全设备程序：双唤醒词各绑一个助手（自带 11 个词可自训）、语音只去自己的 Home Assistant 不上亚马逊云、OTA A/B 更新、SSH。另有免解锁的 Android 面板版（techo5-panel）给 Meta Portal/平板。作者明说 hobby project、备好备份、会有毛边。
- 为什么现在火：支持设备面持续扩张（v1.6.86 加 Echo 4 代等）+ 本地化/去云话题，近两日连发带热。
- 与他栈关系+动作：**收藏**。与他当前栈无直接关系，价值在「把存量智能硬件变本地 agent 终端」的形态参考；手头没有 Echo 设备就不必动手，有闲置 Echo Show 可小试，刷机有变砖风险先读备份说明。

## 7. NVIDIA/garak — LLM 漏洞扫描器（190+ 探针）
- 链接/语言/许可证：https://github.com/NVIDIA/garak · Python · Apache-2.0
- 关键数字：11,963 stars（GitHub API）；今日 +678（Trending 总榜/Python 榜）；v0.18.0 于 2026-12-04 发布，最近提交 2026-12-17，2023-05-10 建仓（存量老仓，因 v0.18 + 今日增速入选并点明）。
- 机制：Generative AI Red-teaming & Assessment Kit，类比 nmap/Metasploit 之于网络：190+ 探针覆盖幻觉、数据泄漏、提示注入、误导信息、毒性、越狱等失败模式，静态/动态/自适应探针组合；被测对象从裸模型到带护栏的完整应用都行。
- 为什么现在火：v0.18.0（12-04）后近三周持续在榜，今日 +678 为近期高点；具体触发源未查到，明说。
- 与他栈关系+动作：**可小试**。他若把 DS 网关/AgentScape 的模型端点对外，garak 是现成的红队基线，比手写注入用例全；门槛是全量探针跑一遍耗时且会打大量请求，先对自己的端点限速小跑子集。

---
归档：本期全文已写入 muse-daily-briefs 仓库 content/2026-12-22/github-emerging-daily.md 并同步推送（结果见最终报告）。

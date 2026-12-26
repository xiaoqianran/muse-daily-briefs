# GitHub 新兴项目每日推荐 · 2026-12-26

扫描范围（2026-12-26 10:36 CST 实查）：GitHub Trending daily 榜 15 个候选；Trendshift 每日动量榜（limit=50，页面抽取到约 25 条描述，仓库名靠描述反查核对）；EvanLi/Github-Ranking 当日版未出（仍为 2026-12-25T04:07:35Z 版，本任务 10:36 早于其约 12:07 更新，只作存量对照）；HelloGitHub 首页抽取无条目，未确认当日新内容。去重：已翻近 9 天去重日志与同日 AI 技术/HF/ComfyUI 简报，近几日已推的 Horizon、demolab、monty、blood、lusor、open-code-review、reverse-api-engineer 等不重推；存量大仓（dsh-Go 约 7.7 万★、ui-ux-pro-max-skill、mlflow、litellm、t3code、openui 约 2.6 万★）不作新兴推。入选 7 个。数字来源逐条注明；Trending/Trendshift 抽取常丢增量，查不到的明说，不编造。

## 1. anomalyco/bloodshot — 用代码写电影：3D 建模、光追、合成、剪辑、声音一个仓

- 链接/语言/许可证：https://github.com/anomalyco/bloodshot ｜ Blood 语言（GitHub 语言统计为 Objective-C）｜ MIT
- 关键数字：558★、21 forks（仓库页 2026-12-26 02:38 UTC 抓取）；2026-12-25 22:13 UTC 建仓，约 4 小时到 558★；Trendshift 动量榜在榜（抽取数字 180，口径未标注，不作日增断言）；最近 push 2026-12-26（第三方追踪页）；26 commits、3 个 release，当前 0.1.x、目标 Blood 0.0.23。
- 机制：一部电影就是一个 Blood 程序，编译成约 5MB 单个原生二进制、无第三方运行时库。每帧独立确定性渲染，可任意顺序跨机器分片、像素和音频一致。含代码建模（车削/扫掠/放样/样条、1024³ 稀疏 SDF 雕刻布尔）、程序化 PBR 贴图、MetalRT 硬件光追（Apple Silicon，Linux 走 CPU/WGSL）、OpenPBR 材质、流体/火/烟/破碎模拟、2D 动效与合成、多轨时间线、声音合成与 BS.1770-4 响度母带。带 agent skill 和帧级 QA（CPU 毫秒级查裁切/重叠、`--pick` 查像素、`--set` 改参数不重编译）。和 Remotion/Manim 的区别：那是网页/动画脚本，这是原生 3D 光追全管线。
- 为什么现在火：12-25 圣诞夜新发布，Anomaly（OpenCode 团队）用自家 Blood 语言（12-24 本简报已推 blood 本体）做的旗舰狗粮项目，三天内语言+影视工作室连发。
- 与他栈关系+动作：**收藏+借机制，先不装**。确定性逐帧渲染+帧级自动 QA 正是 AgentScape「AI 操作可验证」和短剧管线缺的验证层；但最快路径是 Apple Silicon MetalRT，他是 Windows PC1/PC2+Modal Linux，Linux 头无光追加速、Windows 实验性，1.0 前无兼容承诺。等 Blood 生态稳一版再在 CNB Linux 上试 celadon 示例。

## 2. context-dot-dev/blood-browser — 从零写的无头浏览器，26MB 单文件，兼容 Playwright/Puppeteer/Selenium/MCP

- 链接/语言/许可证：https://github.com/context-dot-dev/blood-browser ｜ Blood（GitHub 统计 JavaScript）｜ MIT
- 关键数字：347★、16 forks（仓库页 2026-12-26 02:38 UTC）；2026-12-25 22:36 UTC 建仓；Trendshift 在榜（抽取数字 131，口径未标注）；最近 push 2026-12-26；249 commits、v0.1.1。
- 机制：不用 Chromium，从零实现浏览器引擎，单文件 26MB。跑页面 JS 后交 HTML/Markdown/链接/JSON，截图/PDF，对外暴露 CDP（Playwright/Puppeteer 改一行 connectOverCDP）、WebDriver（Selenium）、HTTP API 和内置 MCP server。作者自报基准（未独立验证）：爬 933 页内存 29MB vs headless Chromium 1,011MB、3.8s vs 14.5s；小页启动到截图 20ms vs 144ms；重站差距缩小、Chrome 有些项赢。短板明说：音视频不播、反爬站照样拦、重型 Web App 慢、无 Windows 版（WSL/Docker）、未做安全审计。
- 为什么现在火：12-25 与 bloodshot 同夜发布，借 Blood 语言热度；作者 Context.dev 本就是爬虫公司，为自家 crawler 降资源而造。
- 与他栈关系+动作：**收藏，CNB/Modal 侧可小试**。他的公开页侦察走 ego lite（要真实 DOM/网络指纹），这个替代不了；但批量粗读、截图、Markdown 抽取若真 29MB 内存，塞进 Modal/CNB 容器比 Chromium 轻一个量级。门槛：未审计，别在带密钥的机器上开不可信页；先拿 10 个常抓页面和 ego 结果对一遍再决定。

## 3. VUILabsAI/Luna-Translator — 实时语音到语音同传，Go 中继多厂商 BYOK，四端开源客户端

- 链接/语言/许可证：https://github.com/VUILabsAI/Luna-Translator ｜ TypeScript 为主（Go 后端）｜ Apache-2.0
- 关键数字：8,115★、163 forks（仓库页 2026-12-26 02:38 UTC）；Trendshift 动量榜靠前（抽取数字 355，为本期抽取中最高，口径未标注）；2026-10-28 建仓，264 commits、13 个 release（v0.3.4）；最近 push 2026-12-25（第三方追踪页）。
- 机制：一个 Go 流式中继 `/ws/translate` 统一协议，后面可接 Luna 公共 API（14 入/19 出语言、粤语、热词、声音克隆）、OpenAI Realtime、Gemini Live、阿里百炼，全部 BYOK、无需本地 GPU；Web/iOS/macOS（系统音频捕获+悬浮双语字幕）/Android 四端客户端同仓，Docker Compose 60 秒自托管。卖点是边说边出双语字幕+译语音频（S2ST），并公开 FLEURS/RealSI 的 xCOMET/MetricX-24 基准 CLI 可复跑。和本地 Whisper 字幕工具的区别：那些只出字幕，这是出译后语音且多厂商可切换。注意：开源的是客户端+中继，Luna 自家同传模型在云端 API 里，不在仓里。
- 为什么现在火：查不到单一引爆事件；v0.3.4 近期发布+Trendshift TypeScript 日榜徽章，属持续爬升被动量榜抓到。
- 与他栈关系+动作：**收藏，短剧出海/配音可借**。他的短剧是中文竖屏+独立音轨，若做英文版，热词+声音克隆的同传链路可作粗配音通道；日常看英文发布会也能用 macOS 悬浮字幕——但他主力 Windows，Windows 客户端还在计划中（issue #56）。先用 Web 版免费额度试延迟，别急着自托管。

## 4. Gamer92000/echo-dot-assist — 把旧 Echo 改成本地 Home Assistant 语音卫星，保留亚马逊拾音与唤醒词

- 链接/语言/许可证：https://github.com/Gamer92000/echo-dot-assist ｜ C ｜ MIT
- 关键数字：3,795★、345 forks（仓库页 2026-12-26 02:38 UTC）；GitHub Trending daily 在榜，12-25 单日 +308★（Trending 快照，至 3,510★）、近 7 天 +931★（StarRank 快照）；2026-09-21 建仓，463 commits、205 个 release；最近 push 2026-12-25。
- 机制：不换硬件前端——保留 Echo 的麦克风阵列处理和本地唤醒词引擎（隔屋、压过音乐也能听见），只把 Alexa 云客户端换成一个小 C 守护进程 `hassmic`，以 ESPHome 设备身份被 Home Assistant 发现（或 Wyoming 卫星模式），零 YAML。支持 Dot 2/3、Echo 2、Show 5/8 等多代（部分需拆机焊线，部分 micro-USB 免焊），多房间音乐走 Music Assistant、蓝牙音箱/代理、本地 Drop In、防火墙断亚马逊。作者明说 vibecoded 未审计、每型号只试过一台、解锁写系统分区可变砖；解锁 exploit 是 R0rt1z2 的且要求手工按 XDA 帖操作。
- 为什么现在火：12-24/25 进 Trending 并单日 +300 级别，支持机型表扩张（Dot 4/5、Echo 4 进 🚧  manual install）是近期事件；具体引爆帖未查到。
- 与他栈关系+动作：**忽略安装，收藏看思路**。他没有已知的 Echo+Home Assistant 栈，且变砖风险与手工解锁门槛高；但「保留厂商信号前端、只换云大脑」是 AgentScape/home-control 值得记的一招。若手头真有闲置 Dot 2（免焊那代）再考虑，且只在隔离网段试。

## 5. 0x0funky/agent-sprite-forge — 一张主图生成整套游戏精灵，v1.0 起直接拼出可玩的浏览器游戏

- 链接/语言/许可证：https://github.com/0x0funky/agent-sprite-forge ｜ Python ｜ MIT
- 关键数字：7,459★、735 forks（仓库页 2026-12-26 02:38 UTC）；Trending daily 在榜，今日 +142★（Trending 页实数）；2026-04-23 建仓，306 commits；v1.0.0 于 2026-12-24 发布，最近 push 2026-12-25。
- 机制：一组 agent skills（Claude Code/Codex/Grok/Antigravity）：先生成并由人批准一张 master still，再每动作一条图生视频，确定性 Python 工具做抠像、配准、循环、重定时、收尾，导出 Godot/Aseprite/Web。v1.0 新增从一个主角拼完整游戏：HD-2D Boss 战、带真实深度的横版关卡、可走动的俯视地图，各为单个 HTML 文件浏览器直玩；地图走「先画平面计划→分块上色→物件单独画→top_down.py 读回像素拼装+不可达区报告」，深度靠同模型画深度图对齐。和普通 AI 出图的区别：生成只占一半，另一半是测量驱动的后处理管线（脚步不滑、坏帧检测只重画坏帧，作者称 12/12 修复）。
- 为什么现在火：12-24 v1.0 大版本（从素材工具升级到整游戏），Trending 今日 +142。
- 与他栈关系+动作：**借管线思路，装之前先想清**。AgentScape 是 3D Three.js，这套是 2D；但「批准一张锚图→批量派生→确定性工具验收」正是他短剧锚图重锚+验脸的同构流程，坏帧检测/配准代码可借。门槛：依赖外部图/视频生成 API 路由（自带 key 或本地 CLI），与他 ComfyUI H3 本地管线不是一条路；先读其 pipeline 文档借验收环节，不急装 skill。

## 6. yetone/alma — 把 Claude Code/Codex/pi 全部收进一个聊天式收件箱，手机可回

- 链接/语言/许可证：https://github.com/yetone/alma ｜ Go 为主（桌面原生+Node 后端）｜ MIT
- 关键数字：5,028★、815 forks（仓库页 2026-12-26 02:38 UTC）；2026-12-24 建仓（带入 15,230 commits 历史，非两天写完），12-25 单日实测 +3,757★（00:15–21:20 UTC 第三方计数）；Trendshift 在榜（抽取数字 150，口径未标注）；最近 push 2026-12-25；无正式 release（4,058 个 tag）。
- 机制：herdr 的 GUI 客户端+自有 agent harness：桌面端把每个 Claude Code/Codex/pi 会话显示成一条聊天，标出哪个在等你回答，手机（iPhone TestFlight/Android APK）经端到端加密 relay 回复；自带 agent 支持各家模型、skills、MCP、内置浏览器、本地记忆。桌面是 Go+原生窗口，`alma-server` 是 Node sidecar（REST+WebSocket+SQLite），Go 版 server 正在移植中。和 orca/t3code 的区别：那俩是并排开多个工作区，这个是「收件箱」模型——只处理需要人的那几条。
- 为什么现在火：12-24 开源即爆，12-25 单日 +3,757★ 为本期最大增量；作者 yetone 本有受众，开源时点正撞 coding agent 远程操控热。
- 与他栈关系+动作：**收藏观察，先不装**。他同时跑 PC1/PC2/CNB 多机 agent，「哪个在等我」正是真痛点，relay 加密设计可借；但仓龄 2 天、无正式 release、server 双实现未合一，且要把会话内容过 relay——先看一周 issue 质量和安全说明，再决定是否在 PC2 试装。注意与已推的 orca 类工具重叠，别叠装两套。

## 7. fursonek/smooth — Rust 重写 Windows 11 任务栏/开始菜单/Alt+Tab，3.6MB 单文件

- 链接/语言/许可证：https://github.com/fursonek/smooth ｜ Rust ｜ GPL-3.0（motion/shapes/compose 三 crate 为 MIT/Apache-2.0）
- 关键数字：3,008★、267 forks（仓库页 2026-12-26 02:38 UTC）；2026-12-24 22:29 UTC 建仓，12-25 单日实测 +1,944★（第三方计数）；Trendshift 在榜（抽取数字 265，口径未标注）；最近 push 2026-12-25；73 commits、6 个 release，当前 0.5 早期版。
- 机制：一个原生 Rust 程序接管任务栏、开始菜单、Alt+Tab、快速设置，用 Windows 自家 compositor 绘制，无浏览器引擎、无后台服务、无账号。中间 pill 汇聚音乐/计时/通知/验证码，点击展开家庭面板（剪贴板历史、待办、自然语言日历）；还能显示各 AI 套餐额度环（读 T3 Code/Claude Code/Codex 本地文件）和 agent 完成/提问通知。安全设计是亮点：隐藏任务栏前先记录原状，独立 guard 进程在主进程崩溃/被杀时恢复任务栏，不改系统文件、不注入、无需管理员。作者自报：3.6MB、启动 120–150ms、单屏常驻 25MB。短板：未签名（SmartScreen 警告）、只在 Windows build 26300 上跑过、触屏/输入法/独占全屏未测。
- 为什么现在火：12-24 开源，12-25 单日 +1,944★；「AI 额度环+agent 通知」正中 coding agent 用户群。
- 与他栈关系+动作：**PC2 可试 `--try` 模式，PC1 先别**。`smooth --try` 与原任务栏并存、不抢按键，零风险看效果；agent 完成通知对他多机并行是真有用。但 GPL-3.0、未签名、单 build 验证，装到主力机前先在 PC2 跑一周。前端 UI/UX 学习线可借它的 glass islands 动效实现（compose crate 可单独 MIT/Apache 引用）。

---

本期一句话：Blood 生态一夜两连发（bloodshot+blood-browser）是最值得记的信号——新语言靠「影视工作室+浏览器」两个重型狗粮项目立住；alma 与 smooth 是 coding-agent 远程操控/桌面通知这条线的最新爆款，先观察一周再装。

# GitHub 新兴项目每日推荐 · 2026-12-29

扫描范围：GitHub Trending daily 总榜（抽取 11 项）+ Python（15 项）+ TypeScript（21 项）语言榜，Rust 榜抽取被语言菜单淹没未取到条目；Trendshift 每日动量榜（抽取约 25 项，仓库名靠描述反查，其数字口径页面未标注，不当 star 增量用）；EvanLi/Github-Ranking 当日版未出（仍 2026-12-28T04:07:38Z 版，本任务 10:36 早于其约 12:07 更新）；HelloGitHub 首页抽取无条目，未确认当日新内容。去重：与近 12 天本简报已推项目及今日 ComfyUI/AI 技术/HF/vLLM 简报已报项目不重复。入选 7 个。Trending 抽取未给出今日新增 star，增量用建仓时间+总量、带时间戳快照对照推算并逐条注明；仓库页未给出最近提交日期的，注明以建仓/发布日为准。

## 1. SandAI-org/MAGI-2 — 482B 音视频生成模型全量开源，8×240GB 才能跑
- 链接/语言/许可证：https://github.com/SandAI-org/MAGI-2 · Python（PyTorch+FlashAttention）· MAGI Model Community License v1.0（非商用社区协议，GitHub 识别为 Other）
- 关键数字：273★ / 16 forks（仓库页，2026-12-29 02:37 UTC 抓取）；2026-12-28T14:07Z 建仓，约 12 小时涨到 273★，日增远超 50 门槛；仅 2 commits；Trendshift 动量榜在列（数字 123，口径未标注）。最近提交日期页面未给出，以建仓日为准。
- 机制：482B 参数 MoE、每 token 激活约 27B 的音视频一体生成模型，T2V/I2V/R2V（参考图+参考视频+参考音频，最多 50 图/10 视频/10 音频）一次出带声视频；16 步去噪、无 CFG、直出 540p/720p（25 或 12.5 fps），无单独超分/插帧段。权重 base 965GB + Qwen3.5-27B 文本编码器 56GB；README 明说需 8 张约 240GB 显存卡（每卡约 146GB bf16 权重、峰值约 195GB），80/141GB 卡装不下。另有 SGLang Diffusion 路线（lmsysorg/sglang:dev-magi2 镜像+cookbook）。
- 为什么现在火：12-28 Sand.ai 官方发布全量权重+推理代码（此前只有 114B 的 MAGI-2-preview），是目前开源音视频模型里参数量最大的一档。
- 与他栈关系+动作：**收藏观察，不装**。Modal 单卡（PRO 6000 96GB / B300）连权重分片都装不下，8×240GB 不在他的部署形态内；价值在看 SGLang Diffusion 对超大 MoE 视频模型的支持方式，以及 R2V 多参考条件接口设计，等蒸馏/量化版或 ComfyUI 节点出现再评估。非商用协议也挡住商用短剧管线直接用。

## 2. therandomsecurityguy/signet — 给 agent/skills 做带签名透明日志的治理注册表
- 链接/语言/许可证：https://github.com/therandomsecurityguy/signet · TypeScript · BSD-3-Clause
- 关键数字：1,217★ / 20 forks（仓库页）；第三方快照 2026-12-28T03:07Z 记录 231★，约一天 +986★（快照对照，来源为搜索结果中的仓库元数据页）；Trendshift 动量榜居前（数字 475，口径未标注）；2026-11-14 建仓，1,545 commits、122 releases。最近提交日期页面未给出。
- 机制：不是目录站，是「语义治理」注册表：逻辑身份（AGENT/SKILL）与不可变版本快照分离，生命周期 draft→validated→published→certified（另有 revoked/archived）；发布要过 W3C SHACL 图形状+策略校验、双本体校验、LLM 语义分析、人工审核，每层留机器可读证据；发布信封双重规范化（RFC 8785 JCS + RDFC-1.0）后分离签名（含 ML-DSA-65 后量子签名），所有操作进 append-only Merkle 透明日志、可回放验证；只读 MCP 网关给 agent 查，管理面走 REST/OpenAPI。本地 demo 免 Docker（Node 24+，SQLite+JSON 图+文件 CAS）。
- 为什么现在火：查不到确切带火事件；Trendshift 动量第一梯队+一天近千星，推测是 skills 供应链安全话题发酵。单作者 1,545 commits、122 个 release，迭代密度异常高，需留意维护可持续性。
- 与他栈关系+动作：**借思路，不装**。他 12-28 刚深挖 Three.js 插件注册/沙箱标准，结论是无成熟标准；Signet 正是「PluginManifest+签名+透明日志」这条线的现成参照实现，AgentScape 将来做能力包注册时可对照它的身份/版本分离与证据链设计。全套部署（API+MCP+webapp+SHACL sidecar）对个人项目过重。

## 3. zhinea/tinydroid — 50MB 内存跑 Android 11 应用的兼容层（非模拟器）
- 链接/语言/许可证：https://github.com/zhinea/tinydroid · Rust（+Java）· PolyForm Noncommercial 1.0.0（0.11.1 及以前版本为 Apache-2.0；商用需付费授权）
- 关键数字：718★ / 93 forks（仓库页）；2026-12-28T04:20Z 建仓，约一天 718★；Trendshift 在列（数字 71，口径未标注）；47 commits、3 releases。最近提交日期页面未给出，以建仓日为准。
- 机制：Wine 式兼容层而非虚拟机：AOSP 11 框架跑在自研 DEX 虚拟机+JIT 上与 app 同进程，ARM64 原生库运行时翻译到 x86-64、系统调用由 Tinydroid 应答，系统服务/窗口/OpenGL ES/视频解码用 Rust+Java 重写、按需占内存，闲置内存压缩。作者数据：Markor 在官方模拟器占 2,962MB、Tinydroid 6MB；84 个开源 app 平均 25MB；F-Droid 368 个 app 实测 169 个可用。支持 adb（install/logcat/instrument），无相机/蓝牙/Google Play/32 位库；刻意一机一设备、防刷号。
- 为什么现在火：12-28 首次公开即爆，兼容层路线+极端内存数字是传播点。
- 与他栈关系+动作：**收藏**。与 Modal/ComfyUI 无关；若将来要在 PC1/PC2 上低成本跑 Android app 做 agent 操作面，它比官方模拟器轻两个数量级，但非商用协议+实验状态，先看兼容性清单再说，不急装。

## 4. NarYuki/Droidmony — 在骁龙 Android 手机上把 HarmonyOS 7 当普通 app 跑
- 链接/语言/许可证：https://github.com/NarYuki/Droidmony · Kotlin · AGPL-3.0
- 关键数字：447★ / 38 forks（仓库页）；2026-12-28T08:05Z 建仓，约一天 447★（第三方快照 12-29 00:30 UTC 为 348★，仍在涨）；Trendshift 在列（数字 170，口径未标注）；20 commits、v0.1.0 已发布。最近提交日期页面未给出。
- 机制：每个 HarmonyOS 进程就是 app 内的普通 Linux 进程，Droidmony 运行时顶替内核处理 Android 内核缺失/不许 app 调的系统调用；图形经 Mesa Turnip 驱动直达 GPU（120Hz、玻璃效果、WebGL），自研驱动接显示/触摸/声音/相机/Wi-Fi/SIM 状态；可装未签名 .hap（本机签名）、多容器（手机版 Pura 70 Pro+ 与桌面版 MateBook Pro 并存）。限制：仅骁龙/Adreno、固件需从华为服务器下 7GB（桌面版 12GB）、AppGallery 下载不行（缺华为设备证书）、通话/短信/蓝牙/NFC 不支持，作者自标 work in progress。
- 为什么现在火：12-28 首发，「无 root 无虚拟机跑鸿蒙」本身就是话题；与 tinydroid 同日爆火，兼容层路线成对出现。
- 与他栈关系+动作：**忽略/纯看热闹**。与他的栈无交集；价值仅在「运行时顶替内核」这一机制样本。AGPL+固件来源（华为服务器下载）也决定了不能进任何产品线。

## 5. fournarin/claymation — 纯代码 three.js 黏土定格动画 kit，带 agent skill
- 链接/语言/许可证：https://github.com/fournarin/claymation · JavaScript · MIT
- 关键数字：1,014★ / 50 forks（仓库页）；2026-12-11 建仓，186 commits；第三方快照此前记录 704★，与现值差约 +310（快照时间未标注，仅作增速旁证）；Trendshift 在列（数字 85，口径未标注）；v1.4.0 于 2026-12-28 发布。
- 机制：形状全用代码生成、无下载模型、无视频 AI：SDF 形状在接缝处熔合、加肿块/拇指凹痕，哑光蜡质表面带指纹，暖灯+纸背板+微距镜头，12 姿势/秒且表面逐帧微移，凑齐「黏土感」四要素。两种用法：`npx skills add fournarin/claymation` 让 coding agent 写场景文件、headless 渲染 MP4/WebP/GIF/4K 静帧/GLB（作者实测一场景 agent 耗时 3–21 分钟，失败案例也公开）；或 npm 库在网页里实时跑（约 210KB 含 three.js）。命令行锁 three.js 0.162（headless-gl 兼容上限），页面内可用到 0.188。
- 为什么现在火：12-28 发 v1.4.0（浏览器涂鸦变活物），加上 skill 分发渠道传播；「改一行只动一处、循环首尾同姿」正对 AI 视频的痛点。
- 与他栈关系+动作：**借/可试**。AgentScape 是 Three.js+AI 写代码路线，claymation 的 SDF 塑形+材质规则+skill 写法是现成样本；短剧/宣传片若要黏土风片头，这是零 GPU 成本方案（CPU 塑形几秒）。门槛：Node 22.20+、ffmpeg，three 版本锁定要注意与 AgentScape 现有版本冲突，试用先隔离目录。

## 6. facebookresearch/stem-fission — Meta 开源音乐分轨，MIT 代码+权重
- 链接/语言/许可证：https://github.com/facebookresearch/stem-fission · Python · MIT（代码与权重均 MIT，编码器权重源自 PupuM2D 亦 MIT）
- 关键数字：97★ / 7 forks（仓库页）；2026-12-23 建仓、3 commits；Trendshift 动量榜靠前（数字 211，口径未标注，不等于日增）；今日增量查不到确切数，不编造——入选理由是发布事件+Trendshift 动量，增速证据弱于本期其他项，明说。
- 机制：歌曲分 vocals/drums/bass/other 四轨：v1-Large 1034M 参数、4.1GB、bf16 约 7GB 显存，每轨一个网络、8 秒重叠块多遍精修；v1-Small 444M、约 4GB 显存、快约 40 倍、联合分离；另有 dereverb-v1-Large 把人声拆干声+混响。机制卖点是预学习嵌入（PupuM2D 编码器）喂给分离器，论文 arXiv:2612.27694 称 MUSDB18-HQ 新 SOTA、盲听与真值轨同分（作者自测，样本为人声 10 秒片段）。参考实现未做速度优化，README 明说可用 tuned kernels 提速。
- 为什么现在火：12-28 Meta 官方发布+Show HN，MIT 全开在分轨领域少见（Demucs 之外的新选择）。
- 与他栈关系+动作：**收藏，短剧音频线可试**。他的短剧管线是「丢弃生成音频、只用配音轨」，分轨暂时用不上；但 dereverb 对配音干声处理、或将来给片子换 BGM 保留人声时是现成工具，7GB 显存 PC2 4060 就能跑，不必上 Modal。装之前先确认 TorchCodec 系统库（FLAC/MP3 输入需要）。

## 7. Marker-Inc-Korea/AutoRAG — 本地 RAG 用 WASM XGBoost+Query-LoRA「过拟合」你的语料
- 链接/语言/许可证：https://github.com/Marker-Inc-Korea/AutoRAG · TypeScript · Apache-2.0
- 关键数字：6,237★ / 583 forks（仓库页）；2024-01-10 建仓的老仓（legacy v1 在仓内），1,701 commits、139 releases；今日出现在 Trending TypeScript 榜，今日增量抽取未给出，查不到确切数——入选理由是上榜+机制与他 tiny ML 线强相关，增速证据弱，明说。
- 机制：不迁数据、无 Docker，原地索引 PDF/Office/HWP/音频/邮件/聊天/coding session；检索是 SPLADE 稀疏+本地 EmbeddingGemma 向量+rerank+解析镜像 grep 混合。核心差异在自适应：每次搜索把候选池/通道排名/引用支撑记进本地 SQLite，进程内 WASM XGBoost 训 Learning-to-Rank（作者称 5.9 秒训完、带 95% bootstrap CI 留出门控），可选 Query-LoRA 在冻结文档向量上适配查询侧、零重嵌入、验证不过自动回滚。作者自测 HippoCamp（42.4GB 真实文件）：准确率 82.6% vs Claude Code 80.6%，中位延迟 18.8s vs 67.2s（自测口径，未独立验证）。
- 为什么现在火：老仓重构后重新上 Trending，具体带火事件查不到；「本地小模型微调检索」正踩 agent 记忆话题。
- 与他栈关系+动作：**借机制**。他痴迷 on-device 可训小模型（Mood Recognition 式 GBDT），AutoRAG 的 WASM XGBoost LTR+日志回路是同族的完整落地样本，值得拆它的 ranking.db 信号设计；整仓装不装另说（Node 24+/Bun、≥8GB RAM，索引个人文件前先想清隐私边界）。

## 排除说明
- 近几日已推仍在榜：agent-sprite-forge、Horizon、agent-wechat、Decepticon（12-17 已推）、NVIDIA/warp（12-28 已推）、lusor、Moltskin-Browser、reverse-api-engineer、pi-web。
- 存量大仓不推：Agent-Reach、MinerU、or-tools、openui、meta/astryx、heygen-com/hyperframes（115,724★）、anhao/ai-pose-gallery-zh（12,755★，ComfyUI 角色参考工作台，机制不错但增量查不到且偏存量）、VoxCPM、whisper、freellmapi、iptv。
- skills 合集类不推：linkedin-skills、youtube-agent-skill。
- 证据不足观察：Hacker-Valley-Media/Interceptor（881★，Elastic License 2.0，增量未查到）、Companion-Inc/feynman、rahilp/second-brain-cloudflare、supermosh（今日 +17 未达门槛）。

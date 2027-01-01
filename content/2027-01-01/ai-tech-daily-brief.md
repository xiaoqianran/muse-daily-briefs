# AI 技术每日简报 · 2027-01-01

## 邮件晨检

扫了过去约 24 小时（2026-12-31 08:03 至 2027-01-01 08:03 CST）共 5 封，过滤掉 5 封（Substack 订阅、Discord 提及通知、Ashampoo/Spitfire 营销、Read Frog 产品邮件），剩下 0 条需要处理。无账号安全、账单、到期事项。

## 今日条目

元旦假期发布面偏薄，本期 7 条；3D/视频/机器人占 3 条超配额 1 条，因为这三条分别命中 H3 条件生成、AgentScape 可编辑世界状态、GLB 资产管线，挤掉的是纯公司动态类。

### 1. vLLM-Omni v0.36.0：MiniMax-H3 单请求续写拉到 5 分钟，latent 落盘可跨重启

- 一手链接：[vLLM-Omni Videos API 文档](https://docs.vllm.ai/projects/vllm-omni/en/latest/serving/videos_api/)（发布数字为二手汇总，未直接读到 GitHub release 原页）
- 关键数字：12-31 发布，1,055 个合并变更、269 位贡献者（二手口径）；H3 continuation 扩展到 T2VA 与 FL2VA，单请求最长 5 分钟；`latent_cache_dir` 让 `continue_from` 在缓存淘汰或服务重启后仍能复用上一段 latent，默认保留 1 天。
- 机制：长视频不再靠客户端把上一段成片喂回去，而是服务端保存 clip latent 尾巴，下一段以 latent 为条件续写；同时加了 H3 的 disk-backed 文本编码器加载与 adaptive DiT 权重缓存，压 host 内存与磁盘读。另有 MiniCPM-o 5.5 全双工、Vidu S3 实时视频、Model Runner V2 标准化。
- 动作：等。你的 H3 在 ComfyUI/Modal 自建管线，vLLM-Omni 不是现役路线；但「latent 落盘续写」是短剧长镜头拼接可借的机制，借思路不借栈。真要测，门槛是整套 vLLM 0.36 镜像，与现役 cu130 镜像路线冲突，先不碰。

### 2. MAGI-2 社区量化再降一档：AtomicChat Q2 2-bit 137GB，5090 上 2 分 43 秒出片

- 一手链接：[AtomicChat/MAGI-2-E8P-2bit（HF）](https://huggingface.co/AtomicChat/MAGI-2-E8P-2bit)、[Q3 W3A8](https://huggingface.co/AtomicChat/MAGI-2-W3A8)
- 关键数字（作者口径，单 prompt 单 seed，RTX 5090 32GB + 178.8GiB host RAM）：Q2 QuIP# E8P 2-bit 单文件 137.27GB，全图到 MP4 2m43s，峰值显存 22.33GiB，MUSIQ 56.41；Q3 W3A8 214.73GB、2m49s、MUSIQ 63.36；Q4 W4A8 274.98GB、3m58s、63.60。12-30 已报官方权重与 vLLM-Omni Day-0，今日新增是这套三档 ComfyUI 量化的实测对照。
- 机制：权重常驻 SSD/host RAM 按专家流式加载，Q2 用 E8P 格点码本把每 8 个权重压成码表索引，采样时解码回 BF16 走 Tensor Core；Q3/Q4 走 INT8 MoE。质量上 Q2 明显掉一档（56.4 vs 63.4），且作者自述 Q2 抑制运动。
- 动作：等/忽略下载。137–275GB 下载 + 非商用许可 + 单 prompt 证据，仍不构成单卡 B200/B300 的已验证路线；价值只在证明「2-bit 流式」能跑通且质量代价可量化。真要试 MAGI-2，仍走 SGLang 官方配方静态预检那条已议未决的线。

### 3. River-1-Base：2.66T 总参、52.8B 激活的开放权重，50.4× 稀疏

- 一手链接：[River 官方发布页](https://river.ai/river-1-base)
- 关键数字（厂商口径，无第三方复跑）：2.66T 总参 / 52.8B 激活，62 层全 MoE、每层 1,536 专家 top-16，原生 1M 上下文；15.42T token、2,304 张 GB300、57.3% MFU；BF16 checkpoint 4.96TiB / 254 分片，HF 上约 5.32TB。权重开放但许可是自有 River Open Model License，衍生模型须保留 River 命名，非 OSI。
- 机制：把容量与每 token 算力拆开——极端细粒度专家 + 235B Engram 条件记忆查表 + 3:1 局部/全局注意力，KV cache 压到 576B/token（FP8）。厂商自报代码/科学 held-out loss 为开放模型最低，但对照含私有恢复的 Kimi checkpoint，证据等级要打折；且自曝前 20 层 25.5% 单元休眠。
- 动作：忽略部署（机架级模型，NVFP4 也约 1.71TiB），只借一个判断：Engram 查表 + 极端稀疏是 2027 年 MoE 的一条明确路线，你的 Qwen4-35B-A3B 选型不受影响。等第三方实测再看质量宣称。

### 4. InvariKV：可复现推理不再慢 8–10 倍，长链下反超 vLLM 最快模式

- 一手链接：[arXiv:2612.48839](https://arxiv.org/abs/2612.48839v1)（12-30 提交）
- 关键数字（作者口径）：仅负载变化就能让 4B 模型在 vLLM 上 AIME 从 38 漂到 47/60；现有 vLLM/SGLang 可复现模式要限并发防抢占，慢 8–10×。InvariKV 在 6 个模型、最长 64k token 下跨负载/步长/抢占 bit-identical，精度距全量 cache ≤1.1 分；4B 比自家 FP8 cache 版快 1.59–1.68×，内存压力长链下比 vLLM 最快非可复现模式还快 1.08–1.32×。
- 机制：4-bit 淘汰式 KV cache + 多位置 kernel + 调度三者协同，核心不变量是「cache 状态只依赖已提交 token」，由此证明投机解码精确；五条充分规则缺一不可，cache 三条只花 3% 吞吐。
- 动作：借概念。你的双档 Qwen4 服务若要做可复现评测（同 seed 同输出），这篇给了「不变量设计」而非限并发的正解；代码可用性摘要未提，先等开源再谈移植，成本未知。

### 5. Dual-Sim：物理仿真算运动、生成模型补画面，世界模拟器分工新范式

- 一手链接：[arXiv:2612.48815](https://arxiv.org/abs/2612.48815v1)（12-30 提交）
- 关键数字（作者口径）：100 条 AGIBOT WORLD 2026 episode、300 帧 rollout，EWMScore 64.67，比微调版 GE-Sim 2.0 高 5.56 分，关节状态误差低 8.5%；但真机成功率平均高估 9.2 分——模拟器仍偏乐观。
- 机制：Isaac Sim 先算机器人运动学并渲染裸机器人三视角，生成模型不从纯噪声想象，而是从「加噪的仿真运动学」出发做 kinematic seeding，只补场景与接触；video-state Mixture-of-Transformers 让视频专家与状态专家逐层交换特征，联合预测画面与本体状态。
- 动作：借架构判断，与你 12-31 的结论同向：像素世界模型无真实状态不可验证，Dual-Sim 把真实状态（物理仿真）放在前面、生成只做外观——正是 AgentScape「真实状态 + 可验证」在机器人侧的对应物。不下载，记为世界生成路线的证据一条。

### 6. CodeDrive：世界状态写成可编辑代码，改布局再渲染视频

- 一手链接：[arXiv:2612.48247](https://arxiv.org/abs/2612.48247v1)（12-30 提交）
- 关键数字（作者口径）：仅用公开数据微调，nuScenes 上 6 秒与 10 秒 FVD-16 均为参评最低（摘要未给具体数值）；代码/权重/数据计划开源，日期未定。
- 机制：3D 场景表示与像素渲染解耦——MLLM 从真实驾驶记录重建场景并写成 scene code，改代码即改物体布局/轨迹，生成渲染器按改后的结构状态合成视频。编辑的是结构化状态，不是 prompt。
- 动作：等开源。驾驶域与你无关，但「状态是代码、渲染是生成」与 AgentScape 的 scene-as-code 完全同构；开源后值得看它的状态 schema 怎么设计，借 schema 不借模型。

### 7. Kandinsky3D：单图到带 PBR 贴图的 GLB 开源，Apache-2.0

- 链接：[ComfyUI Wiki 报道](https://comfyui-wiki.com/en/news/2026-12-30-kandinsky3d)（二手，未核一手仓库原页；仓库为 ai-forever/Kandinsky3D，权重 ai-forever/Kandinsky3D-geo / -tex）
- 关键数字（二手转述官方口径）：12-30 发布，几何模型约 8.77B（另一来源称 checkpoint 7.33B，口径冲突未核），H100 约 900 个内部物体中位 105.6 秒、峰值 37.4GiB；auto-offload 模式峰值 14.7GiB、约 93 秒。展示件 599,998 三角面、0 非流形边，对照 TRELLIS.2 同件 278 条（厂商选件，仅作相对参考）。
- 机制：两阶段几何——DiT 读 DINOv3 特征在 512³ 格点预测粗 latent，VAE 解粗网格，再在稀疏 1024³ 上细化表面、2048³ SDF marching cubes 提取；贴图阶段保拓扑生成 albedo + metallic-roughness 打包图，导出 GLB。自带 ComfyUI 节点（仅几何，贴图走脚本 + Blender 4.1.1 六视角渲染）。
- 动作：可测但先静态预检。Apache-2.0 + GLB/PBR 直出正对 AgentScape 资产管线与你 3D 效果优先的短名单（TRELLIS.2 > Pixal3D > Hunyuan3D-2.1 之外的新候选）；门槛是 DINOv3 gated 需申请、RMBG-2.0 非商用、PyTorch 2.7.1+cu128 与现役镜像不同代。未批准前不下载。

## 扫过未选 / 平台面

- Modal：12-31 无新卡、调价或平台新功能查到；Kimi K3.2 Flash 上 Model APIs 是 12-30 的定价页变更（$0.30/$0.006/$1.20 每 Mtok），12-23 已报该模型、12-30 已确认 Modal 托管口径，不重复报。
- ActRehearse（arXiv:2612.45857，12-29 提交，属上一水位内补报候选）：仿真回放算机器人-物体交互、渲染条件视频喂冻结的 MiniMax H3，600 episode 上 WorldArena Overall 63.93、高最强基线 6.23 分。机制与 Dual-Sim 同族，本期配额让位，记在此供 H3 条件生成线引用。
- Open WebUI v0.14.3 被聚合站 12-31 重列，实为 12-18 发布，旧闻不报。Anima VAE（Qwen-Image 微调 VAE，12-31）只有二手聚合页、无质量数字，让 ComfyUI 线。SGLang Blackwell MXFP4 dequant kernel PR #63408（B200 快 1.40–1.76×，二手）留 10:04 vLLM/SGLang 线。
- arXiv 水位：本期新批次最大 id 2612.48839（InvariKV），下次只报此后新宣布。

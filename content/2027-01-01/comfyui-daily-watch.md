# ComfyUI 每日新模型与社区插件 · 2027-01-01

结论先行：官方没有新版本（仍 v0.50.0，2026-12-23），唯一实质新增是 **Qwen-Image 3.5 Partner 节点 12-31 合入 master**——云端 API、无权重。社区侧两条真新增：**CineLong**（H3 长叙事 LoRA 研究，格式不兼容你的工作流）和 **anima-vae-sorry**（Qwen-Image VAE 微调，可小成本 A/B）；目录 trending 里 PrefixStream 单日 +42 最热。LTX/Wan 本窗无可核实的新仓/新版本。awesome-comfyui 目录最新仍是 12-31 12:11 版（今天中午才出新版），本期目录信号以该版为准，GitHub 直搜补漏已做。

## 一、官方原生支持

本窗**无新版本、无新原生模型**。Releases 页顶部仍是 v0.50.0，其下直接 v0.49.0；docs What's New 顶部仍是「Week of December 20 to 26, 2026」周块，Changelog 顶部仍是 v0.50.0 块（Muse-Glimmer-1.5-30B / Kandinsky ImageSR 2.0 等，上一期已报）。master 本窗只合入 3 条 PR（#18770、#18740、#18784，均为 2026-12-31），没有 H3/LTX/Wan/Seedream·Seedance/Ideogram/FLUX 原生新支持，也没有加速/量化/稀疏注意力/蒸馏 LoRA 合入。来源：https://github.com/Comfy-Org/ComfyUI/releases ；https://docs.comfy.org/whats-new ；https://docs.comfy.org/changelog

- **#18784 更新 PyTorch 安装命令（CUDA/ROCm）**：作者 comfyanonymous，2026-12-31 合入，master 当前尖端。https://github.com/Comfy-Org/ComfyUI/pull/18784 。关键数字查不到：PR 页抽取文本未给出具体改到哪个 CUDA/ROCm 版本，不猜。机制：只改 README 安装命令。你的栈：Modal 镜像若跟 master 重装环境，值得点开确认命令是否已指向更新的 cu13x，别盲抄旧命令。动作：忽略即可，重装时再看，改动量为零。
- **H3 VAE 流式解码 PR #18723 在途未合入**：作者 xmarre。https://github.com/Comfy-Org/ComfyUI/pull/18723 。机制：把 H3 解码帧流式写进输出缓冲，Linux 上预触页避免 device-to-host 拷贝的 demand allocation；其草稿 #18789 已于 12-31 关闭、被 #18723 取代。关键数字：作者自报 24 个 CPU 测试通过、minor faults 从拷贝阶段移到准备阶段，但 CUDA 顺序/帧一致性/端到端速度均未在硬件上验证（作者口径、你的栈未测）。你的栈：这是原生 H3 BF16 解码段的潜在优化，不改权重、不改 Pika 6 步配方。动作：等合入进稳定版再说，现在不要 cherry-pick。

## 二、Partner 节点（云端 API，与本地原生分开）

### Qwen-Image 3.5 Partner 节点已合入 master
- 链接/作者/日期：https://github.com/Comfy-Org/ComfyUI/pull/18770 ，作者 bigcat88，2026-12-31 合并（5/7 tasks）。模型本体 12-30 发布、API-only 已在昨日简报报过，本条是 ComfyUI 节点落地这一新角度。
- 关键数字：无权重可下；阿里云官方 API 价（非 Comfy 积分价）输入图 $0.008/张、输出 1K $0.012/张、2K $0.024/张（新加坡区），限流 60 RPM。Comfy 侧积分单价 PR 页查不到，不编造。来源：https://www.alibabacloud.com/help/en/model-studio/qwen-image-3-5
- 机制：画布里新增调用云端 `qwen-image-3.5` 的 Partner 节点；模型卖点为 100+ 轮编辑像素级一致（`consistent_edit`）、最多 10 张参考图、原生 RGBA 透明输出（阿里官方口径，未独立验证）。docs 尚未跟上，Changelog 里还没有 3.5 条目。
- 你的栈：还没进任何正式 release（v0.50.0 之后无新版），要用需跟 master 或等下一版；走云端计费、不占 PRO 6000/B300 显存，不能替代本地 Qwen-Image 工作流。
- 动作：等进稳定版再顺手试多轮编辑一致性；本地部署不预留工时，小额 API 测试仍等你批准。改动量：拉 master 即用，零改代码。

- **#18740 Quiver/Google Partner 节点迁 Comfy Router**（bigcat88，12-31 合入）：后端迁移、无新模型，与你的栈基本无关，忽略。https://github.com/Comfy-Org/ComfyUI/pull/18740
- **#18794 Tencent Hy3D UV 4.0 Partner 节点在途**（bigcat88，12-31 开、未合并）：云端 API，非原生；对 AgentScape 资产 UV 有潜在关系，等合入再看。https://github.com/Comfy-Org/ComfyUI/pull/18794

## 三、社区新模型与新插件

### 1. CineLong — MiniMax H3 长叙事 LoRA（研究权重，格式不兼容）
- 链接/作者/日期：论文 https://arxiv.org/abs/2612.48799v1 ，CUHK/HKU/北大团队（Minghong Cai 等 12 人），arXiv v1 于 2026-12-30 16:35 UTC 提交；权重在 HF `onevfall/CineLong`（HF 原页本轮未直接打开核实，文件名 `cinelong_full_lora.safetensors` 为第三方转述）。无 GitHub 仓可核实 star，不报。
- 关键数字：冻结 H3 33B（FL2VA）+ rank-128 LoRA，0.6B 可训练参数（596,377,600，400 个 tensor，覆盖 50 个 DiT block 的 200 个线性层），BF16，32 卡训练；目标最长 148 秒多镜头音视频叙事；自建 CineLong-Bench（30 剧本/300 chunk，约 144 秒/链）上 Subject Recall 3.55→4.33、Background Recall 2.35→4.07、chunk 间响度跳变 11.10dB→7.55dB；每 chunk（480×832、24fps）生成约 260 秒。以上均为作者口径、你的栈未测。许可证 MiniMax H3 Community License（有地域限制）；配套数据集 CineLong-709K（708,794 条视频、约 20,000 小时）。
- 机制：不是单纯续接——长时记忆（从历史 chunk 召回角色/声音/场景）+ 短时记忆（镜头内动作与对白延续），加一个 MLLM「Goal-Driven Memory Agent」决定召回哪些历史 chunk。与 Motion Context/PrefixStream 的 latent 续接路线不同，它是训练进权重的记忆。
- 你的栈：权重是 DiffSynth-Studio 格式，不是 ComfyUI 原生 LoRA key 格式，不能直接塞进 010 的 Pika 6 步工作流；单 chunk 约 260 秒与 6 步快速出片路线完全相反；PRO 6000/B300 上跑通要先做格式转换 + 记忆模块移植。
- 动作：等成熟、只作方向参考，不下载试跑。价值在「长短时记忆 + 记忆代理」解法本身，对短剧一致性/AgentScape 长叙事有启发。改动量估计：大（格式转换 + 推理代码移植）。

### 2. sorryhyun/anima-vae-sorry — Qwen-Image VAE 微调（可小成本 A/B）
- 链接/作者/日期：HF 仓 `sorryhyun/anima-vae-sorry`，作者 sorryhyun，2026-12-31 发布，Apache-2.0；本轮细节来自第三方转述 https://neyrolearn.cloud/en/news/sorryhyun--anima-vae-sorry/ ，HF 原页未直接打开，star/下载量未核实，不报。
- 关键数字：单文件同时含 encoder+decoder，fp32；第三方估算权重约 0.5GB（BF16 口径）；作者自测 DINOv3 纹理距离 0.126（原版 0.146）、简单窗口 PSNR 41.20dB（作者口径、你的栈未测）。
- 机制：只微调 VAE 编解码、latent 空间不变，现有 Qwen-Image DiT 与 LoRA 无需改动直接兼容；针对原版 VAE 把网格/织物/颗粒等细纹理抹糊的问题。与昨日 RS Fast VAE（patch 原生 VAE 求速度）不同，这条求的是纹理保真。
- 你的栈：理论上换 `models/vae/` 一个文件即可在现有 Qwen-Image 工作流 A/B；但它源自 Anima 生态（Anima 用 Qwen-Image VAE），与 Qwen-Image-2.1 的 VAE 是否同一规格未核实，上机前先确认 latent 通道/缩放一致。
- 动作：可小成本试——先核对 HF 原页适用基座版本，再同 seed 对比织物/发丝/文字边缘。改动量：极小（换一个文件）。

### 3. 目录 trending：PrefixStream 单日 +42，RefMod/Steppe 跟涨（热度信号，非新包）
目录为 12-31 12:11 版（https://comfyui.rozenlaan.site/ ，源头 https://github.com/jalberty2018/awesome-comfyui ），star 为目录口径。

- **knoic/ComfyUI-MiniMaxH3-PrefixStream 558★/+42**（当前 GitHub 566★）：https://github.com/knoic/ComfyUI-MiniMaxH3-PrefixStream 。README 已到 v2.11.0，新增无缝循环候选选择与环缝精修，兼容 Comfy Kitchen INT8、SageAttention/3、Sol-Attn、H3-FastStream；机制是 Native Masked AV 音视频 latent 续写 + 故事板分支/重拍 + 二采 + 连续 VAE 解码。作者称 RTX 4080 上 FlashAttention2 LSE 内核基准快 1.69–1.73×（作者口径、你的栈未测）。你的栈：BF16 权重可继续用，Pika 6 步能否无损接入其续写/二采 sigma 路径仍需单独验证；PRO 6000/B300 大显存有利于长链 latent 与连续解码。动作：H3 长片若要试第二条续接路线，它和 Motion Context（1646★/+10，本窗无新版本）二选一实测接缝，别两个都装。改动量：中（接线 + sigma 核对）。
- **Luisacaotica MiniMax H3 RefMod 712★/+16**（当前 718★）：https://github.com/Luisacaotica/ComfyUI-MiniMaxH3Mod 。把 H3 图片/视频/音频参考提取成可复用 `.safetensors` RefMod，支持压缩 latent、强度曲线、单文件音视频 bundle；压缩模式减少参考 token 但损失细节，作者明确说语音身份迁移当前测试失败。你的栈：短剧角色参考复用可省重复编码，但改变参考 token 数量，与 Pika 6 步叠加后身份一致性未验证。动作：观察；真要用先同 seed 对比身份一致性。改动量：小到中。
- **TensorForger/ComfyUI-Steppe 297★/+12**（当前 303★）：https://github.com/TensorForger/ComfyUI-Steppe 。latent 空间一步 2× 放大、递归 4×/8×，视频可 2× 帧率；2.1 版用 AyVAE 与 translator 把 Wan、Qwen-Image、Qwen-Image 2.1、FLUX、MiniMax-H3-Image 等 latent 转统一空间后放大再直接 VAE 解码，不做第二轮扩散采样。注意 H3 是 H3-Image translator，不能默认 H3 视频 latent 可直接无损放大。你的栈：Qwen-Image/Wan 静帧可替代一部分二采放大，PRO 6000/B300 显存足够递归，真正要验脸/文字/时序。动作：静帧放大可小试，视频别默认。改动量：小。
- **MieMieeeee/ComfyUI-Mie-Tela 328★/+13**（当前 338★）：插件 0.29.1（2026-12-30）新增 GPU 选择与多卡诊断，可选 Tela v0.6.3，但官方推荐仍 v0.6.1，v0.6.3 有 tokenization 变化、同 seed 结果可能不同。https://github.com/MieMieeeee/ComfyUI-Mie-Tela 。你的栈：Tela 是另一套运行时，不等同原生 + Pika 6 步；保持 010 配方就不因 trending 切换。动作：忽略本版，继续锁 v0.6.1 口径。

### 4. MAGI-2 三个封装同日进目录（已知生态，只报目录信号）
12-31 目录新收录 29 项中，MAGI-2 占三席：alisson-anjos/MAGI-2-ComfyUI（目录 130★，当前 149★，https://github.com/alisson-anjos/MAGI-2-ComfyUI ，README 新增 Experts Profiles，约 38MB 专家偏置文件改风格、不用 LoRA；作者称 8 步 UniPC2 无 DMD LoRA 可用、mHC Cache 一次对照省 12.6% 采样时间，作者口径）、DAGroup-PKU/RBA-MAGI-2（23★，https://github.com/DAGroup-PKU/RBA-MAGI-2 ，单 PRO 6000 走 277.81GiB NVFP4，`in_memory` 需 ≥260GB 主机 RAM 或 `nvme_64g` 流式，作者称后者 5 秒 720p dense 85.3 秒/步；B300 路径是 8×B300 BF16，无单卡 B300 NVFP4 配方）、gluttony-10/ComfyUI-Glut-MAGI2（0★，https://github.com/gluttony-10/ComfyUI-Glut-MAGI2 ，INT4 权重约 244.85GB、整套约 265.4GB，仅 2 次提交）。这三包昨日已深挖过，结论不变：105–278GiB 权重 + 主机内存/流式带宽是硬约束，单卡 B300 仍无现成配方；本条只确认它们正式进目录、热度在涨。不下载、不试跑，等你批准静态预检再说。

### 5. 次要新收录（一笔带过）
目录其余新收录：T8mars Nano-Code2video T8（5★，31 节点 3D 分镜/控制图导出，可作 H3 生成前定机位工具，不加速采样，https://github.com/T8mars/Comfyui-Nano-Code2video-T8 ）；xingqihantu XingQiHanTu-Director 与近似名 XingQi-MinimaxH3-Director（各 0★，H3 多镜导演台，默认 8 步、单节点全封，与 010 模块化冲突，只借鉴 UI）；comgra WW Arch Toolbox（1★，Qwen-Image 2.1 建筑风格迁移提示词节点，用途窄）；madbradsmith LAMB Director's Deck（目录 1★，LTX-2.5/Wan 2.2 导演台 UI 层，MIT，无新模型）；s_tools 4★、LoRA Manager Plus 2★、Age Check 1★，及 0★ 共 19 项（含 Renderzy/Giky/Crynux 等云端 API 转发）。trending 其余：PixRenderer 339★/+15、TaoMate-RefVSR 195★/+10、H3Depth 22★/+10、ComfyUI-GNM 63★/+10、SnapRef 403★/+8、H3 Character Sheet Designer 758★/+6，均此前已报或与主栈弱相关。

## 今日动作清单
1. 不用升级 ComfyUI（无新版）；Qwen-Image 3.5 节点等进稳定版再试，本地不预留工时。
2. 可小试：anima-vae-sorry 先核基座规格，再换文件同 seed A/B 细纹理（改动极小）。
3. H3 长片续接二选一：PrefixStream vs Motion Context 实测 Pika 6 步接缝，别叠装。
4. CineLong 只记解法不下载；MAGI-2 三包不下载，等静态预检批准。
5. H3 VAE 流式解码 PR #18723 等合入，不 cherry-pick。

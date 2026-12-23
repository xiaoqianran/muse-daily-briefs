# ComfyUI 每日新模型与社区插件 · 2026-12-23

## 官方原生支持 / Partner 节点

- **无新版、无新原生模型**：ComfyUI 最新仍为 v0.49.3（2026-12-18）；[docs.comfy.org/changelog](https://docs.comfy.org/changelog) 顶部仍是已报过的 Partner 块（Seedance 2.6 4K/30s、Quiver Arrow 2.5、Rodin Rigging/Smart Low-Poly、HappyWan Prime 4K HDR、Gemini Decision 2），与昨日相同。今天的增量全在社区：一个 Qwen-Image 2.1 专用扩图 LoRA、两个 H3 长链/提示词包、一个 QwenVL 大版本、一个 Ideogram 角色设定图包。

## 社区模型与插件（按与你的栈相关性排序）

### 1. PrunaAI P-Q-Image-2.1-Outpaint——Qwen-Image 2.1 专用扩图 LoRA，6 步、原图不动
- 链接/作者/日期：[pruna.ai/blog/p-q-image-2.1-outpaint-launch](https://www.pruna.ai/blog/p-q-image-2.1-outpaint-launch)，Pruna AI，2026-12-22 发布；权重在 HF `PrunaAI/P-Q-Image-2.1-Outpaint`，现成 ComfyUI 工作流在 `PrunaAI/P-Q-Image-2.1-Outpaint-Comfy`。
- 关键数字：四个 rank-32 LoRA 变体——推荐版叠 Pruna 自家蒸馏 LoRA 跑 6 步、8 步版、Qwen-Image-2.1-Turbo 8 步版、base 40 步版，全部无 CFG、强度 1.0；训练画布 1–2MP，可保留原图占画布约 1/6 到 9/10。作者在 20 张约 2MP 例图上测保留区平均像素差（0–255，越低越好）：6 步版 7.0（只用通用一致性 LoRA 是 7.3），8 步版从 19.0 压到 7.0（作者口径，你的栈未测）。许可证随 Qwen Research License，非商业，商用需另谈；作者明说早期版、权重还会变。
- 机制：输入约定只有一个——照片放进更大画布、待生成区填纯灰 (128,128,128) 硬边，配固定指令句，可选追加 `Scene: …` 描述操控发明内容。Qwen-Image 2.1 原生扩图会把整图重绘缩小/移位，这个 LoRA 专门治「原图不许动、只填灰区」；还能与同厂 Remove-Object LoRA 同载（各 0.7）各干各的。注意不是像素级零改动：保留区平均差 7.0，要真·原像素得像 ausboss 那套再贴回原图。
- 与你栈的关系：你的定妆图/竖版短剧素材扩画幅（横转竖、补头顶脚下）正对口，且 6 步与你偏好少步数的路线一致；PRO 6000/B300 跑 Qwen-Image 2.1 本体无压力，增量只是两个小 LoRA。短板：非商业许可证、早期版、细纹理填充偏软——人物脸部扩图要逐张查。
- 动作建议：值得小试——下 6 步版两个 LoRA + 官方 Comfy 工作流，用一张沈清晚定妆图扩竖版对照现流程（改动量：下权重+拖工作流，约半小时）；商用短剧成片先别押它，许可证没清。

### 2. javawock7618/ComfyUI-H3-Context-Chain——H3 长视频换一种切窗法：逐窗跑完再锁边界，不做重叠平均
- 链接/作者/日期：[github.com/javawock7618/ComfyUI-H3-Context-Chain](https://github.com/javawock7618/ComfyUI-H3-Context-Chain)，javawock7618，2026-12-03 建仓、12-22 仍在高频推送（README 已写到 v0.3.2 的显存管理），目录尚未收录、GitHub 直搜补漏发现。
- 关键数字：仅 6★、GPL-3.0；两个节点——一体式 Ref2VA 节点（条件编码+内置采样+Pass2 latent 放大+VAE 解码+去闪）与可插拔的 `MODEL->MODEL` Standalone patch。作者推荐组合：≤15s 用 Pass1 不切窗 + Pass2 chained-ccw 切窗放大；15–150s 两遍都切。无公开耗时/显存实测数字（作者口径亦缺，你的栈未测）。
- 机制：与原生 Context Windows 的根本区别——原生是每一步所有窗一起算、重叠区预测平均（会出双影 ghosting）；chained-ccw 是第 i 窗完整去噪完，把重叠尾巴锁进第 i+1 窗、用 denoise_mask 锚定（视频/音频锚强度分开），显存只占一窗。配套还有跨运行 CPU LRU + 磁盘条件缓存（改 seed/步数不重跑 Qwen3-VL 与 Ref2VA VAE 编码）、Pass2 剥掉 minimax_refs 降注意力 token、driven 音频模式强度 1.0 时跳过音频 VAE 解码。它与昨日报的 geiru_context_suite 是同一问题（长链退化）的两种解法：geiru 锚首帧防漂移，这个改切窗数学防双影+省显存。
- 与你栈的关系：你的多镜短剧若做整集长链，Standalone patch 能直接插进原生工作流、不必换整套；但与 Pika 6 步固定 re-noising schedule 的兼容性作者未验证，且 6★ 新包、单文件 nodes.py，稳定性未知。PRO 6000 显存不缺，它省显存的卖点对你次要，防双影才是看点。
- 动作建议：先收藏观察 star 与 issue；等整集多镜链开工时与 geiru 二选一同镜对照（改动量：装包+插一个 patch 节点，半天级对照）；现在不进 010 套件。

### 3. pytraveler/MiniMax-H3-Prompt-Rewriter-ComfyUI——464★ 的 H3 提示词本地改写包，此前漏报补回
- 链接/作者/日期：[github.com/pytraveler/MiniMax-H3-Prompt-Rewriter-ComfyUI](https://github.com/pytraveler/MiniMax-H3-Prompt-Rewriter-ComfyUI)，pytraveler，2026-08 建仓、12-21 21:28 UTC 仍在推送（52 个 release），MIT；此前各期未报，本期直搜补回。
- 关键数字：464★/27 fork；三条改写路线——LightX2V LoRA（Qwen3.6-27B 基座，NF4 约 16GB 显存、GGUF 路线总下载约 10–16GB）、8B/Omni 多模态版（能读首尾帧/听音频）、整模 SFT/GGUF 版；最小入口是一个 2.6GB GGUF 的 Writer 节点，另内置约一千条成品 H3 提示词预设库（零下载）。作者特别警告：H3 自带 32B 文本编码器不能复用给改写器（词表不同、截断 50/64 层、无 lm_head，根本不能生成文本）。
- 机制：一句话进、结构化 H3 音视频描述出（分镜 integrated_multimodal_description + soundscape + music 三段），输出英文对齐 H3 预期；带 Prompt Check/Reducer、参考图 caption、RefMod 保存复用。等于把「给 H3 写对格式」这步本地自动化，不走云 API。
- 与你栈的关系：你的短剧是台词驱动、提示词格式直接决定 H3 出片，本地改写器可嵌进 Modal 工作流前置；但你的剧本是中文台词+精确人物锚定，自动改写会不会改掉台词与「瞳孔直视」这类硬约束必须实测——它更适合非台词镜的草稿扩写。GGUF 路线在 PRO 6000 上与 H3 BF16 并存显存够，但多一个常驻模型要算冷启动。
- 动作建议：先用 2.6GB GGUF Writer 档离线试三条真实剧本提示词，看台词是否被改（改动量：装包+下 2.6GB，约一小时）；过关再考虑进工作流，现在不装进 010。

### 4. 1038lab/ComfyUI-QwenVL v2.4.0——944★ 的 Qwen-VL 节点包合并 Advanced 节点，旧工作流要迁移
- 链接/作者/日期：[github.com/1038lab/ComfyUI-QwenVL](https://github.com/1038lab/ComfyUI-QwenVL)，1038lab，v2.4.0 于 2026-12-22（上一版 v2.3.2 是 09-13，隔了三个月）。
- 关键数字：944★/156 fork、GPL-3.0；v2.4.0 把 `QwenVL (Advanced)` 与 GGUF Advanced 合并进主节点（Advanced 折叠面板），旧节点转 legacy 隐藏、作者明说 1–2 个版本内移除；新增多图 batch、thinking 开关、自定义 system prompt 原样保留（点名 Qwen-Image-2.1 的 JSON 增强器场景）、max_tokens 上限 32768；GGUF 视觉编码器在 CUDA 上自动开 Flash Attention 防 27B 模型 OOM。
- 机制：双引擎——Transformers HF 路线（Qwen3-VL 2B–32B 等）与 llama.cpp GGUF 路线，带 SageAttention/Flash/SDPA 自动选择、视频 token 预算自适应。它是 ComfyUI 里做「看图写提示词/审片」的基础设施类包，与上面 pytraveler 的专用改写器是通用 vs 专用关系。
- 与你栈的关系：若你之后在 ComfyUI 内做定妆图自动 caption、成片抽帧质检（查脸漂移），这是现成件；但你现在提示词在工作流外写、质检靠眼睛，没有现成工作流依赖它，升级迁移警告暂时与你无关。
- 动作建议：不装；只记一条——真要上 VLM 审片节点时用 v2.4.0 的合并节点，别按旧教程接 Advanced 节点（改动量为零）。

### 5. ukr8b3g-cmyk/ComfyUI-Ideogram-46-Character-Sheet-Designer——一张角色图出 14 视角设定图，目录 12-22 版新收录
- 链接/作者/日期：[github.com/ukr8b3g-cmyk/ComfyUI-Ideogram-46-Character-Sheet-Designer](https://github.com/ukr8b3g-cmyk/ComfyUI-Ideogram-46-Character-Sheet-Designer)，ukr8b3g-cmyk，2026-12-14 建仓、awesome-comfyui 目录 12-22 版新收录（目录 49★），当前 v0.10.2。
- 关键数字：要求带 Ideogram4Scheduler 的 ComfyUI（作者测 0.48.0），无其他 custom node 依赖；权重另下：Ideogram 4.6 INT8 扩散模型 9.59GB + Qwen3-VL 8B INT8 编码器 9.35GB + FLUX.2 VAE 336MB（HF 需先接受 Ideogram 许可证）；标准工作流 12 步，可选 ostris TurboTime LoRA 8 步——作者测五视角 3168×1280 约 36 秒（模型已加载，作者口径，你的栈未测）。
- 机制：14 种视角可选（含四面 turnaround、六表情表），实时布局预览、每侧特征可单独写，单图一次渲染整张设定图——本质是把 Ideogram 4.6 的结构化 JSON caption 能力包装成角色设定图专用 UI。同作者还有 H3 版 Character Sheet Designer（用 MiniMax H3-Image 参考图做 turnaround）。
- 与你栈的关系：顾总/沈清晚的定妆锚定正是「一张图→多视角一致性参考」，设定图可直接喂 H3 Ref2VA 做人物锚；但你现有锚定走 p005 原图+验脸，Ideogram 路线是新模型新许可证，且生成的是「像」的设定图、不是原脸——短剧脸一致性上只能当辅助参考，不能替代锚图。
- 动作建议：收藏；等你想给新角色快速出设定图时，用 H3 版（同作者、吃你现有 H3-Image 权重）优先于 Ideogram 版试（改动量：装包+现成工作流，约一小时）；现在不引入 Ideogram 全套权重。

## 次要一笔带过

- [The-Anthropocene/crafty-studio](https://github.com/The-Anthropocene/crafty-studio)（目录新收录 0★，Civitai Pure Crafty v3.1 于 12-21）：为 12–16GB 消费卡打包的 H3 全套工作流（Ref2VA+无损 AV 连续性+10-bit 导出+Vision-LLM 导演台），卖点是低显存，与你 PRO 6000/B300 的 BF16 路线无关，只当工作流组织参考，忽略。
- [GiusTex/ComfyUI-GTNodes](https://github.com/GiusTex/ComfyUI-GTNodes)（12-22 更新）：新增 SigmaSync 单 LoRA 加载节点、把已下线的 Sigma-Sync-Lora 代码收进包里防断供；你 Pika LoRA 是固定 schedule 单载，暂用不上，记「上游仓库会消失、代码要留底」即可。
- 目录 12-22 版其余新收录：xm6018924/BSAI-LLM-Strata（2★，125B MoE 本地 LLM 进 ComfyUI，与你栈无关）、zuanfilm/Zuanfilm-Emulsion（0★，VAE 校准的胶片调色 latent）、Red's MiniMax Outpaint 升到 15★（12-21 期已报本体，本期只是热度更新）；无一值得单独展开。

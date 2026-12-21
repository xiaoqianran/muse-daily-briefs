# Hugging Face 新模型日报 · 2026-12-21

周末窗口实测：近 24 小时（2026-12-20 09:13 至 12-21 09:13 CST）HF 新建仓库约 3,890 个，但没有大厂新基座——高赞榜前列几乎全是已报过的 Muse Glimmer 1.5 / NemoChonk / MiniMax H3 的 abliterated、GGUF、uncensored 衍生版（最高仅 13 likes），trending 榜首仍是 12-12 的 DeepSeek-V4.1-Flash-1214 与 12-16 的 NemoChonk-Nano。本期宁缺毋滥：近 24 小时选 4 个不同家族（H3 量化融合、STQ 三值式 trellis 量化、1MB 流式 TTS、340M tiny 基座），近 48 小时单列 1 个 ComfyUI 图像修复 LoRA。与同日 AI 技术简报无重叠条目。

## 近 24 小时

### 1. EveX3X/Minimax-H3-mixed-nvfp4-3step-fused — H3 的 3 步融合版被压到 15.2 GB，但无卡无许可证

- **链接与发布**：[EveX3X/Minimax-H3-mixed-nvfp4-3step-fused](https://huggingface.co/EveX3X/Minimax-H3-mixed-nvfp4-3step-fused)，社区作者 EveX3X，2026-12-20 09:15 CST 创建（11 likes）。仓库只有 3 个文件：`H3-3STEP-NVFP4.safetensors`（15.18 GB）+ 一段 79 MB 样片 mp4 + .gitattributes；**没有 README、没有许可证标注、没有使用说明**。
- **规格与机制（读 safetensors 头实测）**：1,132 个张量，混合精度——U8 261 个、F8_E4M3 200 个、I8 139 个、BF16 220 个、F16 102 个、F32 210 个（含逐通道 scale）。文件头 metadata 写明：`quant_mode: mlp_mid_nvfp4`（只有 MLP 中段走 NVFP4，其余 FP8/INT8/BF16 混排）、`blend_mode: role_split`、`fused_loras: taomate_h3_3step_comfy + minimax_h3_ref2v_turbo_fusion_4step_v1.0_pruned_comfyui`。即把两个加速 LoRA（3 步 + Ref2V turbo 4 步）按角色分工融进权重、再混合量化成单个 ComfyUI 风格 checkpoint。对照你现用的 H3 BF16 工作流（权重约 89.75 GB 量级、只能上 RTX PRO 6000），15.18 GB 是约六分之一体积，且步数目标是 3 步——若质量成立，单条生成的时间与显存账都会改写。
- **可比评测**：**无可比数据**。作者未给任何分数或对照，只有一段样片；与你现有 001-fl2va/002-ref2va BF16 版、昨日报的 Singularity V3（21 GB checkpoint）之间没有任何同条件实测。3 步蒸馏类融合的常见代价是动作幅度与细节衰减，这点无从判断。
- **能不能跑（估算）**：这只是 transformer 本体，不含文本编码器与 VAE。RTX PRO 6000（96 GB）/ B300：毫无压力，还能与图像任务并行留出大块显存。PC2 4060：权重 15.18 GB 本身就逼近/超过常见 4060 显存，加上编码器必然要 offload，能跑但慢。T4（16 GB）：权重几乎占满，实际不可用。NVFP4 段在非 Blackwell 卡上大概率走反量化路径，速度收益打折（估算）。
- **动作建议：值得测，但先隔离验证。** 理由是它正中你的 H3 成本痛点（3 步 + 15 GB）；风险是无卡、无许可证、来源 LoRA 的授权链不清，且融合方式（role_split）没有文档。建议只在 Modal 上拿一支已知分镜与 BF16 版同种子对照跑一条，验脸与动作幅度，再决定是否进流水线；不要直接替换现有 001/002。

### 2. florian862-art/Muse-Glimmer-1.5-30B-STQ-Basalt — 30B 稠密模型塞进 12/16 GB，STQ 比官方 NVFP4 更小还更准（作者自测）

- **链接与发布**：[florian862-art/Muse-Glimmer-1.5-30B-STQ-Basalt](https://huggingface.co/florian862-art/Muse-Glimmer-1.5-30B-STQ-Basalt)，社区量化作者 florian862-art，2026-12-20 17:32 CST 创建，Apache-2.0。基座是 12-19 已报的 meta-models/Muse-Glimmer-1.5-30B（30B 稠密多模态），本期角度只在量化机制与能不能跑，不重复报基座。
- **规格**：4 档单文件 `.basalt` 包（每包自带 1.74 GiB DFlash-2 推测解码器 + 1.61 GiB ViT-G/14 视觉编码器）：2.00 bpw 档 11.74 GB、2.50 bpw 档 13.31 GB、3.00 bpw 档 14.88 GB、3.50 bpw 档 16.45 GB；纯文本权重分别为 7.54 / 9.00 / 10.47 / 11.93 GiB。上下文最高 128K（INT8 KV），52 层混合注意力（13 全局 + 39 滑窗 2048）。
- **机制**：STQ（PAIR1）不是逐权重独立取整的标量量化，而是对 Hadamard 旋转后的权重 tile 做结构化 trellis 编码 + 自适应混合码率分配——作者类比 AV1 对 MPEG-2：把比特花在敏感处。所以同 bpw 不等同质量，2–3.5 bpw 能压过 4-bit NVFP4。代价是必须用 Basalt 引擎（jesdga95/basalt，PR #3637 刚合入 dense STQ CUDA kernel），不是 llama.cpp / vLLM / SGLang 的通用格式。
- **可比评测（作者自报，417 对话 / 322,164 行对 BF16 参考的保真度套件，非任务分数）**：旗舰 3.50 bpw 档 BF16 KLD 中位数 0.03529、Top-1 94.27%、PPL 比 1.0386；官方 NVFP4 参考为 KLD 0.04911、Top-1 93.10%、PPL 比 1.0707——即小 2.66 GiB 显存、KLD 低 28.2%（作者给 paired bootstrap ΔKLD −0.01383±0.00043）。3.00 bpw 档 KLD 0.06378 / Top-1 92.43%，在单张 RTX 5070 Ti 16 GB 上 decode 60 tok/s（--spec 0），比双卡 split 的 NVFP4 快约 18%（作者实测，sm_120）。没有第三方复测，KLD 是保真度不是能力分。
- **能不能跑**：RTX PRO 6000 / B300（Blackwell）：旗舰档全开（DFlash-2+视觉+128K）约 15.5 GiB，轻松。PC2 4060：2.00/2.50 bpw 档体积上装得下 12–16 GB，但作者只在 Blackwell（sm_120）上验证，4060 是 sm_89、Basalt kernel 是否支持未注明——**未验证**。T4（sm_75）：大概率不支持，不要指望。
- **动作建议：只看机制 + 值得在 PRO 6000 上小测。** STQ 这条「trellis 编码赢标量量化」的路线若成立，对你以后把大模型塞进小卡（4060/T4）是真机制；但引擎绑定 Basalt、4060 未验证，先别为它改部署栈。测的话只下 3.00 bpw 一档（14.88 GB）与官方 NVFP4 同题对照即可。

### 3. Zhu-FaceOnLive/Chotu-TTS-v0.3 — 0.99 MB、约 0.8M 参数的流式英文 TTS，单核 CPU 约 98 倍实时

- **链接与发布**：[Zhu-FaceOnLive/Chotu-TTS-v0.3](https://huggingface.co/Zhu-FaceOnLive/Chotu-TTS-v0.3)，2026-12-20 15:08 CST 创建，Apache-2.0。原作者 KingNish，本仓库是未改权重的再分发 + Python wrapper 与文档，这点卡里写明了。
- **规格**：约 0.8M 参数，声学模型+声码器合在一个 ONNX 图里：INT8 全量化版 0.99 MB、MatMul-only INT8 版 1.25 MB、FP32 版 3.69 MB；24 kHz 输出，8 个固定音色（可混合），英文（美/英音），无克隆、无语速/音高控制。输入是音素流，只需约 8 个音素 lookahead 即可出声。
- **机制**：三段同图——流式编码器（96 维、4 头、4 pass）→ 流式解码器（160 维、4 头、4 pass，每 12.5 ms 一帧，音色向量经 FiLM 调制每层）→ 图内 iFFT 声码器（512 点 overlap-add），所以没有第二个模型也没有 DSP 库。关键设计是**状态显式化**：注意力缓存、卷积历史、overlap-add 尾巴、振荡器相位共 9 个状态张量全部暴露在图外，模型自身无隐藏记忆——可暂停/恢复/多流并行，LLM 边吐词它边说话。
- **可比评测（作者自报，卡内注明对比图未重测）**：UTMOS（自动自然度，1–5）FP32 4.35、INT8 4.31（量化只掉 0.04），MCD 4.06 dB。体积对照：KittenTTS-nano 约 15M 参数 / 24 MB、Piper medium 约 15–30M / 约 63 MB 每音色、Kokoro-82M 约 92 MB、F5-TTS 约 335M / 1.35 GB——Chotu 是它们体积的约 1/24 到 1/1400，且唯一做到音素级流式输入。速度为卡作者在 i7-12700T 单线程实测：INT8 版约 98 倍实时、首块音频 4–5 ms。
- **能不能跑**：不需要 GPU，PC2 / 浏览器 WASM / 任意 CPU 都行，显存占用可忽略；PRO 6000/B300/T4 用不上。
- **动作建议：值得收藏机制，暂不进你的配音线。** 你的短剧配音是中文双人声线，Chotu 只有英文固定音色，替代不了现有 TTS；但「显式状态张量 + 图内声码器」是 tiny 流式语音的干净范式，以后做英文旁白或端侧语音助手时可直接拿 0.99 MB 版试。下载成本约 1 MB，可忽略。

### 4. hudsongouge/Petrel4-340M-15hr — 单张 5090、15 小时从零训的 340M 基座，哈希 bigram + token 叠加训练

- **链接与发布**：[hudsongouge/Petrel4-340M-15hr](https://huggingface.co/hudsongouge/Petrel4-340M-15hr)，个人作者，2026-12-21 05:25 CST 创建，Apache-2.0。英文 base 模型，非指令/对话调优，无安全调优；需要 `transformers>=5` + `trust_remote_code=True`（自定义架构，跑前先读代码）。
- **规格**：341.7M 参数（计入哈希 bigram 嵌入共 403.1M），权重文件 0.81 GB（BF16 发布）；13 层 / 宽度 1152，18 查询头 / 6 KV 头（GQA），上下文仅 2,048，词表 32k。训练：单张 RTX 5090、14.9 小时、23.84B token（其中只有 5.92B 是标准 next-token 阶段，其余靠 token 叠加），精度路线 NVFP4→FP8，优化器 NorMuon–Aurora 混合。
- **机制**：两个省算力设计叠加——①Token Superposition Training（arXiv:2605.06546，卡内引用）：把多个 token 叠加成一个输入信号训练，等于用同样的步数吞更多 token，最后再切回标准 next-token 收尾；②哈希 bigram 嵌入：额外约 60M 参数不进主干、按哈希查表，给模型廉价的局部搭配记忆。加上 value residuals 与 QK RMSNorm，是「小卡限时训基座」的配方样本。
- **可比评测（作者自报，同一 harness / FP32 推理 / 全测试集）**：7 项平均 47.0，对照 SmolLM2-135M 45.0、SmolLM2-360M 50.8、LFM2.5-230M-Base 47.2、LFM2.5-350M-Base 51.6、Olmicro-450M-base 50.9。单项：HellaSwag 43.5（SmolLM2-360M 56.6）、ARC-Easy 58.6、PIQA 70.8、BLiMP 83.3（全场最高）、GSM8K Platinum 5.9。结论很直白：同尺寸里打不过 SmolLM2-360M / LFM2.5-350M，赢的只有 BLiMP（语法判断）一项；15 小时单卡能到这个水平是配方证据，不是能力胜出。
- **能不能跑**：0.81 GB 权重，PC2 4060 / T4 / CPU 都能跑，显存估算约 1–2 GB（估算）；PRO 6000/B300 大材小用。
- **动作建议：只看机制，不下权重。** 你若以后在 PC2 或 Modal 小卡上自己训 tiny 模型，token 叠加 + 哈希 bigram 是可借的两招，且作者给了完整对照表能算清收益边界；作为现成模型它没有使用价值（2k 上下文、英文 base、还要 trust_remote_code）。

## 近 48 小时（单列，实际发布日期见各条）

### 5. Mayradai/ID4.6_Upscale_lora — Ideogram 4.6 图像修复 LoRA：256 px 糊图重绘到 2048，ComfyUI 工作流现成

- **链接与发布**：[Mayradai/ID4.6_Upscale_lora](https://huggingface.co/Mayradai/ID4.6_Upscale_lora)，社区作者 Mayradai，**2026-12-19 18:53 UTC（12-20 02:53 CST）创建**，已超出近 24 小时窗口，故单列本节；48 likes 是本窗口社区热度最高的图像类新件。许可证为 Ideogram 4.6 Non-Commercial（与基座相同，商用需另行确认）。
- **规格**：LoRA 本体仅 99.6 MB，rank 32、只挂 Ideogram 4.6 dev 后段 transformer blocks 18–33（96 个模块），ai-toolkit 训练、课程式分辨率 512/768→1024→1536 px，本文件为 stage 3 step 3300。用法：放进 `ComfyUI/models/loras/`，配仓库自带 `workflow_ideogram46_restore_4mp.json`（基于官方 Ideogram 4.6 Image Edit 模板），触发词 `RSTRX`、固定提示词、强度 1.0（出现幻觉发丝降到 0.7–0.8），euler 12 步、输出约 4 MP，实测 1x–8x 放大（256 px → 2048×2048）。基座需 Ideogram 4.6 dev DiT（官方 int8 ConvRot）+ Qwen3-VL 文本编码器（int8）+ Ideogram 4.6 VAE。
- **机制**：它不是传统超分（不做像素插值/去噪还原），而是借编辑模型的生成先验**重绘**细节：去 JPEG 块与涂抹、重画边缘/发丝/睫毛/鳞片，同时保持构图与颜色。只训后段 blocks 是有意为之——前段管语义布局不动、后段管纹理，修复任务正好只需要后者。作者明说：真丢掉的细节是发明出来的，不能用于取证/身份识别。
- **可比评测**：**无可比数据**（无 PSNR/LPIPS 等定量分数）。证据是 10 组同种子对照图（输入 / Ideogram 4.6 base / 加 LoRA），作者自述只在小样本、每图一种子、ComfyUI 内测过；已知毛病：无毛表面会发明发丝状线条、8x 时纹理过锐呈「画感」、唇线过规整、颜色略淡。
- **能不能跑（估算）**：LoRA 本身可忽略，账在基座：Ideogram 4.6 dev int8 + Qwen3-VL int8 编码器在 4 MP 输出下，RTX PRO 6000 / B300 舒适；PC2 4060 需 offload 编码器、能跑但慢（估算）；T4 16 GB 在 4 MP latent 下大概率爆显存（估算），降输出尺寸才可能。
- **动作建议：值得小测（若你手头有 Ideogram 4.6 环境）。** 你的素材线有大量生成图与抽帧，低清修复/放大是真需求，且它与 SeedVR2 类超分是不同路线（生成式重绘 vs 还原式超分），值得同图对照一局；但非商用许可证 + 无定量评测决定了它只能进实验区，不能直接进交付流水线。没有 Ideogram 4.6 基座的话，为 99.6 MB 的 LoRA 新搭一套不划算，先收藏。

## 本期扫过未选

- WAS/Minimax-h3_Singularity_v3_lora（12-20 12:01 CST）：昨日 Singularity V3 的 LoRA 化拆分（Ref2VA blocks 0–24 约 289 MB + refiner LoRA），能挂在已有 int8 transformer 上省一份 21 GB checkpoint，思路实用；但与昨日条目同家族同角度，未单列，值得你下次跑 Singularity 时顺手换 LoRA 版。
- SupraLabs/Supra-Talk（12-20 05:38 CST，48 小时节）：477M 参数全双工语音对话（Whisperflow + SmolLM2-360M + Supra-TTS 拼装，Apache-2.0），机制是拼装而非新模型，且英文、内部版与公开版不一致，未选。
- Akahsizrr/Bolt-1-30B（12-20 07:25 CST，48 小时节）：在 Q3_K_M GGUF 字节足迹内做原生 3-bit RLVR 后训练（KLDQ-Forge）的机制很有意思，但仍是 Muse Glimmer 家族且自报图表无独立对照，本期已有一条 Glimmer 量化，未重复。
- freyavoice/miskal-tr（12-21 01:11 CST 创建的土耳其语 ASR，5.9 MB、FLEURS WER 6.55%）与 gguf-org/flito-gguf（Apple FLiTo 的 GGUF 化，基座 12-14 发布）：前者语种与你无关，后者是旧基座的格式转换，均未选。

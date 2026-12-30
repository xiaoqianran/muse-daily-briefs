# Hugging Face 新模型日报 · 2026-12-30

近 24 小时（2026-12-29 09:13 至 12-30 09:13，北京时间）HF 新建仓库 4,195 个，最高赞仅 23，没有大厂新基座——假期批次很薄。今天够格的是 4 个家族：MAGI-2 的 3-bit 量化把 482B 压到 12GB 卡能流式跑、EverWorld 官方 GGUF 把 H3 派生模型压到 12.85GB、一个 4B「沉默推理」小模型、以及把 H3 turbo LoRA 缩到 15MB 的小文件。另有 2 个近 48 小时的大件（MiniCPM-o 5.5、LLaDA3.0-Live）昨日本报窗口外发布、同日 AI 技术简报已报发布消息，这里单列补权重与跑法。发布日期以 HF 仓库创建时间为准。

## 近 24 小时

## 1. MAGI-2 W3A8（AtomicChat）——482B 音视频 MoE 的 3-bit 版，12GB 卡流式跑通

- **链接与发布**：https://huggingface.co/AtomicChat/MAGI-2-W3A8 ，AtomicChat 社区量化，2026-12-29 22:44 CST 建仓，19 赞。基座 sand-ai/MAGI-2（482B 总参）昨日已报 W4A8 社区版，今天新的是更低一档的 W3A8 及配套引擎；同日还有 W4A8（274.98GB）与 Q2 QuIP# E8P（137.27GB）两仓。许可证为 MAGI 社区许可证：仅非商用，营利实体连内部评估都要 Sand AI 书面授权。
- **规格**：变换器 214.73GB（41 分片），另需 Qwen3.5-27B W4A8 文本编码器、TurboVAED 与 EAR VAE 两个解码器；16 步、无 CFG，输出带立体声音轨的视频（实测规格 65 帧、640×352、12.5fps，约 5.2 秒）。
- **机制**：权重 3-bit、激活 INT8（W3A8）。量化前先做 256 通道 Hadamard 旋转摊平离群值，每行权重拆成 2 个低位平面 + 1 个高位平面存储，16 个一组共享 FP8 相对缩放；推理时自研 MoE 内核把权重解包成 INT8、按行缩放激活，直接吃 INT8 Tensor Core。无激活校准、无微调。引擎侧把四条视频的 token 按专家分组一起算，这是它比上游快的主因。
- **可比评测**：同为作者自报、单场景单种子：MUSIQ 技术画质 Q3 为 63.36，Q4（W4A8）63.60，Q2 只有 56.41——Q3 与 Q4 几乎同分但省 60.25GB、快 68.57 秒（2m49s vs 3m58s，RTX 5090）；作者明说单场景不能证明质量等价。速度对照：同一 Q3 权重、同一 5090，四条批量采样 Atomic 引擎 6m27s vs 上游 MAGI-2-ComfyUI 31m12s，快 4.83 倍（自报，一次运行）。无与 H3/Wan 的同项质量对照。
- **能不能跑**：权重 214.73GB 任何单卡都装不下常驻，靠系统内存 + NVMe 流式喂专家。5090（32GB）单条峰值显存 22.75GiB、批量四条 26.72GiB，但缓存了 144GiB 专家权重在 RAM；5070（12GB）峰值显存仅 7.80GiB，代价是 16 步读盘 3.11TB、一条 11m23s、主机 RAM 上限用到 91.67GB。推到你的机器（估算）：PRO 6000（96GB）显存足够做大专家缓存，但 Modal 实例的 RAM 与卷 IO 决定速度，下载 215GB + 编码器本身就是门槛；B300 同理流式、显存不是瓶颈；PC2 4060（8GB）显存峰值 7.80GiB 贴边、且需大 RAM + 快 NVMe，只能验通路；T4 16GB 显存够但无 INT8 Tensor Core 新路径的实测数据，不建议。
- **动作**：只看机制、暂不下。W3A8 + Hadamard 旋转 + 专家分组这套「3-bit 权重跑 INT8 核」的打法值得记，将来大 MoE 视频模型塞消费卡是同一思路；但 215GB 下载、非商用许可证、零跨模型质量对照，现阶段不如继续用 H3 套件。等有人出同提示词对 H3 的并排样片再议。

## 2. EverWorld-Omni-1.0 GGUF（EverWorld 官方）——H3 派生全模态模型压到 12.85GB，6 步出片

- **链接与发布**：https://huggingface.co/EverWorld/EverWorld-Omni-1.0-GGUF ，EverWorld 官方量化，2026-12-29 12:27 CST 建仓。基座 EverWorld-Omni-1.0 是 MiniMax H3 的派生模型（12-25 已报其 ComfyUI 单文件版），今天新的是官方 GGUF 四档。许可证为 MiniMax H3 社区许可证，适用地域排除欧盟、英国、韩国、美国。
- **规格**：Base（50 步）与 Turbo（6 步蒸馏）各四档，文件体积 Q4_K_M 12.85GB、Q5_K_M 14.49GB、Q6_K 16.75GB、Q8_0 21.60GB；单权重覆盖 T2VA/I2VA/FL2VA/Ref2VA/Compose2VA，24fps 视频 + 32kHz 立体声原生音频。还需另下 Qwen3-VL-32B 文本编码器 GGUF（leejet/MiniMax-H3-GGUF 的 Q4_K_M）。跑在 stable-diffusion.cpp 或 ComfyUI-GGUF。
- **机制**：先做无损 AdaLN 曲线剪枝——把 13.0B 参数的 time_embedder + 50 层全宽 adaln_proj 用 FP32 SVD 压成一张 [1025, 12] 曲线表，格外相对误差约 2.4e-6（比 BF16 舍入还细 700 倍），体积先砍 39%；再对 208 个稠密线性层单次量化成 GGUF，无二次量化损耗。这和你 010 套件里 Pika 的 AdaLN 剪枝是同一招，官方这次把误差数字写全了。
- **可比评测**：无画质分数对照（无 VBench、无对 H3 原版的同项分）。作者自报的速度/显存对照：Turbo Q4_K_M、56 帧，端到端 31.3 秒、峰值显存 13.94GiB；同档 Base（50 步）176.7 秒——Turbo 快约 5.6 倍。124 帧（5.17 秒、768×448）Turbo Q4_K_M 端到端 68.5 秒、峰值 15.68GiB。8 档均称已在 stable-diffusion.cpp CUDA 端到端实测含音轨。
- **能不能跑**：Q4_K_M 峰值 13.94GiB（56 帧）/ 15.68GiB（124 帧），PRO 6000 / B300 随便装，甚至可以上 Q8_0（峰值 22.12GiB）近无损档；PC2 4060（8GB）装不下，官方称 8–12GB 卡可用 --max-vram 分块跑但会慢（估算：4060 上 124 帧大概率数分钟级）；T4 16GB 显存贴边装 Q4_K_M，但 stable-diffusion.cpp 在 T4 上的速度无实测。注意这条路走 GGUF 引擎，不进你现有 ComfyUI 原生 H3 工作流的 safetensors 权重体系。
- **动作**：值得测（小成本）。12.85GB 的 Q4_K_M Turbo 是目前 H3 家族里体积最小的官方全模态权重，适合在 PC2 或 Modal 小卡上验 Compose2VA（多参考组合）这个 H3 原版没有的模式；但别指望它替代 010 套件——GGUF 路径与你的 Pika 6 步重加噪、FL2VA LoRA 体系不兼容，且地域许可证要留意。

## 3. Marlin-4B（SimeronAI）——4B 模型把推理藏进 512 个内部槽位，只回短答

- **链接与发布**：https://huggingface.co/SimeronAI/Marlin-4B ，SimeronAI 发布，2026-12-29 18:21 CST 建仓。Apache-2.0。论文 arXiv:2612.39723，代码 github.com/simeronAI/marlin。
- **规格**：4B 参数，基于 Qwen3.5-4B 微调，架构不变（32 层混合线性注意力 + GQA、词表 248,320、上下文 262,144），零新增参数。BF16 权重 8.41GB，仓库内含 Q4_K_M GGUF 2.74GB 与 IQ3_M 2.20GB。
- **机制**：沉默推理——模型在至多 512 个内部槽位里完成推理，不输出思维链，只回短答案；推理时用 soft top-k（k=8）投影在槽位内传递分布信息，而不是硬选一个 token。效果是可见回复极短：GPQA 平均 5.0 个可见 token、MATH-500 8.4 个，对照 Qwen3.5-9B 的 1,656.5 与 979.9 个。标准 k=1 解码可直接在任何引擎跑（六项均分 64.8%），k=8 需其运行时才到 66.0%。
- **可比评测**：作者自报、同一零样本贪心 harness 六项（GPQA Diamond、MATH-500、HumanEval、MBPP、IFEval、LiveCodeBench v6）均分：Marlin-4B 66.0%（2.6GB），高于 Devstral Small 2 24B 的 65.1%（14.3GB）、Qwen3-8B 64.4%、基座 Qwen3.5-4B 63.4%、Ministral 3 14B 62.7%；低于 Qwen3.5-9B 68.8% 与 Gemma 4 12B 78.0%。单项 GPQA 54.0、HumanEval 86.6。注意 MATH-500 用其自有判分时 71.8%，换官方 math_verify 判分是 82.8%——判分口径影响大，看均分要留心。无第三方实测。速度自报：M4 Max 上 Q4_K_M 解码 114.9 tok/s。
- **能不能跑**：Q4_K_M 2.74GB，PC2 4060、T4 都毫无压力（估算显存 4GB 内含 KV）；PRO 6000/B300 上跑 BF16 也只需约 9GB。llama.cpp 直接载 GGUF。
- **动作**：值得测。它是「小模型 + 内部推理预算」这条线的干净样本，和你关注的 tiny 可训练模型、决策模型（昨日 MOBIUS/Weave）同属「省 token」范式；2.7GB 下到 PC2 验中文短答质量即可，卡面只报英文基准，中文表现未知——这是决定它能不能进你流水线的关键一问。

## 4. MiniMax H3 Mini Turbo LoRA（PotatoForge）——1.96GB 的 turbo LoRA 缩成 15MB

- **链接与发布**：https://huggingface.co/PotatoForge/minimax-h3-mini-turbo-loras ，社区作者 PotatoForge，2026-12-29 20:31 CST 建仓。许可证为 MiniMax H3 社区许可证。基座为 MiniMaxAI/MiniMax-H3（FL2VA）。
- **规格**：三个现成 4 步 turbo LoRA 的低秩压缩版：lightx2v v1.3 从 1.96GB 缩到 15MB（rank 1）、Silver Dareties v3.1 从 0.98GB 缩到 79MB（rank 4，剪枝模型专用版 39MB）、larryvrh v4 从 0.78GB 缩到 79MB（rank 4，剪枝版 39MB）。用法与原版相同：放 ComfyUI/models/loras，LoraLoaderModelOnly 加载，4 步、CFG 1，lightx2v 需 video shift 6、另两个 12，audio shift 均为 3。
- **机制**：对 LoRA 的权重更新做低秩分解，只保留主方向——「权重更新保留率」lightx2v 97.5%、Silver 96.2%、larryvrh 96.8%。剪枝版额外去掉 adaln_proj 层（剪枝 H3 本来就会跳过这些层），作者实测同一剪枝模型上 39MB 与 79MB 出片完全一致。
- **可比评测**：无画质分数。作者自报的对照是同提示词同种子五场景并排视频（768×1344、W4A8 剪枝 H3、GTX 1660 Super 6GB）：Silver 最接近原版、lightx2v 接近但偶有小瑕疵（旋转时多出一瞬马尾、猫头鹰场景多出太阳）、larryvrh 有小改动。渲染时间与原版基本相同（省的是下载与磁盘，不是速度，作者明说）。保留率是权重层面的数字，不等于画质保留率。
- **能不能跑**：LoRA 本身 15–79MB，对显存无影响，跟着你的 H3 工作流走；PRO 6000 的 010 套件、PC2 4060 的剪枝版都能直接挂。注意 larryvrh 原作者警告 4 步快速运动会糊，建议 6–8 步。
- **动作**：值得下。15MB 的 lightx2v 版试错成本近零，适合做 010 套件的对照组：同种子比 Pika 6 步重加噪与 lightx2v 4 步的出片差异，验证你现在的加速路线是否仍占优；39MB 剪枝版正好配你的剪枝权重。先下 lightx2v 一个文件即可。

## 近 48 小时（单列，实际发布日期已标注）

## 5. MiniCPM-o 5.5（OpenBMB）——35B-A3B 全双工全模态 Agent，GGUF Q4 约 21GB

- **链接与发布**：https://huggingface.co/openbmb/MiniCPM-o-5_5 ，面壁智能（OpenBMB）发布，2026-12-28 15:14 CST 建仓（约 42 小时前，超出 24 小时窗口），291 赞为近两日最高。Apache-2.0。同日 AI 技术简报已报其发布，这里补权重与跑法；GGUF 仓 openbmb/MiniCPM-o-5_5-gguf 同日建仓，另有昨日新建的投机解码草稿仓 openbmb/MiniCPM-o-5_5-VL-only-DSpark（12-29 18:15 CST，389M 参数、0.78GB，仅文本+视觉、不支持双工）。
- **规格**：35B-A3B MoE（总参 35B、激活 3B），原生全双工：持续吃实时视频+音频流，同时说话、推理、调工具。主仓总计 73.25GB（含 ONNX 等多形态）；GGUF 仓 Q4_K_M 主干 21.17GB、Q8_0 36.90GB，另加 vision 1.11GB、audio 0.63GB、tts 0.84GB 与 token2wav 约 0.9GB，Q4 全套约 24.6GB。DSpark 草稿 5 层、每步出 15 个草稿 token，接受长度自报：MMMU 4.82、MathVista 5.77、HumanEval 8.18（无思考模式）。
- **机制**：OmniAgent-Flow 用时分复用把视频/音频感知、语音生成、可变长推理、工具执行交织在一条时间线上，工具跑的时候模型继续感知和对话；端侧靠 LES 2.0 前瞻专家调度把内存占用从 42.4GiB 压到 7.58GiB、P95 帧级决策延迟 2.28s→0.88s（官方自报，M4 iPad 实测口径）。
- **可比评测**：官方自报：Omni-StreamingEval 76.6（称高于 Doubao-Seed-Realtime-1.0 的 61.5）、FDB v1.5 86.4（高于 GPT-Live-1 的 80.1）、FDB v3 60.0（高于 Gemini 4 Live 的 59.0），称 100B 以下全模态 SOTA。基础能力对照表在卡面图片里、无文本数字。无第三方实测。
- **能不能跑**：GGUF Q4 全套约 24.6GB，PRO 6000 / B300 装得下且可加 DSpark 草稿加速文本/视觉模式；PC2 4060（8GB）装不下 Q4 全套，只能等更小量化或走官方端侧方案（估算）；T4 16GB 同样装不下全套。vLLM / SGLang-Omni / llama.cpp-omni 均有 Day-0 适配。
- **动作**：值得测（机制向）。它是目前开源里少有的「全双工 + 工具调用」一体权重，和你 Lumine2 游戏 Agent、语音交互线的关系是现成的感知-决策前端候选；但 24.6GB 下载 + 全双工运行时不轻，先在 Modal PRO 6000 上验中文双工打断与工具调用是否如卡面所说，再决定要不要接进你的栈。

## 6. LLaDA3.0-Live（inclusionAI）——全双工语音对话，7.9B MoE 只激活 1.3B

- **链接与发布**：https://huggingface.co/inclusionAI/LLaDA3.0-Live ，蚂蚁 inclusionAI 发布，2026-12-28 22:18 CST 建仓（约 35 小时前），107 赞。Apache-2.0，代码 github.com/inclusionAI/LLaDA3.0-Live。
- **规格**：仓库总计 22.10GB：Thinker 17.09GB（7.9B MoE、每 token 激活 1.3B，400ms 音频块编码成 5 个 embedding）、Talker 4.98GB（80ms 一帧、24kHz 流式语音，可控音高/语速/情绪/方言）。中英双语，支持边听边说、打断、以及把任务异步委托给外部 Agent（官方配 Agent-Venus）后用语音改指令。
- **机制**：Thinker/Talker 分离——Thinker 管对话状态与任务路由，Talker 只管把回复文本变语音；自投机解码（self-spec）模式可选。委托走校验后的结构化请求，后台 Agent 执行期间对话不中断。
- **可比评测**：官方自报：Artificial Analysis 对话动力学 94.3/100；Full-Duplex-Bench v1.5 打断后 600ms 停说、打断结束 990ms 后回复；Full-Duplex-Bench v3 任务委托 Pass@1 53.0%（三种后端 Qwen3.5-9B / DeepSeek4.1-Flash / Ling3.2-Flash 均为 53.0%）。Talker 首帧约 10ms。无第三方实测，与 MiniCPM-o 5.5 的 FDB 分数口径不同、不能直接比。
- **能不能跑**：22.10GB BF16 权重，PRO 6000 / B300 单卡可跑官方一卡 Web Demo；PC2 4060（8GB）与 T4（16GB）都装不下全套 BF16，无官方量化版（估算：需等 GGUF/INT8 社区版）。SGLang 有并发 cookbook。
- **动作**：只看机制。它和 MiniCPM-o 5.5 是同一波「全双工 + 委托」范式的两种实现（语音专用 vs 全模态），二选一测即可；若你的语音线只需要中文语音对话 + 后台任务委托，它的 1.3B 激活更省，但没有视觉输入。先看 MiniCPM 的实测结果再决定要不要下这 22GB。

## 扫过未选

- infosave/Muse-Glimmer-1.5-30B-Turbo-cmf（12-29 10:13 CST，19 赞）：Glimmer 30B 的 CMF 格式版，32K token 后启用 O(1) 注意力，124K token 时 A100 上 39.3 tok/s vs 普通版 31.4（自报），q4tp 文件 15.81GB、峰值显存 18.1–21.8GB；代价是长文细节数字会错。机制有意思但绑定 cortiq 引擎、Glimmer 本体已报多轮，未选。
- monster924/Qwen4-35B-A3B-Heretic-v3-NInfer-v3（12-29 13:47 CST，20 赞）：Qwen4-35B-A3B 去审查版的 NInfer 格式转换，含 DFlash2 草稿与 ngram 表共 29.04GB，作者自测 128K 解码中位 85.4 tok/s（8GB 卡配置）；去审查微调 + 专用引擎，未选。
- AJS48/DF-mini-5M（12-29 13:43 CST）：4.9M 参数英文 PC 指令决策模型，20MB，模板内测试 99.7%（自报）；tiny 决策方向对，但英文 only、场景太窄，未选。
- FastFlowLM/Bonsai-2.5-27B-NPU2：三值 Bonsai 27B 的 AMD XDNA2 NPU 预打包版，7.28GB，解码仅 4.4–6.4 tok/s（自报）；你没有 AMD NPU，未选。
- DiffSynth-Studio/Vidu-S3-VTuber（12-29 13:56 CST，18 赞）：26.2GB 含 INT8 DiT 14.37GB，但模型卡为空（只有 ModelScope 模板），无规格无评测，无法核实，未选。
- BrianReborn/Qwen4-35B-A3B-UD-v3.5-NVFP4：46.92GB NVFP4 重量化，作者明说尚未在目标手机引擎加载验证过，未选。

归档说明见推送结果。

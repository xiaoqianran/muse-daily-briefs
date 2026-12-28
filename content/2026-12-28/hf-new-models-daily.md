# Hugging Face 新模型日报 · 2026-12-28

> 窗口：2026-12-27 09:13 至 12-28 09:13（北京时间），HF 仓库创建时间口径。全量扫描新建仓库 3,678 个，最高赞 47（日语 TTS），无大厂新基座；本期 5 个家族全在近 24 小时内，不需要 48 小时单列节。主线很清楚：剪专家、压比特、扩上下文——全是「已有模型怎么塞进更小的卡 / 更长的窗口」。数字均来自模型卡与 HF API 文件清单；显存为估算会标注，实测会写明硬件。同日 AI 技术简报已深报的 Uni-Merge Qwen4、ComfyUI 简报已报的 H3 Vanish Anything 本期不重复。

## 近 24 小时

### 1. Aisaieve RP-MoE-Pruned-ZH：昨天 Guillotine 剪掉中文专家，今天有人按中文语料剪——4060 上实测

- **原页/发布方/日期**：[Aisaieve/RP-MoE-Pruned-ZH-GGUF](https://huggingface.co/Aisaieve/RP-MoE-Pruned-ZH-GGUF)，个人作者，2026-12-28 04:04 北京时间创建。Apache-2.0。
- **规格**：三个 MoE 各剪一版（仓库共 6 个文件、合计 37.75GB，按需单下）：Gemma-4 26B-A4B→14B-A4B（每层专家 128→64，Q2_K_XL 5.737GiB）、Qwen3.6 35B-A3B→18B-A3B（256→128，UD-IQ3_XXS 7.092GiB）、MiniCPM5 15B→10B/11B 两档（160→98/112，IQ4_XS 4.912/5.504GiB）。参数量是作者从成品 GGUF 张量形状实数的，不是抄上游标注。
- **机制**：和昨天 Guillotine 同一套「沿专家轴切 GGUF 量化字节块、零重训零重量化」，区别只在校准语料——它用约 10 万 token 中文角色扮演语料逐 token 记录真实路由，按门控质量排序留专家。关键观察：路由高度集中，Gemma-4 每层后 50% 专家合计只占 1.82% 门控质量（73 个专家在校准语料上一次没被选中），Qwen3.6 后半占 5.90%，MiniCPM5 后 64 个占 10.64%——删一半专家，删掉的路由份额只有个位数百分比。
- **可比评测（作者自报，RTX 4060 Laptop 8GB + llama.cpp 实机）**：Gemma 版 64K 上下文整只驻留显存（7,818/8,188MiB），生成 64.6 tok/s（短上下文）/29.4（64K），同量化原版需专家卸载时为 27.0/20.2（含 offload 配置差，作者已明说不能全记剪枝头上）；留出集困惑度 +1.8%（12 窗，在标准差内，即无可测变差），18 题盲评 2.28/3 vs 原版 1.78。MiniCPM5 小档同为全 GPU 条件：83.4 vs 原版 56.7 tok/s，这是三条线里唯一同条件对照。代价写得很直白：只适合中文 RP，域外 5 题崩 4 题，算术/代码/英文明显退化；且只有 Gemma 线做了逐字节校验，另两条靠间接证据。无第三方实测。
- **能不能跑**：4060（8GB）实测可跑（作者同级卡）；T4（16GB）装全部单文件绰绰有余；PRO 6000/B300 更不用说。注意基座都是 abliterated/heretic 版，当通用助手不合适。
- **动作：值得测机制，不必下全套。** 它证明了昨天那句判断——「按中文校准重剪」是可行的，且有人把校准、拐点（MiniCPM5 k98 再小 1 个就出坏字）、对照都做全了。真要借鉴到你的 Qwen4-35B-A3B，抄的是这套路由 dump + 门控质量排序 + 拐点扫描流程，校准语料换成你的真实任务分布；权重本身是 RP 专用，忽略。

### 2. BitLimit Qwen4-35B-A3B 2.9bpw：你的 Qwen4 压到 15.18GiB 上卡，vLLM 插件直 serve——但质量分数一个没有

- **原页/发布方/日期**：[bit-limit/Qwen4-35B-A3B-BitLimit-2.9bpw](https://huggingface.co/bit-limit/Qwen4-35B-A3B-BitLimit-2.9bpw)，bit-limit，2026-12-27 17:02 北京时间创建。Apache-2.0。推理插件：[bit-limit/bitlimit-inference](https://github.com/bit-limit/bitlimit-inference)（zero-fork vLLM ≥0.36.0 插件）。
- **规格**：Qwen4-35B-A3B（35B 总参/3B 激活、256K 上下文、多模态）压到 2.9bpw：量化核心 11.70GiB（MoE 10.80 + 稠密 0.90），embedding/LM head/视觉塔保持 BF16 3.48GiB，GPU 权重合计 15.18GiB；38.15GiB 的 PLE n-gram 表不重复打包，运行时从基座仓库流式挂到主机 RAM/NVMe（0 显存）。
- **机制**：卡面没有披露 BitLimit 的量化方法细节（码本/校准/误差补偿都没写），只能确认形态：2.9bpw 核心 + BF16 周边 + PLE 表外置。这点不如 ISTA-DASLab 的 GSQ-RCO 透明，方法学上先打问号。
- **可比评测**：**无可比数据**——卡面只有吞吐，没有任何任务分数、困惑度或与基座/FP8 的一致率；「near-FP8 capability」是无对照的宣称，不能当结论。吞吐（作者自报，单张 RTX 4090 D 48GB、vLLM 0.36.0、BF16 KV、256K 配置）：单并发解码 116.8 tok/s，32 并发合计 930.1 tok/s，37K prefill 9,992 tok/s。
- **能不能跑（估算）**：要求 SM80+。PRO 6000/B300 装得下（15.18GiB + KV，主机内存另需约 38GiB 放 PLE 表，Modal 上要先核内存规格）；T4 是 SM75，不满足插件要求，跑不了；PC2 4060（8GB）装不下。
- **动作：只看，等质量数据。** 形态对你的 Qwen4 双档有吸引力（vLLM 生态、单卡 15GiB 级），但没有质量对照就不值得占一档；等作者或第三方补 GPQA/中文对照，或你双档冒烟过后拿同一组题自测再议。

### 3. SubQuad-Inkling-2-Mini-4M GGUF：4M 上下文的 GGUF 版落地——但 llama.cpp 里跑的是稠密注意力

- **原页/发布方/日期**：[ZelligeAI/SubQuad-Inkling-2-Mini-4M-GGUF](https://huggingface.co/ZelligeAI/SubQuad-Inkling-2-Mini-4M-GGUF)，ZelligeAI，2026-12-28 04:04 北京时间创建（GGUF 版；主权重仓 [ZelligeAI/SubQuad-Inkling-2-Mini-4M](https://huggingface.co/ZelligeAI/SubQuad-Inkling-2-Mini-4M) 是 12-25 凌晨创建的，本期新的是 GGUF 转换）。Apache-2.0。论文/研究页：https://zellige.ai/research/subquad-4m
- **规格**：Inkling-2-Mini（26.4B MoE、24 层）上下文 1M→4M 的微调版。GGUF 五档：IQ4_XS 15.73GB、Q3_K_XL 13.63GB、Q4_K_M 16.61GB、Q4_K_XL 17.63GB、Q8_K_XL 22.92GB，另有 BF16 分片 52.23GB 与 0.64GB 视觉投影。原生 NVFP4 专家张量在转换中原样保留、不做反量化重编码。
- **机制**：24 层里 20 层是 1,024 token 滑窗，只有 4 层全局注意力随上下文增长——4M 权重更新（rank-16 LoRA 合并、约 79 万参数）和稀疏注意力插件都只动这 4 层。真正的亚二次方引擎（2.13M 参数蒸馏页索引器 + 两级语义树）是 vLLM 插件，在主权重仓里；**GGUF 版在 llama.cpp 里跑的是稠密全局注意力**，作者明说 GGUF 只做了 CPU 加载冒烟，4M 检索/编码数字不适用于 GGUF 路径。
- **可比评测（作者自报，主权重 + vLLM 插件路径，非 GGUF）**：稀疏注意力 prefill 到 3.93M token 仍约 3,880 tok/s 近乎不降；3.93M 处 6/7 自由形式任务通过（含跨 3.65M token 的三跳检索）；三组多仓编码运行中 SQLGlot 修复轮次 182 vs 352（−48%），但压缩基线总通过测试更多（66 vs 49）——作者自己把不利对照也写了。无第三方实测。
- **能不能跑（估算）**：GGUF Q4_K_M 16.61GB，PRO 6000/B300 装得下，但稠密注意力下满 4M 的 KV 约需 122GiB（主仓卡面口径），单卡 PRO 6000 也装不满 4M 窗口，实际可用上下文由 KV 决定；T4（16GB）装不下 Q4_K_M，Q3_K_XL 13.63GB 勉强装权重、KV 需省；4060（8GB）需专家卸载。想真用 4M 得走主仓 vLLM 插件 + 主机 RAM KV 卸载（BasinKV）。
- **动作：只看机制。** 「只改 4 层全局层 + 蒸馏索引器替代稠密远场」是长上下文的干净解法，和你 Qwen4 的 256K 不是同一量级需求；GGUF 版现在只是能加载的权重，4M 能力不在这条路径上，别按标题预期下。

### 4. ATD-Nano：8.59M 参数的打断检测，单核 CPU 实时——语音 agent 的小零件

- **原页/发布方/日期**：[anandh8x/ATD-Nano](https://huggingface.co/anandh8x/ATD-Nano)，个人作者，2026-12-27 15:49 北京时间创建。Apache-2.0（编码器权重源自 Smart Turn v3，BSD-2-Clause）。
- **规格**：8.59M 参数（冻结编码器 7.79M + 训练头 0.80M），ONNX FP32 34.71MB / safetensors 34MB。输入 16kHz 单声道音频（320ms 一块）+「助手是否正在说话」标志，输出是否打断、是否轮次结束与 8 类概率。支持语言含中文（共 14 种）。
- **机制**：不做转写、不调 LLM，纯声学特征（log-mel + 韵律特征）判「真打断 vs 附和声 vs 跟别人说话 vs 背景人声」——全双工语音里最容易误触发的那一环，单独拆成一个 CPU 小模型。
- **可比评测（作者自报，Full-Duplex-Bench v1.5 的 498 条英文片段自建协议，非官方榜分）**：1.0 秒内停住真打断 78.0%，对照 Euphon VAD-R 70.0%、Fish ATD 28.5%；误停率平均 48.2%，Euphon 77.8%，Fish ATD 只有 2.67%（但 Fish 每份约占 10GB 显存、需 GPU）。短板也明说：用户跟别人说话时误停 77%。干净音频、无回声、单助手音色，协议限制作者列全了。
- **能不能跑**：单核 CPU 每块约 91ms（i5-12450HX 实测），约 3.5 倍实时；4060/T4/PRO 6000/B300 都不需要上卡。
- **动作：值得记，暂不下。** 你现在没有全双工语音线；但若短剧配音或语音交互要做实时打断，这是现成的 CPU 级零件，误停率的取舍（快而糙 vs Fish 的慢而准）卡面给得很诚实。中文效果未测，用前先自测。

### 5. Pebble-1.5：97.5M 多模态小模型，GRU+GQA 混合，带中文——和 Kestrel 同台对照输得明白

- **原页/发布方/日期**：[basically-ai/Pebble-1.5](https://huggingface.co/basically-ai/Pebble-1.5)，basically AI，2026-12-28 08:48 北京时间创建（窗口内最后一小时）。Apache-2.0。
- **规格**：97.5M 参数，权重约 0.20GB。24 层 = 18 层 GRU + 6 层 GQA（3:1 混合），隐藏维 512，词表 32,768，MobileNetV3-Small 视觉编码器把 224×224 图像压成 49 个视觉 token。英/德/中三语，图文输入。训练 100B compute token + 5B 后训练；配置写 128K 上下文但只在 4K 序列上训过，卡面明说 128K 未验证。
- **机制**：两个可借点。一是 GRU 当主力、注意力只占四分之一的混合——在 100M 量级用循环层换参数效率；二是 Token Superposition Training（TST）：预训练前 20% 每个位置代表 6 个 token，等于用同样的计算步数看 6 倍原始 token（120B 原始目标 / 20B 计算 token），后 80% 切回标准下一 token 预测。
- **可比评测（作者自报，zero-shot，LM Eval Harness）**：ARC-Easy 43.14%、ARC-Challenge 25.43%、HellaSwag 33.74%、PIQA 64.96%、ArithMark-3 40.40%，ScienceQA 图像子集 41.75%（无图 40.56%，视觉增益很小），XNLI 中文 33.41%（接近三分类随机）。同为约 98M 的 Kestrel 1.6（昨日报过 1.5，今天已更新到 1.6：Index 30.46→31.67）ARC-Easy 63.05%、PIQA 68.55%、ArithMark-3 62.70%——纯文本同量级 Pebble 全面落后，差距主要在算术与 ARC；它的卖点是多模态+三语塞进同一 97.5M，不是文本强度。Intelligence Index 卡面标 TBD，无官方榜分。
- **能不能跑**：0.20GB，4060/T4/PRO 6000/B300/CPU 全装得下。
- **动作：只看机制（TST）。** 权重本身不值得下——中文 XNLI 近随机、视觉增益小；但 TST「一个位置压 6 个 token」的预训练加速法对 tiny 模型自训是可迁移的，和你 tiny ML 线相关。真要同量级文本对照，Kestrel 1.6 仍是更好的标尺。

## 扫过未选（一句话）

- Aratako/Drama-3-Japanese-v2（12-27 10:39 北京时间，47 赞为窗口最高）：Fish Audio Drama 3 的日语微调，权重合计 41.52GB、Fish 社区许可证，作者自报日语读准率 94.81% vs 基座 93.20%、目标假名 CER 6.43% vs 21.02%，但克隆相似度略低于基座；纯日语且体积大，与你的中文配音线无关，未进正文。
- Emergent-Knowledge/kestrel-1.6（12-27 12:17 北京时间）：昨日 Kestrel 1.5 的次日更新，Index 30.46→31.67、ARC-Easy 61.91%→63.05%，同家族不重复深报，数字已并入 Pebble 条目对照。
- aspaslabs/pascal-mini-base（12-27 20:51 北京时间）：巴西 Aspas Labs 的 1.098B 循环 MoE（8 物理层跑两遍=12 次应用，单遍触及 267.6M 参数），FP32 4.39GB，葡语损失优于 LFM2.5 1.2B/Qwen3.5 0.8B 但英文/数学落后；卡面未声明许可证且需自有运行时，葡英双语与你无关，未选。
- sameerkharel/3D-SceneCoder-2B-Blender52（12-27 17:01 北京时间）：Qwen3.5-2B 的 Blender 5.2 场景代码 LoRA（适配器仅 44MB，Apache-2.0），作者自报 12 题 1-shot 可执行率 12/12 vs 基座 5/12、物理有效 7/12 vs 0/12；n=12 自建题、且你的 Blender 是 5.3.1，先记账不下。
- Mia-AiLab/NemoChonk-Flash-422B-A24B-Derisked-FITQ2-3.5bpw（12-27 19:37 北京时间）：422B 的 3.5bpw 包合计 182.60GB，单卡装不下且无新机制披露，一句话带过。
- 核查提醒：同日 AI 技术简报提到的 microsoft/MoGe-4D，今晨用 HF API 查该仓库返回 404（不存在或未公开），权重体积/许可等数字无法核实，本期未收录；Uni-Merge 的 GGUF 在主仓 gguf/ 目录下（Q4_K_M 两分片合计约 44.13GB），不存在单独的 -GGUF 仓库。

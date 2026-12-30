# AI 技术每日简报 · 2026-12-30

## 邮件晨检

扫过去 24 小时共 7 封，过滤 6 封（推广/社交/Discord 提及/Google Labs 与 JS Mastery 营销），剩 1 条需你确认：**Linear 新登录**，12-29 09:46（北京时间）Chrome/Windows、定位显示东京，昨日已提醒、仍未确认是否本人。若不是你，手动打开 Linear 官网改密码并撤销会话，不要点邮件里的链接。其余无账号安全、到期或账单事项。

arXiv：假期积压批次已在 12-29 集中宣布（cs.AI 约 450 条、cs.CV 约 335 条 new，第三方 listing 统计），水位推进到 2612.45280。Modal 扫过无新增：changelog 最新仍 12-14 Windows Sandboxes Beta，GPU 价不变（L40S $1.99/h、RTX PRO 6000 $3.39/h、B300 $8.99/h，第三方对官方价目页读数，GPU-only）。本期 7 条，3D/视频类 3 条超配额 1 条——H3、MAGI-2、AgentScape 三条线同日各命中一条，挤掉的是机器人线（AlphaBrain 2.0 权重开放状态未核到一手，见文末扫过区）。

## 1. Diffusers 0.44.0：Comfy 量化单文件可被 Diffusers 直读（12-29）

- 一手：https://github.com/huggingface/diffusers/releases/tag/v0.44.0
- 关键数字（官方 release notes 口径）：EntroPack 目标 3.5 bits/param（线性层、免校准集，embedding/bias 保原精度）；`diffusers serve` 默认监听 127.0.0.1:8000、无内置鉴权，Generative Media Spec 仍 alpha。
- 机制：新增 `ComfyQuantizationConfig` + `from_single_file()`，逐层读 Comfy 预量化单文件的格式与 scale，同一文件可混 INT8 ConvRot / FP8 / NVFP4 / 浮点层，Comfy Kitchen 按硬件选实现——ComfyUI 生态的量化权重第一次能被 Diffusers 原生消费。另加 `comfy_kitchen_int8`、`comfy_kitchen_sol`（稀疏注意力）两个 attention backend，MiniMax-H3-Image 支持 `vae.enable_tiling(tile_decode_batch_size=16)` 多 tile 并行解码（省 decoder 调用、费显存、可能改舍入）。
- 动作：**借/测**。INT8 ConvRot 单文件跨框架复用、H3-Image VAE 批量解码都值得在现有镜像小测；`diffusers serve` 无鉴权，不要直接暴露到 Modal 公网端点，要套自己的网关。升级注意 `diffusers-cli` 别名将在 1.0.0 移除。

## 2. Basalt 0.12.0（12-28 补报）：Qwen4 decode 约 +7%，LoRA 同名并行服务

- 一手：https://raw.githubusercontent.com/jesdga95/basalt/main/docs/changelog/index.md
- 关键数字（作者口径）：Qwen4 写入约快 7%；第三方转述 release 明细为单 RTX 5090 400W、NVFP4+INT8 KV、单请求，对话 decode 670→714 tok/s、结构化 JSON 1454→1561 tok/s，作者自测非第三方复现，中文未报。
- 机制：LoRA adapter 与控制向量与基座同进程、各自以独立 model 名对外服务，不复制第二份权重（支持 Qwen4-35B-A3B 等，直读 PEFT 目录与 llama.cpp LoRA GGUF）；新增腾讯 Hy4.1-flash（DFly2.1 drafter）；drafter+verify kernel 融合带来提速。**Breaking**：控制向量 flag 并入 `--adapter`，旧 flag 失效。
- 动作：**装/测**。你已有 Basalt 在 PRO 6000 档（sm_120 正对口）；升级前先改 `--adapter` flag，再用自己的 Qwen4-35B-A3B 中文 prompt 复测那 7%，别直接信英文/JSON 数字。

## 3. ComfyUI-Mie-Tela 0.29.0：H3 从 latent 直接续生成（12-29）

- 一手：https://github.com/MieMieeeee/ComfyUI-Mie-Tela
- 关键数字（仓库口径）：314 stars（抓取时）；0.29.0 新增 Tela Extend Settings 接受采样器输出的 AV Latent（画面+声音）或 Video Latent（仅画面）续生成，需 Tela v0.6.1+；Ref2VA References V2 新增每段参考视频的 Megapixels 与 Prompt Only（示例 0.23MP 管运动、0.12MP 管设定）；预览上限提到 128 帧。速度数字为二手转述（5080 16GB 上小尺寸计算部分 17.8s→4.3s，混冷启动因素），不当结论。
- 机制：节点不直接跑模型，而是驱动独立的 Tela（C++/CUDA 单二进制）运行时，FL2VA/Ref2VA/H3 Image/换人/配音都在同一插件内；latent 续生成省掉解码再编码往返，音画 latent 一起续可保声音连续。注意 Tela 本体 BSL 1.1：个人非商用及年营收/融资 <$100 万可用，卖生成 API 不在免费范围（二手转述许可证要点，商用前核原文）。
- 动作：**测**。对短剧长镜头拼接是真增量，升级插件 + Update Tela 即可、改动量小；与现有 Pika 6 步固定重加噪路线不要混搭，先同 seed A/B。门槛 NVIDIA GPU + 约 40GB 级模型文件（INT8 主模型约 21GB + 编码器）。

## 4. MAGI-2 官方权重公开 + vLLM-Omni Day-0（12-28/29；与昨日 HF 日报的社区 W4A8 流式版是两件事）

- 一手：https://github.com/SandAI-org/MAGI-2 ；https://vllm.ai/blog/2026-12-29-magi2-day0
- 关键数字（官方 README / vLLM 团队自测口径）：482B 总参、每 token 激活约 27B（MoE），BF16 权重 965GB/41 分片、全套组件约 1.02TB；官方推理需 8×约 240GB 显存 GPU，每卡驻留约 146GB、峰值约 195GB，长 720p 片最高约 233GB，80/141GB 卡明确装不下。vLLM-Omni 在 8×B300 上把路由专家 BF16→NVFP4，峰值显存 173.42→89.41 GiB（−48.4%），10s 720p 生成 113.36→111.58s（官方明说单次计时、别当可复现加速）；NVFP4 的 RGB MAE 7.23（0–255，BF16 参考），音频与口型未评。8×RTX PRO 6000 + NVFP4 上 Sol-Attn 三个 4s 输入几何平均 162.74→106.47s（1.53×），四种硬件里只有 PRO 6000 三个输入全加速（B200 混合参考项反而 0.68×）。
- 机制：40 层 DiT，2–37 层为 MoE（每头 256 专家、激活 8），视频/音频/文本 token 共用一条时间轴、一次前向同出画面与立体声；16 个 routing head 按 head 分片到 8 卡 Ulysses 并行，all-to-all 只传 512 维向量；只量化路由专家、attention/共享专家保原精度；Sol-Attn 把序列切 64-token 块、只对重要块做全注意力，其余 mean-key 近似。许可证 MAGI Model Community License 1.0：非商用免费，营利组织使用（含内部评测）需书面授权。
- 动作：**等/借思路，暂不跑**。单卡 B300（288GB）也装不下 BF16 全量，与昨日结论一致；官方路径 8 卡起步，按价目锚点 8×PRO 6000 ≈ $27.1/h、8×B300 ≈ $71.9/h（GPU-only 算术），单条 10s 片光生成约 112s。可借两点：专家-only NVFP4 的显存收益量级、Sol-Attn 在 sm120 上比 B200 更稳。非商用许可覆盖衍生文件，短剧不能直接用。

## 5. Speridlabs Mundus Dev：单卡 24GB 生成可探索 3D 高斯泼溅世界（12-29）

- 一手：https://speridlabs.com/research/mundus （官方页未标日期，12-29 据二手报道）
- 关键数字（官方口径）：RTX 4090 上约 1 分钟生成场景、可步行版本 11–15 分钟；需 Linux + 24GB NVIDIA GPU；年营收 <$500 万公司可售卖生成物，研究免费。fal 托管价 Dev Fast $0.06 / Dev $0.50 / Pro ~$2.79 为二手来源，未核 fal 一手页。
- 机制：文本/1–4 张照片/360° 全景/粗 3D 布局 → 可探索、可文字编辑、可导出的高斯泼溅场景（.sog/.ply，据二手转述仓库说明；无碰撞几何，需自加地板墙体）。Dev 与 Pro 架构不同，Pro 仅托管。限制（二手）：静态场景、无动态水/烟/人，Dev 几何在起点 0.5–1.5m 内较稳，超出易出洞和拉伸；可步行模式涉及 FLUX 组件非商用条款，商用前逐层核。
- 动作：**测（近零成本）**。与 AgentScape 直接相关——「生成→导出 .ply→浏览器渲染」闭环里少见的开放权重选项。先用 fal Dev Fast 或官方 Pro 免费试生成一个场景，导 .ply 进 Three.js r188 核心 GaussianSplat 渲染器验帧率；本地跑需 Linux+24GB 卡，PC2 的 4060 显存不够，别在 Windows 上折腾。

## 6. Kanon（arXiv:2612.41831，12-25 提交、12-29 宣布）：Ascend 上递归自改进 kernel 优化

- 一手：https://arxiv.org/abs/2612.41831
- 关键数字（作者口径，厂商生态内自报、无第三方复现）：8 个开源 LLM/VLM、两代 Ascend 上，51%–61% 设备计算时间落在标准线性投影与 attention 之外（MoE gather、小矩阵三角求解、短因果卷积）；136 个已验证 Ascend C kernel 全部胜过原厂 CANN，工作负载加权调和加速 910B2C 上 2.35×、910C 上 2.39×、950PR 上 1.56×；接入 PyTorch 后端到端推理 1.31×–4.26×（14 配置几何平均 2.22×），TTFT 最高降 22.1×。附 KanonBench：48 算子、694 case、源自 175 亿次生产 launch。
- 机制：compute/DMA 交错 profiling + AI Core pipeline 计数器 + host 侧筛选的树搜索，自动合成并调优原生 Ascend C schedule；验证过的策略带硬件 guard 蒸馏进跨算子/跨芯片共享知识库。
- 动作：**借**。Ascend 本身用不上，但「非 GEMM 部分占一半以上」与你 T4 画像互补（M=513–1024 时 GEMM 占 95.8% FLOPs）——epilogue/不规则算子值得单独计时；profiling→搜索→策略库复用的闭环可迁移到 CUTLASS epilogue 调优。成本为零，先读方法节。

## 7. MiniCPM-o 5.5 权重开源：35B-A3B 全双工音视频 agent，Apache-2.0（12-29）

- 一手：https://github.com/OpenBMB/MiniCPM-o
- 关键数字（厂商口径，未独立复现）：35B-A3B MoE；Omni-StreamingEval 76.6、FDB v1.5 86.4、FDB v3 60.0（官方称 sub-100B 全模态 SOTA）；LES 2.0 端侧优化称内存 42.4→7.58 GiB（−82%）、P95 决策延迟 2.28→0.88s（M4 iPad，厂商口径）。权重体积为第三方读 HF 原页数字：BF16 约 71.9GB、GPTQ/AWQ 各约 24.14GB、GGUF Q4_K_M 主模型约 21.17GB。
- 机制：OmniAgent-Flow 用时分复用把实时视频、音频、语音、推理、工具调用交织在一条时间线上，边听边看边说边调工具、能被打断；DuFlex 可配置全双工行为；官方称 Day-0 支持 vLLM / vLLM-Omni / SGLang-Omni / llama.cpp。
- 动作：**测（小成本）**。Apache-2.0、无 gated，是少见可下载的全双工音视频权重；24GB 量化版在 PRO 6000（96GB）绰绰有余、L40S（48GB）也能装，适合做 Lumine 类实时 agent 的本地对照基线。分数全是厂商口径，先当未验证。

## 扫过未选

AlphaBrain 2.0（arXiv:2612.45040，12-28 提交）：SynapMem 固定大小快权重记忆、每步 O(1)，RoboTwin 2.0 93.2% 为作者口径；但权重开放状态二手说法冲突、未核到一手仓库页，等落地再报。StepRelay（2612.41961，自回归视频扩散多卡 chunk 流水线 1.93×，作者口径）与 H3 单卡路线暂不搭；ReBound（2612.41482，Mamba prefill 剪枝）对象不是 Transformer；MeshPrior（2612.41529）证据偏弱（64 组配对）；llama.cpp PR #36036 只有二手来源且 prefill-only；vime v0.4.0 的稀疏 delta 权重同步（payload −99.33%，项目自测）机制可借、今天不装。vLLM 仍 0.36.0、SGLang 仍 v1.0.1、ComfyUI 核心仍 v0.50.0，窗口内无新版；NVIDIA/AMD 无新卡发布。

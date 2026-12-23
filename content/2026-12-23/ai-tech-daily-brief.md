# AI 技术每日简报 · 2026-12-23

**邮件晨检**：扫过去约 24 小时 Gmail 共 7 封，过滤 6 封（Apple Card、Substack、Hyper3D、Google Play 营销 + Discord 提及通知 + BestBlogs newsletter），剩 1 条需知晓：Mira 12-22 09:22 通知除云主机外功能已恢复、积分奖励登录即自动领取（昨日已记录，登录领取仍未确认）。动作：想领积分就手动打开 Mira 官网登录一次，不点邮件链接；云主机仍在维护，别指望它。

## 1. Pixel Perceiver：把 MiniMax H3 改成像素空间生成，扔掉 VAE（arXiv:2612.32684，12-20 提交、12-22 宣布批次）
- 链接：https://arxiv.org/abs/2612.32684
- 数字：从 MiniMax-H3 微调，VBench 84.78，作者称胜过无编码器的 PixelUMM、画质追平 latent 版且 prompt 对齐更好（作者口径，预印本）；二手转述称以 1.44B Perceiver 替换 H3 的 2.6B 视频自编码器。代码据称 coming soon，权重未见公开。
- 机制：不用 VAE 把视频压进 latent 再解码——每个空间位置的 patch 沿时间压成 1 个顺序无关的 content token 管持久外观，再加少量带时间锚的 motion token 管变化；骨干原生 token 布局不变、token 数与视频长度无关。绕开的是 VAE 重建清晰度上限，又不用从零训像素空间模型。
- 判断/动作：本批与你的 H3/Pika 栈最正面的一篇——它证明 H3 骨干可以脱离 VAE。但无权重、且改造的是完整 H3 而非 Pika INT8 路径，短期装不了。动作：等代码/权重，借「content/motion token 分离」思路看它对台词口型、细纹理的实际样例再说。

## 2. 腾讯混元 Hy World 3：可编辑 3D 世界，物体单独拆 mesh 挪动（12-22 官方宣布，报告 arXiv:2612.34622）
- 链接：https://huggingface.co/papers/2612.34622
- 数字：8K 指全景图分辨率、非成品场景（厂商口径）；200 场景人工评分综合 3.07/5（Marble 1.1-Plus 2.67），全景偏好胜率对 Marble 83.0%，但 3D 几何质量 2.66/5，低于腾讯自设 3.0 可用线，官方自认几何是主要短板；无权重、无代码、无 API、无价格，仅腾讯登录的托管试用，承诺后续放游戏开发/3DGS 集成代码（不含权重承诺）。
- 机制：三段式——Generator 出 8K 全景并合成新视角（camera-indexed RoPE 认回旧机位），Reconstructor 单次前向组装 3DGS 场景，Composer 用 coding agent 把前景物体分离、Hy3D 重建为带纹理独立 mesh 再回填布局，所以能在 Blender 里单挪一把椅子而不重建房间。
- 判断/动作：与昨日 World Labs Martel 正好对照：Martel 卖原生几何，Hy World 3 卖可编辑性——「物体分离成独立资产 + agent 摆放」正是 AgentScape 一切可交互的正确分解，但几何自曝不及格且全闭源。动作：借思路进竞品雷达，在线试玩对照即可，不投入工程。

## 3. SGLang v1.0.1：在线 NVFP4 量化，但 CUDA 13.4 成硬门槛（12-22 13:08 CST 发布，官方 release）
- 链接：https://github.com/sgl-project/sglang/releases/tag/v1.0.1
- 数字：2,256 PR / 485 贡献者、新增 21 个模型（官方 release notes 口径）；`--quantization nvfp4_online` 扩到稠密模型，Qwen3.6-27B 单卡 B300 decode 1.8×、显存 51GB→19GB（官方口径）；`--training-free-loop` 使 gpt-oss-20b AIME 2025 +7.6 分，代价约 +40% reasoning token。强制 PyTorch 2.15 + CUDA 13.4，CUDA 13.0 构建已砍，Docker 按平台拆仓。
- 机制：nvfp4_online 把 BF16/FP8 checkpoint 在加载时直接在线量化为 NVFP4 服务，免离线转换管线；training-free-loop 推理时重复执行中间层、不改权重（仅支持 GPT-OSS/Llama/Qwen2/Qwen3/Qwen3-MoE 等，与投机解码、radix cache 有冲突，别当通用开关）。
- 判断/动作：对你的 Modal 栈是真信号，但升级有牙——你现在的 CUDA 13.0 镜像升不了这个版本，先确认 cu134 路线再动；1.8× 是 B300 实测，RTX PRO 6000（sm120）收益未证。Modal 本身窗口内无新功能/新卡/调价（第三方 12-22 抓取 L40S 仍 $1.99/h；一手价目表本次未直接读到）。注：10:04 vLLM/SGLang 简报大概率深报此条，本条只留 Modal 角度。

## 4. Assay：agent 提候选、确定性代码做验收，推理吞吐 1.92×（arXiv:2612.31832，12-19 提交、12-22 批次，单作者）
- 链接：https://arxiv.org/abs/2612.31832
- 数字：Qwen3.5-4B + vLLM + 单张 RTX 5090 达 16,366 tok/s = 原配置 1.92×，MMLU/GSM8K 在 0.25 分内（作者口径）；但作者自陈大部分增益来自用户经同一门禁提交的两个改动，agent 循环前 7.9 小时只贡献已确认的 +13.3%。反例扎实：harness 里快 1.10× 的 kernel 因驱动预留 3 GiB 显存挤掉 KV cache，端到端反而慢 55%。无公开仓库。
- 机制：LLM agent 只提候选（进化搜索写 kernel、沙箱优化器改引擎），全部测量与接受决策由确定性代码做；便宜优先的门禁流水线逐项对应已观察到的失败模式（融合丢失、隐藏显存预留、数值漂移、自证加速），0.25% 门槛的序贯配对 A/B 接受小增益。
- 判断/动作：kernel 优化 + 验证门禁，正中你的 T4 与 AgentScape「AI 操作且能证明」母题。1.92× 要打折看，门禁设计本身值得借——尤其「kernel 快但挤 KV cache 端到端变慢」这条，正是你 T4 在引擎内半速问题的同类陷阱。动作：借门禁清单，不装。

## 5. SampleSplat：单目 91ms 前馈出 3D 高斯场景（arXiv:2612.34595，12-21 提交、12-22 批次）
- 链接：https://arxiv.org/abs/2612.34595
- 数字：单目重建 90.97 ms @540×960；DL3DV-10K 作者称各设置 SOTA，但摘要未给 PSNR 具体值（查不到，不编）；代码/权重未提。
- 机制：把高斯生成从输入像素网格解耦——用图像特征+估计几何建 3D anchor，采样模块联合学 anchor 选择与空间偏移，在共享预算下按场景复杂度自适应分配高斯数量；只用重建监督端到端训练，单模型支持可变视角数（含单目）与可变分辨率。
- 判断/动作：继昨日 InstantGS（训练压到 1 秒内）后，前馈式 3DGS 再进一步：91ms 单目出场景对 AgentScape 资产管线是真能用的量级，瓶颈继续从重建移向语义/交互层。动作：等代码；与同批 On-Demand 4DGS（arXiv:2612.32778，PSNR 30.5 的跳升幅度异常、口径存疑）二选一深挖即可。

## 6. 紫东太初 ZDTaichu5.1-4B 开源：4B 具身大脑，代码即策略（12-22 公开，部分报道记 12-21 发布）
- 链接：https://github.com/Taichu-AI/ZDTaichu5.1-4B ；权重 https://huggingface.co/TaichuAI/ZDTaichu5.1-4B
- 数字：4B 参数（上一代 9B 砍半），14 项通用视觉/空间评测均分 71.06 vs 上代 69.36；RoboDojo 五维平均完成度 38.77、成功率 34.17%（团队自报，专项优化版）；权重、代码、SFT/RL 数据均已公开，真机脚本仍标 coming soon。
- 机制：C-RADIOv4-H 动态分辨率视觉编码 + Pixel Shuffle 把视觉 token 压到 1/4，送入 Qwen3.5-4B 解码器；不逐个输出动作 token，而是生成可执行 Python（Code-as-Policy）调用原子技能，PyRUA harness 执行后把新画面喂回纠错；单臂/双臂/灵巧手统一到同一原子动作接口，一脑多形。
- 判断/动作：机器人线本窗最实的一条，且与 AgentScape 同构——状态与动作都在可查的代码里、执行有反馈回路。4B 端侧可跑、数据全开，复现成本低。动作：借 Code-as-Policy + 失败经验复用的 harness 设计；真机脚本未出，不急着下权重。

## 7. Kimi K3.2 Flash：首款 Flash，1M 上下文 ¥2/¥8，但 API 与权重都还没开（12-22 Moonshot 官方）
- 链接：https://platform.kimi.com/docs/guide/kimi-k3-2-flash-quickstart
- 数字：1M token 上下文、原生图片+视频输入；输入 ¥2.00、输出 ¥8.00、缓存命中 ¥0.04（每百万 token，省 98%，官方口径，约合 $0.30/$1.20）；厂商自报 Terminal-Bench 4.1 60.6、APEX-Agents 76.2；官方称 K3.1 Pro 调度 10 个 Flash 子代理做 Blender 重建耗时 3.5h→1.8h、token −65%（厂商内部测试）。参数量与许可证未公布。
- 机制：定位是旗舰 K3.1 Pro 的并行子代理层——Pro 拆任务/审查，Flash 高吞吐执行；始终开思考、reasoning_effort 五档，官方自曝过度解释、max 档过度思考、偶尔越界探索文件，并称已适配昇腾 950DT 与真武 M890。
- 判断/动作：现在调不到——官方文档明写暂未上线 API 开放平台，权重「未来几周」，¥2/¥8 是价目表不是账单；产品端 Kimi Work/Code/App 已可试。动作：等 API/权重落地再评估作子代理后端；价格锚与 DeepSeek V4.1 Flash 同带，差异在原生视频与缓存价。

## 8. Liquid AI LFM3-DFlash2：端侧投机解码草稿树，M5 Max 1,353 tok/s（12-21 发布，补报）
- 链接：https://www.liquid.ai/blog/lfm3-dflash2
- 数字：338.8M 参数草稿模型配 LFM3-1.7B / LFM3-VL-2B 的 4-bit 版；Apple M5 Max 文本 1,353 tok/s（厂商口径，约 3.4× 基线）、Galaxy S26 Ultra 178 tok/s（约 4.5×）；权重已上 HF，开源 lfm3-metal 参考引擎，但要求 Metal 4 神经加速器（M5/M6、iPhone 17/18），llama.cpp/MLX/vLLM/SGLang 主线尚不支持该 checkpoint。
- 机制：草稿模型单次前向猜一整块 15 个 token 的候选，再按路径概率组装成自适应草稿树（自信时是单链、不确定时分叉），目标模型一次验证整棵树；修正拒绝采样保证输出分布与目标模型单独生成完全一致，提速不改质量。
- 判断/动作：tiny ML/端侧线的好样本——「按硬件算力调草稿树大小」是把投机解码做成硬件感知设计的范例。但你的机器没有 M5，手机端运行时未公开，今天跑不起来。动作：存档观察，等主线框架支持或 DSpark 版（面向 M4 级算力）有可跑路径再测。

## 9. Datum-4B：脚本化仿真示范 SFT，37.5 GPU·h 追平 27B 具身模型（arXiv:2612.35146，12-21 提交、12-22 公开）
- 链接：https://github.com/bennidict23/Datum-4B
- 数字：Qwen3.5-4B 纯 SFT 在 LIBERO 74.3% vs PEAR-27B 74.4%（各 2,000 episodes，作者口径）；训练 37.5 H100 等效 GPU·h vs PEAR 估计约 33,000（约 1/880，PEAR 成本为作者附录估算、非实测）；SFT+RL 升至 80.6%（130.1 GPU·h）；真机异构臂零样本 pick-and-place 15/20。代码与 checkpoint 已公开。
- 机制：不用人类示范、不用教师模型——用仿真器特权状态脚本生成示范，同时监督推理与动作，再做动作表征/纠错增强；先解决小模型在线 RL 冷启动（直接 RL 仅 4/1,952 成功）。
- 判断/动作：与你的低成本训练偏好高度相关，方法可迁移到 AgentScape 式仿真数据生成：先用脚本化状态造示范、再谈 RL。37.5 GPU·h 量级在 Modal L40S 上就是几十美元内可复现的实验。动作：可借可测，优先级排在你现有线之后。

---
本期扫过未选：OpenAI Voyager/GPT-Ada（12-21 宣布，邀请制无公开价格/入口，kernel 优化省 72% 成本为厂商口径，记风向不单报）；NVIDIA Dory2.0-4B 循环层模型（12-22 上 HF，二手未核一手、主线框架未支持，留 HF 日报角度）；Act by Drawing arXiv:2612.32223（动作即像素，范式味足但与第 6 条具身位重叠）；SyncStream arXiv:2612.35477（双视角流式生成，有代码，让位）；StrideKV arXiv:2612.35527（batched 长上下文解码 +34%–66%，serving 侧与你单请求场景距离远）。旧闻陷阱已剔除：Qwen3.5 中型三款实为 2026 年 2 月发布、LongCat-2.0 实为 6 月发布、google/GNM Prediction 与 Roll-JEPA 分别为 12-17/12-15，12-22 均为聚合站重列，不当新闻。Modal/GPU 本窗无新卡调价，机器人除第 6/9 条外无新模型发布。

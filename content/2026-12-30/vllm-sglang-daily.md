# vLLM / SGLang 每日追踪 · 2026-12-30

扫描范围：2026-12-29 10:04 至 12-30 10:04（北京时间），GitHub Search API 核对。vLLM 合并 PR 120 个（全取）、新 issue 44 个，入选 5 条；SGLang 合并 PR 110 个（全取）、新 issue 26 个，入选 7 条。两仓窗口内无新 release（已知最新 vLLM v0.36.0 / SGLang v1.0.1），以下均为 main 已合并或新开 issue，未进正式版。今日主线：SGLang Diffusion 把 MAGI-2 正式合入并补齐单卡 RTX PRO 6000 的 4-bit recipe；vLLM 侧是 Qwen4 去 trust-remote-code 与 Blackwell 量化路径补洞。

## vLLM

### 新支持的模型

**1. PaddleOCR-VL-1.8 部署 recipe + Qwen4 原生 tokenizer（去 trust-remote-code）**
- 链接/日期/状态：[PR #78189](https://github.com/vllm-project/vllm/pull/78189) 12-29 10:32 合并；[PR #71879](https://github.com/vllm-project/vllm/pull/71879) 12-29 16:33 合并。均为 main，未发版。
- 关键数字：PaddleOCR-VL-1.8 单卡 BF16、TP=1、16,384 token 上限，作者在 A10 + vLLM 0.33.0/0.36.0 镜像端到端验证；按请求限图尺寸后 1120×896 图的 prompt token 从 1,293 降到 629（作者实测）。Qwen4 侧无性能数字，卖点是功能等价。
- 机制：PaddleOCR 用已有模型实现，只加 recipe 与可选 PaddleOCR 3.8 客户端（PP-DocLayoutV4 分区），`--trust-request-mm-kwargs` 默认关。Qwen4 把 checkpoint 里的 `Qwen4Tokenizer` 与 segment chat encoder 移植进 vLLM 内置 `vllm/tokenizers/qwen4.py`（tiktoken 后端），注册 `tokenizer_mode="qwen4"`，与上游做 vocab/特殊 token/chat template 全组合 parity 测试。
- 与他栈关系：Qwen4 这条直接相关——之后在 Modal 上跑 Qwen4-35B-A3B 不必再开 `--trust-remote-code`，少一层远程代码风险；但要等含此 PR 的 nightly/正式版，v0.36.0 里没有。PaddleOCR 与 H3/Qwen-Image 无关，只在做文档解析时有用。
- 动作：Qwen4 记下，等下个正式版或下次换镜像时顺带去掉 trust-remote-code 并冒烟；PaddleOCR 忽略。

### 新 commit 的功能更新

**2. Blackwell 量化补洞：SM100 非因果 NVFP4 KV（DFlash 草稿）+ MXFP4 专家不再转 BF16 重量化**
- 链接/日期/状态：[PR #78783](https://github.com/vllm-project/vllm/pull/78783) 12-29 22:47 合并；[PR #78472](https://github.com/vllm-project/vllm/pull/78472) 12-29 12:20 合并。
- 关键数字：#78783 作者在 GB300（nightly，FlashInfer 0.7.7，torch cu132）验证原先直接 `NotImplementedError` 的路径现可跑；#78472 在 4×GB200 上 DeepSeek-V4.1-Flash GSM8K 0.898（TP4+EP）/0.903（DP4+EP），高于旧的 requantize-NVFP4 修法 0.893/0.888（作者实测）。
- 机制：DFlash 类草稿模型对 KV 做非因果注意力，NVFP4 KV 在 SM100 上 FlashInfer native wrapper 读不了 block scale，改走 TRTLLM-gen context kernel（`causal=False`，滑窗双侧对称）。MXFP4 专家原先在 SM100/SM103 被反量化 BF16 再重量化 NVFP4（8-bit 激活降 4-bit 还丢 scale 参数崩溃），现按原样用 FlashInfer CuTeDSL MegaMoE 的 MXFP8 激活配置跑，并补 SiTU 激活。
- 与他栈关系：两条都指向 B300（sm103）路线——NVFP4 KV + 投机解码、MXFP4 checkpoint 原样跑，都是 Qwen4/DeepSeek 类模型在 B300 上少踩坑的前提；PRO 6000（sm120）非因果 NVFP4 走的是另一条 FA2 路径（#53979），本 PR 不覆盖。注意作者环境是 cu132 nightly，你的 cu130 完整 pip 集约束不变，升级仍卡镜像。
- 动作：等正式版；若做 B300 冒烟，把「NVFP4 KV + DFlash」列入检查项，不必单独追 nightly。

**3. Qwen GDN 门控零拷贝 + FlashInfer softmax 采样**
- 链接/日期/状态：[PR #78136](https://github.com/vllm-project/vllm/pull/78136) 12-29 16:32 合并；[PR #76942](https://github.com/vllm-project/vllm/pull/76942) 12-29 17:05 合并。
- 关键数字：#78136 作者在单 GB300、Qwen3.8-Flash-Next-NVFP4 上测：prefill 耗时降 3.5–4.3%，ReplaySSM+MTP3 verify 步降 1.48–2.79%，吞吐中位 +0.73%–2.86%（C=16 无收益），CUDA graph 显存不变 4.96 GiB、KV cache 多 0.18 GiB；代价 p99 ITL 中位 +1.4%–3.6%。#76942 在 B200 bs=1 profile：采样 softmax kernel 约 58µs → 约 4µs（作者 profile，未给端到端）。
- 机制：GDN 输出门 `z` 是 packed QKVZ 的跨步视图，原先每层 flatten 拷贝；现把 3D 跨步门直接喂进已有 `fla_rms_norm_gated` custom op，拷贝在 CUDA graph 内消除。采样把 `logits.softmax` 换成 FlashInfer 多 block 并行 softmax。
- 与他栈关系：GDN 是 Qwen4 家族的线性注意力层，收益在 B300/GB300 上实测，PRO 6000 未测；量级是百分之几，不值得为它换镜像，但下次升级白拿。采样那条对大词表 bs=1 单用户场景（你的用法）相对更值。
- 动作：忽略单独立项，随下次正式版升级自动获得；升级后可对比单用户 tok/s。

**4. 多模态在线预处理并行化（SHM 缓存线程安全）**
- 链接/日期/状态：[PR #75195](https://github.com/vllm-project/vllm/pull/75195) 12-29 15:55 合并。
- 关键数字：PR 正文未给端到端吞吐数字（只有并发正确性测试）；结构变化是 MM 预处理 worker 从固定 1 个扩到 `renderer_num_workers` 配置值。
- 机制：此前 sender 侧 SHM 多模态缓存非线程安全，并发图像请求在 CPU 预处理上串行；本 PR 给 SHM touched 集合做 per-thread 引用计数、缓存加锁与 pin 语义、clear/warmup 加读写门，`--mm-processor-cache-type shm` 时才多 worker。
- 与他栈关系：你的图像/视频生成是单用户低并发，CPU 预处理不是瓶颈；只有把 vLLM-Omni 做成多并发服务时才相关。注意这是 vllm 主仓 renderer，vLLM-Omni 是否同步未核。
- 动作：忽略；多并发服务化时再开 shm 缓存验证。

### 新提出的 issues

**5. Qwen4 FP8 KV scale 未传播到 V + ModelOpt NVFP4 在线重量化配置误判（簇）**
- 链接/日期/状态：[issue #78631](https://github.com/vllm-project/vllm/issues/78631) 12-29 11:43 新开，0 评论；[issue #78768](https://github.com/vllm-project/vllm/issues/78768) 12-29 20:10 新开，0 评论（同簇 #78766/#78767）。均 open、无维护者回复。
- 关键数字：无性能数字，是正确性问题：legacy 共享 `kv_scale` 只进 K 不进 V，V scale 留默认 1.0，FP8 E4M3 KV 量化精度悄悄变差；#78768 是配置层误判，在线重量化时设 `moe.activation` 会被当成 checkpoint override 直接抛 ValueError 起不来。
- 机制：Qwen4 QSA 的 scale mapper 没像标准 FP8 attention 那样把共享 scale 复制到 K/V 两侧；ModelOpt 配置无条件把 `moe.activation` 拷进 override 字段，不区分在线重量化目标。
- 与他栈关系：你若在 vLLM 上跑 Qwen4 + FP8 KV（B300 路线常见配置），第一条会静默掉精度且无报错，排查时先查 checkpoint 是否带 legacy kv_scale；第二条只在用 `--quantization-config` 做在线重量化时触发。
- 动作：不升级不处理；B300/Qwen4 冒烟清单加一项 FP8 KV 精度对照（同 prompt 与 BF16 KV 比输出），等修复合并后再报。

## SGLang

### 新支持的模型

**6. MAGI-2 正式合入 SGLang Diffusion + 单卡 RTX PRO 6000 的 INT4/NVFP4 recipe**
- 链接/日期/状态：[PR #62561](https://github.com/sgl-project/sglang/pull/62561) 12-29 18:27 合并（运行时支持）；[PR #62758](https://github.com/sgl-project/sglang/pull/62758) 12-29 19:58 合并（TP 与 4-bit recipe）；[PR #62866](https://github.com/sgl-project/sglang/pull/62866) 12-29 20:41 合并（INT4/NVFP4 派生 checkpoint 与 RTX recipe 进命令选择器）。MAGI-2 本体发布已在今日 AI 技术简报（vLLM-Omni Day-0 角度）与 HF 日报报过，这里只报 SGLang 引擎支持角度。
- 关键数字：作者口径——4×B300 上 10 秒 720p，Fast profile 122.57s vs BF16 229.79s（1.87×）；4×H200 GPTQ INT4 16 步 160.71s、峰值 111.09 GiB/卡，单 H200 流式专家 1403.61s、65.37 GiB；单 RTX PRO 6000 有 resident-dense recipe、RTX 5090 为 0-resident 流式（5090 三档 16 步估算约 48/21/14 分钟，作者标注完整跑未验证）；进程 RSS 峰值 H200 286 GiB、5090 323 GiB。派生 checkpoint：`RadixArk/MAGI-2-INT4`（GPTQ INT4）、`mesmertech/MAGI-2-NVFP4`（预量化 NVFP4），非官方权重。
- 机制：day-0 接入 loader、Qwen encoder、DiT、音视频 codec 与现有 serving API，含多卡、layer offloading、Cache-DiT、低精度与稀疏注意力路径；recipe 层按硬件给 SP4/TP2×SP2/TP4+EP4 与 NVFP4 分档（cost/w4a4/w4a16），命令选择器做 SM90/SM10x/SM120 约束校验。
- 与他栈关系：这是与你昨天 MAGI-2 单 B300 问题最相关的一条——官方 BF16 仍是多卡量级，但 SGLang 现在给了单 PRO 6000 的 4-bit 路径和 B300 EP4 的 load-time NVFP4，不必再只看社区 ComfyUI 流式封装。代价仍在：主机 RAM 需求 286 GiB 量级、非商用许可、派生量化权重质量未与 BF16 对照。且在 main 未进 v1.0.1，cu134 镜像约束不变。
- 动作：等你决定做 MAGI-2 静态预检时，把 SGLang main + INT4/NVFP4 recipe 列为与 ComfyUI 封装并列的候选，先算 RAM/磁盘账，不直接开 GPU。

**7. ConvRot INT8 验证扩展到 Wan2.2 A14B 与 Wan-Animate-2**
- 链接/日期/状态：[PR #46048](https://github.com/sgl-project/sglang/pull/46048) 12-30 09:53 合并（文档+CI 用例，无行为变更）。
- 关键数字：作者在 GB200/H100 实测，同 seed 同布局对 BF16：Wan2.2 T2V/I2V 单卡 1.17×、峰值显存 87.5→60.6 GiB（T2V）/88.1→61.8 GiB（I2V），约省 27 GiB/卡；同 seed PSNR 21.4 dB（T2V）/28.1 dB（I2V），T2V 低于 BF16 换布局自身的 24.0–24.8 dB 波动带；Wan-Animate-2 约 1.07×、省约 15 GiB。
- 机制：`--quantization convrot_int8 --quantization-ignored-layers proj_out` 直接作用于官方 BF16 checkpoint，加载时量化 400/401 个 eligible linear（每专家 26.17→13.09 GiB），无校准数据、无需量化 checkpoint；此前 convrot_int8 的质量背书只列 MiniMax-H3、Qwen-Image、Qwen-Image-Edit，本 PR 把 Wan 系补进清单。
- 与他栈关系：convrot_int8 正是你的 H3 路线在用的量化方式，这条给的是同一机制在 Wan 上的速度/显存/质量账，可作 H3 侧预期的参照（省显存约三成、速度 +17% 量级、T2V 质量有可见代价）；Wan2.2 I2V 此前没有官方 ModelOpt 量化 transformer，这条是它唯一的免校准量化路。
- 动作：H3 侧不用改；若之后上 Wan2.2 I2V，优先试 convrot_int8 并同 seed 对 BF16 看质量再定。

### 新 commit 的功能更新

**8. B300 小 batch FP8 GEMV + SM120 DSA fused indexer（Blackwell kernel 两条）**
- 链接/日期/状态：[PR #61344](https://github.com/sgl-project/sglang/pull/61344) 12-29 17:40 合并；[PR #49098](https://github.com/sgl-project/sglang/pull/49098) 12-29 12:24 合并。
- 关键数字：#61344 作者在 8×B300（CUDA 13.4/PyTorch cu134）测 Qwen3-32B-FP8：吞吐 +4.31%/+4.11%（两组），kernel 级最高约 2.06×（作者实测，`auto` 仅对 SM103 开放，B200 未验证）；#49098 在 8×RTX PRO 6000、GLM-5.3-NVFP4 上 prefill 8K 17.4→13.0ms、32K 209.6→180.3ms，decode 约快 7–8%（作者实测）。
- 机制：小 M（1–16）decode 时 DeepGEMM 的 tile 粒度浪费带宽，新 JIT kernel 用原生 FP8 tensor core MMA + 256-bit 流式加载 + cluster split-K 直接做 block-FP8 GEMV，M>16 回落 DeepGEMM；SM120 indexer 把 FP8 MQA logits 与 top-k 合成一遍，不再写出再读回完整 logits 张量。
- 与他栈关系：两条正好对你的两张卡——B300 单用户小 batch 是 #61344 的目标场景，PRO 6000 跑 DSA 类模型（GLM/DeepSeek 系）吃 #49098。都在 main，cu134 门槛不变，等正式版随镜像升级获得。
- 动作：等正式版；升级后 B300 上对比 Qwen 类 FP8 模型单用户 tok/s，预期个位数百分比。

**9. 砍掉 SM10x 原生 CUTLASS MoE 与 CUDA 12 分支；确定性 MoE 扩展到量化格式**
- 链接/日期/状态：[PR #61563](https://github.com/sgl-project/sglang/pull/61563) 12-29 17:45 合并；[PR #60094](https://github.com/sgl-project/sglang/pull/60094) 12-30 09:57 合并。
- 关键数字：#61563 是删除型变更，无性能数字，行为变化明确：SM100/103/107 上显式 `--moe-runner-backend cutlass` 现在启动即报错，须用 `auto`；sgl-kernel 构建要求 CUDA 13。#60094 作者在单 SM100 测：确定性模式下 block-FP8 MoE 吞吐 +44.6%（对 Triton 确定性基线），NVFP4 确定性比非确定性 FlashInfer 慢 11.8%（prefill 口径）。
- 机制：原生 CUTLASS block-FP8 MoE runner 在 Blackwell 上被 FlashInfer TRT-LLM/MegaMoE 取代，重复 AOT kernel 与 CUDA 12 构建分支一并删除；batch-invariant MoE 从 BF16 扩展到 FP8/MXFP8/NVFP4/MXFP4 与 SiTU 等激活，确定性模式下 auto 选它。
- 与他栈关系：升级 main/下个正式版前检查你的启动脚本有没有写死 cutlass backend——写了会在 B300 上直接起不来；CUDA 12 分支删除与你 cu130/cu134 约束同向，不新增负担。确定性推理你目前不用，知道即可。
- 动作：现在就可查脚本（零成本）；其余等正式版。

**10. Qwen4 prefill kernel 预编译 + Diffusion HTTP 媒体准入改造（H3 相关）**
- 链接/日期/状态：[PR #62699](https://github.com/sgl-project/sglang/pull/62699) 12-29 13:41 合并；[PR #62430](https://github.com/sgl-project/sglang/pull/62430) 12-29 23:47 合并。
- 关键数字：#62699 作者在单 GB300、空 kernel cache 测 Qwen4-35B-A3B：首个 12,098 token 请求 6.81s→0.18s、16,584 token 6.99s→0.29s（消除服务期 JIT 编译停顿），负载下 tok/s +2.8%±4.7（不显著），≥0.6s 停顿 3 次→0 次。#62430 无性能数字，是接口行为变化。
- 机制：启动期把 index scorer 的 key-split 档位、paged prefill tile、按 batch 形状特化的 Triton kernel 提前编译，不再在首个真实请求上现编译。Diffusion 侧把结构化媒体字段从硬编码 allowlist 改为各模型 sampling params 声明式注册（`MiniMaxH3SamplingParams` 已迁移），HTTP 客户端可传 https URL/data URI/文件上传并自动本地化；未声明字段从静默忽略改严格校验报错。
- 与他栈关系：Qwen4 预编译直接治 Modal 冷启动后首请求卡顿（你的 Qwen4 部署是单用户、kernel cache 易冷）；H3 那条意味着之后经 HTTP 传参考图/音频不用共享文件系统，但也意味着你现有请求里若有多余字段，升级后会从 200 变报错。
- 动作：等正式版；升级前核对 H3 请求字段与新校验的兼容，冷启动首请求延迟可作升级验收项。

### 新提出的 issues

**11. SGLang 还不支持 Qwen4-35B-A3B-FP4-Local 的 packed NVFP4 PLE embedding**
- 链接/日期/状态：[issue #62712](https://github.com/sgl-project/sglang/issues/62712) 12-29 12:34 新开，0 评论，open。
- 关键数字：checkpoint 结构为 MXFP8 dense/shared + W4A16_NVFP4 routed experts + packed NVFP4 PLE `ngram_embedding`（U8 打包、逻辑维 128）；报告者在 B200 + `lmsysorg/sglang:v1.0.1`（cu134）上加载即崩，而非 packed 版 `nvidia/Qwen4-35B-A3B-NVFP4` 可正常服务（报告者实测）。
- 机制：SGLang 的 `qwen4_exp.py` 只分配非 packed embedding 表 + 单标量 scale，loader 不处理 NVFP4 packed 权重与 per-block scale；vLLM 已在 #56273 支持该格式。
- 与他栈关系：你选 Qwen4 量化 checkpoint 时避开 FP4-Local 这一版走 SGLang（vLLM 可以）；这也是两引擎在同一模型上的支持差，选型时按 checkpoint 逐个核，别假设 NVFP4 版都等价。
- 动作：现在就可执行——SGLang 路线继续用非 packed 的 NVFP4 版，等 issue 关闭再考虑 FP4-Local。

**12. 视觉注意力后端静默丢弃 window_size 与 sinks（Blackwell 上小字读错）**
- 链接/日期/状态：[issue #62988](https://github.com/sgl-project/sglang/issues/62988) 12-30 02:15 新开，0 评论，open。
- 关键数字：报告者在 RTX 5060 Ti（sm120）跑 MiMo-V2.6-Flash：28 个视觉 block 中 24 个滑窗 block 实际按全局注意力跑，1000×1364 截图小字 5 题错 4；转发 window/sink 后 5/5 正确（报告者实测，含与 checkpoint 参考实现的激活对照 relL2 0.80→0.082）。
- 机制：`VisionFlash4Attention` 等视觉后端用 `**kwargs` 吞掉 `window_size` 与 `s_aux` 不转发给 flash_attn，纯文本不受影响、均匀色图也测不出来，所以一直没被发现。
- 与他栈关系：你的 PRO 6000 是 sm120 同族，若在 SGLang 上跑带滑窗视觉塔的多模态模型（OCR/截图理解类），小字错误可能不是模型问题而是这个 bug；H3/Qwen-Image 生成侧不涉及视觉理解塔，不受影响。
- 动作：不处理；将来上视觉理解模型时把「小字截图题」列入冒烟，并关注修复 PR。

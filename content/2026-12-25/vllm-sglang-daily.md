# vLLM / SGLang 每日追踪 · 2026-12-25

扫描范围：2026-12-24 10:04 – 12-25 10:04（北京时间）。vLLM 合并 PR 84 个、新 issue 64 个，入选 7 条；SGLang 合并 PR 102 个、新 issue 34 个，入选 8 条。两仓均无新 release（vLLM 最新 v0.35.0，12-08；SGLang 最新 v1.0.1，12-22）。以下数字均为 PR 作者自测口径，非官方独立复测，已注明硬件。

## vLLM

### 新支持的模型

**1. HY4.1 Flash 模型支持 + recipe（腾讯混元）**
- 链接/状态：[#77374](https://github.com/vllm-project/vllm/pull/77374) 模型支持、[#77372](https://github.com/vllm-project/vllm/pull/77372) recipe，均 12-24 下午已合并；配套 [#77419](https://github.com/vllm-project/vllm/pull/77419) 给 HY4 开 EPLB（专家并行负载均衡）、[#77117](https://github.com/vllm-project/vllm/pull/77117) 给 HY4 DFly 投机解码开 adaptive verification。
- 数字：PR 正文未给吞吐/显存数字（模型支持 PR 本身无 benchmark 表）。
- 机制：新增模型架构注册 + recipe 配置；EPLB 与 DFly 自适应验证是 MoE 部署侧的两个开关。
- 与你栈关系：纯文本 MoE，不碰 H3/Qwen-Image；但 SGLang 同日也上了 Hy4.1-flash cookbook（见下），两引擎 Day-0 同步，说明这是厂商推动的发布。
- 动作：忽略，除非你要部署混元文本模型；届时两边都有现成 recipe 可比。

**2. GLM-5.4 recipe：Blackwell 新增 NVFP4 变体，Hopper 默认改 FP8**
- 链接/状态：[#77499](https://github.com/vllm-project/vllm/pull/77499)，12-25 00:26 已合并；`vllm/vllm-openai:glm54` 镜像 12-24 已同 tag 重发。
- 数字：NVFP4 变体 `Inferact/GLM-5.4-NVFP4` 仅限 sm100/sm103，显存下限 529GB（441GB×1.2）；第 3–77 层 routed experts 为 GPTQ 校准 NVFP4，其余权重沿用 MXFP8 checkpoint；Hopper 侧 FP8 checkpoint 冷启动加载 757GB，recipe 把引擎就绪超时从默认 600s 提到 1800s。Blackwell 默认仍是 MXFP8，NVFP4 是 opt-in。
- 机制：只改 `recipes/models/zai-org/GLM-5.4.yaml`，复用已有 Blackwell flags（NVFP4 KV + FLASHINFER_MLA_SPARSE）；前置是镜像内含 #77220，让 GLM Loop 能加载 128×128 block-FP8 权重。
- 与你栈关系：529GB 下限意味着单张 PRO 6000/B300 都装不下，要多卡；对你主要是信号——vLLM 的 NVFP4 路径在 Blackwell 上继续补齐，但仍走专用镜像 tag，不是 cu130 通用 pip 集能直接用的东西。
- 动作：忽略；真要跑 GLM-5.4 先确认 Modal 多卡成本，且旧 pull 必须重新 `docker pull`（同 tag 重发）。

**3. Qwen-Audio-3.1-Jev 音频决策模型**
- 链接/状态：[#77316](https://github.com/vllm-project/vllm/pull/77316)，12-24 20:41 已合并。
- 数字：作者在 H100 80GB、torch 2.14.0+cu130 上测，140 请求/823 秒音频；choice 任务最高 61/65=93.8%（作者口径）。
- 机制：Qwen3.5-MoE（及 dense Tiny 版）骨干 + choice/noul/score 三个线性头读 `<decide>` token 隐藏态，挂到已有结构化决策 API `/v1/systemone`，替代原 checkpoint 的 trust_remote_code。
- 与你栈关系：音频理解，与图像/视频生成线无关；cu130 可跑这点与你的约束一致。
- 动作：忽略。

### 新 commit 的功能更新

**4. MiniMax-M3 视觉塔分块前向，压峰值激活显存**
- 链接/状态：[#77106](https://github.com/vllm-project/vllm/pull/77106)，12-24 17:12 已合并。
- 数字：启动 profiling 会把 10 个视频、230,400 个未合并 patch 一次喂进视觉塔；新增回归测试要求分块后瞬时峰值显存 < 不分块的 50%（作者测试门槛）。
- 机制：eager 模式下把视觉塔 forward 切块执行，界定峰值激活，而不是改模型数学。
- 与你栈关系：这是 MiniMax-M3（多模态理解），不是你的 H3 生成线；但同类问题（启动 profiling 撑爆显存）在 vLLM-Omni 部署大视觉模型时值得留意。
- 动作：等正式版带入即可，无需单独 cherry-pick。

**5. Kimi K3：修 FP8 indexer 竞态 + KDA scan 提速**
- 链接/状态：[#77413](https://github.com/vllm-project/vllm/pull/77413)，12-24 17:59 已合并。
- 数字：KDA kernel 在 48 请求起快 8–18%，输出 bit-identical；端到端未测（作者明说）。竞态的后果是 logits 差一个 2 的幂次。
- 机制：FP8 indexer epilogue 读 scale 前加 `fence.proxy.async.shared`，保证不读到下一 tile 的 scale；KDA 加 `sync_warp()` 让 ptxas 证明 warp 收敛，去掉慢约 3 倍的 fallback 路径。
- 与你栈关系：Kimi 专用 kernel，不影响 H3/Qwen-Image；价值在提醒——这类 async proxy 竞态是 Blackwell 时代 kernel 的常见坑。
- 动作：忽略。

### 新提出的 issues

**6. 多模态图片缓存 P0/P1 漂移：并发同图请求批量 HTTP 500**
- 链接/状态：[#77552](https://github.com/vllm-project/vllm/issues/77552) 等一组（#77552–#77558、#77560），12-24 晚新开，open，单条 0–2 评论但成簇出现。
- 数字：复现脚本里流式+非流式同图并发 39/40 对失败，8 图 batch 后跟单图请求 40/40 失败；两边都流式或都不流式则不失败（报告者实测，torch 2.14.0+cu130）。
- 机制：API server 与 engine 两侧 processor cache 顺序/内容漂移，后到请求引用了引擎侧已被逐出的图片条目。
- 与你栈关系：你若用 vLLM-Omni 对外服务图像编辑、且客户端会并发重发同一参考图，这正是会踩的形态；单请求串行用则不受影响。
- 动作：暂避并发同图 + 混流式/非流式的调用方式；等修复 PR，别急着升 main。

**7. prefill 调度锁死导致吞吐塌 3.45 倍（vLLM-Omni 相关）**
- 链接/状态：[#77436](https://github.com/vllm-project/vllm/issues/77436)，12-24 15:52 新开，open，2 评论。
- 数字：Qwen3-Omni-30B-A3B 多模态生产负载，`prefill_capacity_bound` 在 max_num_seqs 处锁死 True 后，生成吞吐 2,434 vs 修复后 8,400 tok/s（3.45×），TTFT 14.9s vs 0.73s（报告者 Ascend A3 双卡实测，称 main 代码仍有此问题）。
- 机制：锁死后 `--prefill-schedule-interval` 永久失效，每步都是混合 prefill+decode，打破 FULL_DECODE_ONLY CUDA graph 并反复跑视觉/音频 encoder。
- 与你栈关系：硬件是 Ascend、走 vllm-ascend/vllm-omni，但调度器代码在 vLLM 主仓；你 Modal 上若给 Omni 开 chunked prefill + prefill-schedule-interval，值得核对是否中招。
- 动作：先查自己是否用了 `--prefill-schedule-interval`；用了就盯这个 issue 的修复，没用可忽略。

## SGLang

### 新支持的模型

**1. Hy4.1-flash Cookbook（Day-0，含 B300 实测）**
- 链接/状态：[#61122](https://github.com/sgl-project/sglang/pull/61122) 12-24 12:18 已合并，[#61145](https://github.com/sgl-project/sglang/pull/61145) 同日跟进 DFly2.1 与 benchmark 刷新，[#61171](https://github.com/sgl-project/sglang/pull/61171) 切 Low-Latency/High-Throughput(128) recipe。
- 数字：4×B300、并发 64、输入 2048/输出 1024，NVFP4 Balanced 达 6,011.62 输出 tok/s（两次均值，作者口径）；4×GB300 为 5,921.04 tok/s。用专用镜像 `lmsysorg/sglang:hy4.1-flash`。
- 机制：cookbook + CLI preset + 已验证配置，含 H200 上 W4A8 INT4 的 `--ep-size 2` 对齐说明。
- 与你栈关系：文本模型，与生成线无关；但 B300 NVFP4 的实测数字可作你评估 Blackwell NVFP4 吞吐的参照。
- 动作：忽略部署，数字留作参照。

**2. FP8 视觉编码器量化推广到各 VLM 家族**
- 链接/状态：[#61143](https://github.com/sgl-project/sglang/pull/61143)，12-25 07:45 已合并。
- 数字：Qwen3.6 ViT 1080p 单图延迟 57.90→50.67ms（-12.5%，作者口径）；静态权重每 rank 省 410MiB，换 +42,188 KV token；并发 64 时 req/s +5.5%、TTFT p50 -10.6%；精度 120 题从 112→111，与 vLLM 0.35.0 在线 FP8 ViT 基本持平。
- 机制：此前多个 VLM 把 `vision_quant_config=None` 写死，在线 `--quantization fp8` 只量化语言模型、视觉塔留 BF16；本 PR 把 Fp8Config 正确转发到视觉编码器，并避开预量化 FP8 checkpoint 的双重量化路径。
- 与你栈关系：你若在 SGLang 上跑 Qwen 系 VLM 做图像理解/编辑前处理，这是白捡的延迟与 KV 空间；纯扩散生成（H3/Qwen-Image）不走这条 ViT 路径。
- 动作：下次升 SGLang 镜像时顺带验证；注意它在 v1.0.1 之后合并，要等下一版或用 main 镜像，别指望现有 cu134 镜像已有。

### 新 commit 的功能更新

**3. Qwen-Image 掩码 varlen attention 改走 cuDNN/FlashInfer：端到端快约 3 倍【本期最重要】**
- 链接/状态：[#61080](https://github.com/sgl-project/sglang/pull/61080)，12-24 15:31 已合并。
- 数字：1×B200（SM100）、Qwen/Qwen-Image 1328×1328、50 步：端到端 35.13s→11.78s（-66.5%，2.98×）；1024×1024、20 步：6.13s→2.75s（2.23×）。作者 fresh-server ABBA 配对实测，PSNR 还比旧路径高 2.4–2.7dB。零新开关。
- 机制：`USPAttention` 带 mask 的 varlen 快路径此前回落到 PyTorch 稠密 mask SDPA（sm80 的 cutlassF kernel）；现在经 fused pack/scatter 路由到 cuDNN SDPA 与 FlashInfer CuTe-DSL 的 ragged varlen。
- 与你栈关系：直接命中你的 Qwen-Image 线——但注意测的是 Qwen-Image（非 2.1）+ B200；PRO 6000（sm120）与 Qwen-Image-2.1 是否同走这条 masked varlen 路径，PR 未测。旧路径慢成这样说明此前 SGLang 跑 Qwen-Image 一直在吃 mask 回落的亏。
- 动作：值得在下次镜像升级时优先 A/B：同一 prompt/步数比端到端秒数；门槛是确认你的模型变体确实触发 attn_mask_meta 路径。未进 v1.0.1，等下一版或 main 镜像。

**4. MiniMax H3：BF16 fc1+SwiGLU 融合（SM10x CuTe-DSL epilogue）**
- 链接/状态：[#60904](https://github.com/sgl-project/sglang/pull/60904)，12-24 10:45 已合并。
- 数字：H3 FL2VA 1344×768、124 帧、49 步、BF16，1×B200 端到端 134.42s→133.15s（-0.96%），峰值显存 109.0→106.5GiB（-2.51GiB）；2×B200 Ulysses -0.82% 但显存 +1.8GiB。作者实测，6/6 更快；融合后误差 rms 反而降 2.1×（省掉 fc1 输出先舍入 BF16）。
- 机制：把 fc1 GEMM 与独立 SwiGLU kernel 融成一个 2-CTA CuTe-DSL epilogue，不再把 [M,28672] 中间结果（2.16GiB/层）写回 HBM；注册为 lossless quality fusion handler。
- 与你栈关系：直击 H3 BF16 base 路径，省 2.5GiB 峰值对单卡装 H3 有实际意义；但 kernel 标的是 SM10x（B200/B300），你的 PRO 6000 是 sm120，是否覆盖 PR 未明说；Pika Flex 的 6 步 INT8 路径不走 BF16 fc1，这条不帮 Pika。
- 动作：B300 上跑 BF16 H3 时可试；PRO 6000 先确认 sm120 是否命中该 handler 再谈收益。等下一版镜像。

**5. 扩散 VAE/layout 三连优化（KL VAE 融合 + QKV 拷贝 + 分块混合）**
- 链接/状态：[#61083](https://github.com/sgl-project/sglang/pull/61083)、[#61082](https://github.com/sgl-project/sglang/pull/61082)、[#61081](https://github.com/sgl-project/sglang/pull/61081)，均 12-24 下午已合并。
- 数字：#61083 在作者实测的 RTX PRO 6000 上，FLUX.2-klein-4B / Z-Image-Turbo 的 VAE decode 快 6.9–8.7% 且 bit-exact，端到端约 -0.6~0.7%；#61082 把 strided QKV contiguous 拷贝从 1.4–2.5TB/s 提到 6.0–8.1TB/s（约 3.3×），端到端 -0.7~1.1%，byte-identical；#61081 把 2048² 分块 VAE 混合从 75.98ms 压到 0.84ms（90×），端到端 -2.39%。
- 机制：分别是 conv bias 融进 GroupNorm+SiLU epilogue 消 HBM 往返、用已有 Triton head-group copy 替代 PyTorch generic copy、把 Python 逐行 blend 循环向量化。
- 与你栈关系：#61083 是少见的直接在 PRO 6000 上测的扩散优化，覆盖 FLUX/Z-Image 系 KL VAE；H3 的 VAE 不是 KL 结构，未必受益。Qwen-Image 的 VAE 也不在这批名单里。
- 动作：随下次镜像升级自动获得，无需单独动作；评估 SGLang 扩散速度时记得这批只值个位数百分比，别和 #61080 的 3 倍混谈。

**6. 更正：昨日报的三个扩散微优化已被 revert**
- 链接/状态：[#61057](https://github.com/sgl-project/sglang/pull/61057)，12-24 10:12 已合并，revert #60903、#60906、#60907。
- 数字：revert 理由写明三者端到端收益 ≤0.5%，不值代码复杂度。
- 机制：整 PR 回滚（Ulysses IPC copy streams、UMT5 融合、audio VAE 重采样等）。
- 与你栈关系：昨日本简报提到的 #60907 在此列——即那条收益已不存在；其余昨日条目（#60905、#60900、#60899）未被 revert。
- 动作：无需动作；以后引用昨日数字时剔除 #60907。

**7. FA4 SM100 修复：四个扩散模型一致性检查由 FAIL 转 PASS（含 H3 图像编辑）**
- 链接/状态：[#61276](https://github.com/sgl-project/sglang/pull/61276)，12-24 21:31 已合并。
- 数字：1×B200 上 minimax_h3_image_edit 从 clip=0.9934/psnr=27.55 恢复到 clip=1.0000/psnr=inf（与参考逐帧一致）；wan22 NVFP4 从 psnr=10.47 恢复到 inf。作者 CI 复测口径。
- 机制：#58529 同步 vendored FlashAttention-4 后，masked softmax 块丢了硬件 exp2 路径；本 PR 在 SM100 上恢复。
- 与你栈关系：若你在 B300/B200 上用 SGLang 跑 H3 图像编辑且镜像含 #58529 之后、#61276 之前的 FA4，输出是悄悄变差的（不报错）；PRO 6000 sm120 不在这条 SM100 路径上。
- 动作：B300 镜像确认包含 #61276 再跑 H3 编辑；无法确认版本时先做一帧与 ComfyUI 参考图比对。

**8. Blackwell 块 FP8：RMSNorm+UE8M0 量化融合（SM100/SM103）**
- 链接/状态：[#60985](https://github.com/sgl-project/sglang/pull/60985)，12-24 23:01 已合并。
- 数字：PR 摘要未给出端到端百分比（本期未核到可引用的吞吐数字，不编）。
- 机制：dense block-FP8 模型每层原本 3 次独立量化 kernel + 3 次 BF16 HBM 往返；新 PDL CUDA JIT kernel 把 (残差加+)RMSNorm+1×128 UE8M0 FP8 group quant 融成一个，并把 SwiGLU FP8 融合扩到 prefill 与 TP>1。
- 与你栈关系：面向 DeepGEMM 块 FP8 的文本/VLM 模型，B300 受益、PRO 6000 sm120 不在标称范围内；扩散线不用。
- 动作：忽略，等有实测数字或正式版 release note 再看。

### 新提出的 issues

**9. B300 上 SGLang LoRA 精度报告：12 个 adapter 里 1 个明显差于 vLLM**
- 链接/状态：[#61317](https://github.com/sgl-project/sglang/issues/61317)，12-25 02:04 新开，open，1 评论。
- 数字：单卡 B300、Qwen3-8B + 合成 rank-16 BF16 LoRA，SGLang 1.0.1 vs vLLM 0.35.0 对 float64 参考的 logprob 偏差：最差 adapter 约 1.25×，全部 12 个平均约 1.23×（报告者自测，且自标 UNVERIFIED、含 post-hoc 切片）。
- 机制：未定位，属精度差异报告而非崩溃；无 LoRA 时两边接近。
- 与你栈关系：你若在 B300 上用 SGLang 挂 LoRA（文本侧），这提示先做一轮与参考实现的 logprob 对照；扩散 LoRA（Pika）是另一条路径，不受此报告直接影响。
- 动作：观望维护者回复；真要用 LoRA 服务先自测，别只看吞吐。

**10. GDN fused decode 断言崩溃（Qwen3.5 混合模型，v1.0.0/v1.0.1 均在）**
- 链接/状态：[#61178](https://github.com/sgl-project/sglang/issues/61178)，12-24 15:02 新开，open，3 评论。
- 数字：RTX 6000D 单卡、Qwen3.5 hybrid embedding 服务，fresh process 首次走该分支时偶发 `conv_state_indices.shape == (batch,)` 断言；报告者称 v1.0.1 同文件断言仍在、无最小复现。
- 机制：Gated DeltaNet 融合 decode 的 conv state 索引形状与 batch 不一致，疑似冷启动状态问题。
- 与你栈关系：Qwen3.5 系混合架构若进你的栈（理解/embedding 侧）会碰；Qwen-Image 扩散不走 GDN。
- 动作：暂不在生产用 SGLang 跑 Qwen3.5 hybrid 的 fused decode，或预热后监控首请求；等修复。

---

一句话总览：今天真正与你相关的是 SGLang #61080——Qwen-Image 在 B200 上因 mask 回落一直慢约 3 倍、现已修复合并；H3 侧有 BF16 融合省 2.5GiB 峰值（#60904）和 FA4 SM100 精度修复（#61276），但都在 v1.0.1 之后，要等下一版镜像或用 main 构建，PRO 6000（sm120）覆盖情况两条都未明说。vLLM 侧以 HY4.1/GLM-5.4 recipe 与多模态缓存并发 bug 为主，对你的生成线无直接增益。cu130/cu134 约束本日无变化信号。

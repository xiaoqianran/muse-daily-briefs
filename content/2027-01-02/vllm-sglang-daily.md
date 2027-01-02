# vLLM / SGLang / Basalt 每日追踪 · 2027-01-02

扫描范围：窗口 2027-01-01 10:04 至 2027-01-02 10:04（北京时间），GitHub Search API 核对合并 PR 与新 issue、Releases API 核对版本。vLLM 合并 PR 21 个、新 issue 33 个；SGLang 合并 PR 92 个（其中 diffusion 标题 27 个，归同日 08:03「ComfyUI 与生成引擎每日追踪」，本期不重复）、新 issue 29 个；Basalt 合并 PR 217 个（社区 benchmark 行 73 个、文件拆分重构 34 个，均已滤掉）、新 issue 23 个。三仓窗口内均无新 release：vLLM 最新 v0.36.0（2026-12-25）、SGLang 最新 v1.0.1（2026-12-22）、Basalt 最新 v0.12.0（2026-12-28）。Basalt 本期首次纳入，先给基线账；下面所有「已合并」都是进 main，未进正式版的都标明。

## vLLM

新支持的模型：窗口内 21 个合并 PR 里没有新模型架构、没有新 recipe，只有依赖、KV offload、投机解码钩子和修 bug。元旦假期，vLLM 明显慢下来了。

**1. 投机解码可以草拟「树」了，核心钩子合入（插件自带 kernel）**
- 链接/状态：[PR #71940](https://github.com/vllm-project/vllm/pull/71940)，1 月 2 日 07:29 北京时间合并进 main，未进正式版（v0.36.0 之后）。
- 关键数字：作者用示例插件在 GB200 上测（单次运行，作者口径）：树深 6、top-k 4（K=15）对链式 K=5，吞吐 +5.5%~+21.8%（并发与模型不同），每步接受草稿 3.76 个；树采样器每步最多加约 0.12 ms GPU 时间。
- 机制：只加核心钩子，不带树 attention 后端/kernel。核心按树深放 verify 行、把父节点表传给 attention 后端、用 TreeRejectionSampler 沿路径验证；模型或插件自己实现树 attention。带惩罚、结构化输出、thinking budget 的请求自动退回链式验证。
- 与你栈的关系：你的 Qwen4 双档现在靠 MTP 链式草拟；树草拟要等有人给 Qwen4 写插件/后端，PRO 6000/B300 上现在用不上，CUDA 版本约束不变。
- 动作：忽略，等 Qwen4 树草拟插件或官方后端出现再看；门槛是有人在 sm120/sm103 上给出同条件数字。

**2. FlashInfer 升到 0.7.8.post1，cu130 包已验证**
- 链接/状态：[PR #78717](https://github.com/vllm-project/vllm/pull/78717)，1 月 2 日 01:58 北京时间合并进 main，未进正式版。
- 关键数字：flashinfer-python 0.7.7 → 0.7.8.post1，nvidia-cudnn-frontend ≥1.34.0；作者在 B200（SM100）上用 cu130 的 jit-cache 包验证通过（NVFP4 per-token 量化 12/12 形状、相关测试 74 passed）。
- 机制：依赖升级，含上游对 NVFP4 量化器在 quack DSL 下的修复；顺带删掉 Zaya 的旧补丁、适配 Nemotron Shortcut 的新参数。
- 与你栈的关系：好消息是 cu130 仍是完整 pip 集，你的 cu130 约束没被打破；B300（sm103）没被作者测，只测了 B200（sm100）。
- 动作：等下一个 vLLM 正式版带上它再跟镜像一起升；不要单独在现有部署里 pip 升 FlashInfer，版本要和 vLLM 锁步。

**3. KV offload 两件：静默损坏修复 + 调度线程减负**
- 链接/状态：[PR #78797](https://github.com/vllm-project/vllm/pull/78797)（1 月 1 日 14:25 合并）、[PR #78508](https://github.com/vllm-project/vllm/pull/78508)（1 月 1 日 13:20 合并），均进 main 未进正式版。
- 关键数字：#78797 作者在双 A100 上复现静默 KV 损坏（1024 token CPU 缓存命中后，同一 prompt 首个贪心 token 从 424 变 309，无报错）；#78508 作者 CPU 回放测（macOS，作者口径）：decode 空闲时调度元数据构建 6.62→4.66 ms（−29.6%），prefill 空闲 31.35→18.51 ms（−41.0%）。
- 机制：#78797 给 MultiConnector 下未完成的 store 加栅栏，防止旧 store 把新请求的数据写进旧缓存键；#78508 跳过空闲时无意义的写候选跟踪和抢占扫描。
- 与你栈的关系：你现在单卡单请求为主，没开 KV offload/NIXL 多连接器，这两个都用不上；以后上 CPU KV 缓存或 PD 分离时，#78797 是必须带上的修复。
- 动作：忽略；门槛是你启用 KV offload 时确认所用版本已含 #78797。

**4. 新 issue 三个值得记：SM100/SM103 FP4 内核 int32 溢出、GLM-5.4 在 B300 上静默降质、NVFP4 KV 两处坑**
- 链接/状态：[issue #79569](https://github.com/vllm-project/vllm/issues/79569)（1 月 1 日 22:26 开，open，0 评论）；[issue #79492](https://github.com/vllm-project/vllm/issues/79492)（1 月 1 日 12:45 开，open）；[issue #79490](https://github.com/vllm-project/vllm/issues/79490) 与 [issue #79597](https://github.com/vllm-project/vllm/issues/79597)（均 open）。
- 关键数字：#79569 说 SM100/SM103 的 FP4 量化 kernel 里 `row * stride` 先用 int32 算再扩宽，默认参数下（每专家上限 163840、topk=8）m_topk 可达 1,310,720，而 k=8192 时 1,048,576 就溢出——默认设置可达。#79492 报告者在 4×B300 上测 GLM-5.4-FP8（128×128 block-FP8）开专家并行走 DeepGEMM MegaMoE，GSM8K 只有 0.690 且无报错，原因是 128×128 检查点被误认成 1x32 格式、scale 被错读。#79490 是 B300 上 `--kv-cache-dtype nvfp4` 加 decode context parallel 启动即崩；#79597 是 NixlConnector host buffer 静默写坏 NVFP4 KV 页。
- 机制：三件都是「格式/索引假设错了但不报错或晚报错」：索引溢出、量化格式误判、KV 页布局 permute 对不上。
- 与你栈的关系：直接关系 B300 档：大批量 FP4 MoE、GLM 系 FP8、NVFP4 KV 现在都有已知坑；PRO 6000（sm120）不在 #79569 范围内。另有一条决策线相关的：[issue #79544](https://github.com/vllm-project/vllm/issues/79544)（1 月 1 日 18:06 开，open）指出 `/v1/decisions` 的 label_softmax 在 logprobs 全为 -inf 时返回 [nan, nan]，严格 JSON 序列化会挂——你以后真接决策接口时要防。
- 动作：B300 上跑 FP4/GLM/NVFP4 KV 前先查这三个 issue 是否已关；现在不用改部署。

## SGLang

**1. 新模型支持：Ling-3.3-flash MXFP4（Bailing V3 CSA）默认命令能跑了，H200 上输出吞吐 +18%~+33%**
- 链接/状态：[PR #63559](https://github.com/sgl-project/sglang/pull/63559)（1 月 1 日 12:47 合并）、[PR #63690](https://github.com/sgl-project/sglang/pull/63690) cookbook 数字更新（1 月 1 日 10:13 合并），均进 main，未进正式版（v1.0.1 之后）。
- 关键数字：官方 cookbook 口径，4×H200 TP4：换 Humming W4A8 后 16 个对照点输出吞吐全涨，1K 输入 8 并发 476→624 tok/s（+31.0%），32K 输入 1 并发 70.3→82.9 tok/s（+18.1%）；代价是部分点 TTFT 中位数上升。模型本身在同日 HF 日报角度不重复，这里只报引擎支持。
- 机制：修了四处：CSA 配置短路跳过 MXFP4 runner 自动选择、SM10x 上 post-SiLU clamp 没有正确 kernel 路径（改走 CUTLASS MXFP4 W4A8）、TP4/TP8 中间维不对齐 128、Hopper 默认选错精度。
- 与你栈的关系：Ling-3.3-flash 是 Qwen4 之外的候选文本模型；这次 SM10x（major 10/12）clamp 路径也覆盖 PRO 6000（sm120）和 B300（sm103），但数字只在 H200 上测过，你的卡上未验证。cu134 只有镜像的约束不变。
- 动作：等正式版；若你想试 Ling-3.3-flash，先静态预检权重包大小与 PRO 6000 显存，再谈 GPU。

**2. Qwen4 在 SM120 上：小批量 kernel 放宽到 16 行，多请求 decode 步时 −6%~−11%**
- 链接/状态：[PR #62891](https://github.com/sgl-project/sglang/pull/62891)，1 月 1 日 15:53 合并进 main，未进正式版。
- 关键数字：作者在单张 RTX 5090、Qwen4-35B-A3B-NVFP4、cookbook 参数下测（作者口径）：4 请求无草拟 decode 步 7.20→6.41 ms（−11%），8 请求 −10%，2 请求带 MTP −9%，4 请求带 MTP −6%；单请求无草拟不变（5.24 ms）。主要收益来自每步跑 81 次的层边界 kernel，8 行时 15.4→6.5 µs。
- 机制：不改 kernel，只改分发：BF16 dense、超连接混合、层边界这三个 SM120 小批量 kernel 本来能吃 1~16 行，但之前只按单请求行数分发；现在多请求合计 ≤16 行也走它们。输入宽 4096 的 dense 保持旧路（那里小批量 kernel 反而慢 2%~8%）。
- 与你栈的关系：直接对着你的 022 SGLang Qwen4 档（PRO 6000 同为 sm120）：单人单请求没收益，你开 2~4 并发或 MTP 时才有；B300（sm103）不适用。
- 动作：等正式版顺带升，不值得为它单独自编译；升级后用 2~4 并发复测 decode 步时确认。

**3. Qwen4 专家预取预测变准：拷贝利用率 43%→63%，单请求 decode +3.0%**
- 链接/状态：[PR #59402](https://github.com/sgl-project/sglang/pull/59402)，1 月 1 日 15:54 合并进 main，未进正式版。
- 关键数字：作者在 RTX 5080 上测（作者口径）：单请求无投机解码时预拷贝的专家被真正用上的比例 43%→63%，decode 吞吐 +3.0%；GSM8K 前 200 题 194/200→195/200，无质量回退迹象。
- 机制：paged-experts 预取原来拿当前层 MoE 输入跑下一层 router 预测专家，但 Qwen4 每层读的是不同的超连接混合，预测偏了；现在用下一层自己的 FFN 混合去预测。多行批量（NEXTN 验证）时关掉预取，因为只按第 0 行预测不划算。
- 与你栈的关系：这是给显存装不下全部专家、要分页换入换出的场景的；你的 PRO 6000 96GB 跑 Qwen4 NVFP4 专家全驻留，基本用不上。16GB 配方默认开 NEXTN，也吃不到这个单行收益。
- 动作：忽略；只有你以后在小显存卡上跑 Qwen4 分页专家时才相关。

**4. SM120 默认后端再补两块：gpt-oss 默认 FA4、Muse Glimmer 1.5 默认 FA4+CUTLASS FP4+Humming**
- 链接/状态：[PR #54203](https://github.com/sgl-project/sglang/pull/54203)（1 月 1 日 20:46 合并）、[PR #61997](https://github.com/sgl-project/sglang/pull/61997)（1 月 2 日 04:20 合并），均进 main，未进正式版。
- 关键数字：gpt-oss 作者在 RTX 5090 单请求测（作者口径）：FA4 对 Triton，8K 输入 TTFT −7.3%、32K 输入 TTFT −15.6%、TPOT −20.4%；GSM8K 两边 93.8%~94.3% 同档。Glimmer 这条 PR 没给端到端速度数字，只做默认选择与打包。
- 机制：gpt-oss 在 SM120 且 KV 为 BF16、无树草拟时自动选 FA4（FP8 KV 时 FA4 在 SM120 起不来，仍走 Triton）；Glimmer 在 SM120 自动选 FA4 注意力、CUTLASS W4A4、Humming W4A16，并严格区分 sm120 与 sm121（DGX Spark 不受影响）。
- 与你栈的关系：PRO 6000 是 sm120，这两个模型以后在你卡上默认就是快路，不用手调后端；B300（sm103）不在范围内。Glimmer 是你看过的候选模型，这条降低了它的试用门槛。
- 动作：等正式版；试 Glimmer 时确认版本已含 #61997，否则要手动指定后端。

**5. 投机解码三件小事：草稿不再继承目标量化、图缓冲回收、Qwen3.5 FP8 门控融合**
- 链接/状态：[PR #28196](https://github.com/sgl-project/sglang/pull/28196)（1 月 2 日 09:13 合并）、[PR #63432](https://github.com/sgl-project/sglang/pull/63432)（1 月 1 日 14:07 合并）、[PR #52047](https://github.com/sgl-project/sglang/pull/52047)（1 月 2 日 10:01 合并），均进 main，未进正式版。
- 关键数字：#63432 回收确定性模式下投机解码 CUDA 图里没人用的缓冲：target_verify 一处白占 4.00 GiB、draft 每步白占 1.00 GiB 等，合计数 GiB。#52047 作者 B200 微基准（作者口径）：Qwen3.5 blockwise FP8 的 GDN 门控融合 FP8 量化快 1.20~1.96 倍、注意力门控快 1.21~1.80 倍，GSM8K 96.8%~97.0% 两边同档。
- 机制：#28196 修「未量化 EAGLE3/MTP 草稿被强行套上目标模型量化」导致起不来；#63432 给 Triton 后端共享图缓冲并按显存余量限默认并发；#52047 把门控激活在寄存器里直接量化成 FP8，省一次 BF16 落显存再读回。
- 与你栈的关系：#28196 和你 MTP 草稿配置直接相关（草稿包未量化时以前会踩坑）；#52047 关系 Qwen3.5-35B-A3B 那条已验证的决策备选路线，在 B200 上测的，PRO 6000 未测。
- 动作：等正式版一并带上；现在不用改启动参数。

**6. 新 issue 四个：DeepSeek-V4.1 静默答错（v1.0.1 已中招）、MoE int32 溢出（B300 实测）、工具调用 500、Qwen4 NVFP4 分片重载失败**
- 链接/状态：[issue #63823](https://github.com/sgl-project/sglang/issues/63823)（1 月 1 日 17:51 开，open，0 评论）；[issue #63903](https://github.com/sgl-project/sglang/issues/63903)（1 月 1 日 22:24 开，open）；[issue #63927](https://github.com/sgl-project/sglang/issues/63927)（1 月 2 日 00:10 开，open，3 评论）；[issue #63960](https://github.com/sgl-project/sglang/issues/63960)（1 月 2 日 02:02 开，open，1 评论）。
- 关键数字：#63823 在正式版 v1.0.1 上复现：长 prompt 先跑、短 prompt 后跑且共享前缀时，短的那个答出一串乱码（期望的词表对全错），HTTP 200 无报错。#63903 报告者在 1×B300 上实测 MoE Triton kernel int32 溢出：262,145 行触发 CUDA 700，524,289 行静默跳过计算（scale 差 7 个数量级）。#63927：`tool_choice: "required"` + llguidance + qwen 工具解析器必 500（`</tool_call>` 被文法拒），auto 模式正常，老问题 #48185 的修复没合。#63960：v1.0.1 上 ModelOpt NVFP4 MoE 用 sharded_state 保存后重载必挂，报告者用的是 nvidia/Qwen4-35B-A3B-NVFP4。
- 机制：分别是 SWA 有界重放读了没写过的晚层 KV、索引先 int32 后扩宽、结构标签把特殊 token 写成文本、加载器在拷入权重前就跑量化后处理。
- 与你栈的关系：#63823 若你以后在 SGLang 上跑 DeepSeek-V4.1-Flash，v1.0.1 默认配置就会中招；#63927 直接关系 Qwen 工具调用的 required 模式；#63960 关系 Qwen4 NVFP4 的权重保存/重载流程（你现在不走 sharded_state 就没事）。
- 动作：DeepSeek-V4.1 先别在 v1.0.1 默认配置上对外服务；工具调用避开 required+llguidance 组合或等修复；其余等正式版。

## Basalt

基线（首次纳入，先对齐）：你 023 档部署的是 v0.11.0 预编译包（冒烟曾卡在 Modal proxy token，未实测跑通）；最新正式版是 [v0.12.0](https://github.com/jesdga95/basalt/releases/tag/v0.12.0)（2026-12-28 发布），窗口内没有新版。下面 main 上的合并都还没进预编译包，要用只能等新版或自编译。

**0. 升级账：0.11.0 → 0.12.0 值不值得升、要动什么**
- 链接/状态：[v0.12.0 release](https://github.com/jesdga95/basalt/releases/tag/v0.12.0)，2026-12-28 已发布，有预编译包。
- 关键数字：作者在单张 RTX 5090 400W、Qwen4-35B-A3B NVFP4、INT8 KV、单请求测（作者口径）：对话 decode 670→714 tok/s（+6.6%），结构化 JSON 1454→1561（+7.4%），散文 512→547；16K/64K prompt 读取基本不变。新增 Hy4.1-flash 支持（作者 NVFP4 包已在 HF 发布）、LoRA/control vector 与基座同引擎并行服务。
- 机制与破坏性变更：五个 control vector 旧 flag 全部删除（`--control-vector` 等），统一改 `--adapter`；`.basalt` 包格式仍是 v2、config 仍是 v2，官方明确「没有包需要重新转换」；Qwen3.6-35B-A3B 不再进预编译包默认构建；配了 adapter 时请求必须带模型名，否则 404。
- 与你栈的关系：升 0.12.0 = 换预编译二进制重建 Modal 镜像 + 检查启动参数里有没有旧 control vector flag（你大概率没用），不需要重下 Qwen4 权重包，不需要改包格式。PRO 6000 同为 sm120，可跑；B300（sm100/sm103）仍跑不了 Basalt，没变。
- 动作：值得升，但先看下面 issue #5803 的回归报告再决定时机；升之前先把 023 的启动参数和旧 flag 对一遍。门槛：冒烟测试先在 0.12.0 上跑通再替换线上档。

**1. 第三方实测：单张 RTX PRO 6000 上 Qwen4-35B-A3B 的完整数字（v0.12.0）**
- 链接/状态：[PR #5242](https://github.com/jesdga95/basalt/pull/5242)，1 月 2 日 09:42 合并（社区 benchmark 行入库，数据日期 2026-12-29）。
- 关键数字：提交者 garciarsdiego 在 1×RTX PRO 6000 Blackwell Server Edition（600W、96GB）+ 177GB RAM 上测（第三方实测，非作者）：Qwen4-35B-A3B NVFP4、INT8 KV，decode 对话 613 tok/s、结构化 1397 tok/s、散文 473 tok/s；prefill 16K 30,486 tok/s、64K 34,286 tok/s；草稿接受率对话 59.5%、结构化 93.3%、散文 49.0%。同卡 MXFP8 包明显慢一截（对话 479、结构化 951）。
- 机制：community-1 预设，`--max-context 66661 --kv int8`，专家全在卡上；NVFP4 包在 sm120 上走原生 FP4 路径，MXFP8 包没有这个便宜。
- 与你栈的关系：这是目前最接近你 023 部署形态的公开数字（同卡、同模型、同为单卡全驻留），可作冒烟验收的参照系：对话约 600、结构化约 1400 tok/s。注意对方是 600W Server Edition，你 Modal 上的 PRO 6000 功耗档位未核，数字会有出入；中文内容未单独测。
- 动作：冒烟时按这组数字验收，差太多先查功耗/包版本/KV dtype；选包继续用 NVFP4，不要换 MXFP8。

**2. 三个引擎级故障修复合入 main：Qwen4 分数读错、GLM 两个请求打死引擎**
- 链接/状态：[PR #5763](https://github.com/jesdga95/basalt/pull/5763)，1 月 1 日 16:57 合并进 main，未进正式版（需等新版或自编译）。
- 关键数字：无速度数字，修的是正确性：Qwen4 用两段式 Q6_K 输出头时，重抽、logprobs、logit 拷贝读到的是上界不是精确分数；GLM 模型带 repetition penalty 或 logprobs 的请求会让整个引擎退出、所有客户端断开，修后改为拒绝该请求或正常返回。
- 机制：GLM 会话的 decode_window 对不支持的请求回了致命错误码，改回可恢复的拒绝并补齐 row_logprobs；Qwen4 侧让分数读取走精确值路径。
- 与你栈的关系：你若在 Basalt 上用 logprobs（决策/打分场景）或 GLM 模型，0.12.0 预编译包里仍有这两个坑；纯聊天生成不受影响。
- 动作：等下一个正式版；若要马上用 logprobs 做决策，先自编译 main 或避开 Q6_K 头的包。

**3. Adapter 线继续扩：Qwen4 路由专家 LoRA 支持 EXL3/STQ 包，Hy4.1-flash 支持运行时 LoRA 与 control vector**
- 链接/状态：[PR #5681](https://github.com/jesdga95/basalt/pull/5681)（1 月 1 日 10:54 合并）、[PR #5682](https://github.com/jesdga95/basalt/pull/5682)（1 月 1 日 17:57 合并），均进 main 未进正式版。
- 关键数字：无速度数字；#5682 明确普通 CUDA graph 路径 0% 额外开销，只在带 adapter 的窗口关图重放。#5681 覆盖 Qwen4-35B-A3B 与 Qwen3.8-Flash-Next 的 EXL3、STQ（PAIR1 与 v8）包，单卡与 peer 模式都支持。
- 机制：运行时给路由专家的 down 投影加 LoRA 因子，在已有 scratch 区重构隐藏激活，不用第二份模型权重；Hy4.1 侧补齐 attention、共享专家、Engram 与残差流 control vector 的挂载点。
- 与你栈的关系：你以后想给 Qwen4 挂风格/任务 LoRA 或 control vector，不用换包、不用重下权重，启动加 `--adapter` 即可；前提是等正式版带上这两条（0.12.0 已有基础 adapter，专家 LoRA 是 main 新增）。
- 动作：等正式版；现在不用准备 LoRA 包。

**4. Qwen4 验证工作区 114.6→33.0 MiB；Hy4.1-flash 支持 KV 放主机内存跑 256K~512K**
- 链接/状态：[PR #5787](https://github.com/jesdga95/basalt/pull/5787)（1 月 1 日 20:55 合并）、[PR #5594](https://github.com/jesdga95/basalt/pull/5594)（1 月 1 日 12:01 合并），均进 main 未进正式版。
- 关键数字：#5787 两位独立验证者（Linux RTX 5080、Windows RTX 5060 Ti）测：验证工作区 −71.2%，同等专家容量下多 82 MiB 空闲显存，自动缓存 sizing 时多驻留 48~49 个专家，贪心输出不变。#5594 让 Hy4.1-flash 的稀疏层 KV 放 pinned 主机内存，16GB 卡上 256K~512K 上下文不用拿专家槽位换 KV。
- 机制：#5787 去掉设备端规划时两块用不上的验证分配；#5594 是混合布局，索引键和滑窗环留显存、稀疏层 latent KV 放主机，prompt 读取时单层暂存回显存。
- 与你栈的关系：你的 PRO 6000 96GB 专家全驻留，82 MiB 和多驻留专家对你几乎无感；真正相关的是 Hy4.1-flash 长上下文这条路已通，以后换 Hy 模型时 512K 上下文不用牺牲专家驻留。
- 动作：忽略，等正式版顺带获得。

**5. serve 层三件：长请求防饿死、Responses 自定义工具、思考复读熔断**
- 链接/状态：[PR #5774](https://github.com/jesdga95/basalt/pull/5774)（1 月 1 日 16:57 合并）、[PR #5609](https://github.com/jesdga95/basalt/pull/5609)（1 月 1 日 10:13 合并）、[PR #4999](https://github.com/jesdga95/basalt/pull/4999)（1 月 2 日 03:40 合并），均进 main 未进正式版。
- 关键数字：#5774 作者在 RTX 5090 测：6 个短问客户端持续打时，长请求（图片/视频/长文）原来 12 秒内 0 个完成，修后图片 6 个、10 秒视频 2 个完成，短问中位延迟不变（0.6 秒）。#4999：思考里短语复读（≤64 token 周期）累计 256~512 token 后强制收尾进答案，`thinking-loop-tokens` 默认 256，设 0 关闭。
- 机制：调度加公平性记账，后来的短请求累计 token 超过长请求自身长度后长请求优先；Responses API 回放 tool_search 结果时不再丢弃 type=custom 的工具；复读检测从单 token 扩到短语级。
- 与你栈的关系：你单人使用，长请求饿死基本碰不到；工具调用走 Responses 时 #5609 是实打实的兼容修复；思考复读熔断对 Qwen4 长思考是保险。
- 动作：等正式版；不用改配置。

**6. 新 issue：0.12.0 冷 prompt 读取 8 倍变慢报告（升级前必看）、中文 script-guard 提案、MiniCPM-o 与音频平台被关**
- 链接/状态：[issue #5803](https://github.com/jesdga95/basalt/issues/5803)（1 月 1 日 20:39 开，open，4 评论 1 反应）；[issue #5848](https://github.com/jesdga95/basalt/issues/5848)（1 月 1 日 23:08 开，open）；[issue #5856](https://github.com/jesdga95/basalt/issues/5856) 与 [issue #5886](https://github.com/jesdga95/basalt/issues/5886) 均已 closed。另 [issue #5786](https://github.com/jesdga95/basalt/issues/5786)（k8v4 KV 格式文档/int8 K+NVFP4 V 预设请求）已 closed，配套文档 [PR #5791](https://github.com/jesdga95/basalt/pull/5791) 已合并进 main——即格式说明补上了，新预设没加。
- 关键数字：#5803 报告者在 Windows、RTX 5070 Ti 16GB、专家多在 RAM 时测：60,050 token 冷 prompt，0.11.0 读取 7.7 秒（7,836 tok/s），0.12.0 要 64.4 秒（932 tok/s），约 8 倍；decode 不受影响（86 vs 89 tok/s），慢在 PLE 表从磁盘读。52,803 token 复现同量级（5.9 秒 vs 52.5 秒）。
- 机制：报告者定位为 PLE 表读取路径在 0.12.0 变慢（盘 100% 活跃但只有 38.3 MB/s，每次读耗时变长），`--ple-inflight` 与行缓存开关都无效；维护者尚未确认根因。#5848 提案把 script-guard 的 CJK 判定细分成简/繁/日三变体，防止长文里繁体字、日文汉字串入简体输出，给了约 7.8KB 位图方案。
- 与你栈的关系：#5803 的场景是 Windows + 专家在 RAM + PLE 在盘上；你的 023 是 Modal Linux、PRO 6000 专家全驻留，是否中招未验证——但这正是升级前要冒烟测冷长 prompt 的理由。#5848 若落地，直接改善中文长文输出纯净度。
- 动作：升 0.12.0 前在冒烟里加一条 60K 冷 prompt 读取计时，和 0.11.0 对照；其余等维护者回复。MiniCPM-o 5.5 支持请求再次被关（此前 #5358 已拒过），Basalt 短期不会支持它；音频平台提案（Qwen3-Omni 听/说）也被关，omni 模型仍进不了 Basalt。

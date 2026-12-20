# AI 技术每日简报 · 2026-12-20

**邮件晨检**：扫过去约 24 小时共 5 封，过滤 5 封（Wolfram/Substack 推广、Discord/Reddit 社交通知、Meta 模型推广），需处理 0 条——无账号安全、到期、账单事项。

周六增量偏薄，arXiv 周末无新宣布批次、Modal 无新发布（只有 12-02 调价旧闻，不重复报），本期 8 条按与你的栈相关性排序。

## 1. InvokeAI 7.0.1 原生支持 MiniMax-H3-Image——你的生图工作台候选又多一个实证
- 一手链接：https://invoke.ai/releases/version/invokeai-7-0-1/
- 关键数字（官方口径，12-19 发布）：文生图+最多 16 张参考图编辑、Canvas img2img/inpaint/outpaint；6 步蒸馏、无 CFG/负面词；2048² 起、单边最高 6272px；与 H3 视频共用 int8 Qwen3-VL 文本编码器；支持 Diffusers 仓库与 Comfy-Org pruned int8 单文件两种格式。注意 v7 数据库升级后 v6 读不了、默认开启登录。
- 机制：把 H3-Image 做成独立模型家族，Generate 界面自动隐藏不适用参数；H3 LoRA 自动按图/视频家族归类；编码器工作内存占用同时降了，H3 视频也受益。
- 动作建议：**测**。这正对你 11-28 的生图工作台需求（文生图→选旧图改→每版新存、后端不换模型）——InvokeAI 是现成自托管工作台而非要自写前端，Gallery/Canvas/多用户登录都有。门槛：先在 PC2 4060 或 Modal 上拿 int8 单文件验「生成→改图→关掉重开两版都在」，长期存储仍按你的要求走 HF Bucket，InvokeAI 本地库只当缓存层验。成本半天内。

## 2. Prime Intellect INTELLECT-4：把模型训成「递归语言模型」，不是又一个聊天模型
- 一手链接：https://huggingface.co/PrimeIntellect/INTELLECT-4
- 关键数字（厂商口径，12-18 发布、12-19 公开传播）：284B 总参/13B 激活 MoE，DeepSeek-V4-Flash-Base 后训练，1M 上下文，MIT，MXFP8+BF16 两版；自报 Terminal-Bench 2.1 81.0、DeepSWE 1.1 58.0（注意：它在自家 RLM harness 里跑，对手在 Claude Code/Pi 等生产 harness 里跑，harness 不对齐，分数只能当上限看）。自托管配方是 vLLM TP=4+FP8 KV，支持在 vLLM main、预计进 0.37.0。
- 机制：原生 RLM——模型在持久 Python kernel 里写代码干活、从代码里调工具、自己压缩上下文越过窗口上限、把子任务派给子 agent；prime-rl/verifiers/Prime Agent 训练与 harness 全栈一并开源。免费 Prime Agent 版会用你的 traces 训下一版，私有代码别走免费档。
- 动作建议：**借思路、等**。284B 自托管要多卡节点，你的 Modal 单卡形态装不下，不用试权重；值得借的是「模型写代码+持久 kernel+自压缩」这套长时任务范式，对照你给 CodeBuddy/pi 接后端时 harness 该怎么设计。HF 日报若报权重细节，本条只报 RLM 范式角度，不重复。

## 3. chonk.cpp：95B MoE 在 24GB 3090 上 108 tok/s，靠的是专家缓存而非压缩
- 一手链接：https://github.com/V3sr/chonk.cpp
- 关键数字（作者口径，仓库 12-18 建、12-19 传播，229★，MIT，最新 v1.2.1）：NemoChonk-Nano-95B-A7B 的 49.72GiB Q8_0-MXFP4 权重+1.80GiB MTP-2 草稿，RTX 3090 24GB 上 diverse 4K decode 108.2 tok/s、warm 短代码 119.3；同机对照 stock llama.cpp decode 2.26–2.45×、prefill 约 3.6–4.2×。门槛硬：主机 RAM 建议 64GB+，12GB 卡档也有（3060 18.3 tok/s）。
- 机制：44.6GiB MXFP4 专家常驻系统 RAM，热专家缓存进 VRAM；router 提前算好选谁，CUDA stream 在 mixer/shared FFN 计算的同时异步 PCIe 预取缺失专家；MTP-2 投机解码配 24MiB 紧凑递归状态原地回滚。诚实的一点：上游 llama.cpp 已有 `--moe-cache-fit`，同机 A4000 上 chonk 只比 fitted stock 快 5.2%（开 prefetch 约 +10%），大头收益上游已经吃掉了。
- 动作建议：**借、别急着装**。对你 PC2 4060（16GB 档作者报 A4000 54.4 tok/s）真正的动作是先在现有 llama.cpp 上开 `--moe-cache-fit` 验 Mistral Nano 这类大 MoE，零改动；chonk 的 prefetch+回滚等上游合并或你真要常驻跑 95B 再说。安装脚本是 curl|bash 形式，要装先审脚本。

## 4. DARC（arXiv:2612.29444）：视频世界模型缓存的误差终于可观测了
- 一手链接：https://arxiv.org/abs/2612.29444v1
- 关键数字（作者口径，12-17 提交、ICLR 2027 已接收；id 在昨日水位之后，本期补报）：4 个世界模型家族、7 个 benchmark、5 个 GPU 平台；Jetson AGX Thor 上端到端 2.4–3.0×、能耗降 59–70%，最高 3.8×；路由信号与真实复用误差 Spearman ρ=0.95（此前缓存方法 ≤0.50）。
- 机制：免训练。每次真算的输出用两次——既当预测后续输出的锚点，又当「上次预测错了多少」的反馈来校准预测器；用 latent 状态+时间步几何预测完整输出，累计暴露超标就重新锚定真算。解决的是缓存方法的老问题：跳过计算时误差恰好不可见。
- 动作建议：**借思路**。你的 H3 是 Pika 6 步蒸馏，步数太少缓存无从下手，这条和昨天的 PACE 一样只适用于长步数 Wan/Qwen-Image 或将来跑世界模型时；「真算即校准」的反馈闭环值得记进扩散加速收藏，无代码链接前不动手。

## 5. mote：整个世界用 GPU 现场生成的 Gaussian splat 画，不用三角形、不用排序
- 一手链接：https://github.com/3merillon/mote
- 关键数字（作者口径，12-19 新建仓库，MIT，TypeScript+手写 WGSL）：地球尺度世界（6371km）29 个 LOD 层级、从 60000km 轨道到 1.4mm 碎石；RTX 3080 Chrome 159 上 2560×1440 起始帧约 10ms，4K 全像素 18–21ms；地面存储默认吃 3.8GB VRAM。硬门槛：Chrome/Edge 157+ 桌面强卡，Firefox/Safari/手机跑不了；房子、树、水、角色都还没做。
- 机制：没有采集、没有训练——每个 splat 的位置/朝向/颜色在它所属 16³ brick 生成时由密度场在 GPU 上一次算好；子 brick 由父级场加新细节派生，远山和脚边石子同价；可见性用 64 位原子「最近者胜」写，彻底去掉 splat 排序遍。
- 动作建议：**测（只看不并入）**。与 AgentScape「AI 写程序建世界」同构且互补：它是程序化地形的一种极端实现，docs/log.md 里逐日测量记录可借鉴你 Bench 的证据写法；但 WebGPU 特性要求（64 位原子等）超出你当前 Three.js 兼容面，先在 PC 上打开 mote.gs 看帧率与画质，别规划进主线。

## 6. Aertak Reality Studio 0.5.x：360 视频直进 3DGS，非 CUDA、分钟级
- 一手链接：https://github.com/MiroRavaProj/Aertak-Reality-Studio
- 关键数字（作者口径，0.5.0 为 12-17 发布、12-19 已迭代到 0.5.5，52★，BSD-3 但含非商用组件、商用先读 notice）：116 帧无 GPS 视频→220 万 splat 模型，RTX 4090 上 1 分 14 秒；Vulkan/D3D12 跑 NVIDIA/AMD/Intel 任意近期卡、无 CUDA 依赖，大项目建议 12GB+ 显存；0.5.5 训练图片内存降到 1/4、无 GPS 数据集 PSNR +2.4dB（Paestum 基准）。
- 机制：基于 EA 开源的 PERF-GS 训练器；360 全景切成普通视图做特征与训练，但对齐时每张全景只解一个位姿；Insta360 .insv 双鱼眼原文件不用官方软件直接读，拼接缝对不齐会拒绝并说明；只在相机移动时抽帧。
- 动作建议：**测**。对短剧是「实拍场景→可飞 3D 底图」的一条新路：拿一段现有视频或全景图在 PC2 上跑一遍看 74 秒量级是否属实、导出格式能否进 AgentScape/剪辑流程；注意非商用组件的许可边界，验证通过前不进交付管线。

## 7. 天轶 3.0 + Pelican-Unify 2.0：具身智能的「双轨」说法值得记，分数先打折
- 一手链接：二手，未核一手——https://aiincontext.com/articles/71-44-and-first-place-x-humanoid-ships-tianyi-3-0-with-unify-benchmarks
- 关键数字（厂商口径，12-19 北京发布）：轮式量产人形天轶 3.0 面向工厂/仓储/电网巡检/实验室，价格与交付时间未公布；Pelican-VL 3.0 为千亿级多模态，Pelican-Unify 2.0 分 65B Ultra 与 8B Nano，自报 WorldAtlas Image Dynamic 71.44（31 个模型第一）、RBench 0.788（20 个第一），计划开源 Unify。
- 机制：双轨路线——半结构化环境用分层 VLM+VLA（Pelican-VL+TG-WGI 全身控制），非结构化环境用世界基础模型+世界动作模型（Unify 预测未来场景再生成动作）。轮子而非双腿的取舍本身就是信号：量产可靠性优先于人形轮廓。
- 动作建议：**等**。与你的栈无直接落点，价值在判断框架：世界模型轨与你关注的视频世界模型（DualWM/DARC）是同一条线在机器人侧的对应物；等 Unify 真开源（尤其 8B Nano）再评估，榜单分数在独立复测前不采信。

## 8. MCP Python SDK 2.4.0：Skills 可以随 MCP server 一起发了
- 一手链接：https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.4.0
- 关键数字（官方口径，12-18/19 发布）：`pip install --upgrade mcp==2.4.0`；要求 Python 3.11+（3.10 停在 2.3.0），新增 3.15 支持；Skills/扩展 API/中间件均为 provisional，2.x 内可能变。
- 机制：三件套——`mcp.client.oauth` 内置 OAuth 客户端（BrowserAuth/OAuthApp/ClientCredentialsAuth/BearerAuth，token 存储刷新全包，旧 OAuthClientProvider 弃用）；Skills 扩展（SEP-2640）让 server 把 Agent Skills 和工具一起发布，client 下载时校验文件大小与 SHA-256；client/server 双侧中间件可检查、改写、拒绝调用。
- 动作建议：**借、暂缓升级**。你刚给 CodeBuddy 装完三个搜索 skill，Skills 随 server 分发是下一步的官方形态，AgentDock/Nexus 的 MCP 将来可以把 skill 和工具打包同发；但 provisional API 别押生产，现有环境先 pin 住版本，等客户端支持面明朗再升。升级前先查各节点 Python 版本是否 ≥3.11。

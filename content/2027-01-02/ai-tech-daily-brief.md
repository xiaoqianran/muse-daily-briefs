# AI 技术每日简报 · 2027-01-02

## 邮件晨检

扫了过去 24 小时（1 月 1 日 08:03 至今日 08:03）共 9 封，过滤 9 封，剩 0 条需处理。过滤掉的是：JS Mastery、Womp、Read Frog、Spitfire、Ashampoo 的营销邮件，BestBlogs 周刊，Discord 的 Tripo AI 提及通知，NodeLoc 社区通知，以及 Daytona 的 subprocessor 变更通知（邮件明说无需动作）。无账号安全、到期、账单事项。

## 今日条目

元旦窗口整体偏薄，但 arXiv 1 月 1 日宣布批次（12 月 30–31 日提交）质量集中在 3D/视频方向，本期 3D/视频类超配额 1 条，挤掉的是常规工具迭代。

### 1. StageDraft：先画 2D 草稿规划物理过程，再喂给冻结的 MiniMax-H3 一次成片

- 链接：https://arxiv.org/abs/2612.49567 （cs.CV，12 月 31 日提交，1 月 1 日宣布）
- 数字：VBench-2.0 物理子集通过率 91.64%、PhyGenBench 0.80（作者口径，未独立复现）
- 机制：语言模型先按固定视角画 2D 草稿并做分阶段事件规划（初始状态→交互→结果），可观测性补偿模块对照描述修正草稿的轮廓与构图/时机提示，最后把调整后的草稿加提示喂给冻结的 H3 一次生成完整视频——不动 H3 权重，规划层全在模型外。
- 动作：借思路。短剧里碰撞、变形被遮挡这类物理交互镜头最对症；草稿规划层可以先在现有 H3 流程外做同 seed A/B，成本是写一层提示/草稿生成，不需要改模型或换底模。

### 2. AmaFloat amafloat-torch 0.4.1：H3 在 4GB 显卡上无量化跑通（作者口径）

- 链接：https://github.com/AmaLS367/AmaFloat/releases/tag/torch-v0.4.1 （1 月 1 日 15:28 发布）
- 数字：RTX 3050 4GB + 16GB RAM，H3 pruned + 32B 文本编码器共 91.7GB BF16 不量化，4 步 turbo LoRA 生成 5 秒 960×544 带声视频约 11 分钟（作者口径，未独立验证）
- 机制：本版新增 Linux 下 SSD 权重流式读取——装不进 VRAM 也装不进空闲 RAM 的模型，每趟从 `.amaf.safetensors` 提前数层读入、空闲 RAM 作缓存；新增 ComfyUI 节点 AmaFloat Load Compressed CLIP，已用 H3 编码器测过。
- 动作：借/观望。对 Modal PRO 6000 主线没有速度收益，但「无量化 + SSD 流式」是不同于 INT8 convrot 的低显存路线，本地小卡或给别人演示时可借。注意 0.4.0 是 1 月 1 日凌晨窗口前发的，不算本期。

### 3. H3 生态两件小增量：声纹条件 LoRA + 39MB 的 3 步 turbo

- 链接：https://huggingface.co/RLDResearch/rld-h3-singularity-voice-lora ；https://huggingface.co/PotatoForge/minimax-h3-mini-turbo-loras （均 1 月 1 日新增）
- 数字：RLD Voice LoRA rank/alpha 64、307.16 MiB BF16，单人声 3 步、双人对话 4 步，704×1248@24fps 预设，仅普通话测过（作者口径，下载/点赞尚为 0）；PotatoForge 新增 TaoMate H3 版由 1.24GB 压到 39MB（32×），保留 97.2% 权重更新量——作者注明指权重非画面，3 步带声（作者口径）
- 机制：Voice LoRA 在 Singularity V3 底模 + PI-4 加速 adapter 之上再叠一层，把 H3 原生音频轨条件化到 1–2 个有序声纹参考，加载顺序敏感（PI-4 在前、voice LoRA 最后）；TaoMate mini 是对原 turbo LoRA 权重增量做低秩压缩，标准 LoraLoaderModelOnly 加载，换文件即换加速器。
- 动作：测（低成本）。39MB 的 3 步 turbo 几乎零成本，值得在 010 里与 Pika 8 步、lightx2v 4 步同 seed 对照画质/音频/耗时，重点看 3 步下台词口型崩不崩。Voice LoRA 与短剧配音直接相关，但前提是 Singularity V3 + pi-H3 路线，与现在 Pika Flex 不兼容（不叠的既有结论不变），先在 pi-H3 试验环境同 seed 对照声纹一致性，再决定值不值得换底模。

### 4. WorldRW：把在线 3D Gaussian 场景当世界模型的记忆，可读可写可修正

- 链接：https://arxiv.org/abs/2612.51197 （cs.CV，12 月 31 日提交）；项目页 https://worldrw.github.io/
- 数字：蒸馏四步学生模型 7 fps 保持一致性（作者口径）；DL3DV、RealEstate10K 上一致性与真实感优于近期世界模型，摘要未给具体分数
- 机制：不用隐式记忆，维护一个可微渲染的 3D Gaussian 场景作为显式记忆；feed-forward 更新器把每段生成内容写入并修订重叠的旧内容，闭环训练的生成器从场景读取布局并修复局部错误而非复制错误；同一场景本身就是可探索的 3D 输出。
- 动作：等。这正对你 12 月 31 日的路线判断——像素世界模型无真实状态、只有 mesh/3DGS 能进 AgentScape；WorldRW 是「生成过程本身产出可修订 3DGS」的代表，与 H3 前端 + WorldMirror 2.0 是同一问题（几何漂移/一致性）的另一种解法。先看项目页验证输出格式能否进 AssetCompiler，不要现在下载。同批 TTT-Scene（2612.50049，持久 TTT 状态做场景记忆）同题让位。

### 5. MatDuet：用生成视频当虚拟测角反射计，Agent 写可编辑的程序化材质

- 链接：https://arxiv.org/abs/2612.49288 （cs.CV，1 月 1 日宣布批次）；项目页 https://matduet-agent.github.io/
- 数字：LPIPS 相对各数据集最强基线降低 9.3%–26.1%（作者口径）
- 机制：微调的视频生成器充当虚拟 gonioreflectometer，把材质图/文本变成 81 帧规定光照与视角序列；编码 Agent 写可执行 Blender 程序并声明连续参数，可微渲染器拟合参数，残差与视觉批评再反馈给 Agent 改程序，交替优化。输出是分辨率无关、可编辑的 Blender 源码，不是贴图。
- 动作：借。正中五类资产库第一类 PBR 材质，且产出是程序（可编辑、可验证），与 AgentScape「AI 操作且能证明」同构；「视频生成器当测量仪器」也可迁移到 H3。下一步只看项目页代码是否放出、材质程序格式能否进 AssetCompiler。

### 6. Arcee Neo-Flash-Base / Neo-Lite-Base：循环层 + 极端稀疏 MoE 的开源权重

- 链接：https://www.arcee.ai/blog/introducing-neo-flash-base-and-neo-lite-base （1 月 1 日官方发布；HF：arcee-ai/Neo-Flash-Base、arcee-ai/Neo-Lite-Base）
- 数字：Neo-Flash 426B 总参、单趟激活 7.04B、计入循环 13.19B weight activations/token，18T token、约 19 天、2,016 张 GB300 训练；Neo-Lite 206B 总参、激活 4.07B、65T token；均 512K 上下文，OpenMDW-1.1（官方口径；「比 Trinity Large 高 5.16 分且算力少约 24%」为官方内部评测，无独立评测）
- 机制：48 层中中间 24 层以共享权重跑 3 趟，有效深度 48→96 层，学习门控混合每趟输出；循环只在预训练最后约 30% 开启。专家稀疏度 Flash 144×、Lite 128×（576/512 个路由专家、top-4 + 共享专家）。
- 动作：等。这是 base 模型非指令版，BF16 约 852GB，PRO 6000/B300 单卡都装不下，且需 trust_remote_code 自定义代码。价值在架构信号：循环层是「不加权重加深度」的真路线，等 post-train 版和社区量化再评估。

### 7. SLMCoach：跨轮复用 LM-head 行缓存，小模型的瓶颈在词表头

- 链接：https://arxiv.org/abs/2612.49216 （cs.AI，12 月 30 日提交，1 月 1 日宣布；注释称 ICLR 2027 接收）
- 数字：LM-head 占用降 99.2%、峰值 GPU 显存降 51.5%、同等保真下 LM-head 数据搬运降 7.5×（作者口径，多轮对话基准；摘要未报端到端延迟收益，不要读成加速）
- 机制：利用多轮对话的时间局部性，按复用潜力保留高价值 LM-head 行、增量更新预算受限缓存，避免每轮把整个词表头重新搬进显存。
- 动作：借鉴。tiny ML 线的新证据：小模型瓶颈常在词表头而非主体；对本地小模型、边缘部署和「个人可训练小模型」直接相关，先记住这个瓶颈位置，不必现在装。

### 8. EvoCost：让 Agent 的 harness 自进化来省推理成本

- 链接：https://arxiv.org/abs/2612.50163 （cs.AI，1 月 1 日宣布批次）
- 数字：4 个基准 × 3 个模型骨干共 12 种设置全部降本，平均降 22.7%，其中 10 种设置性能提升或保持（作者口径）
- 机制：不压缩历史、不提前停，而是从执行依赖图里找可跳过/合并/批处理/改道的交互，把机会翻译成可复用的 harness 修改，只保留通过验证的修改。
- 动作：借思路。你 1 月 1 日刚问过 Agent token/工具调用削减，这是「改行为而非压上下文」的另一条路线，可与 Code Mode、Tool Search 并列；先看它验证修改的那套门槛设计，不必引入整套框架。

### 9. WireOS：浏览器只收场景图、app 全跑服务器沙箱的云 OS（早期）

- 链接：https://github.com/wireos-dev/wireos （MIT，仓库建于 12 月 24 日、仅 1 star；1 月 1 日 Show HN 公开亮相）
- 数字：浏览器显示端约 170 KB 压缩（Wasm+JS glue）、代码库 <10 万行、每 app 独立 Bubblewrap 沙箱进程（作者口径，README 自述）
- 机制：X11 式云 OS——app 全跑在服务器进程里，浏览器只收 ViewWire 场景图层（非像素流），本地 WebGPU 合成；原生 app 本身是 MCP server，agent 的 prompt/工具表/沙箱/harness loop 全部开源；主屏一句话生成 app 并在无网络沙箱里运行。
- 动作：只看不装。与 AgentScape 的「AI 写代码 + 沙箱 + 可验证」同构，值得借的是场景图协议与每 app 一沙箱的隔离设计；但作者自称 early/buggy，demo 在 demo.wireos.dev 可点，观察一周再说。

## 扫过未选 / 平台面

- **Modal 扫过无新增**：官方博客最新帖 12 月 30 日，modal-client 窗口内 0 提交；GPU 价不变（B300 $8.99/h、RTX PRO 6000 $3.39/h，官方定价页口径，第三方 1 月 1 日核对）；无新卡、无调价、无平台新功能。Qwen-Image 亦无官方新动作（3.5 为 12 月 30 日发布、Partner 节点昨日已报）。
- **ComfyUI**：无新 release（仍 v0.50.0）；master 仅新增 MAGI-2.5 与 Hy3D UV 4.0 两个付费 Partner 节点（PR #18804、#18794，1 月 1 日合入，无价格数字）。Hy3D UV 对 AgentScape 资产管线有一点相关性，但 Blender 可免费做同类事，不入选。
- **生成引擎**：LightX2V 窗口内 0 提交；WanGP 仅修 MAGI-2 vision tower bug 1 个 commit；Diffusers 仅 1 个重构 commit；vLLM-Omni 无新 release、无 H3 相关新增。SGLang Diffusion 两条 Hopper 性能提交（Qwen-Image 单 H200 中位 12.03s→11.52s，作者口径）只对 SM90 生效，你的 PRO 6000/B300 吃不到，留 10:04 专线。
- **arXiv 同批让位**：FIRST（2612.51199，单 RGB 重建可仿真室内数字孪生，mesh+Gaussian+物理关系图，摘要无具体分数）与 WorldRW 同属 3D 面，配额让位，角度偏资产供给，下期可补报；ASTER（2612.49319，8B 世界模拟器，接触接地 73% vs 17%，作者口径）与 DreamOne（2612.51192，机器人做梦自改进，摘要无成功率数字）机器人面二选一都未进；Dropout Forcing（2612.49296，历史 value dropout，延迟降 11.1%，作者口径）是训练期方法，不能直接套冻结 H3；OARS-KV（2612.50003，2-bit KV 混合精度）实验模型偏小、无速度数字。本期 arXiv 覆盖缺口：API 限流后改走镜像，cs.CL、cs.RO 未做完整 listing 扫描。
- **机器人/3D 无真新增**：窗口内只有日本 22 Robotics 分拆运营（D1 为 2026 年 8 月旧产品，二手未核一手，纯公司动态砍掉）；浏览器 3D 唯一增量是 3D-Tiles-RendererJS-3DGS-Plugin 0.3.2 跟上 three r188 依赖（作者口径），大体量 3DGS 流式加载路线先收藏不装。提醒一条旧公告：World Labs Marble 及 API 将于 1 月 8 日关停、直链保留至 2 月 28 日（二手，未核一手）——若 Marble 里有资产需本周导出，否则忽略。
- **其他**：Qwen Code v0.36.0（1 月 1 日发布，一手 release 页已核：只读 shell 命令带未识别选项或读工作区外路径也要审批，one-shot 默认 Ask Permissions，无 breaking change）是常规迭代，「只读≠安全」的审批规则可借鉴，不占名额；Gemini 3.8/3.6 Flash API 价格 1 月 1 日翻倍（二手转述官方价目：输入 $0.75→$1.50、输出 $3.75→$7.50/1M tokens），若管线还在调旧 Flash 查一下账单；Pocket Avatar v1.7.1（2.1MB 逐帧绘制网络，作者口径）项目仅 3 天大，先观察。
- **旧闻陷阱已剔除**：Tesla Optimus Gen 3 视频为北京时间 1 月 1 日 00:36、窗口外且厂商口径；Xiaomi-Robotics-2（12 月 30 日）、SeedWorld（12 月 29 日）、Mundus Dev（12 月 28/29 日）均为旧闻被 1 月 1 日新闻站重列。

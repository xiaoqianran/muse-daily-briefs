# ComfyUI 每日新模型与社区插件 · 2026-12-18

> 覆盖自 2026-12-17 08:03 上期简报以来。awesome-comfyui 目录本期为 2026-12-17 04:11 UTC 版（北京时间 12:11），另加 GitHub 近 48 小时直搜补漏。

## 官方原生支持

### 1. Comfy Tatami：Comfy Org 首个自研开源权重模型（昨日漏报补回）
- **链接/作者/日期**：[官方博客](https://blog.comfy.org/p/comfy-tatami-open-weight-pbr-material)，Comfy Org，2026-12-16 20:19 UTC 发布（北京时间 12-17 凌晨，上期简报未报，本期补回）；权重在 HF `Comfy-Org/Comfy-Tatami`。
- **关键数字**：Apache-2.0 可商用；5 个 LoRA（每张图一个，rank 128，约 1.59 GB/个），底座 Qwen-Image-Edit-2509 INT8 约 19.09 GB；Image to Material 模板总下载约 30 GB，Text to Material 约 79 GB（后者还要 MiniMax H3 Image 19.54 GB + Qwen3VL 编码器 25.28 GB）；官方口径 RTX Spark 上文本到五图全程约 130 秒（你的栈未测）。需 ComfyUI ≥0.49.0。
- **机制**：从 Marigold V2 的 LoRA 在 Quixel Megascans 材质（约 3,543 个）+ MatSynth 上微调，一张平铺纹理图估出 basecolor / normal（DirectX）/ height（16-bit）/ roughness / AO 五张 PBR 贴图，配合 0.49.0 的 Seamless Tiling 节点可无缝平铺；本版不预测 metalness，输入须是俯拍平面纹理、最佳 2K。
- **与你栈的关系**：直接挂你的 Qwen-Image 与 AgentScape——给场景物体批量生成可商用 PBR 材质正是 AgentScape 的缺口；PRO 6000/B300 跑 INT8 底座毫无压力，Modal 上就是多挂几个 LoRA 文件。注意 Text to Material 路线的 H3 Image 部分仍受 MiniMax H3 社区许可证约束，Tatami 本身 Apache-2.0。
- **动作建议**：值得试。先用 Image to Material 模板（约 30 GB 下载）拿一张茶寮木纹/石面图验五图质量，改动量小（官方模板现成）；若过关再考虑接进 AgentScape 资产管线。

### 2. ComfyUI v0.49.2：无新原生模型架构，主要是 Partner 节点块
- **链接/作者/日期**：[docs.comfy.org/changelog](https://docs.comfy.org/changelog)，Comfy Org；v0.49.2 于 2026-12-17 17:18 UTC 前后出现（第三方 AI通信转引 changelog，官方 GitHub Releases 页本期未能直接核到 .2 的 release notes，版本号以 changelog 顶部块为准、存疑标注）。
- **关键数字**：changelog 顶部新增块全是 Partner（云端 API）与一处修复，无新的开源原生模型；原生线仍停在 12-15 的 v0.49.0（ACE Music V1 Flash + Direct3D-V3-1.1，上期已报）。
- **机制/内容**：Partner 新增 ByteDance Seed3D 3.0（照片转带纹理 3D/网格）、Hi3D 3.0、VEED Fabric 2.0（静图+语音口型，最长 300 秒/2K）、Recast Pro（照片换视频里的人/动物）、LTX Layout to Render 与 AlphaGen masks、Nano Banana 3 mask 编辑与 2K/4K/8K Upscale；修复 Tripo 与腾讯 3D 的 GLB/FBX 空输出。
- **与你栈的关系**：全是云端付费 API，不进你的 Modal 本地栈；只有 Seed3D 3.0 / Hi3D 3.0 与 AgentScape 的 3D 资产需求沾边，可作云端对照组。LTX Layout to Render（3D 布局转成片）与你短剧的镜头控制思路相关，但同样是云端。
- **动作建议**：忽略升级动作，0.49.0 继续用；等下个原生模型版本再升。Seed3D 可在需要高质量带部件 3D 资产时单次云端试一张与 Tatami+本地管线对比。

## 社区插件与模型

### 3. vita-epfl/PTD-inference：H3 四步蒸馏的官方 ComfyUI 落地（ICLR 2027）
- **链接/作者/日期**：[github.com/vita-epfl/PTD-inference](https://github.com/vita-epfl/PTD-inference)，EPFL VITA Lab，2026-12-17 更新（仓库 10-19 建，13★，Apache-2.0 代码；H3 权重仍走 MiniMax 社区许可证）。
- **关键数字**：论文口径 5 秒 1344×768 带声音片段采样 343 秒（50 步）→ 31 秒（4 步）/ 46 秒（6 步），8×H100 分片、单卡单片、不含 VAE 解码（作者口径，你的栈未测）；权重在 HF `epfl-vita/PTD-weights`，社区已有 int8 缩小版约 2.83 GB（4 步，原版 fp32 约 11.5 GB）。
- **机制**：与 Pika 的单 LoRA 固定重加噪不同，PTD 是 per-hop 适配器——每个去噪步一个独立低秩 LoRA + 自己的输出头，学生把教师轨迹段参数化为多项式曲线、推理时只跳端点；蒸馏只用文生视频数据，但同一 LoRA 可直接驱动图生/首尾帧/参考模式。ComfyUI 原生四步文生视频工作流已过全模型验证；`_sde` 重加噪版与六步、图条件在 ComfyUI 里只有 CPU 测试、未全模型验证（作者明说）。
- **与你栈的关系**：这是 Pika 6 步的直接竞品且步数更少（4 步），但注意不可与 Pika LoRA 叠加；你的 BF16 偏好可走 bf16 适配器版（约 5.55 GB 社区版）。短剧管线若换 PTD，理论采样段再砍约 1/3，但图条件（分镜图生视频正是你的主力）恰是未验证项。
- **动作建议**：值得小试、不要直接换产线。改动量中等：装节点包 + 下权重，在 010 套件旁开一条 PTD 分支，用同一分镜图对拍 Pika 6 步的脸与口型；先验图条件再谈替换。

### 4. knoic/ComfyUI-MiniMaxH3-PrefixStream v2.3.0：H3 长视频续写热度第一
- **链接/作者/日期**：[github.com/knoic/ComfyUI-MiniMaxH3-PrefixStream](https://github.com/knoic/ComfyUI-MiniMaxH3-PrefixStream)，knoic，MIT；目录 12-17 版 trending +37★（370★），本期核查时 380★/51 forks，v2.3.0 为最新版。
- **关键数字**：作者口径 12 段/61.1 秒一镜到底续写，接缝跳变较外部锚点降低约 6 倍（seam≈0.010–0.017）、单段速度 +约 15%、零额外 NFE（作者口径，你的栈未测）；重叠上下文 5–192 帧可调。
- **机制**：Native Masked AV——把上一段干净的音视频 latent 复制进下一段头部、用 ComfyUI 原生双流 denoise mask 冻结保护；关键创新在解码端：先在 AV latent 空间拼完整链再单次连续 VAE 解码 + BigVGAN 分块 halo 音频解码，消除逐段解码的段首冷启动模糊/色偏/爆音；另有 2D Canvas 故事板树（分叉、切镜、双端重生成、v2.3.0 可配置媒体库目录）与 60s+ 防劣化引擎（频谱限幅+白点锚定+光影层注意力倾斜）。
- **与你栈的关系**：与短剧最对口的一条——你现在是 4 分镜各约 10 秒图生视频再 xfade 拼接，PrefixStream 是 latent 级真续写，接缝与音画同步理论上都强于像素拼接；不改模型、不 patch DiT，接在原生 H3 采样器前后，Modal 上需把 Clip Bin 媒体库目录指到 Volume。
- **动作建议**：优先试。改动量中等：装包后用 p010 的分镜链做两段续写对拍现 xfade 版，重点看脸与台词口型；故事板 UI 在 Modal 无头环境用不上，只取续写+连续解码节点。

### 5. ComfyUI-Mie-Tela v0.22.0：Tela C++/CUDA 引擎的 ComfyUI 封装继续迭代
- **链接/作者/日期**：目录 trending 170★/+14（12-17 版）；v0.22.0 于 2026-12-17 发布，捆绑 Tela v0.5.23（据 workflowshelf 汇总，仓库原页本期未逐项核）。
- **关键数字**：支持 CUDA 12.8/13.4 双运行时，FL2VA/Ref2VA/Viggle 换人/超分进 ComfyUI，Windows+Linux；无作者加速倍数可引（未查到可核数字，不编）。
- **机制**：把 sfumato-ai 的裸机 C++20/CUDA Tela 推理引擎包成节点，绕开 PyTorch 路径跑 H3；同日还有 tela-Studio v0.7.1 Windows 桌面版（KV prefix caching 常驻）。
- **与你栈的关系**：你的 Modal 栈是 PyTorch ComfyUI，换引擎等于换整条部署与权重格式，B300 的 CUDA 版本还要对齐 13.4 运行时；收益未经你栈验证。
- **动作建议**：等成熟/观察。只在 PTD/Pika 对拍后仍嫌慢时，再在 PC2 4060 上单机试 Tela 速度，不动 Modal 产线。

### 6. 目录新收录次要项（12-17 版，均为低星新包）
- **链接/作者/日期**：[jalberty2018/awesome-comfyui](https://github.com/jalberty2018/awesome-comfyui) 2026-12-17 04:11 UTC 版「added to catalog today」共 17 个。
- **关键数字/机制**：ComfyUI Dataset Workstation（19★，2,275 姿势矩阵+双通道提示词编译的角色 LoRA 数据集工作台）；LTX Fast DiffVAE（1★，作者口径 LTX-2.5 DiffVAE 解码约 2 倍速、峰值显存 -约 40%，你的栈未测）；Director Chat（2★）+ Simple H3 Chain（1★）是 H3 提示词导演+场景链的配套小包；其余多为 0★ API 聚合/工具类。
- **与你栈的关系**：Dataset Workstation 与顾总/沈清晚角色 LoRA 数据集整理沾边；LTX Fast DiffVAE 若你跑 LTX-2.5 可留意；H3 小包功能与 PrefixStream/Director 重叠且星数太低。
- **动作建议**：全部先观察不装；Dataset Workstation 等角色 LoRA 立项时再看，改动量届时评估。

## 一句话结论
今天最值得动手的是 PrefixStream 两段续写对拍（短剧接缝）和 PTD 4 步对拍 Pika（图条件未验证是关键风险）；官方侧 Tatami 是 AgentScape 材质管线的现成件，v0.49.2 无原生新模型可跳过。

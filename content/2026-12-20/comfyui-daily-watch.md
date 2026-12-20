# ComfyUI 每日新模型与社区插件 · 2026-12-20

> 覆盖自 2026-12-19 08:03 上期简报以来。awesome-comfyui 目录本期为 2026-12-19 04:10 UTC 版（北京时间 12:10），另加 GitHub 近 48 小时直搜补漏。官方侧先更正上期一处错误：Releases 其实已有 v0.49.3，上期写「仍 v0.49.0」不对；但无新原生模型、changelog 顶部与上期相同。社区侧四条都与 H3 栈直接相关。

## 官方原生支持 / Partner 节点

### 更正：ComfyUI v0.49.3 已于 12-18 打 tag；无新原生模型，Partner 块与上期相同
- **链接/作者/日期**：[github.com/Comfy-Org/ComfyUI/releases/tag/v0.49.3](https://github.com/Comfy-Org/ComfyUI/releases/tag/v0.49.3)，Comfy Org，2026-12-18 19:03 打 tag（commit a75193d）；[docs.comfy.org/changelog](https://docs.comfy.org/changelog) 顶部仍是上期报过的 Seedance 2.6 / Quiver Arrow 2.5 / Rodin Rigging / HappyWan Prime 4K HDR / Gemini Decision 2 一块，无新增块。
- **关键数字**：v0.49.3 的 release notes 正文只有一行「ComfyUI v0.49.3」，无变更明细；上期那块 Partner 更新大概率即随此版（及 v0.49.1/v0.49.2 补丁线）落地。无新开源模型支持条目——最近的原生新模型仍是 v0.49.0（12-15）的 ACE Music V1 Flash 与 Direct3D-V3-1.1，均已报过。
- **机制**：0.49.x 是补丁线，Partner 节点（云端 API）随补丁滚动更新，不下权重、不占本地显存；原生模型支持走 minor 版。
- **与你栈的关系**：你的 Modal 镜像若钉在 v0.49.0，升到 v0.49.3 只是补丁级、无新模型可跑；Seedance 2.6 等云端节点不进本地栈。
- **动作建议**：不为此单独升级；下次重建 Modal 镜像时顺手带到 v0.49.3 即可，改动量为改一个版本号。注意 FaceRefine 条目里 0.48.0+ 的函数改名坑（见下）。

## 社区插件与模型

### 1. ComfyUI-OrbitX2V v0.8.0：MiniMini-H3 NVFP4 + SageFP8/StepCache，作者口径 1.70×（Blackwell）
- **链接/作者/日期**：[github.com/OrientLuna/ComfyUI-OrbitX2V](https://github.com/OrientLuna/ComfyUI-OrbitX2V)，OrientLuna，v0.8.0 于 2026-12-19 发布；仓库 12-01 建、15★/1 fork，权重在 HF `OrientLuna/MiniMini-H3-NVFP4`。
- **关键数字**：作者口径（RTX 5060 Ti 16GB、你的栈未测）：MiniMini-H3 FL2VA NVFP4 端到端 278.27s→164.09s（1.70×，0 fallback），Ref2VA 276.93s→166.07s（1.67×，6 次音频否决）；H3 VAE decode 13.85s→3.85s（3.60×，显存 −54.3%）；LTX-2.5 22B VAE decode 39.93s→28.40s。NVFP4 检查点 FL2VA/Ref2VA 各 11.95 GiB（NVFP4+SVDQuant r=32），物理 10GB 卡可端到端跑（MiniMini-H3 轻量配置 8.40 GiB）。
- **机制**：自有推理引擎 orbit-x2v 的 ComfyUI 前端，不是给官方权重打 patch——权重是作者重打包的 MiniMini 系（SVDQuant/W4A8/NVFP4 混合量化，原生 Load Diffusion Model 加载不了，必须走它的 OrbitX2VLoadDiT/LoadH3UNET 节点）；加速三件套：音频守卫的 step_cache（跳步时音频漂移就否决）、OrbitX2VFastVAEDecode、RTX 50 系专属 sage_fp8_attention。关键护栏：4–8 步蒸馏检查点自动禁用 StepCache/SageFP8 跳步，防质量崩。
- **与你栈的关系**：PRO 6000 是 Blackwell（sm_120），NVFP4+SageFP8 这条路理论上吃得满；但你的产线是 BF16+Pika 6 步——6 步正落在它的自动护栏区，跳步加速对你大概率自动关闭，剩下的收益只有 FastVAEDecode 和换 NVFP4 权重本身（11.95 GiB vs BF16 约 90GB 级，代价是量化质量未知、无独立基准）。B300（sm_103）不在其已验证矩阵内（只验到 RTX 30/40/50 与 UMA）。与昨天 Accelerator 的结论同构：低步数蒸馏栈吃不到跳步类加速。
- **动作建议**：观察，不进产线；若想验，只值得在 PRO 6000 上做一次对照实验——同分镜同种子，010 套件 BF16+Pika 6 步 vs MiniMini NVFP4 20 步 fast stack，比总耗时与脸/口型，改动量中等（装节点+orbit-x2v 包+下 11.95 GiB 权重+示例工作流现成）。15★ 太新，引擎与权重双锁定是主要风险。

### 2. Geiru Audio Splitter：一条长音频按 H3 帧格切成逐镜 masked audio latent（目录新收录）
- **链接/作者/日期**：[github.com/roycho87/geiru_cutting_room](https://github.com/roycho87/geiru_cutting_room)，roycho87，GPL-3.0；仓库 2026-12-13 建、29★/6 forks，Comfy Registry v1.2.2 于 12-19 前后更新，awesome-comfyui 12-19 版新收录第一条；作者在 r/StableDiffusion 的发布帖约 488 upvotes/70 评论（12-16）。
- **关键数字**：无权重体积概念——Demucs 分轨、Whisper 转写、ChatterBox 变声三个内置工具首次使用时各自下模型；切分按 H3 帧格 5+17n 帧 @24fps 对齐，clip_frames 为 3 的倍数（如 243/345）时显示绿色表示音频落在 H3 帧格上。作者演示用它串了 58 个 H3 clip 成一支长视频（作者口径，未独立验证）。
- **机制**：一个面板节点集齐录音/多轨编辑/分轨/变声/转写/切分；每跑一次按 shot_number 输出当前镜的音频段 + 用 H3 audio VAE 编码、只解锁指定区间的 masked audio latent，可直接把进采样器的 latent 换掉声音部分——即「整条配音/BGM 先定死，画面逐镜生成去贴音频」，与 H3 原生「音画一起生成」方向相反。Unlock 区间可让 H3 只重做某一段声音、其余锁定。
- **与你栈的关系**：正对短剧/AI MV 的长音频对齐痛点——你现在是分镜图→图生视频→TTS 双人配音后贴，Geiru 是反过来把整条音轨切好逐镜喂 H3、口型在生成时就对齐；ACE Music 出整首歌后逐镜切分也是现成链路。纯节点层，不碰权重与步数，Pika 6 步/PRO 6000/B300 都无兼容问题；代价是引入 Demucs/Whisper/ChatterBox 三套依赖进 Modal 镜像。
- **动作建议**：值得小试，排在昨天 TaoMate/Accelerator 实验之后。改动量小（Manager 装包+示例工作流 Geiru Christmas Special 现成）：拿一段现成 TTS 长音频切 4 镜，验 masked latent 的口型贴合与接缝，再决定是否进短剧流水线。

### 3. ObsSplat：20.21M 参数时空超分+插帧一体，77 MiB，Apache-2.0（目录新收录）
- **链接/作者/日期**：[github.com/latrixlabs/obs-splat](https://github.com/latrixlabs/obs-splat)，LatrixLabs，Apache-2.0；仓库 2026-12-16 建，ComfyUI 节点包 latrixlabs/ComfyUI-ObsSplat 于 12-19 版目录新收录（5★）；权重 HF `LatrixLabs/obs-splat`。
- **关键数字**：20.21M 参数、单文件 77.23 MiB；空间 ×2/×4/×6/×8 与时间 ×1–×8 插帧同一次前向完成。作者口径（你的栈未测）：RTX 5090 上 320×180→1280×720（×4 空间+×8 时间）230.2 FPS，240×135→1920×1080（×8+×2）172.0 FPS，但 720p→1440p ×2 分块只有 3.86 FPS；GoPro ×8 直接超分 32.56 dB PSNR-Y（双三次 26.03）。6.76 MiB LoRA 可做域适配、推理零额外开销。已知失败模式：极低清文字会重建出「像样但错字」。
- **机制**：与 RelayVSR/TaoMate 的扩散式生成超分不同——RAFT 光流+RVRT-128 编码器预测每像素的连续亚像素轨迹，把观测到的真实像素以 FP32 几何 splatting 到高清网格，再加学习残差；细节来自相邻帧的真实观测而非编造。带场景切分检测（不跨硬切插帧）、显存感知分块、ROI 局部放大。
- **与你栈的关系**：定位是真实相机 footage（监控/手持/无人机/档案），作者明确说 AI 生成视频（Wan/LTX 类）还没充分测过、正在向社区征集结果——对短剧 H3 成片属于未验证域；但 77 MiB+Apache 可商用+插帧一体，与 TaoMate（参考引导、禁商用上游）正好互补：ObsSplat 适合快速预览/补帧，TaoMate 适合终版细节。PRO 6000 上跑它绰绰有余，瓶颈在 720p 以上分块的吞吐。
- **动作建议**：便宜值得一测。改动量极小（pip 包/节点+77 MiB 权重）：拿一段 p010 成片跑 ×2+×2 插帧，与 TaoMate 同片对拍脸与字幕区——顺带回答作者的问题（AI 视频域表现），结果决定它进不进后期链。

### 4. ComfyUI-H3-FaceRefine v1.1.3：修 0.48.0+ 上 Per-Frame Denoise 只生效一半的坑（691★ 包更新）
- **链接/作者/日期**：[github.com/Carasibana/ComfyUI-H3-FaceRefine](https://github.com/Carasibana/ComfyUI-H3-FaceRefine)，Carasibana，MIT；691★/70 forks（8-12 建仓的老包），v1.1.3 为 12-19 目录「pushed today」更新（目录抓取时 pushed 约 4 小时前）。
- **关键数字**：无新权重，只需自备人脸检测模型（如 face_yolov8m.pt 放 models/ultralytics/bbox/）；画布默认 768×768（H3 原生短边）、自动模式下限 512×512。修复内容：ComfyUI 0.48.0 改名了一个它依赖的函数，导致 H3 Per-Frame Denoise 对模型的改动只生效一半，multiplier<1.0 处 refined 脸上留条纹与噪点——作者明说「0.48.0+ 上用旧版 refine 过的都值得重渲」；新版若再遇同类改名会不打 patch 并在报告里打 !! 警告。
- **机制**：Impact Pack FaceDetailer 的视频版——逐帧检测跟踪人脸、裁成填满画布的特写、让 H3 低强度重绘、只把脸贴回原片；小脸画不好是「头占画面比例」问题而非分辨率问题，720p 以上照样糊，所以必须裁大重绘。v1.1.0 起带硬切检测与逐镜选脸，v1.1.2 修了丢主体时跳到别人脸上的跟踪 bug。
- **与你栈的关系**：短剧竖屏中远景镜头（大堂、梧桐大道、雨夜全景）正是小脸场景，顾总/沈清晚的脸在远景糊掉时这是现成解法，且只重绘脸部区域、比整镜重生成便宜；与 TaoMate 超分分工不同（FaceRefine 修脸、TaoMate 升整帧）。注意它跑的是 H3 本体再生成，Pika 6 步 LoRA 需按步数对齐加载，示例工作流默认 8 步 turbo。
- **动作建议**：若装，直接装 v1.1.3 并避开旧版；改动量小（装包+下检测模型+示例工作流，需 VideoHelperSuite/Impact Pack 配合）。先拿一段远景镜头验跟踪稳定性（框抖则脸「沸腾」），过关再进短剧后期；你没用过旧版则无重渲负担。

### 5. 目录与直搜次要项
- **链接/作者/日期**：[jalberty2018/awesome-comfyui](https://github.com/jalberty2018/awesome-comfyui) 2026-12-19 04:10 UTC 版；HF `strangelab/Qwen-Image-2.1-ComfyUI-Text-Encoder-GGUF`（2026-12-19 发布）；[github.com/darksidewalker/dasiwa-quant-station](https://github.com/darksidewalker/dasiwa-quant-station)（8★，12-19 更新）。
- **关键数字/机制**：目录新收录其余多为 0–1★：TelaBridge（1★，Tela 引擎 H3 Ref2VA 帧钉桥接两 clip/向前延长——与你 12-18 报过的 Mie-Tela 同生态，太新）、ComfyUI-Aegio（1★）、WhispCut（0★）；trending 头部是 MOSS-Image 3321★/+6、rgthree +5 等老包，无新面孔。strangelab 这次是 Qwen-Image 2.1 的文本编码器 GGUF 单文件 6.01 GB（Q4+Q8 attention，作者口径八图 conditioning 与 INT8 参考均值一致性 0.9670），比昨天报的 Edit 版是另一条线，只对低显存有意义。DaSiWa Quant Station 是本地量化/LoRA 合并工作台（GGUF+safetensors，含 H3 NVFP4 HQ 混合档、Diffusers→ComfyUI H3 LoRA 键名转换），8★ 太新但方向与你量化选型相关。
- **与你栈的关系**：TelaBridge 等 Tela 生态成熟再看；Qwen 编码器 GGUF 对 PRO 6000 无意义；DaSiWa 的 H3 LoRA 格式转换若将来要把 Diffusers 格式 LoRA 搬进 ComfyUI 可回头找它。
- **动作建议**：全部观察不装，改动量为零。

## 一句话结论
官方只有 v0.49.3 补丁更正、无新原生模型；今天最值得动手的是 Geiru Audio Splitter 反转短剧音画对齐方向小试一轮，ObsSplat 以 77 MiB 成本与 TaoMate 对拍，FaceRefine v1.1.3 是远景小脸的现成解法（装就装新版），OrbitX2V 的 1.70× 在你的 Pika 6 步护栏区大概率自动关闭、只观察。

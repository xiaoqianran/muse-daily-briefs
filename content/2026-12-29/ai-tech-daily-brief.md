# AI 技术每日简报 · 2026-12-29

## 重要邮件晨检

扫了过去约 24 小时共 14 封，过滤掉 3 封（Discord 提及、Substack、Instagram 通知），剩下 11 封同属 1 件事、需你知晓：**npm 上 AgentScape 七个包的 1.3.0 已全部正式发布**（12-28 11:01–22:35，含 staged 转正式的四包）。无需你动作；只剩 registry 上 latest 标签与 shasum 还没回查这一项尾巴。

## 今日 7 条（按与你的栈相关性排序）

arXiv 增量：假期批次未见新宣布，扫到的最新仍是 12-24 提交的 2612.414xx 一批（昨日水位 2612.41448），本期无 arXiv 条目，水位不变。3D/视频/机器人今天超配额 1 条，因为机器人线同日有两条真进展（DM1-Flash 开源权重、Hypa 接口设计），挤掉的是 Agent 工具类的 Hermes/Qwen Code 版本更新。

### 1. ModelsLab H3 Native-1088p-DWD：Ref2VA 原生 1920×1088 的 LoRA + 无解码器解码头（事件类，12-28 上 HF）

- 一手链接：https://huggingface.co/ModelsLab/MiniMax-H3-Native1088p-DWD
- 关键数字（作者口径，无第三方复测，发布当日 HF 显示 0 下载）：rank-32 LoRA 覆盖全部 50 个 DiT block、合并 scale=0.40；589M DWD 解码头，held-out 1088p PSNR 33.59 dB、LPIPS 0.0131，5 秒片解码 0.82s、省 5.2GB 显存；其 v40 栈在 B200 上 5s/1920×1088 总耗时 23.3–25.1s，15s 为 140.3s、峰值显存 <70GB（Qwen 卸载、96GB 卡）。
- 机制：不走超分，LoRA 直接把 Ref2VA 的生成分辨率抬到 1088p 并在 FP32 下永久合并（运行时零开销），再用从 pi-H3 1.5 DWD 初始化、蒸馏出来的小头替代 VAE 解码，绕开 H3 本地权重 768p 的上限。
- 动作：等。数字全是作者自报且栈里有 MXFP8+AOTInductor+Sol-Attn 一整套自研件，单拿 LoRA+DWD 在你的 Pika 6 步链路上效果未知；等社区同种子复测或 ComfyUI 节点出现再测，成本是下载权重+一次对照跑。注：同刻 ComfyUI 简报若报它，角度是节点可用性，这里是生产栈数字可信度。

### 2. SGLang-Diffusion PR #62459：H3 VAE 只载编码器，训练侧省掉 93% 的 VAE 体积（工程类，12-28 提 PR，未合并）

- 链接：https://www.bestblogs.dev/en/article/f3a20bb21c （二手，未核一手 PR 页；PR 为 sgl-project/sglang #62459，作者 hzh0512）
- 关键数字（PR 描述口径）：H3 视频 VAE 解码器 2.42B 参数，fp32 9.03GiB / bf16 4.51GiB，占整个视频 VAE fp32 体积 9.70GiB 的 93%，另有 0.24GiB 音频 BigVGAN 解码器。
- 机制：给 VAELoadMode 加 encoder_only 模式并支持 H3 VAE 部分加载——扩散 RL rollout 里 ref2va/i2v/i2i 只需编码器把参考素材变 latent，解码器根本不调用，载了纯浪费显存。
- 动作：借思路、等合并。对你推理侧的启示是同一笔账：只做参考编码的阶段不该常驻解码器；你 010 首任务加载慢的账里 VAE 解码器占多少，值得按这个数核一遍。合并前不建议跟 PR 分支。

### 3. Aura3D：宣称 95.5% Three.js r187 parity 的 AI 原生 WebGPU 引擎（事件类，12-28 建仓）

- 一手链接：https://github.com/auraoneai/aura3d
- 关键数字（作者口径，未实测）：7★、MIT、TypeScript；最小启动 34.84KB gz（称比 Three.js 小 3.7 倍），自带 WebGPU+WebGL2 渲染器（无 three 依赖）、Rapier 物理、typed GLB 资产。
- 机制：卖点不是渲染而是「给 coding agent 的声明式场景 API」——把 Three.js 的命令式拼装换成类型化场景描述，agent 写场景像写数据。
- 动作：忽略本体、借 API 形态。7★ 新仓的 parity 数字不可信，但「agent 写声明式场景」正是 AgentScape 能力层要回答的问题，半小时读它的场景 API 设计够了，不要引入依赖。

### 4. DM1-Flash：5B 具身模型开源，Thinking/Non-Thinking 双模式，推理镜像直接支持 RTX PRO 6000（事件类，12-28 发布）

- 一手链接：https://huggingface.co/Dexmal/DM1-Flash
- 关键数字（厂商口径）：约 5B 参数（基于 Qwen3.5-4B 的说法见二手报道，模型卡只写 5B）；178 个真机任务×3 布局共 534 次，Thinking 模式成功 336 次=62.92%，关思考 54.87%，上一代 DM0.5 为 24.16%；Apache-2.0，Dexinf 镜像支持 RTX 4090 / H100 80GB / RTX PRO 6000 Blackwell，另有 vLLM-Omni 部署路径。
- 机制：具身思维链（ECoT）和动作生成联合训练——先生成任务理解与行动计划再出连续动作，统一跨机型末端动作表示做零样本迁移；Non-Thinking 模式跳过推理直接出动作换延迟。
- 动作：等/可测。PRO 6000 在官方支持列表里意味着 Modal 上能原样跑，但你没有机器人本体，测的只能是推理延迟与动作输出格式；价值在 ECoT 的数据配比和统一动作表示，读技术报告即可，不必起 GPU。

### 5. 腾讯混元 Hypa：不改 Claude Code/Codex 框架，五接口操控机器人（事件类，12-28 发布，二手，未核一手）

- 链接：https://tech.ifeng.com/c/8zEVbgVvwYy （IT之家转述；未找到论文/代码/项目页一手源，腾讯称拟开源框架、无日期无许可）
- 关键数字（腾讯口径，全部仿真）：Hy4 基座混 30 万条通用 agent 轨迹+10 万条机器人轨迹训出 Hy4-Hypa；RoboDojo+RoboTwin 2.0 C2R 双臂桌面仿真平均成功率 34.0%→64.7%，单场景 token 1403 万→476 万（−66%），单任务成本 $1.28→$0.52（−59%）。
- 机制：/spec、/status、/observe、/act 等五个基础接口把机器人变成 coding agent 的工具面，不给物体精确位置和完成判定等特权信息，逼模型靠视觉观测自判进度；AutoRoboTask 用编程 agent 自动搭仿真场景、设计任务、验证结果造数据。
- 动作：借接口设计。这与 AgentScape「AI 操作真实状态且可证明」是同一命题的机器人版：五接口的切分和「不给特权信息」原则可以直接对照你的能力层设计；模型和代码没放出前不投入更多。

### 6. Modal 锁 576 张 Rubin：$171.6M 五年租约，2027-06-15 目标上线（事件类，12-17 签约、12-23 8-K 披露客户名，补报）

- 链接：https://www.rapidticker.com/news/dgxx-sec-filing-d7dea0 （Digi Power X 的 Form 8-K 转载页；一手为 SEC EDGAR 12-23 申报）
- 关键数字（申报口径）：8 台 Vera Rubin VR200 NVL72 机柜共 576 张 Rubin GPU，Buffalo 数据中心，60 个月总价约 $171.6M，用不用都付固定月费，预付约 $42.9M 分两期抵扣；服务期从验收起算，目标 2027-06-15。
- 机制：Modal 提前一年半锁下一代卡的整柜容量，等于把 Rubin 的供给风险转成固定成本；对用户的含义是 2027 年中 Modal 大概率上 Rubin 档位，届时你的 CUDA 镜像版本（Rubin 需更新的 CUDA 栈）要提前对齐。
- 动作：等。短期价格和可用性不变；记一个 2027 年中的检查点：Rubin 上架时核 Modal 定价与你的镜像 CUDA 版本是否跟得上。

### 7. DT-OCR-1.0：0.8B 文档 OCR 开源，OmniDocBench 自报 97.83（事件类，12-28 权重与代码放出）

- 一手链接：https://github.com/ant-research/DT-OCR
- 关键数字（厂商口径）：0.8B、Qwen3.5 微调、Apache-2.0、权重约 1.71GB 非 gated；OmniDocBench v1.6（1,651 页）综合 97.83、公式 98.90、表格结构 97.11/98.75，技术报告未出；整页解析需另配 PP-DocLayoutV4 版面模型。
- 机制：两段式——版面模型先切块定阅读顺序，0.8B VLM 只读块（文本/表格转 HTML/公式转 LaTeX），小模型不扛整页定位，输出 Markdown+结构化 JSON。
- 动作：可测。1.71GB 本地就能跑，拿你 Word 保真编辑线的真实扫描件/表格页跑一遍对照现有方案，成本半小时；分数是自报，自己的样本说了算。

## 扫过未选

- DexTacWAM（触觉世界动作模型，70.6 vs 38.0）：实为 2026-09 的 arXiv:2609.24976，12-28 被周刊再提，旧闻不报。
- DSpine2 Qwen4-35B-A3B 草稿模型：权重 12-17/18 已上 HF，12-28 只是聚合站重列；你 SGLang 档若要加投机解码它仍是候选（0.6B、SGLang 1.0.0 插件），但不是新闻。
- Hermes Agent v1.1.2（12-28，343 PR 滚动发布）、Qwen Code v0.33.1：纯版本滚动，无与你栈直接相关的新机制。
- 宇树 Dex5-S 转笔/视觉遥操双仓开源（12-28 宣布，BSD-3）：仿真成功率 93.4%（厂商口径），但真机部署代码未放出、遥操依赖闭源桥，与你栈弱相关。
- Modal 平台本身：12-28 无新功能/新卡/调价（changelog 最新仍是 Windows Sandboxes Beta 等旧条目）；GPU 价格未见变化。
- Duo 1.2 全双工多模态权重（12-27/28）：实时音视频方向与当前栈弱相关，留 HF 日报角度。

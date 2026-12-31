# AI 技术每日简报 · 2026-12-31

## 邮件晨检
扫了过去约 24 小时共 7 封，过滤 5 封（营销/摘要/周刊类），剩 2 条需知晓：① LiveKit 来信（12-30 22:13）：2027-01-29 起较新 OpenAI 模型在 LiveKit Inference 上仅对已验证账号保留零数据保留（ZDR），你的账号属未验证、将转 safety retention，免费 Build 也不再含 ZDR；2027-01-15 起 OpenAI 模型仅限其支持国家。若在用且需 ZDR，须在 1-29 前改用标 ZDR 的模型或书面反对——是否在用仍未确认，手动打开官网核对，别点邮件链接。② Kaggle 提醒 NFL Big Data Bowl 2027 约一周后截止（你已参赛）。另顺带：Microsoft Copilot 保历史的登录期限就是今天 2026-12-31，此前未确认是否已登录。

## 今日条目

### 1. Qwen-Image-3.5 发布：只有 API，没有开源权重（12-30 HN 速览已提，今日补官方定价与机制）
- 一手：[Qwen 官方博客](https://qwen.ai/blog?id=qwen-image-3.5)；[Model Studio 官方文档](https://docs.modelstudio.console.alibabacloud.com/en/model-studio/qwen-image-3-5)
- 数字（官方口径）：12-30 发布；单次最多 10 张参考图，称 100+ 轮迭代编辑保持像素级一致，原生 RGBA 透明图；International 输入图 $0.008/张、1K 输出 $0.012/张、2K $0.024/张，限速 60 RPM。参数量与可复现评测未公布。
- 机制：文生图/图生图/多轮编辑统一为一个模型，官方称新 agentic architecture，支持区域选择、mask、画笔标注与 prompt rewriting，不再支持负向提示词；发布页只指向 Model Studio，未宣布 HF/ModelScope 权重。
- 动作：可小额测 API（1 张参考图出 1K 约 $0.020/张），对短剧角色一致性和透明素材有参考价值；本地 ComfyUI/Modal 继续用现有开源 Qwen-Image，不要为 3.5 预留部署工时。

### 2. Tandem：MiniMax-H3-Image 在 AMD 核显+NPU 上的双引擎推理，冷启动 4.48×
- 一手：[arXiv:2612.46549](https://arxiv.org/abs/2612.46549)（12-29 提交，本批增量宣布）
- 数字（作者口径）：跑 Comfy-Org 的 W8A8 ConvRot 版 H3-Image，DiT+编码器共 48.1GB；2048²、6 步冷启动 135.53s→30.28s（4.48×，对比 SGLang int8）、去噪 35.83s→26.76s（1.34×）；1024² 冷启动 111.31s→8.94s（12.46×）。质量只与 SGLang int8 同权重比 PSNR，未评 bf16，5-prompt 小样本。
- 机制：在 Ryzen AI MAX+ 395（128GB 统一内存）上从零写推理：线性投影走 int8 权重+激活、256 路 Hadamard 旋转+逐通道 scale，注意力/VAE 留 bf16；核显与 NPU 分担 int8 GEMM，单次舍入保证双引擎与纯核显逐位一致。冷启动靠 256B 对齐 safetensors + mmap 零拷贝映射。
- 动作：借机制不装——「对齐打包+mmap 映射治冷启动」正对 Modal 010 慢初始化；AMD 平台本身不能搬到 NVIDIA。

### 3. SGLang 两条高危公告入库 GitHub Advisory（12-30 审核通过，非新漏洞）
- 来源：[CVE-2026-15978 报道](https://securityreview.com/news/sglang-1-0-0-fixes-flaws-that-let-unauthenticated-users-steal-or-replace-model)；[CVE-2026-15977 报道](https://securityreview.com/news/github-rates-sglang-flaw-that-could-expose-api-keys-as-high-severity)（二手，未核 GitHub Advisory 一手页；编号 GHSA-cpqq-22v3-2wfm / GHSA-r8xv-p3w3-58q4）
- 数字（Advisory 口径，经二手核对）：权重窃取/篡改 CVSS 9.1，影响 sglang >=0.4.0、<1.0.0；/server_info 泄露 API key 为 CVSS 7.5，影响 >=0.5.8、<1.0.0；均在 1.0.0 修复，当前稳定 1.0.1。维护者公告原发 12-16，12-30 新增的是审核入库。
- 机制：无 API key 启动时，权重传输端点可把攻击者地址加入 distributed process group 广播/替换权重；1.0.0 起相关路由强制 admin API key，未配置返回 403，server-info 对密钥做 redacted。
- 动作：先核对 Modal 上 SGLang 022 镜像实际版本；若仍是 0.x 且端口可达，升级到 ≥1.0.0、封 /server_info、轮换可能暴露的 key。成本是镜像重建+一次 smoke，不是 GPU 长跑。

### 4. PixelWorld：不用扩散、不用物理引擎，LLM 写代码直接出像素帧
- 一手：[arXiv:2612.47147](https://arxiv.org/abs/2612.47147)（12-29 提交）
- 数字（作者口径）：9 个基准上配 GPT-6.3-Astra 在主要指标胜全部对比的扩散与混合基线；评了 14 个 LLM 骨干；称成本低于商用视频 API。摘要未给具体分数，不补。
- 机制：「pixel programming」——LLM 写 Python 代码，既算场景动力学又直接输出原始 RGB 帧，免训练、无视觉 token；物理一致性来自代码执行而非像素先验。
- 动作：借——与 AgentScape「一切可交互+可验证」同构，代码即世界状态；不替代 H3 写实生成，但可用现有 LLM 零成本试一个物理小场景做概念验证。

### 5. Vernier3D：3D 分割该给 agent 测量用，不是给人看 mIoU
- 一手：[arXiv:2612.45964](https://arxiv.org/abs/2612.45964)（12-29 提交）
- 数字（作者口径）：5/5 个真实 3DGS 分割器上比 SOR+Q-OBB 高 +12.0pp 且快 15.9×；ScanNet 椅面 MAE 1.52cm；冻结 VLM 在 VSI-Bench 90.1%（比先前 3D agent 高 +12.5–56.1pp）。
- 机制：指出经典 3D 分割优化给人看的 mIoU，导致包围盒/离群点/盲信三类系统性失败；免训练层 = 去浮点表面基准+校准区间、五种解析测量仪器、视差最优视觉见证验证，套在冻结 2D VLM 外。
- 动作：借——校准区间+见证验证可对应 AgentScape 的 verification loop，OBB 离群点崩溃正是 PartColliderPass 要防的；代码可用性未确认，先读论文。

### 6. ABot-Sim 0（阿里高德）：3,520 个可交互 3D 物体开源，纯仿真训练真机 >90%
- 一手：[arXiv:2612.45318](https://arxiv.org/abs/2612.45318)（12-28 提交）；[HF 数据集](https://huggingface.co/datasets/acvlab/ABot-Sim-0-Assets)（12-30 资产开源/官宣为今日增量）
- 数字（作者/厂商口径）：3,520 个 3D 物体 + 34 个可编辑室内环境，CC BY-NC-SA 4.0 非商用；仅仿真示范微调、货架上架与拣选真机成功率 >90%（arXiv 口径；91.67% 为高德新闻稿口径，约 1,000 条纯仿真轨迹）。
- 机制：Real2Sim2Real——组件化建模保留可动部件的部件级交互（柜门、把手单独建模）+ 3DGS 重建室内场景且可编辑（挪货架、改光照不重建）+ agent 写并验证任务程序批量生成轨迹。
- 动作：价值在可交互 3D 资产库——GLB/USD 可直接进 AgentScape 做 part/joint 证据测试素材；只抽单个场景验证部件标注质量，别整包拉（总大小未标）。

### 7. llama.cpp b13841：HY4/HY4.1 Flash 原生 DFly 投机解码
- 一手：[llama.cpp Release b13841](https://github.com/ggml-org/llama.cpp/releases/tag/b13841)（12-30 发布，北京时间 12-31 凌晨）
- 数字（贡献者/PR 口径，非独立实测）：每 block 草拟 5 tokens；RTX PRO 6000 上 HY4 Flash 单 slot 83.42→169.09 tok/s。4 并发那组测试早于最终 patch，不能当最终成绩，也不能外推到 HY4.1。
- 机制：DFly2 用 target 模型的 normalized state 与 sparse MLA rows 生成草稿，临时 block 不进 target KV cache，由原 verifier 回滚错误 token；支持跨 slot 批量草稿，新增 convert 导出草稿文件。
- 动作：有 HY4 GGUF 才值得测，否则忽略——需要主模型+兼容 DFly companion，不是升级就自动加速；价值在验证「大 MoE 自带小草稿头+本地引擎原生接入」路线。

## 扫过未选 / 平台面
- Modal：12-30/31 无新 GPU、新功能或调价（changelog 最新仍 12-14 Windows Sandboxes Beta，SDK 1.7.1）；现价 B300 $8.99/h、RTX PRO 6000 $3.39/h、L40S $1.99/h 不变。
- arXiv 本批还扫过：Open-World Video World Models（2612.45474，物体绕行保持率仅 38%、3D 引导可修，3D 配额让位）、MixWorld（2612.47093）、TetraBack（2612.45839，MXFP4 QAT 的 RMSNorm 膨胀诊断）、CGPL（2612.46251，3.1–4.5M 策略）。水位推进至 2612.47147。
- HyperXR 的 H3 合并权重（12-31 05:40 新建仓）README 质量指标是未填占位符、零验证，让给 ComfyUI 线；Bravikron H3 Director 0.13.0 同理让出。

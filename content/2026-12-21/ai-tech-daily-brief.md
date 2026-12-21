# AI 技术每日简报 · 2026-12-21

**邮件晨检**：扫过去约 24 小时共 3 封，过滤 3 封（Substack 周报摘要、Discord 提及通知、Spitfire Audio 促销），无新增账号安全/到期/账单待处理。顺带提醒：昨日已报的 Spitfire 愿望单抽奖今天 17:00 截止，要参加就登录官网存至少一个单独音源库进愿望单（别点邮件链接）。

**扫描说明**：窗口为 12-20 08:03 至 12-21 08:03（周日到周一晨）。arXiv 周末无新宣布批次，周一批次尚未宣布，本期无新增 arXiv 条目，只补报一篇上批漏掉的 WorldAtlas；其余补报条目均标明真实日期。GPU/Modal 已扫：Modal 无 12-20 新发布（SDK 最新仍为 12-16 的 1.7.1），无可核实的新卡/调价。入选 7 条，按与你栈的相关性排序。

### 1. DeepSeek 3FS vnext：纠删码 + 专用 KVCache 客户端（12-18/19 发布，补报）

- 一手链接：https://github.com/deepseek-ai/3FS （vnext 分支，MIT）
- 关键数字（DeepSeek 自报生产数据，未经第三方复现）：专用 300 节点集群存约 100 PiB KVCache，读均值 6.3 TiB/s、峰值 10.8 TiB/s，中位读延迟 14.7ms；一周缓存命中率 V4-Flash 95.0%、V4-Pro 97.6%，TTL 至少 2.7 天（API）/7.7 天（聊天）。
- 机制：vnext 新增两件——纠删码（生产用 10+2，10 数据片+2 校验片，磁盘利用率自报 >95%，替代三副本的 33% 可用率）；KVCache 不再当普通文件存，专用客户端直连存储服务的 chunk API，推理路径绕开文件层。
- 动作：**借思路，不部署**。它要 RDMA+FoundationDB+SSD 集群，与你 Modal 单卡栈无关；可迁移的是账本——长上下文 agent 的成本大头是重复 prefill，缓存命中率从 95% 抬到 99% 按其论文测算可砍约 57% 输入成本，你给 CodeBuddy/DeepSeek 路线做提示词缓存设计时按这个量级估。

### 2. Xmax X2.2：200ms 实时视频编辑，1080p 约 $6/小时（12-18/19 发布，补报）

- 一手链接：https://open-platform.xmax.ai/docs/capabilities/realtime-video
- 关键数字（厂商口径，无独立实测）：端到端延迟约 200ms，X2.2 最高 1080p、1 credit/秒约 $6/小时，Flash 720p 约 $3/小时；新账号送 600 credits（约 10 分钟 X2.2）；按连接时长计费，连接一建立就开始烧钱，旧版 X2.0 于 12-27 退役。
- 机制：不生成新片段，而是对直播/摄像头流做逐帧编辑——角色/换装/无绿幕背景/风格化/口型同步由提示词或参考图驱动，WebRTC 接入；厂商称可在消费级 GPU 上跑，但未披露帧率与商用授权条款。
- 动作：**可测，成本低**。用免费 10 分钟拿一段短剧素材试角色一致性与印花/文字保真（它主打卖点），测前先想好提示词，别让计费连接空转；与 H3 离线生成是互补关系（实时互动 vs 精修成片），不替代。

### 3. 优必选 Thinker-RSI 正式发布：世界模型预演 + 双环自改进（12-20 发布；技术报告 arXiv:2612.18668 为 12-11 提交）

- 一手链接：https://arxiv.org/abs/2612.18668v1 ；项目页 https://thinkercosmos.ubtrobot.com/thinker-rsi/
- 关键数字（厂商自报）：Walker C1 真机抓放成功率 6%（3/50）→44%（22/50），其中 10 次靠中途纠错恢复；仿真三基准 RoboDojo 29%→33%（加深度预测 45%）、RoboColiseum 14%→32%、DexJoCo 55%→65%；无价格与交付时间，未开源。
- 机制：三层架构 S2 规划/记忆/检查、S1 技能库（VLA+世界模型 Thinker-WM+Text2Motion）、S0 实时控制；执行前用世界模型把候选动作生成多视角未来帧预演，S2 据此决定跑几步就停下复检；成功片段存多模态记忆、失败转训练数据（Harness RSI 改策略、Policy RSI 改模型）。
- 动作：**借架构，不等开源**。这套「预演—复检—失败入记忆」与 AgentScape 的一切可交互+可验证同构，你的 agent 在世界里执行动作前先模拟、失败案例回灌，正是同一闭环的软件版；数字是小样本自报，别当行业基准引用。

### 4. HumanoidWorld：仿真资产与专家数据合并为单个公开 HF 数据集（12-20 更新）

- 一手链接：https://github.com/NTUMARS/HumanoidWorld
- 关键数字（项目方口径）：Unitree G1+INSPIRE 手 22 个 loco-manipulation 任务，每任务 350 个固定用例、6 类泛化划分（外观/布局/物体几何/初始状态/扫描房间等）；仓库 22★、Apache-2.0，本次更新把资产与数据合并为一个 HF 数据集 ntumars/HumanoidWorld，`scripts/g1.sh --download` 免登录拉取。
- 机制：Newton 物理 + Gaussian-splat 房间 + USD 渲染，SONIC 全身控制器在环；评测代码、资产、专家数据、基线权重此前已于 12-16 放出（论文 arXiv:2612.11498），本次是把分发收拢成单数据集、每文件只存一份。
- 动作：**收藏备查**。你没有 G1 硬件，价值在仿真房间的做法——splat 扫描房间当具身评测环境，与 AgentScape 用 splat 资产搭可交互场景是同一条技术线，需要真实房间资产时可直接拉它的数据看格式。

### 5. WorldAtlas：世界生成统一基准，44 个模型同台（arXiv:2612.29238，12-17 提交、12-18 批次宣布，补报）

- 一手链接：https://arxiv.org/abs/2612.29238v1
- 关键数字（作者口径）：5,000 个图像条件世界规格、960 个时长记忆输入、4,961 条评测参考视频；44 个模型/变体、113 次榜单运行；19 个同时测 30s 与 60s 的模型里，18 个严格动作准确率下降、17 个渲染恢复变差。
- 机制：共享 next-state 协议把每个规格映射到模型原生接口（不支持的控制项显式记录），所有输出统一按视频评测，量生成质量、时空一致性、物理合理性、可控性，外加长时重访记忆测试——把视频生成、显式 3D/4D、交互世界模型拉到同一把尺子下。
- 动作：**借评测维度**。结论对 AgentScape 直接有用：画面好看与世界一致性系统性打架、交互 rollout 局部流畅但丢动作保真；你给世界做验收时照它四维+重访测试列清单，比只看演示视频靠谱。昨日报的天轶 Pelican-Unify 自报 WorldAtlas 第一，就是这个榜。

### 6. SafeDep：一个账号用 fork PR 偷了 9 个开源项目的 CI 密钥（12-18/19 攻击，12-19 报告）

- 一手链接：https://safedep.io/blog/fork-pull-request-secret-theft-gemini-cli-supabase
- 关键数字（SafeDep 调查口径）：账号 massimotest2028 对 11 个项目开 20 个 PR，9 个中招；确认外泄 2 个——Gemini CLI 的 API key 被加密后作为公开 Actions artifact 发布（可下载至 12-25）、Genesis 私有仓信息与密钥名；其余 7 个（Supabase/MUI/Excalidraw 等）预览构建把加密数据发到 ntfy.sh，是否含密钥未确认。PR 多在 8 秒到 2 分钟内被作者自关。
- 机制：不用合并、不用维护者批准——PR 改掉项目自动化必跑的命令（build/test 脚本），CI 或 Vercel/Netlify 预览构建自动执行攻击者脚本；Gemini CLI 的坑是两段 workflow：无密钥的第一段存下 fork 的 commit，带密钥的第二段 checkout 该 commit 并运行。
- 动作：**自查，成本半小时**。你多个公开仓有 CI：检查 workflow 是否在带 secrets 的 job 里 checkout/run fork 代码、预览构建是否需批准、fork PR 的 Actions 权限是否收紧；来路不明 PR 的构建产物与 artifact 一律不当可信。

### 7. Anthropic 下一代 Opus 将拦截 LLM 预训练研究（12-18 官方帖，二手，未核一手）

- 二手链接：https://explainx.ai/blog/anthropic-blocks-pretraining-research-next-opus-slows-llm-rd-gains-december-2026 （官方帖题为 "Expanding our safeguards on AI research"，Sam McCandlish，12-18；本期未取到官方页原文）
- 关键数字：无价格/日期——下一代 Opus 起拦截预训练数据、tokenizer、架构、优化器、scaling 研究（所有模型规模、所有用户默认），拦截可见并回退到旧模型；多数 RL 与 GPU kernel 工作明确不在拦截范围；自 Fable 5.2 起已在训练侧放慢公开模型在 AI 研发上的进步，目标是压在 Opus 5.5 水平附近。
- 机制：请求级拦截 + 训练侧限速双管，理由是 compute multiplier 扩散太快、无法分辨请求者身份；内部模型不受限。
- 动作：**知晓即可**。你的 T4 kernel 与量化学习线不在拦截名单，但架构/预训练类问题今后可能被回退到旧模型——这类问题保留 DeepSeek 等第二路线，与昨日报的生物学误伤是同一教训：单一厂商后端不可全押。

**一句话结论**：周末真增量不多，值钱的是三件——3FS 把 KV 缓存做成一等公民的账本、Thinker-RSI 的预演—复检闭环、SafeDep 的 fork PR 密钥教训；其余为补报与基准，arXiv 周一批次明早再扫。

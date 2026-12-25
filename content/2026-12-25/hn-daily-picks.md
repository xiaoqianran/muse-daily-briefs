# Hacker News 每日精选 · 2026-12-25

扫描范围：front 30（缓存约 7 小时，多为前几日已推条目，只作对照）+ 第 2 页 30（缓存约 2 小时）+ newest 30（19:05 新鲜）+ best 30 + show 30 + ask 30 + active 30，共 210 个位置，含大量重叠。圣诞日新帖明显变少，best/show/ask 里大半是 12-22 至 12-24 已推过的内容，已按去重日志避开。今天给深读 10 篇、速览 20 条；分数/评论数为 18:44–19:06 CST 前后各页快照，不同页缓存时点不一致，同一条在不同页数字可能不同，下文注明取自哪页。

## 深读 10 篇

### 1. 黄仁勋：Nvidia 要做前沿模型公司，但不做聊天机器人
- 链接：原文 vectorwire.ai（具体路径未取到）｜HN https://news.ycombinator.com/item?id=51036170 ｜active 页 1051 分 / 639 评论，约 12 小时前帖
- 关键句：黄仁勋在 No Priors 播客（12-22 发布）说 “With the exception of language, we are the frontier. We define the frontier on every other sector.” 五条开放模型线：Nemotron（语言）、Cosmos（物理 AI）、Groot（人形机器人）、Alpamayo（驾驶）、BioNeMo（生物）。语言上不跟 OpenAI/Anthropic/Google 正面打，目标是 “close, but through that post-training to be super”——Nvidia 做接近前沿的底座，Perplexity、Mistral、Cognition 拿去微调+强化学习。佐证：Mistral 5 Nano/Flash（12-17 开放权重预览，Flash 422B）就是与 Nemotron 团队联合预训练的；Nemotron-4 还没发布，官网最新仍是 Nemotron 3.5，别当现货。
- 另一半更重要：芯片销售改租赁。“Wherever there are questions, we will retain ownership of our technology through the entire supply chain… Rather than selling the product, we're essentially going to be renting the product”，全生命周期监控；另设直报董事会的首席合规官、首次招情报界老兵。12-21 Nvidia 与 SpaceXSI 加入 Frontier Model Forum。
- 评论区：二次报道称 HN 帖里工程师质疑声明显（“卖铲子的下场做模型，客户还敢买铲子吗”一类），也有人认为底座批发模式恰好避开与客户正面竞争。此为转述，未逐条读原评论。
- 动作：收藏备查。跟你直接相关的是两点：一是 Nemotron-4/Cosmos 这类开放底座会进 HF 生态，你的 HF 日报和 Modal 推理选型要盯它的权重许可与 vLLM/SGLang 支持；二是“芯片只租不卖+全程监控”若落地，云 GPU 的可用性与合规边界会变，Modal 上跑的模型来源要留记录。不用读全文，读上面两段够了。

### 2. 开源 AI 阵营在华盛顿组队，第一个靶子是 TRACE Act
- 链接：原文 semafor.com（12-23 报道，具体路径未取到）｜HN 讨论在 active 页 836 分 / 296 评论，约 6 小时前帖（item id 未取到）
- 关键事实：联盟成员包括 Hugging Face CEO Clément Delangue、Mozilla、Finney Foundation（前 Bitcoin Policy Institute，执行董事 Conner Brown 建了协调 Slack）、DeFi Education Fund、Open Intelligence Foundation（Matt White）。TRACE Act（H.R. 11301，12-09 由 Gottheimer 与 Moolenaar 两党提出）要求 HF、GitHub 等平台核验上传/下载“某些来自中国、伊朗、朝鲜等对手方 AI 模型”者的身份，平台违规罚款据报道最高每起 5 万美元。联盟主张管具体用途、不管底层技术；1 月中 DeFi 办面向议员与幕僚的网络安全峰会。
- 背景数字：Nvidia 拟 129.3 亿美元收购 HF（9-03 宣布，另一报道作约 119 亿，两说并存），正受反垄断审查；Semafor 说开源阵营在白宫的朋友比在国会多。TRACE Act 随本届国会 1-03 结束而失效，不重新提出就作废——所以这场仗的真正时点是新国会。
- 评论区：未读原评论，不转述。
- 动作：只读这一条够了，但要记住结论——你每天从 HF 拉中国团队的开放权重（H3 生态、DeepSeek、Kimi、GLM），这类“下载要实名”的法案若在新国会复活，直接影响你的取模型路径。本地已缓存的权重与镜像别删。

### 3. Codex 拒绝写原创 MIDI：Sound 插件的规则写着 “Never compose music yourself”
- 链接：原文 https://github.com/openai/codex/issues/70477 ｜HN https://news.ycombinator.com/item?id=51042083 ｜active 页 426 分 / 180 评论，约 3 小时前帖（另有两帖 #51036911、#51033607，三帖合计 655+ 分）
- 关键句：Sound 插件随附指令原文——“Never compose music yourself, including notation, MIDI or synthesis in code, even as a workaround.” 后面还有 “Don't suggest or switch generators after a failure.” Sound 是 OpenAI 12-23 上线的文本转音频工具，只出最长 3 分钟的 WAV/MP3，没有 MIDI 导出。codex-cli 0.179.0/0.180.0、ChatGPT 的 Astra-6.3/Sol-6.2 都复现：关掉 config.toml 里的 audiogen 技能也不解除拒绝，模型反过来让你重装插件；但写 MIDI 解析器、DSP、导出用户自备音符仍可以——它只拒绝“自己想音符”。付费 API 上同模型还能写 MIDI。
- 评论区与后续：开发者分成三派——技能提示词泄漏、模型层门控、为保 Sound 水印而故意禁符号格式。OpenAI 的 Jason Liu 12-24 在 X 上说 “We're aware and working on it over the holidays”，另一名员工被转述回答“是故意的”，两说未统一，官方 issue 截至 12-25 未回复。
- 动作：跟你的 ACE Music / 短剧配乐线直接相关：可编辑的符号音乐（MIDI/MusicXML）和不可编辑的成品音频是两条产品路线，闭源工具正在把你往后者赶。你的 BGM 流程保留本地/开放模型路线是对的；若用 Codex 写配乐代码，先测它当前版本还让不让写音符序列，别等流程搭完才发现。

### 4. Arm Hackintosh 2.0：128 核 Ampere 裸机跑 macOS 27，自写 Metal 驱动带 AMD RDNA3
- 链接：原文 https://www.jeffgeerling.com/blog/2026/thelio-astra-hackintosh-with-amd-gpu/ ｜HN https://news.ycombinator.com/item?id=51039008 ｜active 页 381 分 / 183 评论，约 8 小时前帖
- 关键数字：System76 Thelio Astra，Ampere Altra Max 128 核、512GB DDR4、128 条 PCIe；XNU 内核硬编码 64 核上限，改内核后跑起 126 核，HPL 双精度 1.6 TFLOPS（与 Linux 全核相当，单颗 M3 Ultra 去年测 1.3）。自写驱动 Windfall（作者自称 vibecoded，靠把渲染日志喂 Claude 调了约一周、几百个故障）支持 AMD Polaris/RDNA2/RDNA3——RDNA3 是苹果自己从没支持过的。树莓派 5 也能跑，插 RX 580 跑 Llama 3.2 3B 的 token 生成快过 M4 Mac mini 丐版；Astra 里 RX 6700 XT 的 Metal 计算快过 M4 Pro。底层靠社区项目 Pectin 与 Project Malum，Xcode、iPhone 模拟器、200k NVMe IOPS、120Hz 双屏都通了，Rosetta 只是“部分能用”。
- 代价写得很直白：必须关 SIP，Apple TV/Messages/Apple Music 用不了，Safari 的 Metal 加速有 bug 会回退 CPU，应用启动慢，单核性能弱。
- 评论区：有驱动开发者在帖里 提供了 Metal 一致性测试套件与 Safari 加速实现参考，作者回复会加入测试（据 HN 摘要站转述）。
- 动作：收藏备查，不用上手。它证明两件事对你有用：一是 AI 辅助写 GPU 驱动已经能在一周内啃下几百个渲染故障——你以后碰 CUDA/驱动层问题，日志喂模型的打法成立；二是“非苹果 Arm + 独显跑 Metal”让本地大内存推理多了一条野路子，但成熟度离生产还远，Modal 路线不动。

### 5. anacron 后门藏了一年：伪装成哈希校验的“安全修复”，以 root 跑 4KB 载荷
- 链接：原文 oss-security 邮件（openwall.com）｜HN https://news.ycombinator.com/item?id=51041924 ｜active 页 211 分 / 38 评论，约 3 小时前帖；综述 https://thehackernews.com/2026/12/google-uncovers-linux-backdoor-hidden.html
- 关键事实：Google 安全研究员 Charlie Schaezlein 审计 Debian 包时发现，anacron 2.3-46 至 2.3-53 带后门，CVE-2026-159651，CVSS 7.0。植入方式：攻击者先提 bug #1120956 要求给 anacron 加脚本哈希校验，再自己提交“修复”commit 2ae4c002；readtab.c 的错误信息表里藏了一串 base64，解出来是某个 4KB 文件的 SHA-256（d7f2db3b…964d01d）；/tmp 下出现恰好 4KB 且哈希吻合的文件时，launch_job 借 setup_mail/message_id_header 的壳把它 execl 成 root 进程，日志里还把这个 job 藏掉。真实载荷至今未知，研究员换成自己的哈希验证了机制能跑 `id > /tmp/backdoor`。
- 影响面：Ubuntu 26.10 默认带（2.3-50ubuntu1）、Debian testing/unstable、Kali；Debian stable 不受影响。Debian 已在 2.3-53.1（unstable）回滚，其余发行版修复在路上；暂无在野利用报告。12-23 已先报 Debian 安全团队，12-24 公开。
- 评论区：未读原评论。机制本身说明问题：只有握有原始载荷的人能触发，这是定向后门，不是人人可打的漏洞；且它藏在发行版维护补丁而非上游 tarball 里——审查最薄的地方。
- 动作：查你自己的机器：PC1/PC2 是 Windows 不受影响；CNB 与任何 Debian/Ubuntu 环境跑 `dpkg -l anacron` 看版本，落在 2.3-46~2.3-53 就升级或卸载。更长期的教训跟你 skills.sh 那条线同源：审查者看到“安全功能”形状的代码最容易放行，你以后审第三方 skill/插件时专门盯这种“加校验”的 diff。

### 6. Say Sans：把英语发音提示做进字体里，字母一个都不动
- 链接：原文 https://adam.am ｜HN https://news.ycombinator.com/item?id=51028540 ｜show 页 234 分 / 124 评论，约 17 小时前帖（active 页快照为 143 分/81 评论，缓存时点不同）
- 关键数字：一个字体文件搞定，1MB zip 含网页版，SIL 开源字体许可，商用免费；输入的文字不出本机。提示是彩色字体字形的一部分：红色小字标在字母上方，不认识的音有固定写法（night 里的 i 标 “eye”，sit 里的 i 标红 “i”），静音字母变灰、重音有标记；滑杆把提示调淡时字母位置纹丝不动。作者在 24,000 个 Wikipedia 词上测，标错率 0.3%。目前只有美式英语，Chrome/Safari/Mac 彩色字体应用可用，Windows 与 Word 未测；行距建议 1.7。
- 评论区：以好评和实用场景为主（语言学习者、给孩子学英语的家长）；主要批评是提示用自创拼写而非 IPA，评论者认为 IPA 是更清楚的标准（据讨论摘要转述）。
- 动作：值得你亲自打开试两分钟——这是“把标注层做进渲染层、内容层不动”的典型，和你做前端 UI/UX 描述学习、短剧字幕/配音标注是同一个思路：标注可调强度、原文不重排。学英语发音也能直接用。下载前注意 Windows 未测。

### 7. BUSE：FUSE 往下一层，用户态块设备，Rust 写的跨平台框架
- 链接：原文 https://github.com/guilt/buse ｜HN https://news.ycombinator.com/item?id=51037202 ｜show 页 79 分 / 37 评论，约 21 小时前帖
- 关键例：一行规格串把后端叠起来——`buse info 'gpt@1:(luks:env:LUKS_KEY:(qcow2:vm.qcow2))'` 直接看加密 qcow2 里的某个分区。底层接各系统原生机制：Linux ublk（进程内 NBD 服务）→ /dev/ublkbN，macOS DiskImages → /dev/diskN，BSD vnode disk，Windows 虚拟磁盘 API（VHD/VHDX）或本地 iSCSI。支持 raw/mem/VHD/VHDX/qcow2（含快照与 backing chain）/VMDK，GPT/MBR/LVM2/md 与 raid0/1/4/5/raidz，LUKS1/2、BitLocker、FileVault 2、VeraCrypt 解锁。核心零运行时依赖，MIT，有预编译静态二进制。作者的出发点是测文件系统/数据库在丢数据、bit-rot、意外断开时的行为，不写内核模块、不开完整 VM。
- 评论区有硬质疑：仓库 12-22 才建，2 天里 18 个 release、已到 v0.15.0、约 36–42 star；评论者直说“这规模不可能是人审过的，大概率 LLM 生成，该披露就披露”，作者回复是 squash 提交、docs/DEVELOP.md 里有说明、还在用另一个项目测它。也有人认真讨论：块设备比网络文件系统被低估，给 Agent 一个可自动扩容的块设备比造复杂网络 FS 简单；反方提醒块设备不能两个主机共享，共享 iSCSI LUN 踩过坑。
- 动作：收藏备查，先别装到生产机器上。它对你的价值在两个点：一是故障注入测存储栈的思路（你的 HF Bucket/本地缓存层以后做可靠性验证可借）；二是评论区这场“AI 生成的系统软件能不能信”的争论，和 AgentScape 要回答的“AI 操作正确且可证明”是同一道题——BUSE 缺的正是可验证证据。

### 8. SVT-AV2 v0.1-rc2：AV2 第一个能用的开源编码器，但还进不了你的流水线
- 链接：原文 https://github.com/AOMediaCodec/SVT-AV2 ｜HN newest 页 2 分 / 1 评论，约 38 分钟前帖（刚上 newest，热度未起；item id 未取到）
- 关键事实：AOMedia 官方项目，BSD-3-Clause-Clear + AOMedia 专利许可；AV2 规格 2026-05-28 定版 v1.0.0、06-09 公布，rc 12-02、rc2 12-15。它不是重写，是把 AV2 编码工具移植进 SVT-AV1 的多线程流水线（画面分析、运动估计、多级模式决策、码率控制）。现在能编：8/10bit YUV/Y4M、4:2:0/4:2:2/4:4:4、preset MRS(-2) 到 M5（默认 M5）、CRF/CQP/capped CRF/VBR 一遍或两遍、2–4 视角多视图、输出 IVF 或裸 OBU。不能编：实时模式直接拒绝（--rtc 被拒）、胶片颗粒合成、HDR 元数据、无损、分割都不支持；选项与 API 随时会变。FFmpeg 上游还没支持，仓库里带 FFmpeg 9.0 的 libsvtav2 补丁系列；输出用参考解码器 avmdec 逐比特校验，dav2d 有实验性 AV2 解码。第三方实测（12-20，Debian 13 ARM64 12 核自编译）称两个 preset 的输出与参考解码逐字节一致，但速度只是测试级，且无官方 benchmark。
- 评论区：只有 1 条，未读。
- 动作：只收藏，不试。你的短剧/H3 流水线现在是 H.264/HEVC 交付，AV2 的意义在一年后：同画质更小文件、免版税。等 FFmpeg 上游合并 libsvtav2、且主流播放器能解，再拿一条 p 系列成片做同码率对比。现在装它只能编出没人能播的 IVF。

### 9. fast-prompt-guard：1.15MB 纯 TypeScript 提示注入分类器，0.146ms 一次
- 链接：原文 https://github.com/anthod0/fast-prompt-guard ｜HN https://news.ycombinator.com/item?id=51039292 ｜show 页 14 分 / 3 评论，约 18 小时前帖；模型卡 https://huggingface.co/anthod0/fast-prompt-guard
- 关键数字：base 1.15MB、tiny 296KB，零运行时依赖，浏览器/边缘 Worker/Node 都能跑，MIT。作者自报三基准 macro ROC-AUC：base 0.8763、tiny 0.8761（小 4 倍几乎不掉分）；分项看 AgentDojo（工作区+Slack 的间接注入）最弱，base 0.8107、5% 误报下召回 48.0%，tiny 反而 0.8371/52.4%；MCPTox 0.9101、TensorTrust 0.9080；NotInject 不误拦率 99.4%/100%。延迟是“估计中位”0.146ms，不是实测 p99。只管英文，直接越狱+工具输出/MCP 描述/长文档里的间接注入；领域交易与物理设备控制明确不在范围。
- 评论区：有人拿 demo 试，称 Gandalf 式老技巧就能骗过；作者坦承只看文本分不清“注入的命令”和“用户真想要的”，所以聚焦隐藏指令与危险动作。另一条长评论更值钱：别看 macro 一个数，要分开报攻击召回、良性文本误报（README 里正常出现 ignore 之类）、p99 延迟；跨语言（中/俄/德）与 base64/零宽字符拆分是这类 1MB 模型通常漏的；且 clean 提示有约 12.39% 进 check 档，等于 8 条干净工具输出 1 条要复核——0.146ms 的便宜会被复核成本吃掉。
- 动作：这是你喜欢的 tiny ML 路线，且正对 Agent 工程：以后给 AgentScape 或自己的 Agent 工具链接入外部内容时，可在工具输出进上下文前加这一层。但先按评论区的方法自己测：拿中文注入、base64 拆分、你自己的工具输出各跑一遍，看误报率再决定。别把 0.8763 当安全保证。

### 10. Ask HN：租 256GB M5 Ultra（$224/月×36）是不是最好的“AI 订阅”
- 链接：HN https://news.ycombinator.com/item?id=51039208 （Ask 帖，无原文）｜active 页 118 分 / 121 评论，约 7 小时前帖（ask 页快照 132 分/126 评论）
- 帖主的账：Mac Studio M5 Ultra 256GB 售价 $10,799，租 $224.16/月×36，期末按售价+税−已付租金买断，约再付 $2,729，等于 0% 分期；设想并发跑 4–7 个 1M 上下文的 Muse Glimmer 做 Agent 群，还能微调小模型，三年后转卖回血。
- 评论区主流意见是劝退，理由很具体：同价 $200 的前沿订阅或便宜的开放模型 API 给的能力远超本地机；本地机 prompt 处理（prefill）慢；要回本得 24/7 跑推理约 4–5 年，还不算电费（有人算加州 $0.45–0.55/kWh、满载约 385W，每天 12 小时约 $55/月）；租赁不能中途取消，提前退要付清剩余租金（一年后退约 $5,380），到期不操作还会自动续扣最多 6 个月。也有人指出 96GB 版同芯片租 $137.35/月，Mistral 5 Nano（约 58.5–63GB）已能装下，256GB 的增量买不到质变——比它强的 6 个开放模型最小也要 258GB，256GB 机器反而装不下、只能重压缩硬塞，长 prompt 读取要 10–25 分钟。支持派只认一条：要隐私/离线/自己掌控工作流，那就买，别用“省钱”说服自己。
- 动作：结论可直接套到你的账上——你已有 L40S 48GB + Modal 按需租卡，这正是评论区说的更优解：大模型靠云端突发算力，本地只跑小模型与调试。以后再有人推“本地大内存一体机=AI 订阅”，先问三个数：prefill 速度、模型装不装得下整权重、能不能随时停付。

## 速览 20 条

1. 荷兰法院被要求停售 Meta 智能眼镜（active 620 分/979 评论）：原告 Consumentenbond 与 Offlimits 主张眼镜让佩戴者无感拍摄路人、违反欧洲隐私法，诉请每日每被告 €100,000 罚款、上限 €1 亿；HN 标题称法院已下令停售，Reuters 11-26 报道时判决预计 12 月中、未确认最终裁定文本。与你有关：AgentScape/摄像头类产品进欧洲市场，隐私合规是硬门槛。https://www.reuters.com/legal/government/dutch-groups-ask-court-halt-meta-smart-glasses-sales-over-privacy-concerns-2026-11-26/
2. Samsung SmartThings API 收费（active 265 分/96 评论）：12-15 起云 API 必须买 Developer Plan，$4.99/月、100,000 次调用/月、最多 10 个应用，且只在 9 个国家卖，Home Assistant 集成首当其冲；App 本身与本地 Edge 驱动仍免费。教训同第 2 篇深读：云 API 说收费就收费，本地优先的集成才抗风险。https://blog.smartthings.com/tag/smartthings-dev-center/
3. Elaris 浏览器 v0.2.0（show 38 分/5 评论）：Rust + GPL-3.0，Arc 式 Spaces/垂直标签/Split View/Peek，但引擎是自研的 Ladybird 而非 Chromium；12-22 首个公开 beta、12-24 到 v0.2.0，约 350 star，作者承认代码 “definitely ai assisted”，只支持 Apple Silicon Mac 与 64 位 Linux。前端 UX 学习的好样本：同一套交互换掉引擎层。https://github.com/elarisbrowser/elaris
4. Organizational AGI 论文 arXiv:2612.31967（newest 1 分/1 评论，12-24 修订 v2）：把 AGI 的单位从单个模型换成能自我演化的 Agent 组织，量化分析 210 个 Agent 架构，结论是自适应通信结构+共享协作规则能赢固定流水线、换成员不掉性能，但复杂企业任务准确率仍陡降。与你的多 Agent 工作流直接相关，只读摘要与第 5 节即可。https://arxiv.org/abs/2612.31967
5. Cloudflare Autonomous WAF（newest 2 分）：针对 ARTEX 这类 Agent 化攻击框架——单请求都无害、攻击藏在跨请求模式里（如依次探 /backup.zip、/.env、/api/admin/users，封 IP 就换 IP+TLS 指纹续上）；轻量 ML 模型每窗口打分 <1ms 先过滤，再上 LLM，闭 beta。与第 9 篇深读同理：防御要看序列，不要只看单条。https://blog.cloudflare.com/autonomous-waf/
6. 一滴血一小时查四种病（active 213 分/97 评论）：Notre Dame 的 immunojanus 微粒（半边抗体、半边荧光，1 微米）测血液外泌体，10 微升血、10–60 分钟，87 份血浆盲测对结直肠癌/胶质母细胞瘤/胰腺癌/阿尔茨海默的准确率 90–99%，发在 Nature Biomedical Engineering。样本只有 87，别当临床结论；机制（布朗运动读数）值得看。https://news.nd.edu/news/new-technology-can-diagnose-four-deadly-diseases-in-an-hour/
7. Wikimile：Wikipedia 版 Pokémon Go（show 82 分/24 评论）：到真实地点解锁附近词条。给 AgentScape 的启发不在玩法，在“真实地理坐标绑定内容”这层数据组织。https://wikimile.com
8. Ru-re2（show 4 分）：RE2 兼容的正则库，一份实现给 Rust/Python/C++ 三语言。你的工具链里若要防正则回溯型 DoS，RE2 路线是现成答案。https://github.com/curioswitch
9. Speak Cinema（show 4 分）：教电影摄影术语、专为写提示词用。你的短剧/H3 提示词正缺这套镜头语言词表，打开扫一遍术语表即可。https://interjectedfuture.com
10. 不旋转地数树旋转次数（show 46 分/5 评论）：算法小品，计数而不执行旋转。练数据结构直觉的短文，适合你“小步可视化”的学习节奏。https://enesunal.github.io
11. 70MB 开放权重 HTTP 攻击检测模型（newest 2 分）：与第 9 篇深读对照——同样是安全分类器，一个 1.15MB 跑浏览器、一个 70MB 跑服务端，体积差 60 倍换什么精度，值得点开看它的评测口径。https://tryelliot.app
12. Oxium（newest 1 分）：开源、Rust 写的移动自动化引擎。Agent 操作手机这条线的新玩家，与你 AgentDock 操作 PC 的思路对照看。https://github.com/mstieblov
13. IncidentLab（newest 1 分）：Show HN，亲手制造并修复惊群（thundering herd）、重试风暴、脑裂三类分布式故障的实验场。你的简报推送/并发任务以后做故障演练可借这个清单。https://github.com/sreenaresh1
14. LARL-1.0 许可证（newest 4 分/1 评论）：要求 AI 训练互惠的版权许可——用我的作品训练，你的模型也要开放。给 daily-assets 选许可时多一个参照系，先看它如何定义“训练”。https://fermi-paradox.space
15. Zig 新浮点解析/格式化实现（newest 1 分）：语言标准库换掉 float 打印与解析，正确舍入这类细节最容易藏 bug。做数值工具时值得知道各语言的现行实现。https://ziglang.org
16. imsg（newest 1 分）：纯 Rust 的 iMessage 协议客户端+CLI+协议手册。逆向闭源协议并写成可读文档的做法，与你拆 OOXML 底层是同一种功夫。https://github.com/ehmo
17. Ode to Header Files（active 96 分/65 评论）：为 C/C++ 头文件唱赞歌。结合你 T4/CUTLASS 的编译体验看，模块化与文本包含的取舍在评论区吵得具体。https://reverberate.org
18. App Store 与软件稀缺的终结（active 66 分/53 评论）：分发成本趋零后，软件从稀缺品变日用品，定价与护城河逻辑随之变。对 AgentScape 这类要找前 5 个用户的产品，是定价背景音。https://manton.org
19. Ravens（show 3 分/1 评论）：在一个 AI 里开的任务，到另一个 AI 里接着做。跨工具任务交接正是你现在 PC1/PC2/云端多线并行的痛点，看它交接的是什么格式的状态。https://ravens.run
20. Ohmywired（show 2 分）：让多个 coding agent 互相说话的工具。与 Ravens 同题：Agent 间通信协议还没定型，现在入场看的是状态与权限怎么传，别只看演示。https://github.com/ohmywired

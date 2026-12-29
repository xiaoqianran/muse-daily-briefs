# 每日视频创作学习 · 2026-12-29

今天 10 条：动作匹配、AE 图形重复、绿幕抠像、自动找切点、深度图控运镜、代码 MV 的确定性随机、齿音处理、音乐改时长、短剧连载组织、歌词具象化案例。其中第 1、5、6 条直接挂你的短剧 / ComfyUI / AI MV，第 1 条是描述训练，第 4 条是 15 分钟小练习。

## 1. 动作匹配剪辑 match on action（描述训练，挂短剧）

- 一手链接：Adobe 连续性剪辑说明 https://www.adobe.com/creativecloud/video/hub/ideas/what-is-continuity-editing-in-film.html
- 长什么样：口语说「她伸手拿杯子，镜头一切，手已经在近景里把杯子端起来了，看不出切过」。专业说法：同一动作在两个景别里各拍完整一遍，剪辑点落在动作进行到约 1/3 处，下一镜头从同一动作相位继续，观众注意力在手上，不在机位变化上。
- 机制与参数：靠动作相位对齐，不靠转场。两个镜头方向一致、不越轴，景别要有明显差别（全景→特写），否则像跳切卡顿。生成侧同理：两段 H3 片段要重叠生成同一动作的起止，剪的时候找同一相位帧。
- 怎么下指令：「顾总中景伸手推开文件，动作到一半切文件特写，手继续把文件推到沈清晚面前；两镜头同方向、动作相位对齐，硬切，不要 xfade。」
- 用在哪 / 别用在哪：短剧里推门、递东西、转身、起身都适合，能省掉生硬的 xfade。动作速度两段差太多、左右手反了就翻车，先统一再剪。
- 思考一句：它省的不是时间，是「假」——xfade 一多观众就知道是拼的，动作匹配让拼接藏进动作里。

## 2. 形状图层重复器 Shape Repeater（AE）

- 一手链接：Adobe Learn《Build custom transitions》https://www.adobe.com/learn/after-effects/web/create-custom-transitions
- 长什么样：一个小矩形，瞬间变成一圈 12 个刻度、或一排等距圆点、或放射状光芒；改一个数，整圈一起变。
- 机制与参数：形状图层 Contents → Add → Repeater，Copies 定份数，Transform: Repeater 1 定每份的增量（默认每份 X 位移 100px）。做圆环：Copies=12，Repeater 的 Rotation=30°（360÷12），Position=0,0，原图形先偏离中心。给 Offset 打关键帧，整圈图案会流动。注意它只重复形状组，不重复图片/文字图层。
- 怎么下指令：「AE 形状图层做 12 份 Repeater，Rotation 增量 30° 成环，Offset 从 0 到 1 用 2 秒 ease-in-out，做 MV 节拍刻度环。」
- 用在哪 / 别用在哪：MV 的节拍环、歌词装饰、片头图形转场。需要每份独立动画时别用它，复制图层才行。
- 思考一句：一个元素生成一整套图案，改版只改一处——这是代码思维在 AE 里的样子，和 Remotion 里 map 数组是同一件事。

## 3. 差值抠像 + 净版 Delta Keyer & Clean Plate（DaVinci Fusion）

- 一手链接：Blackmagic 官方 Fusion 页 https://Www.blackmagicdesign.com/nz/products/davinciresolve/fusion
- 长什么样：绿幕前的人被干净抠出来放到新背景上，头发丝、半透明烟雾边缘不带绿边。
- 机制与参数：Fusion 里 MediaIn → Delta Keyer → Merge 前景。先用 Background Color 吸管采绿；Pre-Matte 先把幕布明暗不均抹平；Matte 页 Threshold 低端抬到背景全黑、高端降到主体无洞；Fringe 页去绿溢色。另有 Clean Plate 节点喂一张空幕布图，专门救反光、头发、烟雾。看 alpha 通道判断：白=保留、黑=去掉、灰=半透。
- 怎么下指令：「Fusion 用 Delta Keyer 抠绿，采色后先 Pre-Matte 匀幕，再调 Threshold 到 alpha 背景全黑主体全白，最后 Fringe 去溢色，不要一上来猛拉 Gain。」
- 用在哪 / 别用在哪：真人绿幕、AI 生成的纯色底素材换背景。背景本身杂乱时它无能为力，那是智能抠像的活（12-18 讲过）。
- 思考一句：抠像质量八成在拍摄/生成时就定了——幕布匀、边缘不反光，后期才有得救。

## 4. 场景切点检测 scene detection（FFmpeg，小练习，挂 daily-assets）

- 一手链接：FFmpeg Cookbook 场景检测 https://www.ffmpeg-cookbook.com/en/articles/scene-detect/
- 长什么样：给它一条成片，它自动吐出每个镜头切换的时间点，还能每个切点存一张图，像自动生成的分镜表。
- 机制与参数：`select='gt(scene,0.35)'`，scene 是 0–1 的帧间差异分，0.3–0.5 是常用区间；或用 `scdet=threshold=10`（0–100 分制，官方建议 8–14，默认 10），两套分数不能混。淡入淡出是渐变，每帧差异都小，会漏检。
- 怎么下指令 / 小练习（15 分钟）：`ffmpeg -i in.mp4 -vf "select='gt(scene,0.35)'" -fps_mode vfr scene_%04d.png` 对一条短剧成片跑一遍，看切点图数量对不对；误检多就升到 0.45，漏检就降到 0.25。
- 用在哪 / 别用在哪：daily-assets 归档前自动拆镜头、质检 xfade 位置、给 MV 参考片拆分镜。快动作多的片子会误报，要人工过一遍缩略图。
- 思考一句：这是「代码管质检」最便宜的一环——先让机器列切点，人只看异常。

## 5. 深度图引导运镜 depth-guided camera control（ComfyUI，挂项目）

- 一手链接：SceneHut 工作流（2026-12-14，社区实测参数，非官方）https://scenehut.com/blog/comfyui-depth-control-camera-motion-workflow
- 长什么样：先有一条灰度深度序列（近白远黑），像幽灵版的房间在转；生成后同一条环绕轨迹变成真实感房间，桌子从椅子前扫过、窗户滑到后面，路径可复现。
- 机制与参数：Blender 粗搭房间动画相机，或手机拍参考运镜后用 DepthAnythingV2 提深度；81 帧 @16fps 约 5 秒（4n+1 帧数）。深度序列进 WanFunControlToVideo 的 control_video，首帧图进 start_image。社区起始值：control strength 0.80–0.90、影响结束点 0.75–0.85，CFG 4.5–5.5、20–25 步 euler/uni_pc；带加速 LoRA 时 CFG 1.0–1.5。提示词只写光线和材质，不要再写与深度轨迹冲突的运镜词。
- 怎么下指令：「81 帧深度序列控运镜：相机绕椅子弧线左移，首帧图定材质光线，提示词不写运镜；control strength 0.85 先跑一版看轨迹，再调质感。」
- 用在哪 / 别用在哪：短剧里要精确复现的环绕/推进、MV 里多段同轨迹。只是随便动一动时不值得搭深度，提示词运镜或预设运镜模型（12-23 讲过）更便宜；深度边缘抖动会传到成片，先平滑深度序列。
- 思考一句：提示词运镜是「求模型」，深度图运镜是「给模型轨道」——可复现性换来的是多一道预演工序，GPU 钱花在刀刃上。

## 6. 种子随机 deterministic random()（Remotion，挂 AI MV）

- 一手链接：Remotion 官方文档 https://www.remotion.dev/docs/random
- 长什么样：粒子、星点、抖动字幕每次渲染位置一模一样；换个种子，整场粒子换一套排布，但依然可复现。
- 机制与参数：`random('particle-x-3')` 返回 0–1，同种子永远同值。Remotion 多线程并行渲染不同帧段，用 Math.random() 每线程数值不同，粒子会在帧段交界处跳变闪烁。每个元素给独立种子字符串，如 `random(\`x-${i}\`)`、`random(\`y-${i}\`)`。
- 怎么下指令：「Remotion 粒子层禁用 Math.random()，坐标用 random(`star-x-${i}`) 种子生成，种子写进 props 方便换版复现。」
- 用在哪 / 别用在哪：代码 MV 的粒子、颗粒、随机错位排版。真要每次都不同才用 random(null)，但那样质检没法复现问题。
- 思考一句：生成式画面追求每次不同，代码画面追求每次相同——混合管线里，扩散段管惊喜，代码段管可复现。

## 7. 去齿音 De-esser（声音，挂 TTS）

- 一手链接：Adobe 社区 AE Beta 27.0x41 De-esser 说明 https://community.adobe.com/announcements-532/after-effects-beta-27-0x41-audio-de-esser-1639960 （注：AE 里是 Beta 功能；Audition 有同名成熟效果）
- 长什么样：「沈清晚」这类带 s/sh 的字不再刺耳扎耳朵，声音整体音量不变，只有齿音那一下被轻轻压下去。
- 机制与参数：只监听齿音频段（多在 5–8kHz），超阈值才压。起始值：Frequency 7000Hz、Bandwidth 3000Hz、Threshold 约 -20dB、Attack 1ms、Release 50–100ms；低沉男声 Frequency 降到 4000–5000Hz。先开 Sibilance Only 只听齿音对准频段，再关掉调阈值，压到不刺但别压出口齿不清。
- 怎么下指令：「TTS 人声过 De-esser：Frequency 7kHz、Bandwidth 3kHz、Threshold -20dB 起调，只压齿音峰值，听感以不刺耳、不含糊为准。」
- 用在哪 / 别用在哪：短剧 TTS、ACE 人声的最后一道。声音本身发闷时别用，它只会更闷；先解决清晰度再去齿音。
- 思考一句：齿音在手机小喇叭上最扎，竖屏短剧的听众设备决定了这一步不是可选的。

## 8. 音乐智能改时长 Remix（Premiere，挂 ACE BGM）

- 一手链接：Adobe 官方帮助 https://helpx.adobe.com/premiere/desktop/add-audio-effects/apply-audio-effects/remix-audio-in-premiere.html
- 长什么样：一首 3 分钟的歌拖短到 45 秒，听起来像本来就这么长：开头结尾都在，中间段落被无缝抽掉或循环，没有硬切口。
- 机制与参数：分析每拍的音乐特征找最佳切点和循环点，自动加交叉淡化；保留首尾、只重组中段。参数：Target Duration 定目标长（通常误差 1 秒内）、Segments 定切点多少（低=少切、高=更灵活）、Variations 偏旋律或偏和声。它不分析歌词，人声歌可能把不同段歌词拼一起。
- 怎么下指令：「BGM 标 Music 后开 Remix，Target Duration 设成片长，Segments 先低档，听每个锯齿标记处的接缝，不顺再升档换 Variations。」
- 用在哪 / 别用在哪：ACE 生成的 BGM 长度和成片对不上时，先 Remix 再考虑重生成。带叙事歌词的歌慎用，歌词会被拼乱。
- 思考一句：生成时定结构（12-26 段落标签）、后期 Remix 微调时长，两头配合比反复重抽便宜得多。

## 9. 连载组织 Series / playlist（平台发布，挂短剧）

- 一手链接：TikTok 官方支持 Series 说明 https://support.tiktok.com/vi/business-and-creator/tiktok-series/create-and-manage-series
- 长什么样：观众点进主页能按集数顺序连看，不用在信息流里翻；每集标题带统一剧名+集数，刷到第 5 集的人能一键回到第 1 集。
- 机制与参数：TikTok Series 是付费合集：每部最多 80 条、单条 30 秒–20 分钟、需审核（最长 72 小时），且有粉丝等资格门槛；免费的 playlist 也有门槛、不是人人可用。所以通用做法是：标题统一格式「剧名 第N集」+ 置顶集数导航 + 每集结尾口播/字幕指向下一集，平台合集功能能开就开、不能开不依赖它。
- 怎么下指令：「短剧每集标题统一『顾总与沈清晚 第N集』，封面右上角大号集数，结尾 2 秒字幕『下一集：……』，主页置顶第 1 集。」
- 用在哪 / 别用在哪：连续剧、系列教程。单条爆款逻辑的内容别硬套连载，集数会吓退新观众——钩子集要能独立看懂。
- 思考一句：完播率管单条，追更率管系列；连载组织解决的是「看完这集的人去哪」。

## 10. 歌词具象化 + 真人逐格动画 pixilation 案例《Sledgehammer》

- 一手链接：British Cinematographer 制作回顾 https://britishcinematographer.co.uk/dave-alex-riddett-bsc-and-david-sproxton-cbe-sledgehammer/
- 长什么样：Peter Gabriel 躺在玻璃板下，水果、小火车、橙子绕着他的头一格一格动；歌词唱到什么，画面就真的把什么摆出来，动作带定格的顿挫感。
- 机制与参数：1986 年作品，Aardman 与 Brothers Quay 做黏土、pixilation（真人逐格）和定格；6 天拍摄、约 100 小时素材工作量，他在玻璃下躺了 16 小时，每秒 25 个姿势。核心手法不是特效，是「歌词字面化」：每句歌词对应一个可摆拍的实物意象。
- 怎么下指令：「MV 分镜按歌词逐句字面化：唱到『心跳』就给心脏模型特写逐格跳动，唱到『火车』小火车绕头一圈；生成提示词写 stop-motion pixilation, frame-by-frame, tactile clay texture。」
- 用在哪 / 别用在哪：纯 AI MV 想不出画面时的破局法——先字面化，再挑 2–3 句升华成隐喻。全程字面化会变儿歌，副歌处要留抽象段落。
- 思考一句：40 年前的手工活今天用 H3 一句提示词就能仿质感，但「每句歌词一个意象」的分镜纪律，模型不会替你做。

# 每日视频创作学习 · 2026-12-28

今天补上周日小结留下的短板：AE 表达式进阶、Fusion 合成节点、Audition 修复链、留存曲线、广告片头拆解；再挂你的短剧、ComfyUI 和纯 AI MV 各一条可直接试的。

## 1. 多参考标签生成 reference-tag generation（Wan 3.0 Partner Nodes）— AI 生成 / ComfyUI，挂短剧
- 一手链接：https://docs.comfy.org/tutorials/partner-nodes/wan/wan3-0 （ComfyUI 官方文档，2026-12-19 更新）
- 长什么样：一段最长 30 秒的完整镜头，人物、场景、台词、音效、音乐一次生成；不是 5 秒片段再拼，动作和声音在同一条时间线上推进。
- 机制与参数：ComfyUI Partner Nodes（云端计费、需登录和 credits，不是本地权重）。时长 2–30 秒或 `auto`；480p/720p/1080p，含 9:16；最多 10 张参考图、5 段参考视频、5 段参考音频，单段参考 ≤15 秒，参考视频合计 ≤15 秒，参考+输出 ≤30 秒。提示词里用 `@Image1`、`@Video1`、`@Audio1` 点名每个参考的职责。`wan3.0-video-prime` 更高保真、按秒更贵。Prompt extend 默认开，会改写你的原词；要精确措辞就关掉。官方口径，未在你的机器实测。
- 怎么下指令：`@Image1 控制顾总的脸和西装，@Image2 控制办公室场景，@Audio1 只参考音色不要照抄台词；9:16，12 秒，顾总从窗边转身走向镜头说完一句台词，镜头缓慢推近，环境声低、不要背景音乐盖住人声。`
- 用在哪/别用在哪：适合拿一集短剧的完整对话段做对照样片，看长镜头一致性；别因为“30 秒”就放弃你的 H3 分镜管线——Partner 是按秒付费的黑盒，脸漂了没法像本地那样逐镜重抽、换种子。
- 思考一句：真正的进步不是更长，而是每个参考被点名分工；分工写不清，长只会把错误放大 30 秒。

## 2. 关键帧循环表达式 loopOut（After Effects）
- 一手链接：https://schoolofmotion.com/blog/loop-expression-after-effects
- 长什么样：一个小球上下弹、一个图标呼吸缩放、背景纹理一直向左漂——你只打了一轮关键帧，它自己无限重复，不用复制粘贴一排。
- 机制与参数：属性至少 2 个关键帧，Alt/Option 点秒表写表达式。`loopOut("cycle")` 跳回首帧重播（首尾值要相同才无缝）；`loopOut("pingpong")` 正放再倒放，适合摆动/呼吸，不要求首尾相同；`loopOut("offset")` 每轮在上一轮终点上继续累加，适合一直旋转/漂移；`loopOut("continue")` 按末帧速度惯性走。第二个参数是“只循环最后几段”：`loopOut("pingpong",1)` 只在最后两个关键帧之间往返。循环周期 = 首尾关键帧的时间差，想要 2 秒一轮就把末帧放在 2 秒处。
- 怎么下指令：`这个图层 Scale 在 0 秒 100%、0.6 秒 108%，加 loopOut("pingpong")，做成节拍呼吸；不要复制关键帧。`
- 用在哪/别用在哪：MV 的歌词字、片头 logo、待机动画；别用在有明确起承转合的表演上，机械重复一眼假。Easy Ease 两端都缓会让接缝处“停顿”，匀速旋转要用线性关键帧。
- 思考一句：loopOut 把“时长”从体力活变成参数——改一轮，全部轮次跟着改。

## 3. 合成合并节点 Merge / MultiMerge（DaVinci Resolve Fusion）
- 一手链接：https://www.blackmagicdesign.com/uk/products/davinciresolve/fusion （Blackmagic 官方）
- 长什么样：底图是实拍镜头，上面叠着标题、抠像人物或光效，边缘干净、谁在上谁在下一眼能从节点图读出来，而不是在一堆图层里猜。
- 机制与参数：Fusion 是节点树不是图层栈。Merge 三个输入：黄色=背景 background，绿色=前景 foreground，蓝色=效果遮罩 effect mask，白色方块=输出。标准链：`MediaIn（背景）→ Merge → MediaOut`，前景接绿色口。前景必须带透明通道（alpha），否则就是一块矩形盖住背景。层数多时用 MultiMerge：多个前景在一个节点里按列表从上到下排，每层单独控制，不用串一长串 Merge。
- 怎么下指令：`Fusion 里背景接 Merge 黄口，抠好的人物接绿口，遮罩接蓝口只让光效出现在人物边缘；输出进 MediaOut，不要在 Edit 页用轨道硬叠。`
- 用在哪/别用在哪：短剧片段加标题、光效、局部合成时，节点图方便回溯哪一步出问题；简单字幕别进 Fusion，Edit 页更快。
- 思考一句：图层栈问“谁盖住谁”，节点图问“数据从哪流到哪”——后者在出问题时能逐节点断开排查。

## 4. 诊断修复链 Diagnostics：DeClicker / DeClipper（Audition）
- 一手链接：https://helpx.adobe.com/africa/audition/using/diagnostics-effects-waveform-editor-only.html （Adobe 官方，2026-01-21 更新）
- 长什么样：听不见变化先看得见——波形上被标出一串小红点：这里有咔哒声、那里爆音削波；你逐个确认再修，而不是整段音频被降噪糊一遍。
- 机制与参数：和普通降噪不同，Diagnostics 先扫描定位问题段，再让你选 Repair/Delete/Mark。DeClicker：Threshold 1–100 默认 30（越低抓得越多、越容易误伤人声），Complexity 1–100 默认 16（越高处理越重、音质越差）；频谱显示 256 bands 时咔哒声是贯穿上下的亮竖线。DeClipper 重建削掉的波形峰：Tolerance 1% 能抓到大多数削波；Interpolation 选 Cubic 快但可能生假频率，FFT 慢但重削波更好。保音量配方：DeClipper Gain=0，后接 Hard Limiting Boost=0、Limit=-0.2 dB。顺序注意：先 DeClipper 再调 DC offset，反过来会漏检。
- 怎么下指令：`先 Diagnostics 扫 DeClicker，Threshold 30 起步，只修列表里确认是咔哒的；再扫 DeClipper，Tolerance 1%，不要整段套降噪。`
- 用在哪/别用在哪：TTS 偶发爆音、录音咔哒、ACE 生成音频的小毛刺；底噪是持续嘶声时它帮不上，那是 DeNoise/噪声样本的活。
- 思考一句：修复的正确顺序是“先定位、再动手”；整段处理是拿音质换省事。

## 5. 留存曲线读法 audience retention graph（平台发布）
- 一手链接：https://workingmarketer.com/articles/youtube-audience-retention/ （基于 YouTube 官方帮助页整理，2026-12）
- 长什么样：一条从左上往右下走的线。平坦=这段没人走；缓降=正常流失；陡崖=这里跳过或关掉；凸起 spike=有人倒回去重看或分享进来。
- 机制与参数：YouTube Studio 单视频报表，数据延迟 1–2 天；关键时刻标注（Intro/Top moments/Spikes/Dips）只在 ≥60 秒且 ≥100 次观看时出现。Intro 看前 30 秒后还剩多少人——它测的是标题/封面承诺有没有兑现。灰色带是你的典型留存（同长度近 10 条），跟自己比，不跟全网比。Spike 不一定是好事：也可能是没看懂、倒回去重看。
- 怎么下指令：`把这集的留存曲线截图发我，标出每个陡降点前 10 秒在演什么；先看前 30 秒，再看中段陡降，不要只报完播率一个数。`
- 用在哪/别用在哪：短剧每集复盘：陡降在台词段多半是信息重复，陡降在转场多半是节奏断了。别拿单集曲线改全剧结构，样本太小先攒几集看同位置是否重复陡降。
- 思考一句：完播率是结果，曲线形状才是诊断——同一个完播率，死法完全不同。

## 6. 因果链一镜到底 chain-reaction one-take（Honda《Cog》广告拆解，案例）
- 一手链接：https://www.shootonline.com/article/hondas-cog-triggers-chain-reaction/
- 长什么样：一个轴承滚下桌，碰倒齿轮，齿轮砸下凸轮轴……约 85 个汽车零件一个撞一个，雨刮在地上爬、轮胎逆坡上滚，最后拼出一辆完整的 Accord 开出来。两分钟，没有人、没有台词。
- 机制与参数：2003 年 Wieden+Kennedy 伦敦为 Honda Accord 做的广告，导演 Antoine Bardou-Jacquet。大部分实拍 in-camera：拆了一辆车取零件，另一辆做结尾产品镜头；准备约五个月、巴黎影棚拍一周、600 多次拍摄（业界常引 606 次）；全片实际分两段拍，中间用 CGI 无缝拼接。轮胎上坡靠内部配重，油壶只倒刚好润滑阀簧的量——每个“奇迹”都是配重和角度算出来的。
- 怎么下指令：`做一个 15 秒因果链镜头：手机震动碰倒水杯，水流推动小车，小车撞开门，门后露出产品；每个动作必须是上一个动作的物理结果，镜头跟随链条不断切。`
- 用在哪/别用在哪：AI MV 和产品片头学它的不是零件，是“下一步会怎样”的悬念结构；别真用 AI 生成长因果链——物理因果正是生成模型最容易穿帮的地方，拆成短段、代码或实拍衔接更稳。
- 思考一句：它卖的不是车，是“这家公司连零件都精确”的证据；技法本身就是广告词。

## 7. 手持呼吸感 handheld micro-movement（镜头语言 · 描述训练，挂短剧）
- 口语描述：镜头没架稳，像有人站在旁边拿着手机拍，画面轻轻上下浮、偶尔慢半拍才跟上人物的脸，有点紧张、很真实。
- 专业说法：手持微动 handheld micro-movement——呼吸带来缓慢的垂直浮动，体重转移带来小幅横移，反应式重构图 reactive reframing 总比动作晚一小拍。它和云台 gimbal 的区别：云台三轴电机把这些全抹掉，画面像漂浮、干净但没人味；斯坦尼康 Steadicam 吸收步伐震动但保留操作者的意图走向。
- 机制与参数：给 AI 下指令时拆三层写：幅度（小，画面宽度的 1–2%）、频率（呼吸约 0.2–0.3 Hz 的慢浮，不要高频抖）、跟随延迟（人物转头后约 0.3 秒镜头才跟上）。只写“handheld”模型常给成地震式乱晃；写“subtle handheld, gentle breathing sway, slight reframing delay”才对。
- 怎么下指令：`竖屏中近景，轻微手持呼吸感：画面缓慢上下浮动，幅度很小，人物转头后镜头慢半拍跟上；不要云台式漂浮，不要剧烈抖动。`
- 用在哪/别用在哪：短剧对峙、揭穿、情绪戏加真实感；产品展示、豪宅全景用它会显得廉价。整集都手持会累，留给情绪峰值段落。
- 思考一句：观众读到的不是“抖”，是“现场有人”——微动是存在感，不是瑕疵。

## 8. 卷积混响空间匹配 convolution reverb / ADR matching（声音，挂短剧 TTS）
- 一手链接：https://audioscene.org/article/how-to-use-editing-and-processing-to-match-adr-to-on-set-audio/
- 长什么样：台词不再像在录音棚里念，而是“坐在那个办公室里说”——声音尾巴带着房间大小，关门声和人声在同一个空间里。
- 机制与参数：TTS 是干声，缺的是房间。卷积混响用真实空间的脉冲响应 IR 给干声“套房间”。对白参数起点：pre-delay 10–30 ms（太长声音脱节）、小房间 RT60 约 0.3–0.8 秒、大厅 1.5–2 秒、wet 混合约 10–25%。先听早期反射 early reflections（前 50 ms 的墙面反射）定房间大小，再调尾巴。所有台词送同一条混响总线 bus，保证全剧一个空间；再垫一层低音量 room tone，静默处不“断气”。
- 怎么下指令：`TTS 台词统一送卷积混响：小办公室 IR，pre-delay 15 ms，RT60 约 0.5 秒，wet 15%；底下垫同场景 room tone，台词间隙不要完全静音。`
- 用在哪/别用在哪：短剧室内戏、ACE 人声贴进画面；户外戏加混响立刻假，户外只留极短反射或不用。混响过量先糊字、后显假，宁少勿多。
- 思考一句：观众判断“假”常常不是画面，是声音不在画面那个房间里。

## 9. 帧映射插值 interpolate + clamp（Remotion，纯 AI MV · 小练习）
- 一手链接：https://www.remotion.dev/docs/interpolate （Remotion 官方）
- 长什么样：歌词字在节拍上放大、淡入、停住；背景色随段落渐变。所有变化都由帧号算出来，渲染多少次都一模一样。
- 机制与参数：`interpolate(frame, [0, 20], [0, 1])` 把帧 0–20 映射成透明度 0–1。关键坑：默认 extrapolate 是 `extend`，帧过了 20 值继续涨（帧 40 时 scale=2）；要停住必须写 `extrapolateLeft:'clamp', extrapolateRight:'clamp'`。多点映射一次写完淡入淡出：`[0,20,duration-20,duration] → [0,1,1,0]`。`easing: Easing.bezier(...)` 控制曲线；`posterize:3` 让动画每 3 帧跳一格，做定格感。
- 怎么下指令（15 分钟小练习）：在你的 MV 工程里把一句歌词做成 `scale = interpolate(frame, [beat, beat+8], [0.9, 1.05], {extrapolateLeft:'clamp', extrapolateRight:'clamp'})`，beat 换成鼓点帧号，导出 3 秒看字是不是“踩”在拍子上。
- 用在哪/别用在哪：歌词卡点、转场进度、数据动画——一切“第几帧到什么值”的事；有机形变、人物动作别用它硬算，那是扩散镜头的活。
- 思考一句：代码管节拍的本质，就是把“感觉对了”写成帧号的函数。

## 10. 字幕烧录 force_style（FFmpeg subtitles filter，挂短剧 · 小练习）
- 一手链接：https://ffmpeglab.com/articles/ffmpeg-add-text-subtitles-video.html
- 长什么样：字幕直接长在画面上，换任何播放器都在；白字黑边、位置避开底部按钮区，竖屏小屏也读得清。
- 机制与参数：`subtitles` 滤镜靠 libass 把 SRT/ASS 画进帧里（先 `ffmpeg -filters` 确认有这个滤镜），必须重编码视频、音频可 `-c:a copy`。样式用 `force_style` 覆盖：`subtitles=captions.srt:force_style='Fontsize=24,PrimaryColour=&Hffffff&,Outline=2,MarginV=60'`。注意 ASS 颜色是 `&HAABBGGRR`（蓝绿红反序），字号/边距按 384×288 画布缩放，竖屏要实测一帧再定。软字幕（`-c:s mov_text`）可开关但平台常不显示，短剧发布用烧录。
- 怎么下指令（15 分钟小练习）：拿一集 30 秒片段跑 `ffmpeg -i in.mp4 -vf "subtitles=cap.srt:force_style='Fontsize=22,Outline=2,MarginV=70'" -c:a copy out.mp4`，抽一帧截图看字幕有没有压到平台按钮区，再调 MarginV。
- 用在哪/别用在哪：短剧成片、daily-assets 发布版；还要改词的中间版别烧，烧了就改不动，保留一份无字幕母版。
- 思考一句：字幕是最后一道工序也是最容易返工的——母版和发布版分开存，成本最低。

---
今日构成：项目直挂 5 条（Wan 3.0、手持呼吸感、卷积混响、Remotion 卡点、FFmpeg 烧字幕），描述训练 1 条（第 7 条），15 分钟小练习 2 条（第 9、10 条）。Wan 3.0 为官方文档口径、未实测且为付费 Partner 节点；其余参数均出自所附原文。

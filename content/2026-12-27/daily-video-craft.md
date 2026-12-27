# 每日视频创作学习 · 2026-12-27

今天周日，10 条新技法后附本周小结。挂项目至少 2 条（第 1、2、7 条），描述训练第 8 条，小练习第 3、6、7 条。

## 1. 直接动作迁移 direct motion transfer（Wan Animate 2）— AI 生成 / ComfyUI，挂短剧
- 一手链接：ComfyUI 官方教程 https://docs.comfy.org/tutorials/video/wan/wan-animate-2
- 长什么样：一张角色静图 + 一段真人驱动视频，输出里角色做同样的动作和表情，背景按提示词走。像把表演「套」到你的角色身上。
- 机制与参数：官方口径是端到端 DiT 直接吃驱动视频帧，不再先抽骨骼/姿态（旧 Wan2.2 Animate 要 DWPose 预处理）。工作流里 Motion Transfer 子图循环生成，一轮 81 帧、24fps 约 3.4 秒，循环到覆盖整段驱动视频；需 ComfyUI 0.36.0 以上用核心 loop 节点。模型有 INT8 convrot（工作流默认）、BF16、distill INT8 三档。
- 怎么下指令：「用沈清晚角色图作参考，驱动视频只取动作与表情，场景换成竖屏办公室，镜头固定中景，prompt 只描述场景/背景/运镜，不重复描述动作。」注意官方流程就是：参考图定人、驱动视频定动作、prompt 定场景与运镜。
- 用在哪/别用在哪：短剧里需要精确手势、转头、走位时，比纯文生视频可控；但驱动视频里的人脸/服装别和角色差太远，遮挡多的动作容易糊。先小分辨率试一轮 81 帧再决定要不要跑全长。
- 思考一句：省掉骨骼预处理是真进步，但代价是动作来源被锁死在驱动视频里——没有合适的表演素材，它帮不上忙。

## 2. 局部重绘音频 repainting（ACE-Step）— 声音 / 纯 AI MV，挂 ACE Music
- 一手链接：ACE-Step 1.5 官方 README（raw）https://raw.githubusercontent.com/ace-step/ACE-Step-1.5/main/README.md
- 长什么样：整首 BGM 都好，只有桥段 8 秒太平。框住那一段重生成，前后不动，听感像只换了中间一块拼图。
- 机制与参数：给源音频 + 起止时间（repainting_start / repainting_end），模型只重生成框内段、保留上下文。官方模型表里 base 档支持 Repaint/Extract/Lego/Complete，turbo 类快档通常不支持编辑类任务——选模型先看表，别默认 turbo。1.5 还带 Track Separation（分轨）和 vocal-to-BGM。
- 怎么下指令：「src_audio=当前 BGM，task_type=repaint，repaint 32–40s，tags 不变只加 build-up 鼓点与弦乐上行，其余段落保持原样。」
- 用在哪/别用在哪：MV 卡点差一口气、短剧 BGM 中段太空时用；整首风格都错就别 repaint，直接重生。框太短（<2 秒）接缝容易露，框到乐句边界更稳。
- 思考一句：它把「重抽整首」变成「修一段」，省的是已经满意的那 90%。

## 3. 曲线变速 velocity curve（CapCut/剪映）— 移动剪辑【小练习】
- 一手链接：CapCut 官方 https://www.capcut.com/resource/how-to-do-velocity-on-capcut
- 长什么样：动作先快冲、到关键帧瞬间慢下来、再加速冲出去。转身、甩头、落点那一下被「钉住」放大。
- 机制与参数：Speed → Curve，有 Montage / Bullet / Hero / Jump Cut 预设，也可 Custom 自绘。横轴管这段效果持续多久，纵轴管速度；官方桌面端曲线图上半加速最高约 10x、下半减速最低约 0.1x（与普通变速滑杆的上限不同，别混）。
- 怎么下指令：「这段 3 秒：0–0.8s 用 2.5x 冲入，0.8–1.6s 压到 0.3x 停在回头瞬间，1.6s 后回到 1.5x 冲出，慢点对齐鼓点。」
- 用在哪/别用在哪：daily-assets、MV 切点、短剧情绪落点都行；对话戏别用，会显得廉价。源素材帧率低时慢段会卡，开 Smooth slow mo 或先补帧。
- 思考一句：小练习（10 分钟）：拿一段已有 H3 片段套 Hero 预设，再把最慢点拖到动作峰值帧，对比套预设前后的「落点感」。
- 代价：变速改总时长，套完要重新对字幕和卡点。

## 4. 平面跟踪 planar tracking（DaVinci Resolve Fusion）— 特效合成
- 一手链接：Boris FX 教程 https://genarts.org/blog/how-to-use-planar-tracker-in-davinci-resolve/
- 长什么样：手机屏幕、招牌、墙面在镜头里倾斜移动，你贴上去的文字/画面跟着一起透视变形，像本来就印在上面。
- 机制与参数：Fusion 页加 Planar Tracker 节点，选一帧表面完整、无遮挡的作 Reference Time 并点 Set，画出平面区域，Tracker 选 Point 或 Hybrid Point/Area，Motion Type 按实际运动选（透视变化大才用 Perspective），向前/向后跟踪后 Create Planar Transform，把要贴的素材接进去。
- 怎么下指令：「跟踪这面墙的平面，参考帧取第 24 帧（墙面完整露出），把标题字贴上去做 corner-pin 跟随，边缘羽化 2px，保留原墙面噪点。」
- 用在哪/别用在哪：短剧里换手机屏内容、招牌字、墙上海报最实用；表面是曲面（人脸、衣服）别用平面跟踪，那是点跟踪/网格的事。有人从平面前走过要先遮罩排除。
- 思考一句：它跟踪的不是「物体」是「一个平面」，选错参考帧是失败第一原因，不是算法不行。

## 5. 生成式延长 Generative Extend（Premiere / Firefly）— Adobe 后期
- 一手链接：Adobe 官方帮助 https://helpx.adobe.com/premiere/desktop/edit-projects/edit-with-generative-ai/generative-extend-overview.html
- 长什么样：镜头差半秒才接得上下一句，拖一下片段边缘，AI 续出几帧自然动作或环境声，不用重拍也不用冻帧。
- 机制与参数：官方口径：视频最多延约 2 秒、音频约 10 秒，只能延一头（头或尾，不能两头）；源视频至少 2 秒、音频至少 3 秒；源分辨率 360p–4K，帧率 12–60fps 但 30fps 以上生成的延长段按 30fps 出，高位深源生成的延长段是 8-bit。云端模型、需联网；不生成/延长对白（对白会被静音），音乐不支持。重要：Adobe 官方写明 Firefly 在中国不可用，此功能在中国大陆账号下用不了——知道概念即可，别排进你的管线。
- 怎么下指令：（概念句）「把反应镜头尾部延长 12 帧保持眼神方向不变，只续动作不续对白。」
- 用在哪/别用在哪：对你更实际的替代：H3/FL2VA 续帧或首尾帧重生那一小段。别指望它补出新剧情，它只续边缘。
- 思考一句：价值在「差几帧」这种剪辑小痛，限制（地区、8-bit、对白）决定了它现在只是概念储备。

## 6. 分轨去人声 stem separation（Demucs）— 声音【小练习】
- 一手链接：官方维护仓 https://github.com/adefossez/demucs
- 长什么样：一首成品歌拆成 vocals / drums / bass / other 四轨；只要伴奏时出 vocals + no_vocals 两轨。
- 机制与参数：`uvx demucs --two-stems=vocals myfile.mp3` 即得人声与伴奏；默认四轨输出 44.1kHz 立体声 WAV 到 separated/模型名/曲名/。v4 是 Hybrid Transformer Demucs。注意：原仓已归档、作者说不再活跃开发；代码 MIT，但官方提醒训练权重许可不清晰，商用前要核。
- 怎么下指令：「把这首参考曲 two-stems 分离，只留 no_vocals 当临时 BGM 垫底，正式发布前换成 ACE 自生版本。」
- 用在哪/别用在哪：给 MV 做临时配乐、提取人声参考给 ACE 做 cover、短剧垫乐试剪都好；分离出的伴奏有残响影子，别直接当成品发布（许可+音质双风险）。
- 思考一句：小练习（15 分钟）：分一首你熟悉的歌，听 no_vocals 里人声残留多少——这决定它只能当草稿还是能进正片。

## 7. 音频反应画面 audio-reactive FFT bins — 纯 AI MV / 代码，挂 LLM MV【小练习】
- 一手链接：MDN 可视化教程（镜像）https://mdn.hxlab.ir/en-US/docs/Web/API/Web_Audio_API/Visualizations_with_Web_Audio_API
- 长什么样：低音鼓点一来画面呼吸放大，高频镲片让边缘闪烁。不是预设动画，是声音本身在推画面。
- 机制与参数：Web Audio 的 AnalyserNode 做 FFT，fftSize=2048 时 frequencyBinCount=1024 个频段桶，getByteFrequencyData 给每桶 0–255 能量。关键认知：桶是线性分频，低频（鼓/贝斯）只占最前面很少几个桶，别把 1024 桶平均映射到画面。smoothingTimeConstant 默认 0.8 偏糊，卡点感要调低（如 0.3–0.5 方向，按效果试）。
- 怎么下指令：「fftSize=1024，取低频桶均值驱动缩放 1.0–1.06，高频桶均值驱动辉光强度，smoothing=0.45，逐帧更新 uniform。」
- 用在哪/别用在哪：LLM 代码 MV 的副歌段、歌词背景层最合适；叙事短剧别用，会抢戏。离线渲染（Remotion 逐帧）时不能靠实时 Analyser，要预先把每帧频谱算好存 JSON 再喂。
- 思考一句：小练习：一个 HTML 页 + 一首 ACE BGM，只做「低频→圆半径」一条映射，10 分钟能看出卡点对不对。

## 8. 升格慢动作 overcranking — 镜头语言【描述训练】
- 一手链接：https://www.toolsforfilm.com/glossary/overcranking
- 口语描述：「这段慢动作好丝滑，像时间被拉长了，头发一根根飘。」
- 专业描述：120fps 升格拍摄、24fps 时间线 conform 回放 = 5x 慢动作（慢倍率=拍摄帧率/回放帧率）；180° 快门下快门 1/240s，每帧进光只有 24fps 的 1/5，约差 2.3 档曝光，要补光/开大光圈/提 ISO。48→24 是 2x（情绪慢推），60→24 是 2.5x，240→24 是 10x（冲击/水花）。
- 机制与参数：真升格是「拍到更多真实瞬间」；后期把 24fps 拉慢是插帧猜中间帧，质感不同。给 AI 下指令时写拍摄规格比只写 slow motion 更容易触发高帧率素材的质感（如 shot at 120fps, 1/240s shutter）——这是提示词经验，不是模型保证。
- 怎么下指令：「120fps 升格、24fps 回放的 5x 慢动作，1/240s 快门，水滴悬停清晰，不要运动模糊拖影。」
- 用在哪/别用在哪：短剧回头、落泪、打斗落点用 2–2.5x 就够；全程 5x 会拖完播。AI 生成段想要这质感，生成后补帧+变速组合比纯提示词稳。
- 思考一句：慢动作的贵不在慢，在每一帧都真实——曝光和帧率账要先算。

## 9. 静音观看设计 design for sound off — 平台发布
- 一手链接：https://www.brandrocket.net/resources/your-video-ad-has-to-work-with-the-sound-off-then-it-has-to-work-better-with-it
- 长什么样：关掉声音刷到你的短剧，只看画面+字幕也能懂谁在干嘛、冲突是什么；开声音则多一层配音和 BGM 的爽感。
- 机制与参数：Meta 对广告主的口径是「为静音设计、为有声加分」；其早期内部测试称带字幕视频广告观看时长平均 +12%（广告口径、方向参考，不是你的账号承诺）。做法分三层：画面本身讲清事、烧录字幕承载台词、声音只做加分不做唯一信息源。Reels 类信息流默认有声、Feed 类常静音，同一条片要两种都活。
- 怎么下指令：「成片后静音完整看一遍：3 秒内能说清主角+冲突吗？每句关键台词都有字幕吗？反转点不靠音效也能看懂吗？三问有一问否就改画面/字幕，不改音量。」
- 用在哪/别用在哪：短剧和 daily-assets 发布前自检；纯 MV 歌词段本来就靠字幕，重点查歌词字幕与节拍是否同步。别把所有信息都堆成大字报，画面叙事优先。
- 思考一句：静音测试不过，通常是画面没讲清，不是字幕不够大。

## 10. 移动房间错觉 moving-room illusion《Virtual Insanity》— 案例拆解 / MV
- 一手链接：Clash 杂志复刻访谈 https://www.clashmusic.com/features/jamiroquai-recreate-iconic-virtual-insanity-video-for-beefeater-0-0/
- 长什么样：Jay Kay 在白房间里跳舞，地板像活了一样滑动，沙发自己漂移，他不断躲闪。实际地板没动。
- 机制与参数：导演 Jonathan Glazer 的办法：整间房装轮子、相机固定在一面墙上，墙和天花板移动，无纹理灰地板不动，观众把相对运动读成「地板在动」。沙发有时固定在墙上随墙走、有时停在地板上，两种状态交替制造自漂移错觉。全片只有 4 个镜头，相机上下摇到地板/天花板时偷偷切镜，装成一镜到底。原计划移动步道方案光装置就约 £28 万，整片最终约 £15 万（访谈转述口径）。
- 怎么下指令：「固定机位，背景墙与家具整体横移，地面保持无纹理静止，主体原地律动躲避漂移的沙发，摇镜到地面时切镜换布景。」
- 用在哪/别用在哪：AI MV 里这是极好的低成本奇观：一间房、一个固定机位、背景层平移就能复刻逻辑，代码管背景位移、扩散出主体。别加复杂运镜，错觉靠「参照系只有一个在动」，动多了就穿帮。
- 思考一句：最贵的方案（动地板）被最便宜的反转（动房间）打败——先问「动哪个参照系最便宜」。

## 本周小结（2026-12-21 至 12-27）
- 本周新增 70 条（12-21 至今天共 7 期）。按域看：AI 生成最厚（Seedance 多镜头、Veo 五段式、Wan TI2V/Fun Camera、Kling Elements、LTX IA2V、H3 Forecast Cache/CrispVAE/Turbo LoRA、Wan Animate 2）；Adobe/传统后期次之（多机位、MOGRT、HSL 二级、CST、Morph Cut、Auto Reframe、文本编辑、Generative Extend）；镜头语言稳定输出（正反打、景别、交叉剪辑、荷兰角、框中框、插入/反应、慢推 vs 变焦、升格）；声音补齐（混音链、房间底噪、响度匹配、riser、loudnorm、频率挖槽、ACE 桥段/结构标签/repaint、Demucs 分轨）；纯 AI MV 有逐词卡拉OK、TransitionSeries、Ken Burns、FFT 音频反应；平台有开环钩子、字幕断行、反转点、前 3 秒钩子、静音设计；案例拆了 Take On Me、Apple《1984》、Weapon of Choice、This Is America、跑步机 MV、Virtual Insanity。
- 未覆盖/偏薄：Audition 具体修复链、AE 表达式进阶（loopOut/路径跟随）、DaVinci Fusion 合成节点、真实广告片头逐帧拆解、完播率数据型结构（留存曲线读法）。
- 下周补：周一先补 AE 表达式与 Audition；周中补留存曲线与片头拆解；AI 生成侧等 H3/ComfyUI 有新节点再进，不硬凑。

归档：content/2026-12-27/daily-video-craft.md

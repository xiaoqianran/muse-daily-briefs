# 每日视频创作学习 · 2026-12-30

今天的线：声音和画面怎么「绑在一起」——模型一次生成音画、真人表演迁到角色、遮挡藏切点、子混音分组、曲线决定运动手感。至少 3 条直接挂你的短剧 / AI MV / ComfyUI。

## 1. 同步音画生成 synchronized audio-video generation（LTX-2 / ComfyUI）【挂 ComfyUI】
- 一手链接：https://docs.comfy.org/tutorials/video/ltx/ltx-2 （ComfyUI 官方教程，2026-12-19 更新）；博客 https://blog.comfy.org/p/ltx-2-open-source-audio-video-ai
- 长什么样：一段镜头里人物张嘴说话、杯子落地有声、背景音乐同时响起，嘴型和声音对得上，不像先生成无声视频再后期配音那样「声画各走各的」。
- 机制与参数：LTX-2 是 Lightricks 的 19B DiT 音画基础模型，官方口径为单次推理同时生成运动、对白、音效、音乐；ComfyUI 原生支持文生/图生/视频生视频、Canny/Depth/Pose 控制、关键帧插值、2x 空间与时间放大。检查点分工：`ltx-2-19b-dev`（bf16 全量）、`-fp8`（量化）、`-distilled`（蒸馏版，8 步、CFG=1）。提示词建议按时间顺序写清动作、控制在 200 词内（官方提示）。
- 怎么下指令：「竖屏 9:16，办公室夜景，沈清晚推门进来，门轴轻响，她低声说『你还没走？』，远处空调低鸣，无背景音乐，镜头缓慢推近，5 秒。」——把台词、环境声、镜头写进同一条时间线，而不是分开描述。
- 用在哪/别用在哪：适合短剧里需要环境声+对白同框的镜头做对照实验；别指望它替代你现有的 TTS 配音链——你的规则是丢弃生成音频、只用配音轨，LTX-2 的价值在「声画同步的参考」和无台词氛围镜头，台词镜头仍走 TTS。
- 思考一句：音画同生成省的是对齐成本，代价是台词内容和音色不可控——可控性与同步性目前只能选一头。

## 2. 表演迁移 performance capture（Runway Act-Two）【挂短剧】
- 一手链接：https://help.runwayml.com/hc/en-us/articles/42311337895827-Performance-Capture-with-Act-Two （Runway 官方帮助）
- 长什么样：你对着摄像头演一段：皱眉、抬手、停顿；输出里换成顾总的脸做同样的表情和手势，像他本人演的。
- 机制与参数：两个输入——驱动表演视频（真人演，供给运动/表情/音频/手势）+ 角色图或角色视频。角色是图片时可开 Gestures（手和身体一起迁），模型还会自动加环境与镜头运动；角色是视频时保留原镜头与身体运动、只能迁脸、无手势控制。官方规格：最长 30 秒、24fps、9:16 输出 720x1280、5 credits/秒（最低 3 秒）、需 Standard 及以上套餐、仅网页端。表演视频要求：单人、脸全程可见、腰部以上取景、无剪辑一镜到底、起始姿势尽量与角色图一致。
- 怎么下指令：这不是提示词工具，是「素材规格」工具。给剪辑/AI 的指令句：「驱动视频 6 秒、腰部以上、脸不离开画面、手从第一帧就在画内；角色图同姿势；Gestures 开；表情强度先用默认档试一条再调。」
- 用在哪/别用在哪：适合短剧里「表情要对、台词节奏要对」的特写——你先演一遍定节奏，再迁到角色；别用在全身走位和双人对手戏（单人驱动），也别指望它保住角色一致性到帧级，生成后仍要验脸。
- 思考一句：它把「导演」从写提示词变成亲自示范——表演质量就是上限，演得假，迁过去也假。

## 3. 前景遮挡擦除 occlusion wipe / foreground wipe【描述训练，挂短剧转场】
- 一手链接：https://howtofilmschool.com/dictionary/foreground-wipe/ ；AI 提示词写法 https://montagea.com/blog/prompt-occlusion-wipe-ai-video-transitions/
- 口语描述：「镜头跟着人走，路边一根柱子从画面前面扫过去，把画面全挡黑了，柱子过去之后已经换了个地方。」
- 专业术语与参数化描述：前景遮挡擦除（occlusion wipe，又叫 natural wipe）。机制：前景物（柱子、过路人、车身、门框）贴近镜头横扫，至少 1 帧完全填满画面，切点就藏在这一帧；切后同一遮挡物以相同方向、相近速度移出，露出新场景。硬参数：全遮挡帧 ≥1 帧（稳妥 2–4 帧）、切前后运动方向一致、速度接近、遮挡物颜色/曝光接近。
- 怎么下指令（给图生视频分两段写）：A 段结尾「镜头向右横移，一根深色立柱从前景扫过，在最后几帧完全填满画面」；B 段开头「画面起初被同一根深色立柱完全遮挡，镜头继续同速右移，立柱移出画面左侧，露出新场景」。剪辑时在全遮挡帧对齐切。
- 用在哪/别用在哪：适合短剧换场、时间跳跃，又不想用 xfade 叠化显假的时候；遮挡物没盖满、方向反了、速度差太多都会露馅，别硬凑。
- 思考一句：它有效的原理是观众的眼睛在追运动，遮挡瞬间没有信息可追，切点就被「运动连续性」骗过去了。

## 4. 子混音分组 submix routing（Premiere Pro 音频轨混音器）
- 一手链接：https://helpx.adobe.com/premiere-pro/using/audio-track-mixer.html ；建子混音 https://helpx.adobe.com/au/premiere-pro/using/advanced-mixing.html
- 长什么样：听感上没区别；区别在操作：三条环境声轨、两条配音轨，各自先汇到一个「组推子」，你只推一个推子，整组同比例升降。
- 机制与参数：信号链是 片段 → 音轨 → 子混音 → 主输出（Master/Mix）。子混音轨不能放片段、不能录音，本质是「音频版调整图层」：在音频轨混音器里把每条轨的输出路由从 Mix 改指向子混音，子混音再输出到 Mix；同一组可统一加效果（压缩、混响）、统一自动化。自动化模式有 Off/Read/Latch/Touch/Write 五种，Touch 是松手即回原值，适合试推。
- 怎么下指令：「A1/A2 配音路由到 Dialogue 子混音，A3 环境、A4 音效路由到 Ambience 子混音，A5 BGM 直达 Mix；先把三组电平对齐，再在子混音上加统一压缩，不要逐片段改音量。」
- 用在哪/别用在哪：适合短剧一集几十个片段、配音/环境/BGM 三层要反复平衡时；只有两三条轨的小片子用它纯属绕路，逐片段调更快。
- 思考一句：子混音买的不是音质，是「改一处、全组跟随」的维护成本——和代码里抽公共函数是同一件事。

## 5. 关键帧曲线图 keyframe graphs（剪映/CapCut）【小练习】
- 一手链接：https://editlogic.io/capcut-keyframe-mechanics-the-beginners-smooth-motion-guide/ （2026-12-29 更新，按 CapCut 桌面版 10.0.0 核对；菜单名随版本略有差异）
- 长什么样：同样是图片放大 100%→120%，线性关键帧是匀速放大、到点戛然而止，像机器人；加了 Ease Out 曲线后先快后慢、轻轻停住，像手推镜头收尾。
- 机制与参数：先在同一属性（缩放/位置/旋转/不透明度）打两个菱形关键帧，再打开曲线面板改中间的速度分布——曲线不改起点终点，只改「怎么走过去」。桌面端：右键片段 → Show Keyframe Animation（Alt+K）展开关键帧轨 → Graphs → 选 Ease In-Out 预设；手机端：播放头停在两个关键帧之间 → Graphs。锚点（anchor point）位置决定旋转/缩放绕哪转，锚点偏了曲线再好也晃。
- 怎么下指令：「封面图 0 秒缩放 100%、1.2 秒 118%，两关键帧间加 Ease Out；标题从下方 40px 上移入场，Ease In-Out，0.6 秒。」
- 用在哪/别用在哪：适合 daily-assets 的图片动效、字幕入场、封面呼吸感；别给每个元素都加曲线，满屏都在「缓动」反而显廉价，一屏一个主运动就够。
- 思考一句：15 分钟练习——同一张图复制三份，分别线性、Ease Out、Ease In-Out 并排导出，你会立刻看懂「手感」这个词指什么。

## 6. 时间回望拖尾 valueAtTime trail（After Effects 表达式）【小练习】
- 一手链接：https://aeexpressions.com/expressions/time/follow-layer-with-delay （2026-12-14 更新，AE 2025 核对）；原理 https://www.provideocoalition.com/dmoe6_time/amp/
- 长什么样：一个光点划过画面，身后拖着一串越来越淡、越来越小的复制品，像彗星尾巴；或者一行字逐个跟随入场，每个字晚前一个 0.1 秒。
- 机制与参数：表达式 `valueAtTime(time - 0.1)` 的意思是「取这个属性 0.1 秒前的值」。给跟随层的位置写 `thisComp.layer(thisLayer, -1).position.valueAtTime(time - 0.1)`，它就永远走在上一层 0.1 秒前的位置上；复制五层，每层跟上一层，拖尾自动成链，零额外关键帧。延迟常用 0.05–0.25 秒；想按帧算可用 `3 * thisComp.frameDuration`（晚 3 帧）。同一招换属性即换效果：不透明度做逐字跟随、旋转做齿轮滞后。
- 怎么下指令：「主光点关键帧走 S 形路径；复制 6 层拖尾，每层 position 用 valueAtTime 晚 0.08 秒，不透明度逐层递减 15%。」
- 用在哪/别用在哪：适合 MV 歌词跟随、光效拖尾、UI 动效演示；别用在需要精确对齐节拍的打击点上，延迟链会把打击感抹平。
- 思考一句：它的妙处是把「复制动画」变成「复制图层」——改主层路径，整条尾巴自动跟改，维护成本为零。

## 7. 粒子发射器链 pEmitter → pRender（DaVinci Resolve Fusion）
- 一手链接：https://davinciresolveclub.com/davinciresolve-fusion-particles/ （2026-12-22 更新，含 Resolve 21.1 手册注记）；节点原理 https://videomontazher.com/en/fusion/node-types/particle-nodes
- 长什么样：火星从一点喷出、被风吹弯、慢慢熄灭；或雪花、灰尘、魔法光点在人物周围飘——都是同一套系统换参数。
- 机制与参数：Fusion 粒子是数据流不是图像：`pEmitter`（生成粒子数据）→ 力节点（pTurbulence 湍流、pDirectionalForce 定向力、pFriction 摩擦、pBounce 碰撞）→ `pRender`（Output Mode 设 2D 才输出成图）→ Merge 叠到素材上。先调四个数：Number（每帧新生粒子数，控密度）、Lifespan（寿命，默认 100 帧）、Velocity（初速）、Angle/Angle Variance（方向与散开程度，决定是喷射还是喷雾）。Region 决定出生形状：Sphere 收紧做火花源，Bitmap 可让粒子从 Logo 形状里出生并取其颜色。
- 怎么下指令：「pEmitter Region=Sphere 小半径，Number=8、Lifespan=60 帧、Velocity 低、Angle Variance 大；串 pTurbulence 小强度 + pDirectionalForce 向右下；pRender 2D 后 Merge，整体不透明度 60%。」
- 用在哪/别用在哪：适合短剧氛围层（雨雪、尘埃、火星）和 MV 光点；别拿它做写实烟火爆炸——那是模拟的活，粒子数堆上去只会卡且假。
- 思考一句：粒子系统调的是「出生率 × 寿命 = 同屏数量」这个乘积，画面太密先砍寿命，往往比砍出生率更自然。

## 8. 音乐元数据硬控制 metadata control（ACE-Step 1.5）【挂 AI MV / BGM】
- 一手链接：https://sunwood-ai-labs.github.io/ace-step-forge/en/Tutorial.html （开发者教程，含参数表）
- 长什么样：听感上是「这首 BGM 正好 32 秒、120 BPM、副歌落在你剪辑点上」；不控制时是生成完再去迁就它。
- 机制与参数：ACE-Step 1.5 把控制拆三层：caption 管风格/乐器/情绪，lyrics 里的结构标签管段落，元数据参数管硬指标——`bpm`（30–300，慢歌 60–80、中速 90–120、快歌 130–180）、`keyscale`（如 C Major、Am）、`timesignature`（4/4 最常用、3/4 华尔兹、6/8 摇摆）、`duration`（目标秒数，实际可能略有偏差）。关键纪律：不要把 BPM/调性写进 caption，要用专用参数；不填时 5Hz LM 会自动推断（use_cot_metas），手动值与 caption 冲突时生成会不听话。
- 怎么下指令：「caption 只写『cinematic piano, strings, restrained, building』；参数 bpm=96、keyscale=A Minor、timesignature=4/4、duration=32；结构标签 [Intro][Build][Drop][Outro] 与剪辑点对齐。」
- 用在哪/别用在哪：适合 MV 先定剪辑网格再生成音乐、短剧 BGM 要卡反转点时；探索阶段别锁死参数，先让 LM 自由推断听方向，定版再锁。
- 思考一句：元数据是「给模型的合同」，caption 是「给模型的建议」——要卡点的东西必须进合同。

## 9. 变长合成 calculateMetadata（Remotion）【挂 AI MV，小练习】
- 一手链接：https://www.remotion.dev/docs/calculate-metadata ；多视频串联 https://www.remotion.dev/docs/videos/sequence
- 长什么样：你换一首歌、换一组镜头片段，合成总时长自动跟着变，歌词轴和转场不用手动改总帧数。
- 机制与参数：`<Composition>` 的 `calculateMetadata` 回调在渲染前只跑一次（独立于渲染并发），可异步取数据，返回 `durationInFrames`、`fps`、`width`、`height` 和变换后的 props。典型用法：用 Mediabunny 读每个片段时长，`durationInFrames = Math.ceil(durationInSeconds * fps)`，多段求和即总长；返回对象必须 JSON 可序列化。注意命令行 `--width` 等覆盖参数优先级更高。
- 怎么下指令：「Composition 用 calculateMetadata 读 props.videos 每段时长（30fps 换算向上取整），总帧数=各段之和，props 里回填每段 durationInFrames 供 Series.Sequence 使用；换歌只改 props 不改代码。」
- 用在哪/别用在哪：适合你的混合 MV 管线——扩散镜头段数/时长每版都变，代码侧自动对齐；单条固定时长片头用它属过度设计，写死 300 帧更清楚。
- 思考一句：它把「时长」从设计时常数变成运行时数据——管线越自动化，这一步越省命；15 分钟可试：拿两个不同时长片段喂进去看总帧数自动变化。

## 10. 片头即命题 title sequence as thesis（《人生切割术》Severance 案例拆解）
- 一手链接：https://www.artofthetitle.com/title/severance/ （设计师 Oliver Latta / Extraweg 与字体设计 Teddy Blanks 访谈）；第二季解读 https://www.fastcompany.com/91301069/severance-season-2-finale-opening-title-sequence-explained
- 长什么样：白色无菌的办公空间里，同一个男人软塌塌地在地板、墙壁、家具之间跌落、融化、被吸进针筒又液化；字体细、冷、像企业手册，头顶一条细线。没有一句台词，你已经感到「这个人被切成了两半」。
- 机制与参数：三层设计——字体：仿 Helvetica/Akzidenz 的定制无衬线，故意「像 Helvetica 但哪里不对」，先行为企业世界定调；运动：全程慢、沉、黏（软体动画），与办公空间的硬和直对撞；隐喻直演不图解：空间上下颠倒、身体在两个自我之间穿墙融化，片头本身就在「执行」记忆分割这个命题。第二季片头换成主角潜入自己大脑般的洞穴，对应剧情的「再融合」弧线；且第一集故意只有标题卡、没有完整片头——怕剧透世界观，播出时机也是设计的一部分。该片头获艾美奖最佳片头设计。
- 怎么下指令：「片头 8 秒：冷白办公空间，同一角色两个版本在画面上下镜像对望，中间一条细线分隔；字体细无衬线+上划线；运动慢而黏，无音乐高潮，只有环境低鸣。」
- 用在哪/别用在哪：适合短剧做系列片头/封面动效时借「一个视觉命题贯穿」的方法——顾总/沈清晚的对立面用镜像+细线就能立住；别照搬软体融化，那是它的签名，借结构不借皮肤。
- 思考一句：好片头不是装饰，是把全剧的核心矛盾压缩成一个可重复播放的动作——观众每集看一遍，等于每集被重新说服一次。

---
归档：content/2026-12-30/daily-video-craft.md；词库日志已更新（30 天内不重复）。未覆盖待补：平台发布（首帧=封面对齐）、声像定位 panning、Premiere 自动闪避新版细节。

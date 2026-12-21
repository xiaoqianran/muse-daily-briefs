# 每日视频创作学习 · 2026-12-21

> 今天补前三期欠账：剪映具体技法、混音链、定格、完播钩子、真实 MV 拆解、Seedance/Veo 提示词差异。挂你项目至少 4 个（短剧对白轴线、剪映接 AI 片段、Wan2.2 ComfyUI、钩子结构）；第 10 个是描述训练，第 5 个是 15 分钟小练习。

## 1. 原生多镜头叙事 native multi-shot storytelling（Seedance）
- 一手/来源：对照 ByteDance Seed 官方产品页与 arXiv:2506.09113 的整理（本站未实测，属官方口径转述）https://biegao.ai/seedance-t2v-prompt-camera-shot-official-spec/
- 长什么样：一条提示词里切 2–3 镜，人物还是同一个人、衣服发色不变、夜晚霓虹氛围不断，只是空间从街头切到室内——像剪辑师切镜，不是换了个演员重演。
- 机制与参数：官方卖点是自然语言提示词解析 + 多主体互动/复杂动作序列/丰富镜头运动 + 跨切镜保持主体、视觉风格、氛围一致；可生成 1080p。没有公布 `shot_count`、焦距、光圈这类字段——别自造 `camera_move=dolly`、`lens=35mm` 键值。技术报告的 5 秒/1080p/L20 上 41.4 秒是推理耗时，不是成片时长，别写进提示词。
- 怎么下指令：「镜头一：同一位穿米白蕾丝裙、麻花辫的年轻女子站在雨夜大堂门口，抬头看向画外；镜头二：切到室内同一女子、同一发型服装，低头看手机，冷色边光，电影感写实。镜头缓慢推近，不要换人、不要换装。」
- 用在哪/别用在哪：适合短剧一条生成里带一次切镜试错；别指望它替代你的分镜图→图生视频管线——角色锚点仍靠定版原图，多镜头越长一致性风险越高。
- 思考一句：它的价值是把「切镜」从后期搬进生成，代价是你失去了逐镜验脸的机会。

## 2. 五段式提示词 + 声音语法 five-part prompt & audio syntax（Veo 3.1）
- 一手/来源：Google Cloud《Ultimate prompting guide for Veo 3.1》公式的二手整理（引用官方原文）https://prompttoprompt.com/models/veo
- 长什么样：镜头先行——先说机位怎么动，再说谁、在干什么、在哪、什么光，最后单独交代听见什么。成片 4/6/8 秒、24fps、16:9 或 9:16、自带声音。
- 机制与参数：公式 `[Cinematography] + [Subject] + [Action] + [Context] + [Style & Ambiance]`，再加声音句：对白用「说话者 + 冒号 + 台词」（不用引号，避免被渲染成画面文字），音效写 `SFX:`，环境声写 `Ambient noise:`。参考图最多 3 张；图生视频时图片已给主体/场景/风格，提示词只补运动。
- 怎么下指令：「Medium close-up, slow push-in, a 28-year-old man in a navy three-piece suit, looks up from a contract and says in a low voice: 这份协议，我签。SFX: paper sliding on desk. Ambient noise: quiet office, rain outside.」
- 用在哪/别用在哪：和 Seedance 对照记——Veo 是「单镜导演单 + 声音分轨标注」，Seedance 是「多镜叙事 + 自然语言」。你短剧现在舍弃原片音频、只留 TTS，所以 Veo 的对白语法对你主要是借结构，别让它自带人声混进成片。
- 思考一句：把声音写成独立字段，本质是提醒模型「听觉也是分镜」，这正是你 p002–p007 旁白混入教训的反面教材。

## 3. 线性蒙版擦除转场 linear mask wipe transition（剪映专业版）
- 一手/来源：剪映桌面端实操指南（2026-11-23）https://juejin.cn/post/7711243696004743218
- 长什么样：一条柔边边界横向（或斜向）扫过画面，后一段 AI 片段像被推开的门一样露出来，前一段在边界后消失——比 xfade 交叉溶解更有方向感。
- 机制与参数：后段放上层轨、与前段重叠约 0.8–1 秒（新手起点 0.8 秒）；选中上层→画面→蒙版→线性蒙版；重叠区首帧打关键帧、蒙版完全移出画外，尾帧打关键帧、蒙版完全覆盖；羽化约 10。钢笔蒙版可沿门窗/人物轮廓走，文字蒙版可做拉幕。
- 怎么下指令：「两段重叠 0.8 秒，上层加线性蒙版，首尾关键帧从画外推到全覆盖，羽化 10，逐帧检查硬边；再用智能调色统一两段色调。」
- 用在哪/别用在哪：适合 daily-assets 两段生成片段衔接、短剧场景切换时替代千篇一律的 xfade 0.5 秒；素材本身边缘畸变/色差大时别用蒙版遮丑，先回生成端修。
- 思考一句：转场方向应顺着人物运动方向（她向右走，边界向右推），逆向擦除会让观众下意识刹车。

## 4. 混合文图生视频 TI2V-5B hybrid workflow（ComfyUI Wan2.2）
- 一手/来源：ComfyUI 官方文档（2026-12-19 更新）https://docs.comfy.org/tutorials/video/wan/wan2_2
- 长什么样：同一个 5B 模型，Load Image 节点关掉就是文生视频、打开喂分镜图就是图生视频，不换模型不换图。
- 机制与参数：官方称 5B 版靠原生 offloading 可在 8GB 显存跑；三件套 `wan2.2_ti2v_5B_fp16.safetensors`（diffusion_models）+ `umt5_xxl_fp8_e4m3fn_scaled.safetensors`（text_encoders）+ `wan2.2_vae.safetensors`（vae，注意 14B 用的是 wan_2.1_vae，别混）；`Ctrl+B` 启用 Load Image；`Wan22ImageToVideoLatent` 调尺寸与 length 总帧数。14B 分高噪/低噪双专家（MoE 按去噪步分工），Apache 2.0 可商用。
- 怎么下指令：「用官方 Wan2.2 5B 模板，启用 Load Image 喂分镜图，length 先 81 帧试运动，提示词只写动作与运镜，不重述图里已有的外貌。」
- 用在哪/别用在哪：适合在 Modal H3 之外加一条便宜的本地/小卡预演线，先验运镜再上 H3 出正式镜头；别拿 5B 的脸部一致性对标 H3 BF16 定版锚点。
- 思考一句：混合模型的真正红利是「同一权重两种入口」，你的分镜图管线不用为文生/图生维护两套图。

## 5. 定格一拍二 stop motion on twos
- 一手/来源：12fps 定格感实操（含 ffmpeg 法）https://atesensoftware.com/guides/12-fps-stop-motion-look-for-phone-video/
- 长什么样：动作一顿一顿地跳，像手工摆拍的黏土/纸片——不是卡顿故障，是每秒只有 12 张不同画面、每张停留 2 帧的「手工呼吸」。
- 机制与参数：24fps 工程里「on twos」=12 张独立画面/秒、每张 hold 2 帧；10 秒需 120 张。真拍要锁三脚架、锁曝光、洋葱皮 onion skin 对位；假定格用抽帧：`ffmpeg -i in.mp4 -vf "fps=12,fps=24" out.mp4`（先降到 12 再升回 24，靠复制帧 hold 住；30fps 素材用 `fps=15,fps=30`）。
- 怎么下指令/练习（15 分钟）：拿一段 daily-assets 旧视频跑上面一条命令，再和原片并排看；进阶版手机固定机位拍桌面小物 24 张=2 秒，感受「步距均匀=顺滑、步距忽大忽小=抽搐」。
- 用在哪/别用在哪：适合 MV 段落、产品展示、片头做风格化段落；短剧真人对白别用，顿挫会毁掉口型与情绪连贯。
- 思考一句：定格的魅力来自「不完美被看见」，AI 视频太顺滑时，主动降帧率是最便宜的风格开关。

## 6. 开环钩子 open loop hook（Hook–Hold–Act）
- 一手/来源：汇总 TikTok Creator Academy / Ads Help / Instagram 官方口径的拆解 https://transcribeavideo.com/blog/tiktok-hooks
- 长什么样：第一帧就是结果或危机（股价跳水图、她淋雨站在大堂），一句字幕抛出没答完的问题，答案压到最后一秒才给——观众为「关环」留下来。
- 机制与参数：TikTok 官方口径分层——Creator Academy 说第一秒停住滚动、Ads Help 说前 3 秒讲清内容主张、前 6 秒优先钩子（这是广告口径，别当自然流量铁律）。结构三件套同向：首帧画面 + 屏幕字 + 第一句台词说同一件事；钩子句控制在约 3 秒内说完。
- 怎么下指令：「首帧：凌晨会议室大屏红字『现金只够 72 小时』；字幕：『他却先签了对赌协议』；台词第一句不解释，结尾才揭晓冻结条款。」
- 用在哪/别用在哪：直接改造你短剧每集前 3 秒（现在多是场景建立）；别把钩子做成标题党——环开了必须在片内关上，否则完播涨、信任跌。
- 思考一句：钩子不是噱头，是把结尾的悬念提前借到开头，利息是中间每 3–5 秒要给一次新信息。

## 7. 人声混音链 vocal chain order
- 一手/来源：Puremix 混音链顺序（含真实工程师链路）https://www.puremix.com/blog/vocal-chain-order-the-plugin-order-pros-use
- 长什么样：听不见「效果」，只听见人声稳稳坐在 BGM 前面：齿音不刺、忽大忽小被抚平、尾巴有一点空间但不糊字。
- 机制与参数：可靠起点顺序——先剪辑/修音 → 减法 EQ（高通 80–120Hz、200–500Hz 浑浊切 2–4dB）→ 轻去齿音 de-esser（检测 5–10kHz，最响齿音压约 3–6dB）→ 分级压缩（3:1–4:1、attack 约 10ms、单级压 3–6dB，两三级小压胜过一级大压）→ 音色 EQ/饱和（2–5kHz 临场 +1–3dB、10kHz 高架 +2–4dB）→ delay/reverb 走 send 不串 insert → 逐句音量自动化。
- 怎么下指令：「TTS 人声先高通 90Hz，去齿音 6kHz 压 3dB，压缩 3:1 压 4dB，BGM 用 sidechain/手动避让再降，混响只给 send 一点点，别把人声泡湿。」
- 用在哪/别用在哪：挂你的 TTS 双人配音 + ACE Music BGM；TTS 本身干净时别全链照抄，修音/降噪级可跳过，过压缩会让合成声更假。
- 思考一句：顺序的本质是「先修问题、再加性格、最后给空间」，压缩器听见什么，就会放大什么。

## 8. 描摹动画 rotoscoping——a-ha《Take On Me》案例拆解
- 一手/来源：4K 修复报道（帧数/周期多源一致口径）https://www.side-line.com/a-has-iconic-video-for-take-on-me-gets-the-4k-resolution-treatment-watch-it-now/
- 长什么样：咖啡馆真人女子被漫画男主伸手拉进铅笔素描世界，人物动作是真人的重量感，线条却在逐帧抖动、带手绘毛边。
- 机制与参数：先拍真人实拍，再由 Michael Patterson 与 Candace Reckinger 逐帧手描——约 3,000 帧、约 16 周（个别回忆称素描总数更高，量级以 3,000 帧/16 周为多源共识）。导演 Steve Barron，1985 年。关键不是「画得像」，是实拍与素描共用同一套动作时序，切换瞬间空间连续。
- 怎么下指令（AI 复刻版）：「先生成真人镜头，再逐帧转铅笔素描风、保留原动作时序与构图，线条允许轻微逐帧抖动，不要平滑成矢量动画；真人与素描在同一镜头内交接。」
- 用在哪/别用在哪：纯 AI MV 的风格段落、短剧梦境/回忆段可用「实拍→素描」转场；别整集都描，抖动看久了累，且逐帧风格化最容易脸崩。
- 思考一句：它证明 MV 的记忆点可以是「媒介切换」本身——你的扩散镜头+代码转场混合管线，缺的正是这种有叙事理由的切换。

## 9. 修剪路径描边 trim paths draw-on（After Effects）
- 一手/来源：Trim Paths 实操指南（引 Adobe shape attributes 官方文档）https://olafmotion.com/tutorials/how-to-animate-a-stroke-path-in-after-effects/
- 长什么样：一条线像被无形的手写出来——签名、地图路线、歌词下划线、图标轮廓自己长出来，末端带圆头收笔。
- 机制与参数：形状图层只留描边、无填充，Contents 里 Add > Trim Paths；`End 0%→100%` 是画出，`Start 0%→100%` 是擦除，`Offset` 让固定长度的线段沿路径跑（虚线+Offset=流动蚂蚁线）；关键帧按 F9 Easy Ease，速度曲线先快后收；多路径设 Individually 逐条画、Simultaneously 一起画；方向反了用 Reverse Path Direction。蒙版路径则用 Effect > Generate > Stroke。
- 怎么下指令：「歌词下方加形状描边，Trim Paths End 0→100% 用 0.6 秒，F9 缓动，圆头线帽，画完停 0.3 秒再 Start 0→100% 擦掉。」
- 用在哪/别用在哪：AI MV 歌词可视化、片头 logo、短剧集数标题；别给每句字幕都描边，动效密度过高会抢对白。
- 思考一句：描边动画是代码 MV 里最容易用 SVG stroke-dashoffset 等价复刻的 AE 技法，Remotion/HyperFrames 都能接。

## 10. 正反打 + 过肩 + 180 度轴线 shot/reverse shot, OTS & 180-degree rule
- 一手/来源：连续性剪辑与 180 度规则 https://highstandards.co.nz/subjects/media-studies/2/complete-a-media-product/filming/continuity-and-the-180-degree-rule
- 口语描述：「两个人面对面说话，镜头一会儿拍他、一会儿拍她，肩膀还挡在画面边上，看着不乱。」
- 专业描述：先双人中景建立轴线 axis of action，机位全程留在轴线同一侧（180 度规则）；正打为过顾总肩的 OTS 中近景拍沈清晚（她看画左），反打为过沈清晚肩、同景别同机高拍顾总（他看画右），视线 eyeline 在切镜处对接；同主体相邻机位角度差至少 30 度（30 度规则）防跳切感。越轴补救三法：镜头内移动越过轴线、先切轴线上的中性正面镜、或切插入镜头再回来。
- 机制与参数：轴线由两人连线定义；景别/机高/焦距镜像匹配才显对等，景别一大一小即暗示权力差——顾总特写、清晚中景就是「他压她」。
- 怎么下指令：「竖屏双人对白：机位不越轴，顾总恒在画右看画左、沈清晚恒在画左看画右；正反打均为过肩中近景、同机高，视线贴镜头侧，不要两人同看一个方向。」
- 用在哪/别用在哪：这是你短剧分镜图阶段就该定的事——图生视频救不了轴线错误，两张分镜图视线同向，生成再顺也像各说各话；故意越轴只用于争吵失控、精神错乱等失序段落。
- 思考一句：观众不懂轴线，但身体懂——左右一翻，信任感先于理智掉线。

---
今日自查：描述训练第 10 个、小练习第 5 个；挂项目第 1/3/4/6/7/10 个。未覆盖待补：Premiere 多机位、DaVinci 跟踪调色进阶、Audition 响度标准化流程、Seedance/Veo 之外 Kling/Runway 差异、真实广告片头拆解。

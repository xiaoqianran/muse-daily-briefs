# 每日视频创作学习 · 2027-01-01

今天主线：先低成本选条、再只精修一条；以及把「视线、节拍、音频电平」变成可写进提示词和时间线的参数。

## 1. 种子狩猎选条 seed hunt / take selection（挂短剧管线）
- 一手链接：https://dev.to/furkangozukara/professional-ai-video-on-your-own-pc-minimax-h3-director-presets-full-tutorial-4ppb
- 长什么样：同一镜头先出多条低清 take，像试镜一样并排挑一条，再只把选中那条放大到 2K、补帧到 60fps。
- 机制与参数：社区预设（非官方）的 Director 流程：`10. SEED HUNT` 设 take 数跑一轮，`11. PICK` 选种子，开 `8. UPSCALE TO 2K` 重跑时 take 走缓存、只做 finishing；作者称同种子 8、Pika H3 Flex 6 步、928×512 时与单跑逐字节一致（SHA-256 比对，作者自测）。
- 怎么下指令：「同一分镜先以 928×512、6 步跑 6 个种子，只挑脸和手都稳的一条，再对它做 2K 放大+RIFE 补帧，其余种子不精修。」
- 用在哪/别用在哪：顾总/沈清晚每镜先选条最省 GPU；别对每条都超分，等于把淘汰成本也付了。
- 思考一句：贵的是精修不是试错，选条前置就是把预算花在已验证的那条上。

## 2. 中段合并 token + 中途长大采样 Token Hourglass & Grow Sampler（挂 ComfyUI/H3）
- 一手链接：https://comfyui-wiki.com/en/news/2026-12-29-h3-hourglass
- 长什么样：画面不变，生成变快；Grow 版像先画小稿、中途放大再收尾，2048×1152。
- 机制与参数：社区节点（2026-12-25 出现，Grow 在 v1.2.0 12-28）：H3 共 50 个 transformer block，Hourglass 让中段 block 跑合并 token、首尾跑全 token 并保护人脸；Grow 从 1024×576 起、scale=2 中途放大一次。宽高须为 64 的倍数（1920×1080 不行），ControlNet 未测、denoise mask 不支持。社区 1MP/6 步对照 6:33→3:38（作者/社区数，未独立复核）。
- 怎么下指令：「H3 2K 竖屏 1152×2048，链路 Load→Sigma shift→Attention→LoRA→Token Hourglass→Guider→Sampler；先同种子关/开各跑一条比脸部细节再决定常开。」
- 用在哪/别用在哪：长 Ref2VA 镜头试速；别和未验证的加速链叠满，出了糊脸分不清是谁的锅。
- 思考一句：中段对细节最不敏感，所以合并 token 省的是「想构图」那段的算力。

## 3. 悬停点选对象蒙版 Object Mask（Premiere）
- 一手链接：https://blog.adobe.com/en/publish/2026/01/20/new-ai-powered-video-editing-tools-premiere-major-motion-design-upgrades-after-effects
- 长什么样：鼠标悬在人物上，整个人被彩色描出来，点一下蒙版就跟着他走，背景可单独压暗或模糊。
- 机制与参数：Adobe 官方口径：工具栏建 Object Mask，悬停+点击数秒生成，本地 on-device 模型；形状蒙版跟踪号称快至 20×，支持双向跟踪、3D 透视跟踪、实时跟踪预览、Frame 模式改几帧合并回轨道。
- 怎么下指令：「在人物最清晰一帧建 Object Mask，向前向后双向跟踪；背景降曝光 -0.7EV、人物不动，边缘 feather 2px。」
- 用在哪/别用在哪：短剧片段局部调光、换背景前隔离主体；发丝/透明纱裙仍要逐帧查，别信「一键完美」。
- 思考一句：它省的是描边时间，不省验收时间。

## 4. 可变字体轴动画 variable font axes（After Effects）
- 一手链接：https://community.adobe.com/announcements-532/introducing-variable-font-animation-in-after-effects-beta-26-0x40-314512
- 长什么样：标题字不换字体，笔画从细变粗、字宽拉开、倾斜渐入，像字自己在用力。
- 机制与参数：AE 26 Text Animator 可动画字体暴露的每个轴（Weight/Width/Slant 及设计师自定义轴），每层至多 8 轴同动，支持关键帧+表达式，可进 Essential Graphics/MOGRT；Spacing 有 Adaptive 等模式防字距崩。
- 怎么下指令：「标题 0–12 帧 Weight 300→800、Width 90→105，ease-out，逐字错开 2 帧；做成 MOGRT 只暴露 Weight 上限。」
- 用在哪/别用在哪：MV 歌词重音字、短剧片头；正文字幕别动轴，阅读会累。
- 思考一句：以前要切 4 个字重图层，现在一个参数就是一条表演曲线。

## 5. 重新定焦 AI CineFocus（DaVinci Resolve 21 Studio）
- 一手链接：https://www.blackmagicdesign.com/products/davinciresolve/whatsnew?utm_source=ig&utm_medium=social&utm_content=link_in_bio
- 长什么样：原本对焦在背景的镜头，点击人物后焦点「搬」到脸上，背景化成带光圈形状的虚化。
- 机制与参数：官方：点选焦平面，调 aperture 形状与 bokeh 光学效果；属 Studio AI 工具，21.2 要求 Windows/Linux 至少 16GB VRAM（第三方整理口径）。同批还有 Motion Deblur、UltraSharpen。
- 怎么下指令：「对沈清晚眼睛定焦，背景虚化强度中等、光圈圆形，不要动前景道具；导出前后各截一帧比发丝边缘。」
- 用在哪/别用在哪：AI 片段焦点飘了可救；别指望它补回根本没生成的眼神细节。
- 思考一句：这是「重新解释景深」，不是恢复真实光学信息。

## 6. 视线匹配 eyeline match（描述训练，挂短剧）
- 一手链接：https://morphic.com/resources/shots/eyeline-match
- 长什么样：口语版——她往右上方看，切过去正好是站着的他，观众自动觉得两人在同一房间对视。
- 机制与参数：专业版三件套：方向（她看画右→他须在画右并回望画左）、高度（坐看站=仰视，反打俯视）、离镜头距离（贴镜头=亲密，偏侧=旁观）；与 180 度轴线配合，轴线决定机位、视线决定眼睛落点。
- 怎么下指令：「镜头A：沈清晚坐姿中近景，视线画右上、贴镜头约 15°；镜头B：顾总站姿反打，视线画左下回望，两人眼睛距画面顶部高度差不超过 10%。」
- 用在哪/别用在哪：分镜图阶段就定死，别等图生视频后靠剪辑救；故意直视镜头是打破第四面墙，只在钩子/反转用。
- 思考一句：AI 每镜独立生成、不知对方在哪，视线参数就是你替它补的空间地图。

## 7. 歌曲地图节拍网格 song map & beat grid（纯 AI MV，挂项目）
- 一手链接：https://varg.ai/how-to/video/music-video
- 长什么样：整首歌先变成一张表——每拍、每句歌词落在第几帧，镜头再往格子里填，切点严丝合缝压在鼓点上。
- 机制与参数：先分析出 beats+逐词时间生成 songmap，再做 beat-grid 分镜、逐镜生成、按帧切、歌词图形叠加；核心换算 `frame = round(seconds × fps)`，如 12.37s 在 60fps 是第 742 帧，靠听感对齐必漂。
- 怎么下指令：「先给我 songmap.json（BPM、每拍秒数、逐词起止），分镜每镜标注起止拍号如 bar:9+2beats，切点只许落在拍帧上。」
- 用在哪/别用在哪：LLM 代码 MV 的骨架正是这个；慢歌别每拍切，按乐句切。
- 思考一句：先有时间合同，扩散镜头和代码转场才不会互相等。

## 8. 锚点决定旋转半径 anchor point（CapCut，小练习）
- 一手链接：https://editlogic.io/capcut-keyframe-mechanics-the-beginners-smooth-motion-guide/
- 长什么样：同一个贴纸旋转，锚点在中心是原地转，锚点在角上是绕着角甩一大圈。
- 机制与参数：桌面版 Alt+K 展开关键帧道、Graphs 选 Ease In-Out；练习（10 分钟）：文字层 0 帧 Scale 100%、1 秒 118%，分别把锚点放中心/左下角各导出一条比轨迹。
- 怎么下指令：「标题入场锚点设在文字左下角，旋转 -6°→0°、Scale 92%→100%，12 帧 ease-out，像牌子被钉住后落下。」
- 用在哪/别用在哪：歌词字、价格牌、箭头指示；人物图层别乱移锚点，后续缩放全偏。
- 思考一句：缓动决定快慢，锚点决定「绕着什么动」，后者常被漏写进指令。

## 9. 音频电平驱动参数 Fairlight Animator（DaVinci Fusion）
- 一手链接：https://makemusic.video/davinci-resolve-audio-visualizer
- 长什么样：标题大小随鼓点呼吸、辉光随人声涨落，不用逐拍打关键帧。
- 机制与参数：Resolve 21 Fusion 修饰器：右键参数 Modify With › Fairlight Animator，指向时间线/Media Pool 音频，Analysis=Level，Scale 定幅度、Offset 定基线（如 Size 先 Scale=0、Offset=1 验证静止，再小步加 Scale），Time Offset 微调提前/滞后；实测者称更吃中高频、需平滑（第三方体验）。
- 怎么下指令：「歌词标题 Size 挂 Fairlight Animator，Offset=1、Scale 从 0.05 起调，静音段不缩没、最响段不冲出安全区。」
- 用在哪/别用在哪：MV 可视化、播客切片；短剧对白别让画面跟着每句话抖。
- 思考一句：把音频当控制信号，等于免费得到一条手打不出的关键帧曲线。

## 10. 透明叠加动画格式选择 alpha overlay formats（平台/代码）
- 一手链接：https://lotiqlab.com/blog/export-lottie-transparent-background
- 长什么样：一个小动画贴在视频上，周围是真透明、能看见底下画面，而不是一块黑/白方块。
- 机制与参数：MP4(H.264) 无 alpha 通道，永远带底；要透明选 WebM VP9（yuva420p，Chrome/Firefox）、HEVC .mov（Safari）、ProRes 4444（进剪辑软件）、PNG 序列；作者实测 640px/4s：Lottie 3.8KB、GIF 153KB、WebM 169KB、MP4 44KB。Resolve 21 也可直接拖 Lottie 上时间线。
- 怎么下指令：「叠加动画交付 ProRes 4444 透明 .mov 给剪辑、WebM VP9 给网页，禁止交付 MP4 冒充透明；先在棋盘格背景验 alpha。」
- 用在哪/别用在哪：daily-assets 角标、MV 图形层；整片发布仍用 MP4，别把透明格式当成片。
- 思考一句：选格式先问「要不要 alpha」，这一步错了后面全是返工。

---
归档说明：见推送结果（正文与归档文件一致）。

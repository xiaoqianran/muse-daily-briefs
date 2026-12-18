# 每日前端 UI/UX 描述学习 · 2026-12-18

首期说明：词库日志此前为空，今天先把地基打宽——动效、视觉、布局组件、交互、APP、游戏、设计系统各取一点。以后每天翻日志，30 天内不重复同一效果，按域轮换补短板。每个条目都给一句可直接复制给 AI/工程师的指令句，这是核心产出。

## 1. 布局动画 / 共享元素变形 layout animation & shared layout（动效库 · 挂 daily-assets）

一手链接：https://motion.dev/docs/layout-animations

- 它长什么样：点一张小卡片，它不是消失再弹出一张大卡，而是自己长大、滑到屏幕中央变成详情页；关掉时又缩回原来那格。标签页下划线切换时也是滑过去，而不是跳过去。
- 机制与参数：Motion（原 Framer Motion）用 FLIP 思路——先量旧位置/尺寸，改 DOM，再用 transform 把元素从旧盒子动画到新盒子。React 里给两个元素同一个 `layoutId` 即共享变形；原生 JS 版 `animateLayout` 需 motion@14.1.0 以上（官网文档口径，2026-12-18 查）。弹簧参数可给 `visualDuration: 0.4, bounce: 0.2`，`mass: "auto"` 让大元素更重、小元素更轻。注意 transform 会拉伸圆角和阴影，Motion 需把 border-radius/box-shadow 绑成 motion value 才能逐帧校正。
- 怎么下指令：「做一个卡片网格，点击卡片时用 Motion 的 layoutId 共享布局动画，让卡片平滑放大成详情层，弹簧 visualDuration 0.4、bounce 0.2，关闭时缩回原位；不要用淡入淡出代替。」
- 用在哪/别用在哪：daily-assets 展示页点主题卡看大图/视频、短剧分镜墙点开单帧，最适合。列表几百项全开 layout 会掉帧，只给被点的那一个和邻居开。
- 思考一句：它好看是因为大脑把「同一个东西在移动」读成连续性，不用重新找东西在哪；代价是布局测量贵，元素越多越要克制。

## 2. 弹簧物理动画 spring physics（动效基础）

一手链接：https://motion.dev/

- 它长什么样：元素像被一根橡皮筋拉向目标——快到时微微冲过头，再回弹一两下停稳；中途改目标，它带着当前速度拐弯，不会僵硬地重新开始。
- 机制与参数：不用时长+缓动曲线，用物理三参数：刚度 stiffness（拉力，越大越快）、阻尼 damping（刹车，越小越弹）、质量 mass（越重越迟钝）。Motion 官网示例 `useSpring(0, { stiffness: 200, damping: 18, mass: 1})`。经验档位：按钮/开关 stiffness 400–500、damping 28–32（利落不弹）；卡片/弹窗 260–320、24–28；通知/徽章想活泼可 damping 14–18 留一点过冲。
- 怎么下指令：「所有入场和位移动画改用弹簧，不要 ease 曲线：卡片 stiffness 300、damping 26、mass 1；按钮按压 stiffness 500、damping 30；只有需要俏皮感的徽章才允许 damping 16 的过冲。」
- 用在哪/别用在哪：拖拽跟随、弹窗、开关、磁吸回弹都该用弹簧。进度条、倒计时这种要和真实时间对齐的别用，弹簧没有准确时长。
- 思考一句：缓动曲线是「演」出来的，弹簧是「算」出来的，所以被打断时不穿帮；代价是没法承诺「正好 300ms 结束」。

## 3. 滚动驱动的粘性网格 sticky grid scroll（真实案例 · Codrops）

一手链接：https://tympanus.net/codrops/2026/03/02/sticky-grid-scroll-building-a-scroll-driven-animated-grid/

- 它长什么样：页面滚到一段时画面钉住不动，12 张图组成的网格先逐列升起，接着整体放大、向四周散开让出中间，标题和按钮在空出来的位置浮现；再滚，整段才放行。
- 机制与参数：GSAP + ScrollTrigger + Lenis 平滑滚动。外层容器拉长（几百 vh）制造「滚动路程」，内层 `position: sticky` 当舞台，滚动进度 0–100% 映射成一条时间线：原文分段为 0–45% 网格入场、45–90% 展开、90–95% 文字落位、95–100% 稳定。关键参数是 scrub（动画跟滚动一比一绑定还是带惯性追赶，常用 scrub: 1 表示 1 秒追赶平滑）。
- 怎么下指令：「做一个 sticky 舞台段：外层高 400vh，内层粘住，GSAP ScrollTrigger scrub 1 把滚动进度映射为网格逐列入场（前 45%）、放大散开（45–90%）、标题浮现（90% 后）；移动端降级为普通纵向列表。」
- 用在哪/别用在哪：作品集、产品落地页、短剧/图集的开场展示很出效果。信息型页面、工具型工作台别用——用户想找东西，你却让他先滚完一场演出。
- 思考一句：滚动在这里不是翻页，而是「时间轴的把手」；代价是晕动和找不到内容，必须给跳过和 reduced-motion 降级。

## 4. 视图转场 View Transitions API（页面转场 · 新兴原生能力）

一手链接：https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/same-document-transitions

- 它长什么样：从列表点进详情，缩略图自己飞到详情页变成头图，其余内容交叉淡化；感觉像 APP 的原生转场，而不是网页硬切。
- 机制与参数：浏览器原生 API，不用库。`document.startViewTransition(() => 更新DOM)`，浏览器拍旧画面、执行更新、拍新画面，在顶层用伪元素 `::view-transition-old/new` 动画；给前后同一元素相同的 `view-transition-name` 就得到共享元素变形。默认交叉淡化 250ms，共享元素常用 300–350ms。同文档转场 Chrome 111+、Safari 18+、Firefox 144+（2025-10 起 Baseline）；跨页面转场需两页都写 `@view-transition { navigation: auto}`，Firefox 较晚。不支持的浏览器直接硬切，天然降级。坑：同一 name 在一页出现两次，转场直接取消。
- 怎么下指令：「列表到详情用 View Transitions：点击时只给被点卡片的图动态设置唯一的 view-transition-name，详情头图同名，时长 320ms；不支持的浏览器保持普通跳转，不要引入动画库。」
- 用在哪/别用在哪：多页站点、图集、博客最划算，几行 CSS 换原生感。复杂编排（多元素错峰、物理回弹）它做不了，那是 Motion/GSAP 的活。
- 思考一句：这是把「共享元素转场」从框架私有能力变成平台能力；描述时说清同文档还是跨文档，支持面完全不同。

## 5. 液态玻璃 / 毛玻璃 liquid glass & glassmorphism（视觉效果）

一手链接：https://dev.to/vitalbadjo/liquid-glass-css-the-apple-liquid-glass-effect-with-css-only-plus-svg-refraction-1hkd

- 它长什么样：一块半透明的厚玻璃浮在彩色背景上，背后的颜色被模糊、提亮、增艳，边缘有一圈高光，好像光从玻璃边沿透进来；Apple 2025 年的 Liquid Glass 还让背景在边缘微微弯折。
- 机制与参数：五层拆开记：①染色 `background: rgba(255,255,255,.10)`；②磨砂+增艳 `backdrop-filter: blur(8px) saturate(180%) brightness(1.1)`（浅色模式 blur 12–16px、saturate 约 140%）；③高光边 1px 半透明边框 + 内阴影 inset 高光，顶部最强；④斜向光泽 `::after` 线性渐变 + screen 混合；⑤折射需 SVG `feDisplacementMap` 喂给 backdrop-filter，目前只有 Chromium 能画，Firefox/Safari 会整段丢弃，所以折射必须单独一层、下面垫跨浏览器磨砂层。`backdrop-filter` 已是 Baseline 2024，Safari 旧版要 `-webkit-` 前缀。
- 怎么下指令：「导航栏做液态玻璃：rgba(255,255,255,.10) 底、backdrop-filter blur(12px) saturate(160%)、1px rgba(255,255,255,.25) 边、顶部 inset 高光、圆角 20px；不支持 backdrop-filter 时降级为 92% 不透明底，prefers-reduced-transparency 时改实色。」
- 用在哪/别用在哪：只给浮在内容之上的控件层（导航、工具栏、悬浮按钮），Apple 的规范也是如此。整页大面积玻璃=文字可读性灾难，且大面积 backdrop-filter 是 GPU 杀手。
- 思考一句：玻璃感来自「边」不来自「糊」——没有高光边，blur 再大也只是一块脏雾。

## 6. 底部弹层与停靠点 bottom sheet & detents（APP 前端）

一手链接：https://ui-patterns.stereobooster.com/docs/native/sheets

- 它长什么样：手机上从底部升起一块面板，停在半屏高，能拖到近全屏，也能下滑关掉；顶部有一根小横条提示能拖。地图 APP 里点地点弹出的那块就是它。
- 机制与参数：核心词 detent（停靠点）：iOS 官方 medium 约半屏、large 近全屏，iOS 16 起可自定义。手势规则要说清：快速甩动（约 >600px/s）去往甩动方向的下一个停靠点，慢放则吸附到最近的；拖过 large 后阻尼到手指位移的 1/3（橡皮筋感）；松手弹簧要继承手指速度，无缝衔接。滚动与拖拽的仲裁：未到 large 时上滑先扩弹层、到顶后才滚内容；内容在顶部时下拉拖弹层而非回弹列表。抓手 grabber 还要能点按循环停靠点、且是带标签的真按钮供读屏用。
- 怎么下指令：「做 iOS 式底部弹层：medium（50%）与 large（92%）两个 detent，顶部 grabber 可拖可点，甩动速度 >600px/s 切到相邻 detent、慢放吸附最近点，越界拖动 1/3 阻尼，松手弹簧继承释放速度；有未保存内容时下滑先确认。」
- 用在哪/别用在哪：筛选、分享、选时间、地图详情这类「短任务、做完回原处」。长表单、多步骤流程别塞弹层，该进新页面。
- 思考一句：弹层难的不是滑上来，而是「一个下滑手势到底滚列表还是关弹层」的仲裁——描述时把这条说清，成品就对了一半。

## 7. 磁吸按钮 magnetic button（交互模式）

一手链接：https://www.whatthefrontend.com/effects/magnetic-button/

- 先用大白话：鼠标还没碰到按钮，按钮就像被磁铁吸住一样朝光标挪一小步，越靠近挪得越多；鼠标一走，它弹回原位，还轻轻晃一下。很多高端官网的主按钮就这手感。
- 再给专业说法：磁吸按钮 = 指针在热区内时，元素按「指针相对元素中心的偏移 × 强度系数」做 translate 跟随，离开时弹性回位。参数：强度 strength 0.3–0.4（按钮本体 0.3，内部文字再叠 0.15 做视差）；热区比按钮大一圈，padding 20–40px，让吸力在碰到前就开始；最大位移钳制约 12px；跟随用 GSAP `quickTo`（duration 0.4s、power3）而不是每次 mousemove 新建 tween；回位 0.6s `elastic.out(1, 0.4)`。结构上外层 wrapper 监听指针且不动、内层按钮移动，避免边缘抖动。门控：只在 `(hover: hover) and (pointer: fine)` 且非 reduced-motion 时启用。
- 怎么下指令：「主 CTA 做磁吸按钮：外层热区 padding 32px，内层按钮按指针偏移 ×0.35 跟随（GSAP quickTo，0.4s power3），位移上限 12px，离开时 0.6s elastic.out(1,0.4) 回位；触屏与 reduced-motion 直接禁用。」
- 用在哪/别用在哪：一页一个主 CTA、导航的预约按钮。整排按钮都磁吸=界面在躲你点它，工具型界面禁用。
- 思考一句：它贵气的原因是「按钮在迎合你」；强度超过 0.5 就从磁吸变成黏住光标，立刻廉价。

## 8. 骨架屏与空状态 skeleton & empty state（布局与组件 · 设计系统）

一手链接：https://shadcnuikit.com/components/skeleton

- 它长什么样：数据没回来时，页面先摆出灰色的占位块——头像是圆、标题是短条、正文是几根长条，轻轻呼吸闪烁；内容到了原地替换，页面不跳。没数据时则是一块居中区域：图标、一句话、一个「创建第一个」按钮。
- 机制与参数：shadcn/ui 的 Skeleton 本质一个 div：muted 背景、圆角、Tailwind `animate-pulse`，尺寸全靠你给的类，必须和真实内容同尺寸才不跳版。时序参数更重要：加载指示延迟约 150ms 再显示（快请求不闪灰），一旦显示至少停留约 400ms；空状态三件套=图标+说明+动作，搜索无结果的空状态要和「从没创建过」分开写文案。无障碍：骨架区加 `aria-busy`，reduced-motion 时停脉冲。
- 怎么下指令：「列表加载用与真实卡片同尺寸的骨架屏，延迟 150ms 出现、最短显示 400ms，内容到达原地淡入不移位；空状态给图标+一句说明+主动作按钮，搜索无结果时文案换成『没有匹配项，清除筛选』。」
- 用在哪/别用在哪：形状可预知的内容（列表、卡片、资料页）用骨架；形状未知（提交表单、处理文件）用 spinner；有进度用进度条。别把骨架当装饰长期挂着。
- 思考一句：骨架屏卖的不是速度，是「版式已定、只差内容」的确定感；尺寸对不上，它反而放大跳版。

## 9. 命令面板 command palette（交互模式 · 挂你的工作台）

一手链接：https://codingdunia.com/ui-components/cmdk/

- 它长什么样：按 Cmd/Ctrl+K，屏幕上方中央弹出一个搜索框，下面是可上下键选的动作列表——跳页面、执行命令、搜内容都在一处，打字即过滤，回车执行并关闭。Linear、Vercel、Raycast 的招牌。
- 机制与参数：React 生态标准件 cmdk（无样式原语，shadcn/ui 的 Command 即包它；2026-09 实测口径 v1.1.1）。面板宽 560–640px、高上限约 60vh、输入框 48px、条目 40–44px。规则：键盘优先（方向键/回车/Esc 全通）、模糊匹配按人类标签、静态项即时出、异步结果后到后补不阻塞、选中即执行并关闭（除非进子页）、快捷键提示只展示不绑定。无障碍走 ARIA combobox 模式，外层要套真 dialog 做焦点陷阱与关闭后焦点归还。
- 怎么下指令：「给工作台加 Cmd/Ctrl+K 命令面板（cmdk + shadcn Command）：宽 600px，分组为页面/动作/最近使用，模糊过滤，方向键+回车+Esc 全通，选中执行并关闭，空结果显示『无匹配命令』；它只是快捷层，原有菜单保留。」
- 用在哪/别用在哪：功能多的工作台（你的生图工作台、AgentScape 编辑器）收益最大。功能就五六个的页面加它纯属摆设，且不能替代可发现的导航。
- 思考一句：命令面板是给「已经记住这个产品的人」的加速器，对新人毫无帮助——所以永远是叠加层，不是替代品。

## 10. 3D 场景的 HUD 与世界锚定标签 HUD & world-anchored labels（游戏前端 · 挂 AgentScape）

一手链接：https://threejsdemos.com/demos/tools/ui-panels

- 它长什么样：3D 世界里，血条、准星、工具栏固定贴在屏幕四角不随镜头动；每个物体头顶飘着一块小名牌，镜头转它就跟着物体走，但始终正对你、大小不变；物体被墙挡住时名牌变淡。
- 机制与参数：三层分工要说清：①HUD 覆盖层——普通 HTML 绝对定位压在 canvas 上，容器 `pointer-events: none`、只有按钮 `auto`，否则拖拽转镜头会被透明层吃掉；②世界锚定标签——Three.js `CSS2DRenderer/CSS2DObject` 每帧把 3D 坐标投影成屏幕坐标，标签永远面朝屏幕；③真 3D 面板——`CSS3DRenderer` 用 CSS matrix3d 把 HTML 摆进 3D 空间（可倾斜、可点、文字锐利），但 DOM 层不参与深度测试，隔墙也会画在最上，要靠射线检测手动做遮挡淡出（被挡时 opacity 降到约 0.15）。打击反馈同理分层：震屏只震世界不震 HUD，幅度几像素、0.1–0.3s 衰减；受击白闪 1–3 帧；伤害数字是带文字的粒子，上飘淡出。
- 怎么下指令：「AgentScape 的 UI 分三层：HUD 用 HTML 覆盖层（容器 pointer-events none、控件 auto）；物体名牌用 CSS2DObject 锚定、射线检测遮挡时淡到 15% 不透明度；机器上的控制面板用 CSS3DObject 摆进世界。交互成功时物体白闪 2 帧+小粒子，镜头只做 0.15s 微震，HUD 不动。」
- 用在哪/别用在哪：一切可交互的世界里，「哪个能点、点完发生了什么」全靠这三层说清。标签超过几十个要做距离剔除与合并，否则满屏名牌比没名牌更糊涂。
- 思考一句：3D UI 的本质问题不是好不好看，是「HTML 层没有深度」——谁被挡、谁可点、谁在最上，必须自己用规则补回来。

## 今日思考

十个效果其实是一条链：弹簧（2）是手感的原子，布局动画（1）、弹层（6）、磁吸（7）都是它在不同场景的化身；View Transitions（4）和骨架屏（8）管的是「等待与切换时别让用户迷路」；液态玻璃（5）、命令面板（9）、HUD 分层（10）管的是「层级」——什么浮在什么上面、为什么。以后描述任何效果，先问三句：它怎么动（参数）、它在哪一层、它被打断/降级时怎么办。答得出这三句，指令就下得准。

归档与推送状态见本期运行报告末尾。

# 每日前端 UI/UX 描述学习 · 2026-12-20

> 今天补齐前两期留下的短板：APP 原生转场、背包/装备栏、伤害数字与打击反馈、Lottie、虚拟滚动、相机震动。周日附本周小结。至少 2 个挂你的项目（虚拟滚动→daily-assets、打击反馈与背包→AgentScape），第 10 个是描述训练。

## 1. 矢量动画文件 Lottie / dotLottie
- 一手链接：https://lottiefiles.com/dotlottie ；性能文档 https://docs.lottiefiles.com/en/runtimes/distributions/js/v0.x/advanced/performance
- 长什么样：一个小图标动画——对勾画出来、爱心跳一下、加载小人走路——不是 GIF，放大不糊，文件只有几十 KB，能暂停、倒放、只播某一段帧。
- 机制与参数：设计师在 After Effects 里做动画导出 JSON，播放器按帧重绘矢量路径。dotLottie 是把多个动画+图片字体打包压缩的 `.lottie`（ZIP 结构），官方称可比 JSON 小最高约 10 倍；Web 播放器 WASM 约 500KB 压缩后首次加载。关键参数：帧率（常 30fps）、`useFrameInterpolation:false` 时只在整帧重绘（30fps 动画就不必按屏幕 60/120Hz 重绘，约省一半）、`freezeOnOffscreen:true` 屏外冻结、DPR 上限建议封顶 2。
- 怎么下指令：「用 dotLottie 播这个成功对勾动画，播一次不循环，`useFrameInterpolation:false`、屏外冻结，组件卸载时 destroy；不要用 GIF。」
- 用在哪/别用在哪：空状态、成功反馈、品牌小动效很合适；复杂交互状态机（悬停变形态、点击切换）优先昨天讲的 Rive；整页背景大动画别用 Lottie，交给视频或 shader。
- 思考：它的代价不在文件大小而在运行时——一个页面塞十几个播放器，主线程就被吃掉；先数播放器个数，再谈文件压缩。

## 2. 虚拟滚动 virtual scrolling / windowing（挂项目：daily-assets）
- 一手链接：https://tanstack.com/virtual/latest/docs/api/virtualizer
- 长什么样：列表有上万条，滚动条却正常、滑动不卡；你看到的永远只有屏幕里那几十行，滚到哪行才临时生成哪行，上面下面都是“假装存在的空白高度”。
- 机制与参数：三层结构——固定高度的滚动容器、一个总高=条数×行高的占位层（spacer）、只渲染可见行并用 `translateY(start)` 摆到真实位置。TanStack Virtual 参数：`count` 总数、`estimateSize` 预估行高（如 36px）、`overscan` 上下多渲染几行（默认 1，实战常 5–10，太小快滚会闪白，太大白渲染）。
- 怎么下指令：「这个素材列表用 TanStack Virtual 做虚拟滚动，行高预估 72px、overscan 8，只渲染可见行+缓冲，支持 scrollToIndex 跳到指定素材；不要一次性渲染全部 DOM。」
- 用在哪/别用在哪：daily-assets 素材成千上万时这是刚需，图片网格同理（行列两个 virtualizer）；几百条以内直接渲染更简单，虚拟化会让 Ctrl+F 查找、锚点跳转、无障碍朗读变复杂。
- 思考：虚拟滚动省的是 DOM 不是数据——图片该懒加载还得懒加载，否则行生成了、图还在排队下载，照样闪白。

## 3. 打击反馈三件套 hitstop + screen shake + damage numbers（挂项目：AgentScape）
- 一手链接：https://mojolabs.nz/cheap-ways-to-make-your-game-feel-better-juice-feedback-and-sound/ ；参数化实例 https://yuzukikaku.itch.io/pixel-hit-fx-vol1
- 长什么样：砍中敌人那一瞬间画面像被冻住一小下，镜头猛地一抖，敌人闪白，头顶蹦出一个数字往上飘然后淡出——手上没震动，心里却觉得“砍实了”。
- 机制与参数：hitstop 是把时间缩放短暂降到 0 或近 0：轻击 2–3 帧、重击/暴击 4–6 帧（60fps 下约 33–100ms）；screen shake 是相机随机偏移+衰减，时长 50–250ms、幅度按轻重分级、只抖世界不抖 HUD；白闪 50–150ms；伤害数字是带文字的粒子（位置、上升速度、寿命约 0.6–1s、淡出），连击时要避让或合并总数，别叠成一坨。上面 itch 实例把这套做成一张强度表：轻/中/重/暴击/终结各一行参数，一次调用全触发，冻结示例 0.06s。
- 怎么下指令：「给 AgentScape 的交互加打击反馈：命中时 hitstop 冻结 3 帧、相机偏移衰减震动 120ms（HUD 不抖）、目标白闪 80ms、头顶飘伤害数字并淡出；强度按轻/重/暴击分三档做成配置表，不要写死在代码里。」
- 用在哪/别用在哪：一切“动作有没有生效”的确认都适用，哪怕不是战斗——拿起杯子放上桌子，落桌一瞬的微震+音效就是同理；别每个小动作都全套上，震动用多了晕且廉价。
- 思考：juice 的本质是把看不见的数值（伤害、重量、成功）翻译成身体能读的信号；信号和动作对不上（轻点也大震）比没有信号更糟。

## 4. 导航推入/弹出 push & pop transition（APP 前端）
- 一手链接：https://vocab.design/push-and-pop
- 长什么样：点列表一行，新页面从右边滑进来，把旧页面往左推走一截；从左边缘往右滑，页面跟着手指退回去，松手不够远还会弹回来。
- 机制与参数：这是导航栈的视觉编码——前进一个方向、返回反方向，用户不用看面包屑就知道自己进了几层。细节在视差：旧页面只移动新页面的一部分距离，看起来更远、是被盖住而不是被拖走。时长约 300ms；交互式返回把手势位移映射成转场进度（0–1），松手时按进度+速度决定完成还是取消；`prefers-reduced-motion` 时应降级为淡入淡出。
- 怎么下指令：「做 iOS 式 push/pop 转场：新页从右全幅滑入、旧页只左移约 1/3 并变暗，时长 300ms；支持左边缘手势拖拽返回，进度跟手，松手按速度决定完成或回弹；减动效设置下改淡入淡出。」
- 用在哪/别用在哪：有层级深度的流程（列表→详情→子详情）必用；同级切换（底部 Tab 之间）别用 push，那会撒谎说“更深了”，用交叉淡化。
- 思考：方向就是信息——转场方向和真实层级对不上，用户脑子里的地图就碎了，这比动画流不流畅更伤。

## 5. 滚动钉住与擦洗 pin + scrub（GSAP ScrollTrigger）
- 一手链接：https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- 长什么样：滚到某个大图/产品图时它钉在屏幕上不动，你继续滚，图在原地旋转、放大、换文案，像你在用滚轮“播放”一段动画；滚过头它才被放行跟上页面。
- 机制与参数：`pin:true` 把元素钉住并自动加占位高度（`pinSpacing`）让后面内容之后追上；`scrub` 把动画进度绑到滚动位置，`scrub:true` 是即时跟随，`scrub:1` 是播放头用 1 秒追赶、带平滑滞后；`start:'top top'`、`end:'+=500'` 定义滚动区间；`snap` 可按速度吸附到关键点（时长 0.2–3s 区间）。
- 怎么下指令：「用 GSAP ScrollTrigger 做一段 pin+scrub：产品图钉住 800px 滚动距离，期间旋转 360° 并切换三段文案，scrub:1 平滑跟随，移动端和减动效时取消 pin 改普通纵排。」
- 用在哪/别用在哪：官网叙事、短剧/AI MV 展示页讲一个卖点时很强；文档、工具界面别用——用户滚轮被“劫持”读不到内容是这类效果最常见的差评。
- 思考：pin 的代价是滚动距离被征用：钉住的每 100px 都要拿信息来还，文案没跟上就只剩炫技。

## 6. 锚点定位浮层 CSS anchor positioning + Popover
- 一手链接：https://mdn.hxlab.ir/en-US/docs/Web/CSS/Guides/Anchor_positioning/Using （MDN 镜像） ；实作说明 https://6amdev.com/en/blog/css-anchor-positioning/
- 长什么样：点一个按钮，菜单紧贴它下方弹出；按钮滚到屏幕边缘，菜单自动翻到上方，不被裁掉、不跑到屏幕外；按 Esc 或点外面就关。
- 机制与参数：过去靠 JS 量坐标（Floating UI 等），现在 CSS 声明：锚点 `anchor-name:--menu`，浮层 `position-anchor:--menu; position-area:bottom`（锚点周围 3×3 网格选格），`position-try-fallbacks:flip-block,flip-inline` 溢出时自动翻转，`min-width:anchor-size(width)` 让菜单至少和按钮同宽。配 Popover API（`popovertarget`）白得顶层渲染（不怕 overflow 裁剪和 z-index 打架）、Esc 关闭、点外关闭，且按钮自动成为隐式锚点。据 2026 年的兼容性报道，该能力 2026 年 1 月起进入 Baseline 新可用，但子特性支持不齐，需逐个查并给 `@supports` 兜底。
- 怎么下指令：「这个下拉菜单用 Popover + CSS 锚点定位：贴按钮下方、左对齐、最小宽度等于按钮宽，靠边自动翻转，Esc/点外关闭；不支持锚点定位的浏览器降级为居中弹出，不要引入 JS 定位库。」
- 用在哪/别用在哪：菜单、tooltip、气泡卡片的新默认写法；需要复杂碰撞策略（多级子菜单、虚拟锚点跟随鼠标）的仍用 Floating UI。
- 思考：这是“浏览器把 JS 库的活收回去了”的又一例——描述需求时先问原生能不能做，再谈引库。

## 7. 滚动吸附 scroll snap
- 一手链接：https://www.w3.org/TR/css-scroll-snap/ ；速查 https://css.dev/properties/scroll-snap-type
- 长什么样：横滑一排卡片，松手后卡片自己滑一小段、整齐停在左边缘，不会半张卡悬在屏幕边上；整屏翻页的落地页也是它。
- 机制与参数：容器写 `scroll-snap-type:x mandatory`（轴+严格度），子项写 `scroll-snap-align:start/center/end` 决定哪条边对齐。`mandatory` 必须停在吸附点，适合卡片轮播和整屏页；`proximity` 只在停得够近时才吸附，适合长内容。`scroll-snap-stop:always` 强制一格一停、不能一滑飞过好几张。Baseline 广泛可用（2022 年 4 月起主流浏览器）。
- 怎么下指令：「做横向卡片轮播用原生 scroll snap：容器 `x mandatory`、卡片 `snap-align:start`、加 `overscroll-behavior-x:contain` 防滚动串到页面；不要引轮播库，指示点用滚动位置算。」
- 用在哪/别用在哪：卡片排、图片画廊、整屏叙事页；长文章别 `mandatory`——某一节比视口还高时，中间内容会被吸附拽回去、永远看不到，这是最经典的坑。
- 思考：吸附是把“停在哪”的决定权从用户手里拿走一小部分，拿得越狠（mandatory），就越要保证每个停靠点都值得停。

## 8. 焦点陷阱与焦点归还 focus trap & focus restore（Radix Dialog）
- 一手链接：https://www.radix-ui.com/primitives/docs/components/dialog
- 长什么样：弹窗打开后按 Tab，焦点只在弹窗里的按钮间循环，跳不到后面的页面；按 Esc 关掉，焦点回到刚才点的那个按钮上，像什么都没打断过。
- 机制与参数：模态弹窗的四件套——打开时焦点移入（首个可聚焦元素或指定输入框）、Tab/Shift+Tab 在内部首尾循环、背景内容 `inert`（不可聚焦、读屏也读不到）、关闭时焦点归还触发元素。Radix Dialog 默认模态即自带这套，`onOpenAutoFocus`/`onCloseAutoFocus` 可改落点，Esc 自动关闭并归还焦点。
- 怎么下指令：「弹窗用 Radix Dialog（或等价原语）：打开焦点落到第一个输入框，Tab 不出弹窗，背景 inert，Esc 关闭且焦点回到触发按钮；不要手写 focus trap。」
- 用在哪/别用在哪：一切模态弹窗/抽屉的底线要求，键盘和读屏用户靠它；非模态浮层（常驻检查器面板）别陷焦点，用户需要来回操作。
- 思考：焦点归还是最容易漏的一步——触发按钮若在弹窗期间被删掉，焦点掉回 body，键盘用户就得从页首重来；描述时要把“关了之后焦点去哪”写进需求。

## 9. 背包格子与装备栏 inventory grid & equipment slots（挂项目：AgentScape）
- 一手链接：https://onejs.com/docs/tutorials/inventory ；模式拆解 https://abratabia.com/game-ui-design/inventory-ui.php
- 长什么样：一排排等大的方格子，每格一件物品图标，右下角小数字是数量，边框颜色是稀有度（灰/绿/蓝/紫/橙）；旁边是头盔、武器、靴子等专属槽位；拖物品时跟手一个半透明影子，能放的格子亮绿边、不能放的变暗，松手放错位置物品飞回原格。
- 机制与参数：格子尺寸常 48–64px、间距 2–4px；装备槽按类别校验（武器槽只收武器）；拖拽三态——拖影（drag ghost）跟随指针、可放目标高亮（示例里高亮格 scale 1.07）、无效落点回弹动画；悬停 tooltip 显示名称/稀有度/属性对比（绿升红降）；堆叠、拆分（Shift 拖一半）、交换是规则层的事，和格子渲染分开。
- 怎么下指令：「给 AgentScape 做背包 UI：6×4 格子+装备槽列，格 56px，稀有度用边框色，拖拽带跟手影子、可放格亮边、类别不符的装备槽变暗、无效落点飞回，悬停出属性 tooltip；物品规则（堆叠/交换/校验）写在数据层，不要写进格子组件。」
- 用在哪/别用在哪：物品多、要空间记忆（“药水在右下角”）时格子最强；物品少或要按数值排序比较时列表式更好。AgentScape 里它就是“世界里能拿什么”的清单，和 HUD 标签是一对。
- 思考：背包好用的秘密是位置记忆——格子让玩家用空间而不是文字找东西，所以自动整理按钮要慎用，它会摧毁玩家自己排的地图。

## 10. 描述训练：3D 倾斜卡片与扫光 tilt card & glare
- 一手链接：https://enrichr.dev/blog/3d-card-tilt-hover-effect.html ；参数实例 https://goodhandover.co.uk/web-effects/3d-tilt-card/
- 先用大白话：鼠标在一张卡片上移动，卡片像一块真的牌子被你隔空按着，朝鼠标方向微微倾斜，表面有一道光跟着鼠标滑，卡片上的标题好像浮在牌面之上；鼠标离开，牌子慢慢躺平。
- 专业术语与参数对照：这叫 **3D tilt card（透视倾斜）+ glare（扫光）+ 分层景深（layered depth）**。机制：`perspective:800–1000px` 给透视，指针在卡内的归一化坐标（-0.5~0.5）映射成 `rotateX/rotateY`，最大倾角常 6–15°（超过约 15–20° 文字难读）；扫光是跟随指针的径向渐变高光（`radial-gradient` 圆心在指针处，白色 0.3–0.45 透明度）；分层景深靠 `transform-style:preserve-3d`+子元素 `translateZ(20–60px)`，倾斜时各层错动出视差；回正过渡约 0.5s，移动中平滑约 0.15s 或每帧向目标靠近一成。
- 怎么下指令：「做 3D 倾斜卡片：perspective 900px、最大倾角 10°、指针归一化坐标映射 rotateX/rotateY，带跟随指针的扫光（白色径向渐变、最大不透明度 0.35），标题 translateZ 40px 分层，离开 0.5s 回正；`prefers-reduced-motion` 和触屏时静止，不要引 vanilla-tilt 库，十几行原生实现。」
- 用在哪/别用在哪：作品卡、角色卡、定价卡的点睛一笔；表单、长文卡片别倾，读字时牌子在动是折磨；一屏全是倾斜卡也会互相抢戏。
- 思考：倾斜感九成来自扫光和分层，不是角度本身——角度克制、光跟得准，就显得贵；角度拉满只显得廉价。

## 周日小结（2026-12-18 至 2026-12-20，共 30 个）
- 动效与转场：布局/共享布局动画、弹簧物理、View Transitions、Rive 状态机、Lottie/dotLottie、push/pop、GSAP pin+scrub、滚动吸附。
- 视觉效果：液态玻璃、粒子形态变换、十字准星与扭曲悬停、3D 倾斜扫光。
- 布局与组件：骨架屏与空状态、错误摘要表单、虚拟滚动、锚点定位浮层、背包格子。
- 交互与无障碍：磁吸按钮、命令面板、拖拽排序、漫游 tabindex、焦点陷阱与归还。
- 游戏前端：HUD 与世界锚定标签、节点图/技能树、打击反馈三件套、背包与装备栏。
- APP 与设计系统：底部弹层停靠点、可变字体、设计 token、数据可视化 visualMap。
- 还没覆盖：Android Material 设计语言与预测式返回、shader 细项（噪点/辉光/溶解）、数据表与筛选器、Toast 与乐观更新的完整闭环、过场与菜单的游戏 UI、字体排版的纵深（行高/字距/中文排版）、Figma 新功能。
- 下周补：周一 Android 预测式返回+Material 动效，周二 shader 三件（噪点渐变、辉光、溶解），周三数据表/筛选/Toast，周四游戏菜单与过场，周五中文排版与字体，周六 Awwwards/Codrops 真实案例拆解，周日小结并做一次“看图描述”自测。

---
归档说明见报告末尾（推送结果由运行日志补充）。

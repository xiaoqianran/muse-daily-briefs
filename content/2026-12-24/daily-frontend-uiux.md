# 每日前端 UI/UX 描述学习 · 2026-12-24

今天补昨天的未覆盖清单：视差、框选、键位绑定、图表十字线、暗色切换动画，再加涟漪、滚动链、3D 热点、自定义文本高亮；第 10 个是描述训练。至少 3 个直接挂你的项目：框选和热点、Bloom 给 AgentScape，文本高亮给 daily-assets/简报站内搜索。

## 1. 视差滚动 parallax scrolling
一手链接：https://02ui.com/motion/parallax/
- 长什么样：页面往下滚，背景山走得慢，前景文字走得快。像坐火车看窗外，远的东西慢，近的东西快，平面图就有了纵深。
- 机制与参数：每层绑同一段滚动进度，位移距离不同。GSAP ScrollTrigger 用 `scrub:true`（动画进度 = 滚动进度，不自己播），背景层 `y:40`、前景层 `y:-40`，`ease:'none'` 必须线性，否则速度会忽快忽慢。层间速度比常用 0.2 / 0.5 / 1.0，背景图要预留 110%–120% 高度防露边。只动 `transform`，不动 `top/left`。
- 怎么下指令：「做一个三层视差 hero，滚动时背景层位移速度是前景的 0.3 倍，用 ScrollTrigger scrub 绑定，ease 线性，背景放大到 115% 防露边，prefers-reduced-motion 时三层同速。」
- 用在哪/别用在哪：落地页 hero、短剧宣传页的海报分层。长文阅读页、工具型工作台别用——文字在动，人读不进去。晕动敏感的人会难受，所以幅度宁小勿大。
- 思考一句：视差好看是因为它偷了真实世界的深度线索；代价是它和阅读抢注意力，只配出现在「看」的地方，不配出现在「读」的地方。

## 2. 框选（橡皮筋选择）marquee selection / rubber-band selection【挂项目：AgentScape】
一手链接：https://vocab.design/lasso-tool
- 长什么样：在空白处按下鼠标拖出一个半透明矩形框，框碰到或包住的物件实时亮起，松手就全选上了。桌面选文件、Figma 选图层都是它。注意：这里的 marquee 和昨天无缝跑马灯 marquee 是两个词义，描述时要说清「框选」。
- 机制与参数：起点决定模式——按在物件上是拖动物件，按在空白处是画框。两个关键规则要先定：相交即选（intersect，设计工具常用）还是完全包住才选（contain，插画工具常用）；Shift 加选、Alt 减选。拖动距离小于约 4px 算单击（清空选择），不画零尺寸框。指针要 capture，拖出画布也不丢；框碰到容器边缘要自动滚动。
- 怎么下指令：「给画布加框选：空白处按下拖拽画半透明选框，相交即预览高亮，松手提交选择集，Shift 加选、Alt 减选，拖动不足 4px 视为单击清空，键盘保留 Ctrl+A 和 Shift+点击作为替代路径，并播报已选数量。」
- 用在哪/别用在哪：AgentScape 里一次选多个物件做批量移动/删除，正是它。列表型数据别用框选，用 Shift 连选。触屏上和拖动画布冲突，要长按或模式切换。
- 思考一句：框选的本质是「用空间代替逐个点名」，物件有位置没顺序时它无可替代；规则（相交还是包住）不说清，用户永远猜不准自己选了什么。

## 3. 键位绑定（改键界面）key rebinding / input remapping【挂项目：AgentScape 设置页】
一手链接：https://uhiyama-lab.com/en/notes/godot/input-map-key-binding-management/
- 长什么样：设置页里一行一个动作：「跳跃 — 空格」。点一下空格那格，它变成「请按一个键…」并闪烁，你按下 J，它就变成 J。如果 J 已被别的动作占用，要么提示冲突，要么把对方顶掉并标红。
- 机制与参数：底层先把「动作」和「物理键」解耦（action map：jump / interact，而不是代码里写死 Space / E），改键只是换映射表。捕获状态要吞掉下一次按键事件并阻止它触发游戏动作；忽略长按的 echo 重复事件；Esc 取消、退格清空；区分 physical keycode（键的位置，WASD 在法语键盘上不漂移）和 keycode（键的字符）。必须有「恢复默认」按钮——玩家能把自己改到没法操作。改完持久化（localStorage/配置文件），下次启动加载。
- 怎么下指令：「做键位绑定设置页：动作与按键解耦成映射表，点击按键格进入捕获态（文案『请按一个键，Esc 取消』），捕获下一个 keydown（忽略 echo），用 e.code 存物理键位，冲突时标红并提示占用者，提供恢复默认，映射存 localStorage。」
- 用在哪/别用在哪：AgentScape 的移动/交互键、任何有快捷键的工作台。动作少于 5 个且全是通用键（Ctrl+S 之类）时别做，改了反而和肌肉记忆打架。
- 思考一句：改键界面考的不是捕获按键，而是冲突、取消、恢复默认这三条退路；没有退路的自定义是陷阱。

## 4. 图表十字线与轴触发提示 crosshair axisPointer + axis tooltip
一手链接：https://howtocodepage.com/learn/echarts/echarts-tooltips-legends-labels/
- 长什么样：鼠标在折线图上移动，一条竖线（或十字线）跟着吸附到最近的数据点，旁边浮出小卡片，把这一时刻所有曲线的值一次列全：时间、系列名、数值、彩色小圆点。
- 机制与参数：ECharts 里是 `tooltip:{trigger:'axis', axisPointer:{type:'cross'}}`——trigger 分两种：`axis` 是「这一列全列」，`item` 是「只讲鼠标底下这一个点」，多系列时间图用 axis，饼图/散点用 item。axisPointer type 有 line（竖线）/ shadow（整列阴影，柱状图常用）/ cross（十字，带轴上刻度标签）。关键参数：`snap:true` 吸附数据点、`confine:true` 提示框不溢出容器、`axisPointer.label.backgroundColor` 轴标签底色。formatter 返回 HTML 时，数据里的字符串必须转义，否则是 XSS 入口。
- 怎么下指令：「折线图加十字线读数：tooltip 用 axis 触发、axisPointer type 为 cross 并 snap 到数据点，confine 防溢出，formatter 列出时间加每条系列的色点、名称、带单位数值，数据字符串先转义。」
- 用在哪/别用在哪：GPU 用量、训练 loss、简报数据图——要精确读数的地方。只是展示趋势的装饰图别加，十字线会把「看个大概」变成「被迫读数」。
- 思考一句：十字线把图表从「看形状」变成「查数值」，它好不好用全看吸附和不溢出这两件小事，炫不炫没关系。

## 5. 暗色模式圆形扩散切换 circular reveal theme toggle
一手链接：https://www.css-animation.com/modern-view-transitions-scroll-apis/view-transition-types-and-nested-groups/animating-theme-switches-with-view-transitions/
- 长什么样：点一下右上角的月亮图标，暗色像水波一样从按钮位置长出一个圆，圆扫过的地方变暗，圆外还是亮色，约半秒圆盖满全屏。反过来切回亮色同理。
- 机制与参数：View Transitions API 先给旧主题拍一张快照，再切主题拍新快照，然后只动画新快照的 `clip-path: circle(0 at x y)` → `circle(R at x y)`，x/y 是点击坐标，R 是到最远屏幕角的距离 `Math.hypot(max(x, 宽-x), max(y, 高-y))`。时长 420–500ms，缓动 `cubic-bezier(0.4,0,0.2,1)`。要关掉默认的交叉淡入和混合模式，否则圆边会透出旧主题。键盘触发没有坐标，用按钮中心。`prefers-reduced-motion` 或浏览器不支持时直接切，不动画。注意 12-18 讲的 View Transitions 是页面转场，这是同一 API 的主题切换用法，机制是快照+裁剪，不是逐个元素过渡颜色。
- 怎么下指令：「主题切换用 View Transition 圆形扩散：从点击坐标 clip-path circle 0 扩到覆盖最远角的半径，480ms，关默认淡入，键盘触发用按钮中心，reduced-motion 或不支持时瞬时切换，主题选择持久化且首帧前应用防闪烁。」
- 用在哪/别用在哪：个人站、简报站、展示页——切换本身是品牌时刻。后台工具别用，用户一天切八次，半秒动画就是半秒等待。
- 思考一句：它贵在「一次快照动画」而不是几百个元素各自 transition 颜色；好看且便宜，前提是只在低频操作上用。

## 6. 涟漪反馈 ripple / state layer
一手链接：https://m2.material.io/go/design-states
- 长什么样：手指/鼠标按在按钮上，一圈半透明的圆从按压点扩散开，盖满按钮后淡掉。像往水面点了一下。悬停时则没有扩散，只有一层均匀的半透明罩子（state layer 状态层）。
- 机制与参数：Material 的状态体系：hover 状态层约 8% 不透明度、focus 约 10%、pressed 更高且带涟漪扩散、disabled 整体 38%。涟漪圆的半径要够到按钮最远角，扩散约 300–450ms，松手后淡出。实现上一个裁剪容器（overflow hidden + 圆角继承）加一个绝对定位的圆，transform scale 动画，不用改布局。涟漪只是视觉反馈，不承载无障碍状态，按钮本身的 role 和焦点环不能省。
- 怎么下指令：「按钮加 Material 涟漪：按下时从指针坐标扩散半透明圆，半径覆盖最远角，400ms 内扩满、松手淡出，容器 overflow hidden 继承圆角；hover 只加 8% 状态层不扩散；reduced-motion 时改为整面瞬时变色。」
- 用在哪/别用在哪：触屏优先的界面、大面积可点卡片、列表行——按压点不明确时涟漪告诉你「按到了这里」。桌面精密工具、非 Material 风格的产品别硬套，看起来像借来的皮肤。
- 思考一句：涟漪回答的是「系统收到我的按压了，而且知道我按在哪」，它证明的是响应性，不是完成——动作做完没做完要靠别的状态说。

## 7. 滚动链与过滚动 overscroll-behavior / scroll chaining
一手链接：https://css-tricks.com/almanac/properties/o/overscroll-behavior/
- 长什么样：在弹窗里滚列表，滚到底了，弹窗后面的页面开始跟着滚——这就是滚动链泄漏。手机上拉到顶继续拉，整页被橡皮筋一样拽下去或触发下拉刷新。`overscroll-behavior` 就是管这个边界的开关。
- 机制与参数：三个值：`auto` 默认，滚动传给父级且有橡皮筋/辉光反馈；`contain` 不传给父级，但保留本容器自己的边界反馈（iOS 橡皮筋、Android 辉光）；`none` 两样都关。可按轴写 `overscroll-behavior-y: contain`。典型用法：弹窗/抽屉/聊天消息列表加 contain；全屏画布游戏加 none 防误触发下拉刷新和滑动导航。注意它不能「加上」橡皮筋效果，只能关掉或隔离——CSS 没有自定义滚动物理的开关。
- 怎么下指令：「弹窗和抽屉内的滚动区加 overscroll-behavior: contain，滚到底不带动背景页；全屏画布页 html 加 overscroll-behavior: none，禁用下拉刷新和橡皮筋；普通文章页保持 auto 不动。」
- 用在哪/别用在哪：一切嵌套滚动（弹窗、侧栏、消息流）和全屏应用外壳。别全局给 html 加 none，普通页面会失去浏览器原生的边界反馈和滑动返回，用户会觉得页面「死了」。
- 思考一句：这是那种一行 CSS、用户说不出名字、但缺了就处处别扭的细节——描述需求时说「滚到底别带动外面」就是它。

## 8. 3D 热点标注 hotspots / annotations【挂项目：AgentScape / daily-assets 3D 展示】
一手链接：https://modelviewer.dev/examples/annotations/index.html
- 长什么样：一个可拖拽旋转的 3D 模型，表面钉着几个小圆点标签「铰链」「把手」，模型转到背面时，对应的点自动变淡或消失，不会隔着模型还浮在前面。点圆点展开说明卡。
- 机制与参数：Google 的 model-viewer 用普通 HTML 元素做热点：`slot="hotspot-xxx"` + `data-position`（模型坐标系里的三维位置）+ `data-normal`（该点表面朝向）。法线背对相机时透明度降到 `--min-hotspot-opacity`，这就是「转到背面自动淡出」的原理，不用自己算遮挡。动画模型改用 `data-surface` 让热点贴着变形表面走。热点是真 HTML，所以文字清晰、可点、可无障碍；代价是它永远画在模型上层，做不到真遮挡剔除。坐标不用手算，官方编辑器点一下模型就生成。
- 怎么下指令：「3D 模型加热点标注：每个热点是 HTML 按钮，绑定模型坐标位置和表面法线，法线背对相机时淡出到 0.15 透明度且不可点，点击展开说明卡；热点不超过 6 个，标签文字不进 WebGL 画布。」
- 用在哪/别用在哪：AgentScape 里给物件部件做证据标注（铰链、关节位置）、daily-assets 展示生成的 3D 资产。热点超过六七个就变成一团点，改用列表+点击定位。需要真遮挡（点被模型挡住就完全消失且参与深度）的场景要自己在 Three.js 里做射线检测。
- 思考一句：热点的聪明之处是把「说明文字」留在 HTML 层、只把「位置和朝向」交给 3D，清晰度和无障碍白拿；它和 12-18 的世界锚定标签是亲戚，区别是热点多了法线驱动的可见性。

## 9. 自定义文本高亮 CSS Custom Highlight API / ::highlight()
一手链接：https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/highlight-text-ranges
- 长什么样：页面内搜索一个词，全文所有命中处同时涂上浅色底，当前跳到的那一处是深色——和浏览器 Ctrl+F 一模一样，但这是网页自己的搜索框做的，而且文章的 HTML 一个字没被改动。
- 机制与参数：四步：用 Range 框出每处命中文本 → 装进一个 Highlight 对象 → `CSS.highlights.set('search-results', highlight)` 注册命名 → CSS 里 `::highlight(search-results){background:…}` 上色。老办法是把命中词包进 `<mark>` 标签，会改 DOM、破坏选区和框架的虚拟 DOM 对账；新 API 只在绘制层涂色。限制很明确：`::highlight()` 只认 color、background-color、text-decoration、text-shadow 等少数属性，padding、字号、渐变背景都不生效。当前命中单独注册一个 highlight 并给更高 `priority`，重叠处听它的。高亮不进无障碍树，命中数量要另用 aria-live 播报。2026 年 3 月起主流浏览器齐了（据上文来源），旧浏览器要做 `<mark>` 降级或直接不高亮。
- 怎么下指令：「站内搜索高亮用 CSS Custom Highlight API：遍历文本节点建 Range，全部命中注册为 search-results 浅色底，当前命中单独注册更高 priority 的深色底，不改 DOM；不支持时降级为只滚动定位；命中数用 aria-live 播报。」
- 用在哪/别用在哪：简报站全文搜索、daily-assets 的提示词检索、长文档查词。需要让高亮可点击、可聚焦时别用它——它没有元素，点不到，用真 `<mark>`。
- 思考一句：它把「标注文字」从改文档变成了涂绘制层，这正是编辑器、批注、协同光标这类功能一直想要的分离。

## 10.【描述训练】辉光 bloom / UnrealBloomPass【挂项目：AgentScape】
先用大白话描述你看到的：夜里看霓虹灯牌，字本身是亮的，字周围还有一圈柔和的光晕往外渗，离字越远越淡。游戏里发光的剑、爆炸的火光、科幻 UI 的发光边框，都是这个感觉。注意它和「阴影」相反：阴影是暗的往外渗，辉光是亮的往外渗；也和 CSS 的 box-shadow 发光不同，box-shadow 是给一个矩形盒子加光晕，bloom 是对整个画面里「足够亮的像素」加光晕，形状跟着发光物体本身走。
专业术语与参数化描述：Bloom（泛光）是后期处理（post-processing）效果，Three.js 里用 EffectComposer + UnrealBloomPass。三步：①亮度提取，只留亮度超过 threshold 的像素；②多级降采样模糊（mip 链），得到宽而柔的衰减；③加回原图。三个参数就是全部词汇：`threshold` 阈值（多亮才配发光，常用 0.85，低于 0.6 整个画面会糊成雾）、`strength` 强度（光晕多浓，克制版 0.4–0.75，赛博版 1.5+）、`radius` 半径（光晕摊多开，0–1，常用 0.4）。想让某个物件单独发光，就把它的 emissiveIntensity 顶到 1 以上（比如 3），让它独自越过阈值，白墙之类保持阈值以下就不发光。
一手链接：https://threejsdemos.com/demos/postfx/bloom
- 怎么下指令：「场景加 UnrealBloomPass 后期辉光：threshold 0.85、strength 0.6、radius 0.4；只有 emissiveIntensity 大于 1 的材质发光，普通受光表面不发光；composer 像素比上限 1.5 保帧率，提供开关可在设置里关闭。」
- 用在哪/别用在哪：AgentScape 里高亮可交互物件、选中态、能量类道具——辉光天然表示「这个东西有能量/可操作」。明亮写实场景、UI 文字层别用，全屏 bloom 会吃掉对比度，文字发虚。
- 思考一句：bloom 的代价是整屏多遍渲染，低端机掉帧明显；描述时把三个参数和「谁配发光」的阈值规则说清，就从「加点发光效果」变成了可验收的需求。

---
今日一句话总账：描述前端效果的句式始终是「触发条件 + 运动/变化过程 + 参数数值 + 退路（reduced-motion/不支持时怎么办）」。今天 10 个里，框选、改键、十字线、滚动链是纯功能型，参数就是规则；视差、涟漪、圆形扩散、辉光是氛围型，参数就是分寸。

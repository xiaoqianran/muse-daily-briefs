# 每日前端 UI/UX 描述学习 · 2027-01-01

今天是「新兴原生 API」专题：10 个里有 8 个来自 Chrome 官方 2026-07-01 的 Web UI 年度汇总及各自的一手文档页（已逐个打开确认）。主线一句话：以前要靠 JS 库或手写监听的效果，浏览器正在一个个收编成原生声明式能力——描述时把「触发条件 + 参数」说清，AI 就能直接落地。

## 1. 画布里的真 DOM HTML-in-Canvas API
- 一手链接：https://developer.chrome.com/blog/html-in-canvas-origin-trial
- 它长什么样：一个 3D 场景里立着一块终端屏，屏上的字是真文字——能用鼠标选中复制、能 Ctrl+F 搜到、能被翻译插件翻掉；旁边一本 3D 书，书页文字换个 CSS 字体就全变。画面是 WebGL 渲染的，UI 却还是活的 HTML。
- 机制与参数：`<canvas layoutsubtree>` 里嵌真 DOM；2D 用 `ctx.drawElementImage(el,0,0)`，WebGL 用 `gl.texElementImage2D(...)` 把元素画成纹理，WebGPU 用 `copyElementImageToTexture`；再把返回的 transform 同步回元素 `style.transform`，点击区才对得上像素。现状：Chrome 148–150 origin trial，Canary 149+ 需开 `chrome://flags/#canvas-draw-element`；Three.js 已有实验支持 `THREE.HTMLTexture`，PlayCanvas 也有。限制：跨域 iframe 不行；canvas 内滚动跑在主线程。
- 怎么下指令：「做一个 Three.js 场景，把一块 HTML 面板用 HTML-in-Canvas 贴到 3D 平面上，要求面板里的按钮和输入框可点、可选中文字，纹理随 DOM 重绘更新；不支持的浏览器回退到普通 2D 覆盖层。」
- 用在哪/别用在哪：AgentScape 的世界内终端/告示牌/可交互面板是它的主场——这正是「一切可交互」缺的那块拼图：UI 进了 3D 还保持可验证的 DOM 状态。别用在普通网页 UI 上，origin trial 阶段只适合做实验分支。
- 思考一句：它把「像素还是语义」的二选一取消了；代价是主线程绘制，滚动型内容塞进去会掉帧。

## 2. 滚动触发动画 scroll-triggered animations（描述训练）
- 一手链接：https://developer.chrome.com/blog/scroll-triggered-animations
- 它长什么样：页面往下滚，一张卡片进入视口中段时自己播一段 0.35 秒的展开动画，播完停住；继续滚它不动，滚出视口时反向收起。注意和 12-26 学的「滚动驱动」区别：驱动是进度被滚动条拴着（停滚就暂停、回滚就倒放），触发是滚动只负责扣扳机，动画按自己的时间播完。
- 机制与参数：Chrome 145 落地。先写普通时间动画 `animation: unclip 0.35s ease-in-out both;`，再用 `timeline-trigger: --t view() contain 15% contain 85% / entry 100% exit 0%;` 定义触发器（斜杠前是激活区间、后是保持区间），`animation-trigger: --t play-forwards play-backwards;` 绑动作；同名触发器全局可见，多元素复用要加 `trigger-scope: --t;`。
- 怎么下指令：「做滚动触发入场：元素进入视口 contain 15%–85% 区间时播放 0.35s ease-in-out 展开动画，离开视口反向播放；用 timeline-trigger + animation-trigger 声明式实现，不写 IntersectionObserver，不支持的浏览器用 IO 回退。」
- 用在哪/别用在哪：落地页分段入场、长表单分步揭示。别拿它做视差——那是滚动驱动的活；两者混用时先分清「拴进度」还是「扣扳机」。
- 思考一句：描述这类效果先说清时间归谁管（滚动条还是时钟），一半的返工就没了。

## 3. 兄弟序号错峰 sibling-index() / sibling-count() stagger
- 一手链接：https://developer.mozilla.org/docs/Web/CSS/sibling-index
- 它长什么样：一排卡片/菜单项依次浮现，像波浪一样一个接一个，不是一整块同时出现；删掉中间一张，后面的自动补位、延迟自动重排，不用改任何数字。
- 机制与参数：`sibling-index()` 返回元素在兄弟中的 1 起序号（整数，可进 calc），`sibling-count()` 返回总数；MDN 标注 Baseline 2026 新可用。Chrome 官方示例：`animation-delay: calc(sibling-index() * 0.05s + 0.2s);` 配 0.6s 入场；也可算色相 `hsl(calc(360deg / sibling-count() * sibling-index()) 50% 50%)`。错峰步长常用 30–80ms，超过 100ms 就显得拖。
- 怎么下指令：「列表入场做错峰：每项延迟 = 序号 × 50ms + 200ms，用 sibling-index() 在 CSS 里算，不要 JS 写 inline style；入场 0.6s 上移淡入，fill-mode backwards。」
- 用在哪/别用在哪：daily-assets 卡片墙、命令面板结果、对话框内容逐项出现。别用在几百项的长列表——最后一项要等好几秒；长列表只错峰首屏或干脆不做。
- 思考一句：以前错峰要 JS 遍历写 `--i`，现在序号是布局自带的，增删元素零维护。

## 4. 折线缓动 linear() easing function
- 一手链接：https://developer.mozilla.org/docs/Web/CSS/easing-function/linear
- 它长什么样：弹窗弹出时先冲过头一点再回落、像弹簧一样抖两下停住；或者进度先快后慢中间停一拍。这种「带过冲/带停顿」的曲线，cubic-bezier 一条贝塞尔画不出来。
- 机制与参数：`linear()` 用一串进度点分段线性插值近似任意曲线：`linear(0, 0.25 75%, 1)` 表示 75% 时间只走 25% 进度；值可超出 0–1（过冲就靠 >1 的点，如 `linear(0, 1.1 60%, 1)` 冲过头再回来）；一个点可带两个百分比表示停留段。点越多越像真弹簧，生成器可用 MDN 页尾链的 linear-easing-generator。
- 怎么下指令：「弹窗入场用弹簧感缓动：0.45s，linear() 多点近似，60% 处过冲到 1.08 再回落到 1，不要 cubic-bezier；关闭时用普通 ease-in 0.2s。」
- 用在哪/别用在哪：弹窗、抽屉、点赞爱心这类「有性格」的微交互；数据型界面（表格展开、筛选）别抖，显得不稳重。注意晕动用户：配 prefers-reduced-motion 关掉过冲。
- 思考一句：缓动曲线就是 UI 的「手感参数表」，把过冲量和回落点说成数字，AI 就不用猜。

## 5. 元素级视图转场 element-scoped view transitions
- 一手链接：https://developer.chrome.com/docs/css-ui/view-transitions/element-scoped-view-transitions
- 它长什么样：页面左边一个列表在洗牌重排、右边另一个列表同时也在重排，两个动画互不干扰；浮在列表上方的弹窗纹丝不动、还能点。旧版全文档转场做不到——它会盖住弹窗、冻结整页交互。
- 机制与参数：Chrome 147 引入。把 `document.startViewTransition()` 换成 `element.startViewTransition({callback})`，转场只快照该子树，`::view-transition` 伪元素树挂到该元素上；作用域自动 `view-transition-name: root` + `view-transition-group: contain`，溢出裁剪自动继承；不同作用域可并发、可嵌套，`view-transition-scope: all` 防名字串扰。列表项命名可用 `view-transition-name: match-element;`。
- 怎么下指令：「这个面板内部重排用元素级视图转场：对面板容器调 element.startViewTransition，时长 300ms，面板外的弹窗和按钮保持可交互；不要用 document 级转场。」
- 用在哪/别用在哪：AgentScape 场景树/资产面板内部重排、daily-assets 筛选后卡片重排（且不打扰顶栏）。整页路由切换仍用文档级；两者别在同一子树上叠。
- 思考一句：转场的「作用域」从整页缩小到组件，动画终于可以像组件一样组合了。

## 6. 任意内容置顶小窗 Document Picture-in-Picture
- 一手链接：https://developer.chrome.com/docs/web-platform/document-picture-in-picture
- 它长什么样：点一下按钮，浏览器弹出一个永远置顶的小窗，里面是你自己的 HTML——计时器、任务进度、聊天框都行；切到别的软件它也浮在最上面，关掉小窗内容自动回到原页面。
- 机制与参数：`await documentPictureInPicture.requestWindow({width, height})` 必须由用户手势触发，返回小窗的 Window，把元素 `append` 进去并复制样式表；`pagehide` 事件里把元素搬回来。约束：每标签页同时一个、小窗不能导航、位置不能由网站指定、主窗关了它跟着关。桌面端已发布；可用 `@media (display-mode: picture-in-picture)` 写小窗专用样式。
- 怎么下指令：「给任务监控面板加『置顶小窗』按钮：用 Document PiP 打开 320×240 小窗装进度列表，样式复制过去，关闭时元素搬回原位；不支持 PiP 的浏览器隐藏按钮。」
- 用在哪/别用在哪：Modal 长任务监控、短剧渲染进度、番茄钟这类「要一直瞟一眼」的状态。别塞需要频繁输入的表单——小窗里打字体验差；也别试图用它做广告式弹窗，浏览器不给定位权就是防这个。
- 思考一句：它把「状态常驻」从桌面应用的专利变成了网页能力，代价是只能有一个、且必须用户亲手打开。

## 7. 状态保留搬家 moveBefore()
- 一手链接：https://developer.mozilla.org/docs/Web/API/Element/moveBefore
- 它长什么样：把一个正在播放的嵌入视频从左栏拖到右栏，视频不黑屏、不重播、进度不断；正在输入的框被挪个位置，光标和焦点还在。旧办法 insertBefore 搬家等于拆了重装，iframe 必重载。
- 机制与参数：`newParent.moveBefore(node, referenceNode)`，referenceNode 为 null 表示移到末尾。保留：动画/过渡状态、iframe 加载状态、:focus/:active、全屏、popover 开合、dialog 模态。约束：只能同文档内、已连接节点之间搬，跨文档抛 HierarchyRequestError；自定义元素走 connectedMoveCallback 而非断开/连接回调。
- 怎么下指令：「面板拖拽换位用 moveBefore() 搬 DOM，要求里面的 iframe 视频和输入框焦点不中断；不支持时回退 insertBefore 并接受重载。」
- 用在哪/别用在哪：工作台分栏拖拽、daily-assets 预览在网格/详情间切换。普通静态元素搬家用不上，insertBefore 就够；别跨 iframe 文档用。
- 思考一句：很多「拖拽后状态丢了」的 bug 本质是搬家方式错了，不是状态管理错了。

## 8. 自动对比文字 contrast-color()
- 一手链接：https://developer.chrome.com/blog/new-in-web-ui-io26
- 它长什么样：标签底色随用户选的颜色任意变，文字自动在黑白之间切换，永远看得清——不用为每种底色手写一对文字色。
- 机制与参数：`color: contrast-color(var(--card-bg));` 按 WCAG AA 对比度算法在 black/white 里选对比更高的一个返回。注意它只给黑或白，不给品牌色；常和 CSS if() 组合：先算 `--contrast-color: contrast-color(var(--bg))`，再 `color: if(style(--contrast-color: white): var(--text-on-dark); else: var(--text-on-light))` 映射成自家色板（Chrome 官方示例原样）。
- 怎么下指令：「卡片文字色用 contrast-color(底色) 自动选黑白保证 AA 对比；需要品牌色时用 if(style(...)) 把黑白结果映射到主题文字色，不要手写配对表。」
- 用在哪/别用在哪：tools/tools-002 换肤、用户自定义主题色、数据可视化色块标注。别指望它解决中间灰底的品牌感——它只保证「看得清」，不保证「好看」。
- 思考一句：可读性从设计走查项变成了函数返回值，剩下的才是审美问题。

## 9. 文字盒裁切 text-box-trim / text-box
- 一手链接：https://developer.mozilla.org/docs/Web/CSS/text-box
- 它长什么样：按钮里的字看起来总是偏上或偏下一点、怎么调 padding 都不居中——因为字体自带上下留白。裁掉后，文字的视觉边界就是盒子边界，居中一次到位；大标题和正文之间的间距也变得可预测。
- 机制与参数：`text-box: trim-both cap alphabetic;` 第一个词管裁哪边（trim-start/trim-end/trim-both），后面管裁到哪条线：cap=大写字母顶、ex=x 高度、alphabetic=基线、text/ideographic 为汉字向的边。简写省略 trim 时默认 trim-both，省略 edge 默认 auto。
- 怎么下指令：「按钮和标签文字加 text-box: trim-both cap alphabetic 后再做垂直居中，不要靠 padding 微调找平；标题与正文间距按裁切后的视觉边界量。」
- 用在哪/别用在哪：短剧字幕条、徽章、按钮、数字指标这类「字即界面」的元素；长段落正文别裁，行高节奏会被破坏。
- 思考一句：「文字不居中」多数不是布局错，是字体留白没算进描述里——把裁切线说出来就对齐了。

## 10. 输入法组合态 IME composition events
- 一手链接：https://developer.squareup.com/blog/understanding-composition-browser-events
- 它长什么样：中文输入打一半按回车选词，结果消息直接发出去/搜索直接跳走——这是每个中文用户都撞过的 bug。画面上：拼音串下面带下划线、候选框开着，这段时间叫「组合态」，回车是给输入法的，不是给页面的。
- 机制与参数：`compositionstart` 进入组合态、`compositionupdate` 每次变化、`compositionend` 上屏结束；组合期间 keydown 照样派发到页面，所以 Enter 处理前必须查组合状态（`event.isComposing` 或自己维护标志）。坑：Safari 先发 compositionend 再发 keydown，标志要延后一帧清掉，否则同一次回车双算（Square 工程博客实测）。
- 怎么下指令：「输入框回车发送前先判组合态：compositionstart/end 维护 isComposing，组合期间的 Enter 只选词不发送；Safari 的事件顺序相反，isComposing 延后一帧再清。」
- 用在哪/别用在哪：一切带回车提交的中文输入——prompt 输入框、搜索框、聊天框。英文-only 工具可省，但只要有中文用户这就是必修项，不是优化项。
- 思考一句：这是「描述时漏掉一种状态」的典型：输入框不只有空/有字，还有「正在组词」这个中间态。

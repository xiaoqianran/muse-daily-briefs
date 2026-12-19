# 每日前端 UI/UX 描述学习 · 2026-12-19

今天补首期的短板：拖拽排序、粒子/shader、数据可视化、技能树式节点图、Rive、可变字体、键盘无障碍、表单、设计 token，再加一个描述训练。10 个都打开一手页核对过；其中第 1、2、4 个直接挂你的项目。

## 1. 拖拽排序与乐观重排 sortable drag-and-drop & optimistic sorting
- 一手链接：dnd kit 官方概念页 https://dndkit.com/concepts/sortable/
- 它长什么样：抓住一张卡片往上拖，卡片跟着指针走、微微浮起；被它挤到的其他卡片不是等你松手才跳，而是拖的过程中就一个个滑开让出空位，你松手前就已经看到最终顺序。取消拖拽则整列滑回原样。
- 机制与参数：每个可排序项同时是 draggable（可拖）和 droppable（可放）；默认的 OptimisticSortingPlugin 在 dragover 时直接在 DOM 里挪动元素、更新 index/group，不等框架重渲染。让位动画 transition 默认 duration 250ms、easing `cubic-bezier(0.25, 1, 0.5, 1)`；可限定只能从 drag handle（拖拽手柄）起拖；跨列靠 group 区分，空列也要有 droppable 区否则拖不回去；键盘插件 SortableKeyboardPlugin 提供无鼠标排序。
- 怎么下指令：「做一个分镜卡片列表，用 dnd kit sortable：只能拖卡片左上角手柄，拖动时其他卡片以 250ms、cubic-bezier(0.25,1,0.5,1) 滑开让位（乐观重排），支持跨列拖到另一集，Esc 取消并恢复原序，松手后才把新顺序写回数据。」
- 用在哪/别用在哪：分镜顺序、播放列表、看板列、图层面板都适合；只有 2–3 项或顺序由系统决定（如按时间）时别加拖拽，给上移/下移按钮更清楚。你的短剧四分镜重排、daily-assets 主题排序正是它的主场。
- 思考一句：好拖拽的秘诀是「松手前就预览结果」，代价是要处理取消、空列、键盘三条退路，少一条就有人被困住。

## 2. 粒子形态变换 particle morph (GPU points + shader)
- 一手链接：Three.js 粒子系统实测长文（12,000 点、单 draw call，2026-10-17 实测）https://steo.io/journal/particle-systems-in-the-browser-a-first-tour/
- 它长什么样：上万个发光小点先组成一个球，滚动或切换时整团像蜂群一样散开、流动，再聚成一个圆环；每个点出发的时刻略有先后，所以不是整片淡入淡出，而是「活」的迁移。
- 机制与参数：一个 THREE.Points 对象 = 一次 draw call；每个粒子存两份位置（position 与 aTarget）和一个随机种子 aSeed；顶点着色器里用 uniform uMix（0→1）做 `mix(position, aTarget, t)`，t 再用种子错峰 `clamp(uMix*1.4 - aSeed*0.4, 0, 1)` 并 smoothstep 缓动；点大小 `gl_PointSize = uSize * uPixelRatio / -mv.z`（近大远小），示例 uSize 18、pixelRatio 上限 1.75；片元着色器按距中心距离淡出成软圆点；AdditiveBlending 叠加发光、depthWrite false。分档数量示例 low 3000 / mid 8000 / high 12000，setDrawRange 切换不重分配。
- 怎么下指令：「在 AgentScape 首页做一个粒子形态变换背景：8000 个点（低端机 3000）用单个 THREE.Points + ShaderMaterial，存球形与环形两份位置，滚动进度驱动 uMix 0→1、种子错峰 smoothstep，加色混合软圆点，pixelRatio 上限 1.75，frustumCulled=false，prefers-reduced-motion 时静止。」
- 用在哪/别用在哪：品牌首屏、加载/转场氛围、数据点云适合；正文阅读页、表单页别放，会抢注意力还费电。AgentScape 讲「一切可交互」时，粒子从散点聚成世界轮廓是很贴的视觉隐喻。
- 思考一句：粒子贵不在数量在覆盖像素（overdraw）：点从 5px 涨到 35px，片元量涨约 45 倍，所以先定点大小预算再谈数量。

## 3. 视觉映射 visualMap（把一列数据映射成颜色/大小）
- 一手链接：Apache ECharts 官方特性页 https://echarts.apache.org/en/feature.html
- 它长什么样：散点图里每个点的横纵位置是两个指标，点的颜色从蓝渐变到红、大小也随第三个指标变大；图边有一条渐变色带带两个拖柄，拖动收窄范围，范围外的点立刻变灰，只剩你关心的那段数值亮着。
- 机制与参数：visualMap 定义「哪一维数据 → 哪个视觉通道」，通道有 color、symbolSize、opacity、colorLightness、colorSaturation、colorHue 等；type 分 continuous（连续渐变）与 piecewise（分段色块）；关键参数 dimension（第几列）、min/max、range（初始选中段）、inRange/outOfRange（段内/段外样式）、calculable（是否可拖柄筛选）。官方示例把 symbolSize 映射到 [30, 100]、颜色 blue→red 插值。常与 dataZoom（缩放平移）、brush（框选）、tooltip 联动。
- 怎么下指令：「做一个散点图：x=时长、y=点赞，第三维热度用 visualMap continuous 映射到颜色（蓝→黄→红）和 symbolSize 8→28，右侧放可拖动的渐变色带筛选，范围外点 opacity 0.15，再加 dataZoom 滚轮缩放和 brush 框选。」
- 用在哪/别用在哪：三维以上数据探索、热力图、提示词/模型热度榜适合；只有一两个指标时用普通柱状图，硬上 visualMap 是给读者出谜题。颜色通道要照顾色盲，别只靠红绿区分。
- 思考一句：visualMap 的本质是「把筛选器做进图例里」，图例不再只是说明，而是可操作的控件。

## 4. 节点图 / 技能树 node graph & skill tree
- 一手链接：React Flow 官方自定义节点指南 https://reactflow.dev/learn/customization/custom-nodes
- 它长什么样：一张可拖动画布上散布着圆角节点卡片，节点之间用贝塞尔曲线相连；已解锁的节点亮色、未解锁的灰色带锁，点中一个节点它描边高亮、旁边弹出详情小面板；右下角有小地图（MiniMap）和缩放按钮，滚轮缩放、拖空白处平移整张图。
- 机制与参数：数据模型只有两类——nodes（id、position {x,y}、data、type）和 edges（id、source、target）；连线类型 default（贝塞尔）/straight/step/smoothstep；节点上的连接点叫 handle，可放任意位置；自定义节点就是普通 React 组件，用 nodeTypes 注册；viewport 是 {x, y, zoom} 三元组，fitView 自动框住全图；自动布局官方不内置，要接 dagre/elkjs/d3-hierarchy。节点多时用 onlyRenderVisibleElements 只渲染可见区。
- 怎么下指令：「做一个技能树式能力图：用 React Flow，自定义节点卡片显示名称+状态（已解锁/可解锁/锁定三色），smoothstep 连线带箭头，支持滚轮缩放、拖拽平移、MiniMap、fitView，点节点在右侧面板显示详情，布局用 dagre 自上而下自动排。」
- 用在哪/别用在哪：技能树、工作流编辑器、依赖关系、AgentScape 的「物体→部件→候选能力→验证」链路可视化都适合；节点少于 8 个或只是线性流程时，用普通列表/步骤条，别上画布。
- 思考一句：节点图好看的前提是布局算法，手工摆坐标的图改两次数据就散架；先定布局再谈皮肤。

## 5. 状态机动画 Rive state machine
- 一手链接：Rive 官方状态机总览（2026-11-24 更新）https://rive.app/docs/editor/state-machine/state-machine
- 它长什么样：一个按钮平时呼吸般微动，指针移上去它弹起变色，按下时压扁回弹；或者一个角色平时待机眨眼，你点它一下它跳起来。动画不是一条播完的视频，而是会「看情况」的活图形。
- 机制与参数：三件套——states（状态，通常一条 timeline）、transitions（带条件的连线）、layers（多层并行，如一层走路、一层眨眼，同属性冲突时下层赢）；驱动方式有 data binding（应用改一个值，状态机自己响应，新项目官方推荐）、listeners（指针/键盘监听）、exit time（等当前动画播到某点再切）。运行时每帧 advance 一次（如 60fps 时约 16.67ms/帧）。
- 怎么下指令：「用 Rive 做一个交互按钮：Idle/Hover/Pressed 三个状态，hover 与 press 由 listener 触发、状态间 120ms 混合过渡，另加一层常驻的呼吸缩放；用 data binding 暴露一个 disabled 布尔值，应用置 true 时切到灰色静止状态。」
- 用在哪/别用在哪：图标微交互、角色吉祥物、游戏 UI、空状态插画适合；纯装饰的一次性动画用 CSS/Lottie 更轻，别为一个淡入引入状态机。注意文件体积与运行时包大小，移动端要测。
- 思考一句：Rive 把「动画逻辑」从代码里搬进设计文件，代价是状态一多就成一张需要维护的图，命名和分层纪律决定它半年后还能不能改。

## 6. 可变字体 variable font（字重/字宽连续可调）
- 一手链接：MDN 可变字体指南 https://developer.mozilla.org:443/en-US/docs/Web/CSS/Guides/Fonts/Variable_fonts
- 它长什么样：标题字不是只有「常规/粗体」两档，而是能调到 560 这种中间粗细；鼠标悬停时字慢慢变粗、变宽，像活字在呼吸；大字号时笔画自动变细致、小字号时自动变结实（光学尺寸）。
- 机制与参数：一个字体文件含整条设计轴；五条注册轴：wght 字重（常用 100–900）、wdth 字宽（百分比，如 60%–100%）、slnt 倾斜、ital 斜体、opsz 光学尺寸；优先用高层属性 font-weight: 625、font-stretch: 115%，自定义轴才用低层 `font-variation-settings: "GRAD" 50`（它会覆盖高层属性且整条替换、不合并）；@font-face 里要声明范围如 `font-weight: 100 900;`。轴值可过渡动画，但逐帧变字重会引发布局抖动，慎用在大段文字。
- 怎么下指令：「标题用可变字体：@font-face 声明 font-weight 100 900，正文 400、标题 650，hover 时 300ms 过渡到 780 并 font-stretch 102%；开启 font-optical-sizing: auto，自定义轴没有就不写 font-variation-settings。」
- 用在哪/别用在哪：品牌标题、数据大数字、需要多字重的界面适合，一个文件替代多个字重文件；中文可变字体文件通常很大，要子集化（subset）只留用到的字，否则首屏被字体拖死。
- 思考一句：可变字体把「选哪档字重」变成连续参数，和弹簧动画一样，描述时给数字比给形容词准。

## 7. 漫游 tabindex roving tabindex（复合控件键盘导航）
- 一手链接：W3C WAI-ARIA APG 官方示例 https://www.w3.org/WAI/ARIA/apg/patterns/radio/examples/radio/
- 它长什么样：用 Tab 键跳进一个工具栏，只停一次；然后用左右方向键在按钮之间移动，焦点框跟着走；再按 Tab 就离开整个工具栏去下一个区域，而不是在每个按钮上都停一遍。
- 机制与参数：复合控件（tablist、toolbar、radiogroup、menu、grid）只让一个子项 tabindex="0"（进 Tab 序列），其余 tabindex="-1"（可编程聚焦、不进序列）；方向键移动时把 0 像接力棒一样传给新项并调用 focus()；Home/End 跳首尾；radio 组方向键移动同时选中，tab 组分自动/手动激活（内容要异步加载时用手动，Enter/Space 才切换）；焦点指示要与选中态视觉可区分。
- 怎么下指令：「工具栏做 roving tabindex：整组只有一个 Tab 停靠点，左右方向键循环移动焦点、Home/End 跳首尾，焦点框 2px 实线与选中底色区分，离开再回来时焦点恢复到上次停留的按钮。」
- 用在哪/别用在哪：标签页、工具栏、分段选择器、星级评分、树形菜单都该用；普通链接列表别套这个模式，老老实实每个都可 Tab。能用原生 radio/button 就别用 div 仿造，ARIA 写错比不写更糟。
- 思考一句：Tab 管「在组件之间走」，方向键管「在组件里面走」——这条分工就是桌面软件的键盘语法，网页照抄即可。

## 8. 错误摘要 + 字段级报错 error summary & inline error
- 一手链接：GOV.UK Design System 官方组件 https://design-system.service.gov.uk/components/error-summary/
- 它长什么样：表单提交失败后，页面顶部出现一个红色边框的框「There is a problem」，下面逐条列出错误，每条是链接，点它直接跳到出错的输入框；每个出错字段旁边也有同一句话的红色报错，字段左侧一条红边把问题和输入框连起来。已填对的内容原样保留，不清空。
- 机制与参数：规则很硬——只要有校验错误就必须同时给顶部摘要和字段级报错，哪怕只有一条；提交失败后键盘焦点移到摘要框；摘要文案与字段旁文案逐字一致；多字段问题（如年月日）链接到第一个出错的字段；页面 title 前加「Error: 」让读屏第一时间播报；报错文案说清「错在哪+怎么改」，不用占位符代替标签。
- 怎么下指令：「表单校验失败时：顶部显示错误摘要框并把焦点移过去，逐条链接到出错字段，字段旁显示与摘要逐字相同的报错并加红色左边框，title 前缀 Error:，已填内容全部保留，修正后该条错误即时消失。」
- 用在哪/别用在哪：注册、配置、发布等长表单必备；只有一个输入框的搜索框用字段旁一句提示就够，上摘要是过度设计。你的工作台类页面（参数面板、发布表单）正适合整套照搬。
- 思考一句：这套模式被英国政府在无数真实用户身上验证过，它不好看，但它把「我哪填错了」这个最常见的挫败降到了最低。

## 9. 设计 token 主题变量 design tokens & @theme
- 一手链接：Tailwind CSS 官方主题变量文档 https://tailwindcss.com/docs/theme
- 它长什么样：这不是单个画面，而是一套「全站共用同一把尺子」的感觉：所有卡片圆角一致、间距都是 4 的倍数、主色只有一个、阴影只有三档；换肤时改几个变量，整个界面一起变，不会出现这里蓝一点那里紫一点。
- 机制与参数：Tailwind v4 把 token 写在 CSS 的 `@theme` 里，命名空间决定生成什么工具类：--color-* 生成 bg-*/text-*，--font-* 生成 font-*，--text-* 字号，--radius-* 圆角，--shadow-* 阴影，--breakpoint-* 响应式变体，--ease-* 缓动曲线，--animate-* 动画；同时它们也是普通 CSS 变量可 var() 引用；@theme 必须顶层不能嵌套；`--color-*: initial` 可清空默认色板只留自己的；引用其他变量时用 `@theme inline`。颜色官方示例用 oklch（如 oklch(0.72 0.11 178)）。
- 怎么下指令：「先定 token 再写页面：@theme 里只放 --color-surface/--color-ink/--color-accent 三个语义色、--radius-card: 12px、--shadow-card 一档、--ease-snappy: cubic-bezier(0.2,0,0,1)，间距走 4px 基数；组件里禁止写死十六进制颜色和任意像素值。」
- 用在哪/别用在哪：多页面产品、工作台、要换肤/暗色模式的项目收益最大；一次性落地页直接写值更快。token 要按语义命名（surface/ink/accent），别按颜色命名（blue-500 当主色用，换肤时全崩）。
- 思考一句：token 的价值不在省打字，在于把「品味」变成可检查的约束——AI 生成页面时给它 token 表，它就不容易每页发明一套新风格。

## 10.十字准星光标 + 扭曲悬停 crosshair cursor with distortion hover
- 一手链接：Codrops 教程（2021-05-26）https://tympanus.net/codrops/2021/05/26/how-to-code-a-crosshair-mouse-cursor-with-distortion-hover-effect/
- 先用大白话描述：整个页面像一张图纸，鼠标在哪，两条细线就交叉在哪——一条横贯全屏、一条竖贯全屏，像狙击镜的准星跟着你走；当准星压到菜单文字上时，线条像被水波推了一下、微微弯曲抖动，菜单字也逐个字母错位闪一下，像信号干扰。
- 专业术语与参数化描述：全屏 crosshair cursor（十字准星光标），两条 SVG line 分别锁 x/y 坐标跟随指针，位置用 lerp 插值平滑（每帧向目标靠近一小步，系数约 0.1–0.2，制造拖尾感）；悬停链接时给线条套 SVG filter（feTurbulence 噪声 + feDisplacementMap 位移贴图）做 distortion（扭曲），位移强度 scale 从 0 动画到约 20–40 再回落；菜单文字用 Splitting.js 拆成单字符 span，逐字 translate 错位 + 变色，stagger 延迟约 20–40ms/字，配合 GSAP 时间线。
- 怎么下指令：「做一个全屏十字准星光标：横竖两条 1px SVG 线跟随指针、lerp 系数 0.15 平滑拖尾；悬停菜单项时线条加 feTurbulence+feDisplacementMap 扭曲滤镜，scale 0→30→0 共 400ms，菜单文字拆字逐个错位闪烁、stagger 30ms；触屏设备和 prefers-reduced-motion 时完全禁用、恢复系统光标。」
- 用在哪/别用在哪：作品集、实验性品牌页、游戏风菜单适合，记忆点极强；工具型产品、长文阅读、表单页绝对别用——准星线会切碎阅读注意力，且隐藏系统光标对无障碍是灾难。
- 思考一句：这个效果教的是描述方法本身：「像图纸准星」是感受，「SVG 线+lerp 0.15+位移滤镜 scale 30」是可复现参数，两句一起给，AI 才做得准。

---

今日小结：10 个里 4 个是「控件语法」（拖拽、roving tabindex、错误摘要、token），3 个是「视觉引擎」（粒子、visualMap、扭曲光标），3 个是「结构工具」（节点图、Rive 状态机、可变字体）。还没覆盖：APP 原生转场细节、背包/装备栏 UI、伤害数字与打击反馈、Lottie、数据表格虚拟滚动——明天轮换补。

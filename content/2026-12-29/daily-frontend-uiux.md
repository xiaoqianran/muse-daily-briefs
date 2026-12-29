# 每日前端 UI/UX 描述学习 · 2026-12-29

今天补昨天的未覆盖清单：图表下钻、3D 手柄、代码编辑器、地图图层、通知中心，再加三个新原生 CSS 和一个游戏成就弹窗。第 8 个是描述训练。

## 1. 图表下钻 drilldown chart
一手链接：https://rstudio-pubs-static.s3.amazonaws.com/1224920_33018e0d640343f499d96ce8b5f7f27a.html
- 长什么样：先看大类柱子，点一根柱子，整张图变成这个大类下面的小类，柱子会变形过渡过去，左上角多一个 Back 返回。
- 机制与参数：层级数据，每条带 `groupId` 和 `childGroupId`；点柱子触发 click，换一层 option，`animationDurationUpdate` 约 500ms 做 morphing 变形；必须有面包屑或返回栈，记下走过的层级。
- 怎么下指令：「做一个可下钻柱状图 drilldown：点柱子进入下一层级，500ms 变形过渡，顶部面包屑可逐级返回，叶子层点击不再下钻只高亮。」
- 用在哪/别用在哪：适合 daily-assets 按主题→子主题看素材量、费用按月→按日。别用在需要跨大类同时对比小类的时候，下钻后看不见别的大类。
- 思考一句：下钻的好处是首屏干净，代价是用户容易迷路，所以返回路径比动画更重要。

## 2. 3D 变换手柄 gizmo（TransformControls）
一手链接：https://threejsdemos.com/demos/tools/transform-gizmos
- 长什么样：选中一个物体，它身上长出红绿蓝三根箭头，拖箭头沿轴移动；切到旋转是三个圆环，切到缩放是小方块柄。像 Blender 里那套。
- 机制与参数：Three.js `TransformControls`，`mode` 三种 translate/rotate/scale，`space` 分 world/local；`setTranslationSnap(0.5)` 网格吸附，`setRotationSnap(15°)` 角度吸附，`size` 控手柄大小；拖手柄时必须关 OrbitControls，靠 `dragging-changed` 事件。注意 r169 后要 `scene.add(controls.getHelper())`，不是加 controls 本身。
- 怎么下指令：「给选中的物体加 TransformControls gizmo：W/E/R 切移动/旋转/缩放，Q 切世界/本地坐标，移动吸附 0.5、旋转吸附 15 度，拖动时禁用轨道相机，Esc 取消选中。」
- 用在哪/别用在哪：AgentScape 编辑态摆家具、调关节位置正需要。别用在游玩态，手柄会挡画面也误触。
- 思考一句：gizmo 是把「坐标数字」变成「手感」的关键一步，没有它，3D 编辑只能填表单。

## 3. 代码编辑器迷你地图与粘性滚动 minimap + sticky scroll
一手链接：https://pub.dev/documentation/flutter_monaco/4.0.1/flutter_monaco/
- 长什么样：编辑器右侧有一条缩小的整文件地图，当前屏幕范围是一个半透明框，点地图任意处就跳过去。顶部粘着当前所在的函数/类名那几行，滚到深处也知道自己在哪一层。
- 机制与参数：Monaco 的 `minimap: {enabled: true}` 和 `stickyScroll: {enabled: true}`；minimap 可设 `maxColumn`、`scale`；sticky scroll 按作用域层级钉住，最多钉几行可配。
- 怎么下指令：「代码区用 Monaco，开 minimap 代码地图和 sticky scroll 粘性作用域行，字号 14、行高 1.4，关闭 scrollBeyondLastLine 以外的花哨项。」
- 用在哪/别用在哪：你的工作台里看 prompt 模板、JSON、脚本时很有用。别用在只有十几行的输入框，地图纯占地方。
- 思考一句：这两个都是「长文件定位」工具，解决的不是编辑，是迷路。

## 4. 地图图层切换 layer switcher / basemap switcher
一手链接：https://github.com/russss/maplibregl-layer-switcher/
- 长什么样：地图角落一个小面板，底图是单选（街道/卫星/地形），上面的道路、建筑、标注是复选框，勾掉哪层地图上立刻少哪层。
- 机制与参数：MapLibre 里每层按 id 前缀分组，切换就是 `setLayoutProperty(layer, 'visibility', 'none'|'visible')`；底图组是 radio 互斥，叠加层是 checkbox 可叠；状态可写进 URL hash 分享。初始化前先设好默认可见性，避免隐藏层闪一下。
- 怎么下指令：「做地图图层面板 layer switcher：底图单选互斥，叠加层复选可叠，分组折叠，切换状态同步到 URL hash，首屏不闪隐藏层。」
- 用在哪/别用在哪：适合数据地图、场景俯视图分层开关。图层只有两三个时直接放按钮，别做面板。
- 思考一句：单选和复选的区别就是「换地面」和「叠东西」，描述时先分清这两种。

## 5. 通知中心与未读角标 notification center + unread badge
一手链接：https://kinoui.com/docs/blocks/notification-center
- 长什么样：顶栏铃铛右上角一个红点数字，点开是约 360–380px 宽的面板，通知按天分组，全部/未读两个页签，未读标题加粗带小圆点，点一行跳过去并标已读。
- 机制与参数：角标计数封顶 99+，0 时隐藏；面板宽 360–380px、最高约 440px 后内部滚动；未读不能只靠颜色区分，要加粗+圆点；打开面板不要自动全标已读，Esc 关闭焦点回到铃铛。
- 怎么下指令：「做通知中心：铃铛带未读角标（99+ 封顶、0 隐藏），点开 380px 面板按天分组，全部/未读页签，点行跳转并标已读，打开不自动清零，Esc 关闭焦点归还铃铛。」
- 用在哪/别用在哪：tools 工作台收部署结果、任务完成提醒正合适。只需要报一句话结果时用 toast，别建通知中心。
- 思考一句：通知中心是「待办收件箱」，toast 是「路过喊一声」，两者别混。

## 6. 高度 auto 动画 interpolate-size: allow-keywords
一手链接：https://developer.chrome.com/docs/css-ui/animate-to-height-auto?hl=en&authuser=8
- 长什么样：展开面板从 0 高平滑长到内容本身的高度，不用先量像素。以前 CSS 做不到，高度从数字跳到 auto 是瞬间完成的。
- 机制与参数：`:root { interpolate-size: allow-keywords; }` 一行开启，之后 `transition: height .35s` 就能从 0 到 auto；一端必须是具体长度，auto 到 max-content 这种两端都是关键词的不行。Chrome/Edge 129+ 支持，Firefox 和稳定版 Safari 还没有，要留 max-height 兜底。
- 怎么下指令：「展开动画用 interpolate-size: allow-keywords 让 height 0→auto 平滑过渡 350ms，不支持的浏览器用 max-height 兜底，收起时 visibility 一起切避免键盘焦点落进隐藏内容。」
- 用在哪/别用在哪：手风琴、展开详情、日志折叠都行。别在全站无脑开启，旧样式可能假设 auto 不动画，会出现意外滑动。
- 思考一句：这是把「JS 量高度再设像素」的老活儿还给浏览器，少一段易错代码。

## 7. 自适应输入框 field-sizing: content
一手链接：https://developer.chrome.com/docs/modern-web-guidance/guides/forms/form-fields-automatically-fit-contents
- 长什么样：聊天输入框打一行是一行高，打三行自动长到三行，删掉又缩回去，全程不用 JS 量 scrollHeight。
- 机制与参数：`field-sizing: content` 一行，配 `width: 100%` 锁横向、`min-block-size: 3lh`、`max-block-size: 10lh` 封顶后内部滚动；`lh` 是一行文字的高度。Chrome 123+、Safari 26.2、Firefox 152 起，2026 年 6 月成 Baseline。注意 placeholder 长会撑宽，要锁宽度。
- 怎么下指令：「prompt 输入框用 field-sizing: content 自适应高度，最少 1 行、最多 8 行后内部滚动，宽度锁 100%，不支持时回退固定高度。」
- 用在哪/别用在哪：AI 对话框、评论框、短剧台词编辑都适合。表单里要对齐的字段别用，高度跳动会打乱版式。
- 思考一句：输入框长高是聊天产品的标配手感，现在一行 CSS 就有。

## 8. 描述训练：超椭圆圆角 corner-shape: squircle
一手链接：https://css.dev/properties/corner-shape
- 先用大白话：普通圆角是圆弧拐弯，squircle 是介于方和圆之间的拐弯，像 iOS 图标那种，拐得更顺、更饱满，边和角之间没有明显接缝感。
- 专业说法：`border-radius` 定拐角占多大地方，`corner-shape: squircle` 定这块地方里画什么曲线，它等于 `superellipse(2)`；同半径下 squircle 看起来更方，想保持原来的柔和度半径要放大到约 1.8 倍。Chrome/Edge 139+ 支持，其他浏览器回退普通圆角，阴影和描边都会跟着新曲线走。
- 怎么下指令：「卡片圆角用 corner-shape: squircle，半径 24px 起、@supports 里放大到约 44px，不支持的浏览器保持普通 border-radius 24px。」
- 用在哪/别用在哪：tools/tools-002 换简约风时，卡片和按钮用 squircle 会更接近原生 App 的精致感。半径很小（≤8px）时看不出区别，别折腾。
- 思考一句：圆角的「高级感」一半在曲线本身，不只是半径大小，这个词就是用来指那条曲线的。

## 9. 纯 CSS 轮播 ::scroll-button + ::scroll-marker
一手链接：https://css-tricks.com/css-carousels/
- 长什么样：横向滚动的图片条，左右有箭头按钮，下面有一排圆点，点圆点跳到对应图，当前图圆点高亮，全程零 JS。
- 机制与参数：容器 `scroll-snap-type: x mandatory`；`::scroll-button(left/right)` 让浏览器生成真按钮，点击滚约 85% 一页，到头自动 disabled；`scroll-marker-group: after` 加每项的 `::scroll-marker` 生成圆点，`:target-current` 是当前项。Chrome/Edge 135+，Firefox/Safari 还在做。
- 怎么下指令：「图片轮播用纯 CSS：scroll-snap 吸附，::scroll-button 做左右箭头，::scroll-marker 做圆点指示，当前点用 :target-current 高亮，不支持时保留可横滑的滚动条。」
- 用在哪/别用在哪：daily-assets 展示页、短剧剧照条适合。需要自动播放、循环、无限滚的营销轮播还是得 JS。
- 思考一句：轮播的按钮和圆点以前全是 JS 状态机，现在浏览器原生维护，少写很多同步代码。

## 10. 成就解锁弹窗 achievement unlock toast
一手链接：https://webdevpuneet.com/ui-snippets/achievement-unlock-toast/
- 长什么样：屏幕角落滑出一张小卡，奖杯图标转着弹进来，写着成就名，停几秒自己走。连着解锁两个时排队一个一个来，不叠在一起。
- 机制与参数：核心是队列：数组 FIFO + 一个「正在显示」锁，一次只放一个；入场用带过冲的 `cubic-bezier(0.34, 1.56, 0.64, 1)` 弹簧感，图标可旋转入场；停留约 3 秒，底部进度条和自动消失同步；稀有成就加金色辉光和「稀有」标签。
- 怎么下指令：「做成就解锁弹窗：右下角滑入，图标弹簧过冲入场，停留 3 秒自动退场，多个解锁排队逐个播，稀有成就金色辉光，播放时不抢输入焦点。」
- 用在哪/别用在哪：AgentScape 完成验证、解锁新能力时可以用这套反馈。别用在普通保存成功，那是 toast 的活，成就弹窗用多了贬值。
- 思考一句：成就弹窗的仪式感来自「排队+停留+声音」这套节奏，不只是卡片长相。

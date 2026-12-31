# 每日前端 UI/UX 描述学习 · 2026-12-31

今天补齐前几期欠账：裁剪器、斜杠菜单、甘特图、签名板、扫码框、拖文件进画布坐标换算，再加两个原生新能力（可定制 select、interest 悬停浮层）和两个手感件（弹性拖拽、屏外目标标记）。至少 2 个挂你的项目：裁剪器给短剧竖屏、拖文件坐标与屏外标记给 AgentScape。描述训练在第 5 个。

## 1. 可定制原生下拉 customizable select / `appearance: base-select`
一手链接：https://developer.chrome.com/blog/a-customizable-select
- 它长什么样：还是一个下拉框，但展开的列表不再是系统灰框，而是你自己的卡片：每项可以带图标、两行字、缩略图，选中项前面有个你画的对勾，箭头也能旋转。关着的时候按钮里显示的，正是选中项那块富内容。
- 机制与参数：Chrome 135 起（2025-03-24 官方博客）。`select` 和 `::picker(select)` 两处都写 `appearance: base-select` 才开启；内部用 `<button>`+`<selectedcontent>` 镜像选中项，`::picker-icon` 管箭头，`option::checkmark` 管对勾，`:open` 管展开态。列表在 top layer、用 anchor 定位，不怕 `overflow:hidden` 裁掉。代价写明：不再伸出浏览器窗口、移动端不弹系统控件、宽度不再按最长选项算。其他浏览器不支持时退回普通 select，值照样提交。
- 怎么下指令：「做一个模型选择下拉，用原生 select + appearance: base-select，每项带图标和一行说明，::picker(select) 做成圆角卡片，箭头展开时 rotate 180deg 过渡 200ms；不支持的浏览器退回普通 select，option 必须写 value。」
- 用在哪/别用在哪：适合选模型、选皮肤这种想带说明的单选；需要搜索过滤还是用 combobox（12-28 已学），别硬套。你的 tools 工作台换肤/选模型正合适，渐进增强不伤旧浏览器。
- 思考一句：它好看不是因为花，而是终于不用为一个下拉引一整套 JS 浮层还丢键盘无障碍——原生件把焦点、顶层、表单都替你管了。

## 2. 斜杠菜单 slash menu / slash command
一手链接：https://tiptap.dev/docs/ui-components/components/slash-dropdown-menu
- 它长什么样：在空行打一个 `/`，光标下方立刻弹出小菜单：标题、列表、引用、图片，每项一个图标加名字；继续打字菜单边打边筛，上下键移动高亮，回车插入，刚才打的 `/head` 消失、变成真正的标题块。
- 机制与参数：Tiptap 官方 UI 组件，底层是 Suggestion 插件：触发字符 `char: '/'`，`items({query})` 按输入过滤，选中时命令先 `deleteRange(range)` 删掉触发文本再执行插入。键盘全支持：方向键导航、Enter 选中、Esc 关闭。菜单定位要做翻转，行下方没空间就翻到上方。
- 怎么下指令：「给编辑器加斜杠菜单：空行输入 / 弹出块菜单，支持继续输入过滤、上下键+Enter、Esc 关闭；选中后先删掉 / 及查询文本再插入块；菜单贴光标定位、底部空间不足时向上翻。」
- 用在哪/别用在哪：适合块编辑器、笔记、prompt 模板插入；普通表单输入框别加，用户打斜杠是想打日期。你的简报/提示词编辑、短剧剧本分镜编辑都用得上。
- 思考一句：它的爽点是手不离键盘——工具栏是给眼睛找的，斜杠菜单是给手指记的。

## 3. 图片裁剪器 image cropper（挂项目：短剧竖屏 9:16）
一手链接：https://github.com/ValentinH/react-easy-crop
- 它长什么样：一张图铺满框，中间一个固定比例的亮框（比如竖屏 9:16），框外压暗；你拖动图片、滚轮或双指缩放，把人脸挪进框里，松手就定格。框不动、图在框后面动——这是和「拖框边」完全不同的手感。
- 机制与参数：react-easy-crop：`crop {x,y}` 是图相对框中心的偏移，`zoom` 默认 1、`minZoom` 默认 1、`maxZoom` 默认 3，`aspect` 默认 4/3（竖屏传 9/16），`rotation` 度数，`cropShape: 'rect'|'round'`（头像用 round）。`onCropComplete(croppedArea, croppedAreaPixels)` 同时给百分比和像素坐标，存百分比以后换分辨率不失效。`restrictPosition` 防止图边露进框里。
- 怎么下指令：「做一个 9:16 裁剪器：裁剪框固定不动、框外半透明压暗，拖动图片平移、滚轮/双指缩放 zoom 1–3，图片不许露出空白边；完成时回传百分比坐标 {x,y,width,height} 存档，不要只存像素。」
- 用在哪/别用在哪：头像、封面、短剧首帧/角色定妆照裁竖屏都适合；需要自由比例+旋转精修的专业修图别用它，太简。你的短剧 p 系列出图后统一裁 9:16 正是这个。
- 思考一句：存百分比不存像素是关键——原图换了尺寸，裁剪意图还在；只存像素的裁剪器第二次打开就对不齐。

## 4. 甘特图 gantt chart / 任务条拖拽
一手链接：https://github.com/frappe/gantt
- 它长什么样：左边任务名，右边时间轴上横着一条条圆角任务条；拖条身整体平移改日期，拖左右边缘拉长缩短工期，条里有一段深色是完成百分比，任务之间有弯箭头连着「这个做完才能做那个」。
- 机制与参数：Frappe Gantt（MIT，SVG 渲染，2026-12-15 仓库仍更新，约 6171 star，引用日期 2026-12-31）。任务字段 `id/name/start/end/progress/dependencies`（依赖写对方 id，逗号分隔多个）。参数：`bar_height` 默认 30、`column_width` 默认 45、`bar_corner_radius` 默认 3、`snap_at` 默认 `1d`（拖拽吸附粒度）、`arrow_curve` 默认 5、视图可切日/周/月。
- 怎么下指令：「做一个甘特图：任务条可拖身平移、拖边缘改工期，拖拽按 1 天吸附；条内深色段显示 progress 百分比；dependencies 用弯箭头连接；顶部可切日/周/月视图，切换时保持滚动位置。」
- 用在哪/别用在哪：排期、短剧分集制作进度、简报流水线都适合；任务少于 5 个用列表就行，甘特是过度设计。关键路径计算它不做，要算得自己加。
- 思考一句：甘特的价值不在画条，在「拖一下日期、依赖箭头跟着动」——排期从填表变成捏橡皮泥。

## 5. 签名板 signature pad（描述训练）
一手链接：https://npm.io/package/signature_pad
- 它长什么样（先用大白话）：一块白板，你用鼠标或手指在上面写字，笔画像真钢笔：写得慢的地方粗、甩得快的地方细，转弯圆滑不打结；点一个点（比如 i 上面那点）也能留下一个小圆点。写完能导出成图片。
- 专业说法对照：这是「速度映射线宽的变宽贝塞尔笔画 variable-width Bézier stroke」。signature_pad 用相邻采样点算速度 `v = 距离/时间`，经 `velocityFilterWeight`（默认 0.7）平滑后，线宽 `= max(maxWidth/(v+1), minWidth)`，`minWidth` 默认 0.5、`maxWidth` 默认 2.5；采样点距小于 `minDistance`（默认 5px）就丢弃防抖，`throttle` 默认 16ms 限频，单点用 `dotSize` 画圆。Canvas 要按 `devicePixelRatio` 放大 backing store 再 scale，否则高分屏发虚。
- 怎么下指令：「做一个签名板：Canvas 手写，笔画用变宽贝塞尔、线宽随速度在 0.5–2.5 间变化、速度平滑权重 0.7、采样最小间距 5px；按 devicePixelRatio 缩放防糊；提供清空和导出 PNG，空板时导出禁用。」
- 用在哪/别用在哪：电子签名、批注手写、画布涂鸦适合；需要笔压的专业绘画别指望它（无压感，要另找 pressure 方案）。AgentScape 里给物件手写标注可以借这个笔画模型。
- 思考一句：它像真笔的秘密不是曲线多光滑，而是「快细慢粗」——人眼对这个映射极其敏感，匀宽线一眼假。

## 6. 扫码取景框 scan box / qrbox
一手链接：https://github.com/mebjas/html5-qrcode
- 它长什么样：相机画面全屏，中间一个方框是亮的、框外压暗，提示你把二维码对进框里；对准后不用按快门，框一闪就识别成功。框的大小随屏幕变，始终占画面短边的大半。
- 机制与参数：html5-qrcode：`fps` 是每秒解码尝试次数（默认 2，常用 10，太高烧 CPU），`qrbox` 限定解码区域（数字如 250，或 `{width,height}`，或函数按取景尺寸算，如短边×0.7）；框外区域不参与解码，所以压暗不只是好看，是真省算力。条形码用宽扁框如 `{width:250,height:140}`。相机必须 HTTPS。
- 怎么下指令：「做一个扫码页：相机全屏，中央取景框边长为短边 70%、框外半透明压暗，只解码框内区域，fps 设 10；识别成功震动/闪框反馈并停相机；无权限时给手动输入兜底。」
- 用在哪/别用在哪：扫码登录、扫码加设备适合；扫码只是附带功能时别做全屏页，弹层够了。框太小用户对不准、太大解码慢，70% 是经验值。
- 思考一句：取景框本质是给用户和算法同时划重点——人知道往哪对，机器少算一半像素。

## 7. 拖文件进画布的坐标换算 screenToPage（挂项目：AgentScape）
一手链接：https://tldraw.dev/sdk-features/coordinates
- 它长什么样：你从桌面拖一张图进无限画布，松手在哪，图就落在哪——哪怕画布已经平移了很远、缩放到了 50%。如果换算错了，图会飞到看不见的地方，这是新手画布最常见的 bug。
- 机制与参数：tldraw 官方坐标文档分三套坐标：screen（浏览器窗口像素，`clientX/clientY`）、viewport（相对编辑器容器左上角）、page（无限画布本身的坐标，形状存这个）。落点必须 `editor.screenToPage({x: clientX, y: clientY})` 换算，它同时处理容器偏移、相机平移和 zoom；反过来把 DOM 浮层贴到形状上用 `pageToViewport`。记住：存 page 坐标，画 screen 坐标，中间永远过换算函数。
- 怎么下指令：「画布支持拖文件落点：drop 时用 screenToPage 把 clientX/clientY 换成 page 坐标再创建形状，形状中心对齐落点；平移和缩放任意状态下都要落准；浮层标签用 pageToViewport 定位，不要自己减容器偏移。」
- 用在哪/别用在哪：AgentScape 把模型/图片拖进场景、daily-assets 拖图进分镜板都靠这个；固定布局的普通页面不需要三套坐标。自己手写换算公式最容易漏 zoom，优先用库的方法。
- 思考一句：画布类产品一半的「玄学 bug」都是坐标系混用——描述需求时先问一句「这个坐标是哪一套的」，能省半天调试。

## 8. 悬停兴趣浮层 interest invoker / `popover="hint"`
一手链接：https://chrome.dev/css-wrapped-2025/
- 它长什么样：鼠标在一个链接上停半秒，旁边浮出一张小预览卡；移开就消失；如果旁边已经开着一个菜单，预览卡不会把菜单顶关。键盘 Tab 到这个链接，预览卡也会出现；按 Esc 立刻关。
- 机制与参数：Chrome CSS Wrapped 2025 收录：`<button interestfor="callout-1">` 指向 `<div id="callout-1" popover="hint">`，浏览器管悬停/聚焦/长按的「兴趣」判定，默认延迟约 500ms，CSS `interest-delay` 可调；`popover="hint"` 是临时浮层，开它不关其他 auto/manual 浮层；浮层自动以触发元素为 anchor，用 `position-area` 定位。点击走 commandfor、悬停走 interestfor，同一个按钮可以双用。
- 怎么下指令：「给工具栏按钮加悬停提示：用 interestfor + popover=hint，悬停约 500ms 出现、移开消失、Esc 关闭，提示定位在按钮下方、空间不足翻上方；不许用 JS 监听 mouseenter 手写延迟。」
- 用在哪/别用在哪：tooltip、链接预览、术语解释适合；放可点击内容的菜单别用 hint（移开就没了，用户点不到）。兼容性还新，当渐进增强：不支持的浏览器没有提示也不能丢功能。
- 思考一句：悬停延迟以前全靠 JS 定时器和一堆边界判断，现在浏览器把「什么算真兴趣」标准化了——描述时只说延迟和位置就行。

## 9. 弹性拖拽与惯性 drag elastic + momentum（Motion）
一手链接：https://motion.dev/docs/react-drag
- 它长什么样：拖一个卡片，拖出边界时它像被橡皮筋拽着、越拉越沉，松手弹回去；快速一甩松手，卡片带着速度滑出去一段再停，像在冰面上。拖的时候卡片微微放大，告诉你「抓住了」。
- 机制与参数：Motion 官方 drag 指南：`drag` 开启（可限 `"x"`/`"y"` 轴），`dragConstraints` 给 `{top,left,right,bottom}` 像素边界或容器 ref，`dragElastic` 0–1 控制越界跟随比例（0 完全不动、1 全跟随，常用 0.1–0.2），`dragMomentum` 默认开（松手惯性），`dragTransition` 调惯性物理，`whileDrag` 定义拖中状态，`dragDirectionLock` 锁定首个拖动轴。
- 怎么下指令：「卡片可拖拽：限制在容器内，越界弹性 dragElastic=0.15，松手保留惯性滑动，拖中 scale 1.03 并加深阴影；横向列表只许 drag=x 并锁定方向，免得和页面纵滚打架。」
- 用在哪/别用在哪：卡片墙、底部弹层、图片查看器适合；表单控件、数据表行别加惯性，精确操作怕滑过头。daily-assets 卡片拖拽排序的「手感」就靠 elastic+momentum 这两个数。
- 思考一句：弹性 0.15 和 0.5 的差别用户说不出来，但手指知道——描述拖拽时把 elastic 数值写进需求，别只写「可拖动」。

## 10. 屏外目标标记 off-screen objective marker（挂项目：AgentScape）
一手链接：https://gamecrew.ai/techniques/three/diegetic-world-space-ui-callouts
- 它长什么样：你要找的目标在画面外时，屏幕边缘贴着一个小徽章，箭头指向目标方向、写着距离；你转视角，徽章沿着边缘滑动；目标一进画面，徽章就飞到目标头顶变成浮动标签；走近了徽章自动消失，不挡视线。
- 机制与参数：Three.js 做法：世界坐标先投影到屏幕（world-to-screen），目标在相机背后时投影会镜像，必须先做 behind-camera 修正（判断点在相机前方还是后方）；屏外时把位置钳制到屏幕内缩矩形边缘（clamp to edge，留边距避开 HUD），箭头角度 `atan2(dy, dx)`；距离缩放、被遮挡时变淡、近距离用滞回（hysteresis，进出阈值不同）防闪烁。
- 怎么下指令：「给 3D 场景加目标标记：目标在屏内时标签浮在头顶，屏外时钳制到屏幕边缘内缩 48px 处、箭头指向目标并显示距离；目标在相机背后时箭头方向不能反；距离小于 3m 隐藏标记，显隐阈值做滞回防闪。」
- 用在哪/别用在哪：AgentScape 找物件、导航到选中对象、游戏任务点都适合；目标很多时只标当前一个，全标会糊满边缘。和 12-30 的任务追踪面板是搭档：面板说「做什么」，标记说「在哪」。
- 思考一句：这个效果的全部难点在「背后」两个字——投影公式在背后会翻转，描述需求时把这句写上，AI 就不会交出箭头反着的版本。

---
今日词库新增 10 个：可定制 select、斜杠菜单、裁剪器、甘特图、签名板（描述训练）、扫码框、screenToPage 坐标换算、interest 悬停浮层、弹性拖拽惯性、屏外目标标记。还没覆盖：虚拟键盘/输入法组合态 composition、富文本表格编辑、3D 漫游传送 teleport、图表十字线已覆盖勿重、APP 闪屏 splash、游戏加载界面 loading screen。

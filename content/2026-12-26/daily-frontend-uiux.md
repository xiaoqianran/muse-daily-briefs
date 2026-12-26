# 每日前端 UI/UX 描述学习 · 2026-12-26

今天补前几期欠的账：瀑布流、树形控件、颜色拾取器、时间轴、轨道控制、拖放文件、骨架交叉淡入，再加退出动画、滚动驱动、灵动岛。至少 4 个直接挂你的项目：daily-assets 瀑布流、AgentScape 场景树与轨道相机、短剧时间轴。

## 1. 瀑布流原生布局 masonry / CSS Grid Lanes
一手链接：https://castleplugins.com/media-boxes/css-masonry
- 它长什么样：像 Pinterest，卡片高矮不一，一列一列往下堆，哪列最短新卡就落哪列，中间不留大空洞。不是整齐的行，是砖墙式错落。
- 机制与参数：新写法 `display:grid-lanes; grid-template-columns:repeat(auto-fill,minmax(240px,1fr)); gap:16px`，浏览器按源顺序把每项放进当前最短的 lane。`fit-tolerance` 默认 `1em`：两列高度差小于它就算平局，优先左列，避免顺序乱跳。`grid-column:span 2` 可跨两列。状态（2026-12 查）：Safari 26.4 起已发，Chrome/Edge/Firefox 仍在 flag 后，全球支持约 11%，所以必须写 fallback：先 `display:grid` 再 `@supports(display:grid-lanes)` 覆盖。
- 怎么下指令：「做一个瀑布流画廊，列宽 minmax(240px,1fr)、gap 16px，支持 grid-lanes 的浏览器用原生瀑布流，不支持的退回普通 grid 且 align-items:start；图片预留 aspect-ratio 防跳动。」
- 用在哪/别用在哪：daily-assets 图片墙、短剧剧照墙最适合。别用在需要严格阅读顺序的列表——视觉顺序和 DOM/键盘顺序会不一致。
- 思考一句：好看是因为它消除了空洞；代价是顺序不可预测，重要内容别靠位置传达优先级。

## 2. 树形控件 tree view
一手链接：https://drift-ui.dev/components/radix/tree-view
- 它长什么样：左侧一棵可展开的文件夹树，点小三角展开子级，缩进表示层级，选中行高亮，像 VS Code 文件栏。
- 机制与参数：ARIA 模式 `role=tree/treeitem`，`aria-expanded/aria-level/aria-selected`。键盘是核心：↑↓ 在可见行间移动，→ 展开或进子级，← 收起或回父级，Home/End 跳首尾，Enter 选中，输入字母 typeahead 跳转。整棵树只占一个 Tab 停靠点（roving tabindex）。行高常用 28–32px，每级缩进 16–20px。Radix 本身没有 tree 原语，要用 Ark UI 或自建。
- 怎么下指令：「做一个场景树 tree view，支持展开/收起、单选、方向键导航和 typeahead，aria-expanded/level 齐全，行高 32px、每级缩进 18px，选中行与 3D 画布双向同步。」
- 用在哪/别用在哪：AgentScape 的场景层级、物体/零件树必备。层级只有一层时别用，用普通列表或手风琴。
- 思考一句：树的难点不在画线，在键盘和焦点；鼠标能点不等于做完了。

## 3. 3D 轨道控制 orbit controls（挂项目：AgentScape）
一手链接：https://github.com/westlangley/three.js/blob/HEAD/docs/pages/OrbitControls.html.md
- 它长什么样：拖动画面，相机绕着物体转；滚轮拉近拉远；右键拖动平移。松手后还有一点惯性滑行，像转台慢慢停。
- 机制与参数：Three.js `OrbitControls(camera, domElement)`，绕 `target` 点做 orbit（旋转）、dolly（推拉）、pan（平移）。关键参数：`enableDamping=true` 开惯性，`dampingFactor` 默认 0.05（0.05–0.1 常用，越大停得越快），开阻尼必须每帧 `controls.update()`；`minDistance/maxDistance` 限推拉（默认 0/Infinity，要按场景设，如 2/50）；`maxPolarAngle=Math.PI/2` 禁止钻到地板下；`enablePan`、`rotateSpeed/panSpeed/zoomSpeed` 默认 1。
- 怎么下指令：「给 Three.js 场景加 OrbitControls，target 设物体中心，enableDamping、dampingFactor 0.08，minDistance 2、maxDistance 50，maxPolarAngle 不超过 90 度防穿地板，动画循环里每帧 update。」
- 用在哪/别用在哪：AgentScape 查看/编辑物体、3D 预览。游戏正式游玩时别用——那时相机要跟角色，不是自由轨道。
- 思考一句：阻尼就是「重量感」；没有阻尼的轨道像拖一张纸，有阻尼才像在转一个真实物体。

## 4. 文件拖放区 dropzone
一手链接：https://rohullah.me/blog/file-uploads-react-dropzone
- 它长什么样：一个虚线框，写着「拖文件到这里或点击选择」；文件拖到框上方时框变色、文案变成「松手上传」；拖错类型时变红提示。
- 机制与参数：react-dropzone 的 `useDropzone` 是 headless，只管状态不管长相。参数：`accept:{'image/*':['.png','.jpg','.webp']}` 限类型（v13 后是 MIME 对象写法），`maxSize` 字节（如 5*1024*1024）、`maxFiles`、`multiple`。状态：`isDragActive/isDragReject/isDragAccept` 驱动边框颜色；不合格文件进 `fileRejections`，错误码如 `file-too-large/file-invalid-type/too-many-files`，必须逐条显示给用户。它只收集文件，不负责上传。
- 怎么下指令：「做一个 dropzone，只收 png/jpg/webp、单文件 ≤20MB、最多 10 个，拖入时虚线框高亮、类型不对变红，拒绝的文件逐条列出原因，点击框也能选文件。」
- 用在哪/别用在哪：daily-assets 入库、ComfyUI 工作台传参考图。只有一个文件且有明确按钮时，普通文件选择器就够。
- 思考一句：好 dropzone 的一半是拒绝反馈——用户拖错了要立刻知道错在哪，而不是松手后什么都没发生。

## 5. 颜色拾取器 color picker（OKLCH 版）
一手链接：https://npm.io/package/react-colorful
- 它长什么样：上方一块大色面，横轴从灰到鲜艳、纵轴从黑到白，里面一个小圆点；下方一条彩虹色相条，拖动换色系；旁边显示色值。
- 机制与参数：react-colorful 5.9.0（2026-12 查 npm）支持 HEX/RGB/HSL/HSV/OKLCH/OKLab，普通版约 3KB，OKLCH 版约 6KB 且要较新浏览器。OKLCH 三个量：L 明度 0–1、C 彩度约 0–0.4、H 色相 0–360；`gamut="p3"` 可选色域。它不带输入框，要自己配 hex 输入。色面本质是二维拖拽：x 定饱和/彩度，y 定明度。
- 怎么下指令：「做一个 OKLCH 颜色拾取器：二维色面（横彩度、纵明度）+ 色相滑条 + hex 输入框三者同步，输出 oklch() 字符串，灰色时保留上次色相不跳变。」
- 用在哪/别用在哪：设计 token、AgentScape 材质颜色、主题编辑。只需从品牌色里选时别给自由拾取，给色板 swatches 就够。
- 思考一句：OKLCH 的好处是「数字等距、眼睛也等距」；HSL 里同样的明度数字，黄色看起来比蓝色亮得多。

## 6. 时间轴编辑器 timeline editor（挂项目：短剧）
一手链接：https://www.remotion.dev/docs/editor-starter/features
- 它长什么样：底部横条分几条轨道，视频/音频/字幕片段是长条块；一条竖线播放头从左往右走，拖它画面跟着跳；片段两端能拉长缩短。
- 机制与参数：核心量是「像素↔帧」换算：`frame = (x - 轨道左偏移) / pxPerFrame`，缩放就是改 pxPerFrame。播放头 playhead 拖动叫 scrubbing，拖到边缘自动滚动轨道；片段两端拖拽叫 trim/extend handles，有最大可拉伸指示；snapping 磁吸让片段对齐其他片段/播放头/网格；split 在播放头处切分；时间码显示 MM:SS.FF（FF 是帧）。播放时播放头要 follow 并自动滚动跟随。
- 怎么下指令：「做一个时间轴，轨道分 V1/V2/A1，播放头可拖 scrub 且画面同步 seek，片段可拖动、两端可 trim、拖动时磁吸对齐播放头和相邻片段，支持缩放 pxPerFrame 和在播放头处切分。」
- 用在哪/别用在哪：短剧分镜剪辑、daily-assets 视频预览。只是播放进度时别做时间轴，一个进度条足够。
- 思考一句：时间轴的灵魂是双向同步：拖播放头画面动，画面播播放头动，任何一边滞后都显得廉价。

## 7. 骨架到内容交叉淡入 skeleton crossfade（描述训练）
一手链接：https://capturemotion.dev/blog/skeleton-loading-animation-css/
- 先用大白话：数据没来时先摆灰色假块占位，上面一道光扫来扫去；数据来了，灰块慢慢变透明、真内容同时浮现，还轻轻往上飘 4px 就位，全程卡片高度不变、不跳。
- 专业说法：skeleton shimmer + crossfade。参数：扫光 `background-position` 动画 1.5s linear infinite（或 opacity pulse 1.6s ease-in-out）；骨架延迟 300ms 再出现（快加载不闪灰）；退出 opacity 1→0 用 200ms ease-out，内容进入 opacity 0→1 + translateY(4px→0) 用 250ms ease-out；骨架与内容叠在同一 grid cell 保证同高；容器 `aria-busy=true`，骨架 `aria-hidden`；`prefers-reduced-motion` 时关扫光只留静态灰块。
- 怎么下指令：「加载时显示与真实卡片同尺寸的骨架屏，扫光 1.5s 循环，300ms 内返回就不显示骨架；数据到达后骨架 200ms 淡出、内容 250ms 淡入并上移 4px 就位，高度全程不变，reduced-motion 时无扫光。」
- 用在哪/别用在哪：daily-assets 列表、简报站、Modal 任务结果卡。加载不到 300ms 的地方别用，闪一下更难受。
- 思考一句：骨架屏卖的不是速度，是「位置可预期」；尺寸对不上真内容，等于把一次跳动换成另一次。

## 8. 退出动画 exit animation / AnimatePresence
一手链接：https://motion.dev/docs/react-animate-presence
- 它长什么样：弹窗关掉时不是瞬间消失，而是缩小淡出；列表删一项时它滑出、下面的项顺滑补位；切换标签时旧文字上飘消失、新文字从下浮入。
- 机制与参数：React 删节点是立刻的，Motion 的 `AnimatePresence` 把要删的直接子节点留住播完 `exit` 再移除。子节点必须有稳定唯一 `key`（用数组下标会坏）。三种 mode：`sync` 进出同时（默认）、`wait` 出完再进（只许一个子节点）、`popLayout` 退出的立刻脱离布局、周围元素马上补位，常配 `layout` 属性。`initial={false}` 跳过首屏入场。退出中的元素自动加 `inert`，点不到也聚焦不到。时长常用 150–300ms。
- 怎么下指令：「列表删除用 AnimatePresence mode=popLayout，删除项 exit 时 opacity 0、x -8、200ms，其余项 layout 自动补位；key 用数据 id 不用下标。」
- 用在哪/别用在哪：弹窗、Toast、列表增删、标签切换。数据密集的表格批量刷新别逐行播退出，会拖慢操作感。
- 思考一句：入场动画是装饰，退出动画是解释——它告诉用户「东西去哪了」。

## 9. 滚动驱动动画 scroll-driven animations（纯 CSS）
一手链接：https://www.equero.dev/posts/css-scroll-driven-animations-guide/
- 它长什么样：往下滚，顶部进度条跟着长；卡片滚进屏幕时从下浮入，滚回去它又退回去；全程没有 JS 监听滚动。
- 机制与参数：把普通 `@keyframes` 的时钟换成滚动位置：`animation-timeline:scroll()` 进度 = 容器滚了多少（适合阅读进度条），`view()` 进度 = 元素穿过视口的旅程（适合入场揭示）。`animation-range` 截取其中一段（如只在进入时播）。两个坑：`animation-timeline` 必须写在 `animation` 简写之后，否则被重置为 auto；缓动多用 linear，因为手指本身就是缓动。状态：Chrome 115 起、Safari 26 起，Firefox 159（2026-10-27）默认开启后成为 Baseline 新可用；老浏览器用 `@supports` 包住、退回静态。
- 怎么下指令：「用纯 CSS scroll-driven 做阅读进度条：scaleX 0→1、animation-timeline:scroll(root)、linear；卡片入场用 view() + animation-range:entry，@supports 不支持时静态显示，reduced-motion 时关闭。」
- 用在哪/别用在哪：简报站长文、短剧宣传页、作品展示页。应用型工具界面别用，滚动不该驱动功能状态。
- 思考一句：它把「监听 scroll 事件算进度」这件每帧烧主线程的事，交还给了浏览器合成器。

## 10. 灵动岛实时活动 Live Activities / Dynamic Island
一手链接：https://developer.apple.com/design/human-interface-guidelines/live-activities
- 它长什么样：iPhone 顶部黑色胶囊两边冒出小图标和倒计时，像岛长大了；长按它展开成一张小卡；多个活动时一个贴着岛、另一个变成旁边的小圆点。
- 机制与参数：四种呈现必须全做，系统自动选：compact（单个活动，摄像头左右两块 leading/trailing）、minimal（多个活动时，贴岛+游离小圆）、expanded（长按展开）、Lock Screen（锁屏横幅）。点按进 App，长按展开。活动最长 8 小时。窄空间要能塞进 28pt 直径圆；岛上背景恒为黑色不透明，不能自定义背景色，靠内容颜色表达品牌。
- 怎么下指令：「设计一个实时活动：compact 左边放状态图标、右边放剩余时间，minimal 只放图标，expanded 显示进度条+两个操作按钮，锁屏版显示完整信息；所有状态在 28pt 圆内也可读。」
- 用在哪/别用在哪：外卖、打车、计时、渲染进度这类「进行中且会变」的事。静态通知别硬套，它会被系统降级。
- 思考一句：它的本质是把「状态」从通知列表里拎出来常驻；代价是你要为四种尺寸各设计一遍，没有一种能凑合。

---
归档：content/2026-12-26/daily-frontend-uiux.md（推送结果见报告末尾说明）

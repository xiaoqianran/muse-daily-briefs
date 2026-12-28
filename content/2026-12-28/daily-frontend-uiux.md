# 每日前端 UI/UX 描述学习 · 2026-12-28

今天补上周日小结留下的短板：音频波形、节点连线、可调分栏、中文竖排/注音、Figma 新功能，再加渐进模糊、组合框、手柄空间导航、流光文字、游戏画质预设。至少 2 个挂你的项目：波形挂短剧配音，连线/分栏/手柄/画质挂 AgentScape 与工作台；第 6 个是描述训练。

## 1. 音频波形与拖拽定位 waveform peaks + drag-to-seek
- 一手链接：https://cdn.jsdelivr.net/npm/wavesurfer.js@8.1.2/dist/wavesurfer.d.ts （wavesurfer.js 类型定义，2026-12-28 核查；含 peaks、progressColor、dragToSeek 等真实参数）
- 它长什么样：一排高低不一的竖条就是声音的形状，响的地方条高、安静的地方条矮；播放时一条竖线从左往右走，走过的部分变色。点任意位置就跳到那一秒，拖着走线能来回 scrub（擦洗）听。
- 机制与参数：Web Audio 解码后把采样压成 peaks（每列一个峰值数组，可预计算传入免解码），Canvas 绘制；`waveColor` 未播色、`progressColor` 已播色、`barWidth/barGap` 条宽与间隙（常用 2–3px / 1–2px）、`height` 48–128px、`dragToSeek` 拖拽定位（默认防抖约 200ms）、`minPxPerSec` 决定长音频是压缩还是横向滚动、`normalize` 按最大峰拉满高度。流式生成时可只喂 peaks+duration 先画、后换可 seek 的文件。
- 怎么下指令：「做一个音频波形播放器，要求用预计算 peaks 绘制竖条波形，已播部分换色，支持点击和拖拽定位（dragToSeek、防抖 200ms），长音频按 minPxPerSec 横向滚动并自动跟随播放头，静音段也要保留可见的矮条。」
- 用在哪/别用在哪：短剧配音轨、ACE Music 试听、语音转写对齐都该用；只播 3 秒提示音的按钮别上波形，一个播放图标够了。
- 思考一句：波形把「时间」变成「形状」，用户不用听就知道哪段是停顿、哪段是高潮，这是它比进度条强的地方；代价是长音频解码与 peaks 存储要提前算好。

## 2. 节点连线拖拽 connection line + handle validation
- 一手链接：https://v9.reactflow.dev/docs/api/handle/ （React Flow Handle 文档；新版包名 @xyflow/react，概念一致）
- 它长什么样：节点边缘有个小圆点（handle，连接点），从它按下拖出一条贝塞尔曲线跟着鼠标走，悬到合法目标点上时目标点亮起/变绿，松手线就落定成一条边；拖到空白处松手，线弹回消失，或弹出「新建节点」菜单。
- 机制与参数：边是 SVG path，拖拽中的临时边叫 connection line，类型有 bezier（默认）/straight/step/smoothstep；handle 分 source（出）/target（入），多端口靠 handle id 区分；`isValidConnection` 做类型校验（如图片口不能连文本口），校验中 handle 带 connecting/valid 类名；`connectionMode: strict` 只许 source→target，`loose` 任意互连；落点吸附半径常放大到 20–30px 容错。
- 怎么下指令：「做节点连线拖拽，要求从 source handle 拖出 smoothstep 临时线，悬停合法 target 时高亮、非法时变红并显示禁止光标，松手在空白处弹出兼容节点菜单，按端口数据类型做 isValidConnection 校验，吸附半径 24px。」
- 用在哪/别用在哪：AgentScape 的能力/物理关系图、ComfyUI 式工作流、技能树编辑器；只有固定层级关系时用树形控件，别为炫技上连线。
- 思考一句：连线好不好用不在曲线多美，而在「能不能连」一眼可见——颜色+吸附+空白落点菜单，三件缺一用户就开始乱拖。

## 3. 可调分栏 split view / resizable panels
- 一手链接：https://www.shadcn.io/ui/radix/resizable （shadcn Resizable，底层 react-resizable-panels；2026-12-28 核查）
- 它长什么样：左右两块面板中间一条细线，鼠标放上去变成左右箭头，拖动时左块变宽右块就变窄，总宽不变；拖过头时侧栏会「啪」地折叠成一条窄轨，再拖回来恢复。
- 机制与参数：尺寸用百分比（也可 px/rem），`defaultSize/minSize/maxSize` 限幅，`collapsible + collapsedSize` 定义折叠态（如 0 或 48px 窄轨），拖过 minSize 一半即吸附折叠；分隔线是 `role=separator` 的可聚焦元素，方向键步进 5%、Home/End 到极限、Enter 折叠/展开，`aria-valuenow/min/max` 报当前占比；布局可持久化到 localStorage，下次打开恢复。
- 怎么下指令：「做可调分栏，要求分隔线可拖拽且命中区至少 10px（触摸 24px），左栏 minSize 15%、可折叠为 48px 窄轨，键盘方向键步进 5%、Enter 折叠，布局比例存 localStorage 恢复，折叠时内容 inert 退出 Tab 序。」
- 用在哪/别用在哪：图像工作台（左参数右预览）、daily-assets（左筛选右网格）、AgentScape 检查器；移动端别硬塞分栏，改底部弹层或页面切换。
- 思考一句：分栏的本质是把布局决定权交给用户，代价是每块内容都必须在任意宽度下不崩——先做容器查询再做分栏。

## 4. 中文竖排与注音 vertical writing-mode + ruby
- 一手链接：https://drafts.csswg.org/css-writing-modes-3/ （CSS Writing Modes 规范；vertical-rl、text-orientation 定义出处）
- 它长什么样：汉字一个个从上往下排，一列排满后新列出现在左边，像线装书；每个字旁边或上方有一行小字注音（拼音/假名），数字则横着挤在一格里不倒下。
- 机制与参数：`writing-mode: vertical-rl`（竖排、列从右向左），`text-orientation: mixed` 汉字直立、英文侧倒，`upright` 全部直立；注音用 `<ruby>汉<rt>hàn</rt></ruby>`，`ruby-position: over/under` 控位置，rt 字号约正文 50%；短数字横排靠 `text-combine-upright: all`（纵中横）；注意竖排后 width/height 的逻辑含义互换，间距用 margin-block/inline 等逻辑属性。
- 怎么下指令：「做中文竖排标题区，要求 writing-mode: vertical-rl、text-orientation: mixed，注音用 ruby/rt 且字号为正文一半，2–4 位数字用 text-combine-upright 横排，字距 letter-spacing 0.15em，列高固定并允许横向滚动。」
- 用在哪/别用在哪：短剧海报/片名、古风落地页侧栏、诗词展示；正文长文别竖排，现代读者横排阅读速度快得多。
- 思考一句：竖排不是把横排转 90 度——标点位置、数字方向、注音侧别全变了，用 rotate 硬转是最常见的翻车点。

## 5. Figma 动效变量与指点编辑 motion variables + Point & Edit
- 一手链接：https://www.mohamedmetwally.art/en/blog/figma-agent-prototypes-motion-variables （2026-12 中旬发布梳理，引 Figma 2026-12-10 发布说明；二手来源，已标注）
- 它长什么样：以前每个转场动画的时长、缓动都要逐个手填；现在像颜色变量一样，定义一个「motion/fast = 200ms + ease-out」，所有转场引用它，改一处全站动画一起变。Point & Edit 则是：在预览里直接拖按钮的内边距，Make 反找到对应 JSX，把 Tailwind 间距类改掉。
- 机制与参数：transition variables 承载 duration/easing/delay 三元组；原型里放入的 motion 实例可自动播放+循环、无需手动触发；agent 可按提示词连线原型、建交互组件集，MCP 让外部编码 agent 读写原型交互并转代码。另注意：Figma Sites 将于 2027-02-01 下线，迁移到 Make（二手报道引 Figma Help Center 2026-12-15 公告）。
- 怎么下指令：「把动效也做成 token：定义 --motion-fast: 200ms、--ease-out 曲线、--motion-delay 三个变量，所有转场只引用变量不写死数值，改变量全站同步；并在代码里保留变量名与设计稿一致。」
- 用在哪/别用在哪：你的设计 token 体系应把「时间」纳入，和颜色/间距同级；只有一两个动画的小页面别建变量系统，写死更快。
- 思考一句：颜色变量管「长什么样」、动效变量管「怎么动」，设计系统补齐时间维度后，AI 生成 UI 的一致性才有抓手。

## 6. 渐进模糊 progressive blur（描述训练）
- 一手链接：https://bepyan.me/en/post/progressive-blur （2026-12-06，复刻 iOS 渐进模糊的实测拆解）
- 先用大白话：页面顶部没有一条硬边栏，文字滚上去时越靠近顶部越糊、越淡，像沉进雾里，最后只剩时钟和标题清晰——没有哪一条线能指出「模糊从这里开始」。
- 专业说法：progressive blur（渐进模糊）。CSS 没有「模糊半径渐变」，单层 backdrop-filter + mask 只是把糊的和清的半透明叠在一起，边缘仍锐利；正解是叠 4–6 层 backdrop-filter，每层半径翻倍（如 1.5→3→6→12→24px），每层用 linear-gradient mask 限定在自己的带宽里重叠过渡，再叠一层背景色渐变把内容洗淡；总带高常用 96–170px，`pointer-events: none` 不挡滚动点击。
- 怎么下指令：「做顶部渐进模糊，要求叠 5 层 backdrop-filter（半径 1.5/3/6/12/24px）各用渐变 mask 分带重叠，带高 120px，叠加背景色渐变洗淡，pointer-events none，不要用单层 blur+mask 冒充。」
- 用在哪/别用在哪：粘性顶栏、图片说明压图、滚动区边缘、短剧展示页头图；低端安卓上多层 backdrop-filter 很吃 GPU，列表页慎用，可降级为纯色渐变。
- 思考一句：它高级在「没有边界」——所有硬边都在提醒用户这是拼贴，无边才像一整块玻璃；代价是每一层都要实时采样背景。

## 7. 组合框 combobox（可搜索单选）
- 一手链接：https://shadcnstore.com/docs/components/combobox （shadcn/ui combobox：Popover + Command + Button 组合，2026-12-28 核查）
- 它长什么样：一个像下拉框的按钮，点开后上方有搜索框，边打字列表边缩小，上下键移动高亮、回车选中，选中值回填到按钮上并带对勾；搜不到时显示「无结果」空状态。
- 机制与参数：触发器 `role=combobox` + `aria-expanded` 报开合，焦点留在输入框、靠 `aria-activedescendant` 报当前高亮项；弹层宽度与触发器对齐（--radix-popover-trigger-width）；选项 label 供搜索、value 供提交，两者分离；异步搜索要防抖 200–300ms 并处理竞态（旧请求晚回覆盖新结果）；列表超过约 8 项设最大高+滚动。
- 怎么下指令：「做可搜索单选 combobox，要求 Popover+Command 组合，触发器带 role=combobox 与 aria-expanded，输入防抖 250ms 过滤、上下键移动高亮、回车选中、Esc 关闭并恢复原值，无结果显示空状态，弹层宽与触发器一致。」
- 用在哪/别用在哪：选模型、选仓库、选角色等长列表；选项 ≤6 个用普通 Select 或分段控件，combobox 反而多一步搜索。
- 思考一句：combobox 解决的是「选项太多记不住名字」，它的对手不是 Select，而是用户放弃填写——空状态和容错搜索（拼音/别名）决定成败。

## 8. 手柄空间导航 gamepad spatial navigation / focus neighbors
- 一手链接：https://docs.godotengine.org/en/4.1/tutorials/ui/gui_navigation.html （Godot 官方 UI 导航文档：focus neighbor、grab_focus）
- 它长什么样：没有鼠标，手柄十字键按上下左右，高亮框在按钮之间跳，永远只有一个按钮被选中，按 A 确认、B 返回；从最后一项再往下，高亮绕回第一项。
- 机制与参数：核心是 focus（焦点）图：每个控件有上下左右四个 focus_neighbor，未设置时引擎按屏幕位置猜最近者；菜单打开必须先 `grab_focus()` 给初始焦点，否则方向键无反应；focus_mode 分 All/Click/None；滑杆被聚焦时左右键改值不移焦点；左摇杆要设死区（deadzone 约 0.2–0.5）防漂移，连按重复延迟约 300ms 后每 80–120ms 一跳；鼠标悬停与手柄高亮要同步，同一时刻只显示一个选中态。
- 怎么下指令：「做手柄可导航菜单，要求打开时自动聚焦第一项，方向键/十字键按空间位置移动焦点并支持首尾环绕，禁用项自动跳过，滑杆聚焦时左右改值，B/Esc 返回上一级并把焦点还给入口按钮，选中态描边 2px 且与鼠标悬停同步。」
- 用在哪/别用在哪：AgentScape 菜单/HUD 若要上电视或手柄必备，网页端键盘党也受益；纯鼠标工具型后台不必全量做，但弹窗的焦点管理不能省。
- 思考一句：空间导航的难点不是移动，而是「返回时焦点在哪」和「弹窗关闭后焦点回哪」——丢焦点一次，用户就觉得手柄坏了。

## 9. 流光文字 shimmer text（AI 思考态）
- 一手链接：https://www.cubby-ui.dev/docs/utils/shimmer （Cubby UI shimmer 工具类，源自 shadcn 同类工具；2026-12-28 核查）
- 它长什么样：「正在思考…」几个灰字上，一道亮光从左到右反复扫过，像光泽在字面上流动，字本身不动、布局不抖，扫完一轮停顿一下再扫。
- 机制与参数：纯 CSS：文字底色压暗，`background: linear-gradient(90deg, 暗 40%, 亮 50%, 暗 60%)` 放大到 250–400% 宽，`background-clip: text` 把渐变裁进字形、文字填充透明，动画 `background-position` 从 100% 移到 0；单轮 1.8–2.5s、linear 无限循环，高亮带宽约 4ch；必须带 `prefers-reduced-motion` 时停动画回退纯色；只扫状态短句，不扫长段落。
- 怎么下指令：「做 AI 思考态流光文字，要求 background-clip:text 裁剪渐变、高亮带宽 4ch、单轮 2s linear 循环，底色用 muted 灰、高亮由 currentColor 提亮，prefers-reduced-motion 时静止，完成后同一元素切回纯色不重挂载。」
- 用在哪/别用在哪：生成中/思考中/上传中状态行；已有真实进度百分比时别用流光冒充进度，用户会以为卡死。
- 思考一句：流光传递的是「还活着」而非「到哪了」，它和骨架屏、进度条是三档不同的诚实程度，别混用。

## 10. 画质预设与即时/应用分工 quality preset + Custom + Apply
- 一手链接：https://everdrawn.online/wiki/options/ （游戏 Options 页拆解：预设表、改单项变 Custom；2026-12-28 核查）
- 它长什么样：设置页顶部一个「画质：低/中/高/超高」选择器，选高，下面阴影、纹理、特效等十几项一起跳到高；你手动改其中一项，顶部立刻变成「自定义」。有些改动马上能看到效果，有些要按「应用」才生效，改错了还能一键恢复默认。
- 机制与参数：preset 是一张参数表（如分辨率比例 0.5/0.75/1.0、阴影关/中/高、后期开关），任一单项偏离即标记 Custom；FOV 常用 55–95°（默认约 70°）或 60–120°（默认 90°，因游戏而异），界面缩放 75–150%；分工原则：亮度/FOV/音量等可逆项即时生效供试看，分辨率/窗口模式等破坏性项走 Apply + 确认倒计时（如 15 秒不确认自动回退）；每项聚焦时右侧面板显示说明与性能代价。
- 怎么下指令：「做画质设置，要求预设表驱动全部子项、改任一子项自动标 Custom，亮度与 FOV 即时预览，分辨率类改动需点应用且 15 秒未确认自动回退，聚焦项在右侧显示说明与预计性能影响，提供恢复默认。」
- 用在哪/别用在哪：AgentScape 的渲染设置（bloom/阴影/像素比）正该这样组织；只有两三个开关的设置页别做预设，直接列开关。
- 思考一句：预设的价值是替用户做十几个他不懂的决定，Custom 标记和回退倒计时则是在说「你可以乱改，改不坏」——安全感就是可用性。

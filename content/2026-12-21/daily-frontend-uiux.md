# 每日前端 UI/UX 描述学习 · 2026-12-21

今天补昨天的短板域：Android 预测式返回、shader 溶解、Toast 乐观更新、数据表筛选、游戏对话、中文排版、Figma Sites。挂项目至少 3 条（AgentScape 溶解/对话、daily-assets 筛选/Toast），第 8 条是描述训练。

## 1. 预测式返回 predictive back（APP 前端）
链接：https://developer.android.com/design/ui/mobile/guides/patterns/predictive-back?authuser=7
- 长什么样：从屏幕边缘往里滑返回时，当前页不立刻消失，而是跟着手指缩小、露出底下将要回去的那一页；滑过临界点松手才真的返回，没滑够松手就弹回去。像先掀开一角看看后面是什么。
- 机制与参数：Android 手势导航的系统动画，官方设计规范给的数值：退出页缩放 100%→90%，进入页 110%→100%；淡出/淡入在手势进度 35% 处切换；插值曲线 cubic-bezier(0.1, 0.1, 0, 1)。接入靠 OnBackPressedCallback 的 Progress API（handleOnBackStarted/Progressed/Cancelled），Android 15 起对已 opt-in 的应用默认有 back-to-home、cross-activity 动画。
- 怎么下指令：「做预测式返回：边缘滑动时当前页随手势进度 scale 1→0.9 并在 35% 进度开始淡出，底下露出目标页 1.1→1 缩放淡入；未过提交阈值松手则回弹复原，过阈值才提交导航；曲线 cubic-bezier(0.1,0.1,0,1)。」
- 用在哪/别用在哪：一切全屏页返回、底部弹层、搜索页关闭。别在边缘放拖拽控件，会和返回手势抢。Web 上可借鉴到抽屉/全屏预览的「滑动预览关闭」。
- 思考一句：它把「返回」从盲操作变成可预览、可反悔的操作——好交互的本质是让用户在提交前先看到结果。

## 2. 噪声溶解 dissolve shader（视觉效果 · 挂 AgentScape）
链接：https://tympanus.net/codrops/2025/02/17/implementing-a-dissolve-effect-with-shaders-and-particles-in-three-js/
- 长什么样：一个 3D 物体像被火烧的纸一样，从不规则的斑点开始穿孔，孔洞边缘发着橙光，逐渐整块消失；反向播放就是凭空凝聚成形。
- 机制与参数：Three.js 片元 shader。给每个像素算一个 Perlin 噪声值（基于物体空间位置，保证贴在表面不动），uniform uProgress 是阈值：噪声 < uProgress 的像素 discard（直接丢弃）；噪声在 [uProgress, uProgress+uEdge] 之间的像素染成发光边缘色；其余保持原材质。典型值：uEdge 0.03–0.08，整个溶解 0.8–2.4s，噪声频率决定斑块大小。再叠边缘粒子 + 选择性 Bloom（UnrealBloomPass 只让边缘辉光）就是 Codrops 演示的完整版。
- 怎么下指令：「给这个 mesh 做溶解消失：onBeforeCompile 注入片元 shader，按物体空间 Perlin 噪声与阈值 uProgress 比较，低于阈值 discard，阈值上方 0.05 宽度内输出橙色自发光，uProgress 在 1.2s 内 0→1.1 线性推进，保留原 PBR 光照。」
- 用在哪/别用在哪：AgentScape 里 NPC/道具生成与消失、传送、选中高亮消散。别用在需要看清内部结构的场合——discard 露出的是内壁，记得双面渲染并给内壁暗色；阴影不会跟随溶解，除非深度材质也注入同一 shader。
- 思考一句：溶解好看在「边缘」不在「消失」——那条发光带告诉眼睛能量正在往哪走，没有它就是普通的穿孔。

## 3. Toast 乐观更新与撤销 optimistic update + undo toast（交互模式 · 挂 daily-assets/工作台）
链接：https://www.shadcn.io/ui/sonner
- 长什么样：点删除，条目立刻从列表消失，右下角滑出一张小卡「已删除 · 撤销」，几秒后自己消失；点撤销条目原位回来。全程不弹确认框、不转圈等待。
- 机制与参数：先改本地状态（乐观），后台发请求，失败再回滚并报错。Sonner 默认 duration 4000ms、最多堆叠 3 张、Alt+T 聚焦；带撤销按钮的 toast 要给更长：演示用 10000ms。悬停/聚焦时暂停计时。关键不是动画，是「可逆」：删除先软删或延迟真正提交。
- 怎么下指令：「删除走乐观更新：点击后条目立即移除并弹 Sonner toast『已删除』带撤销按钮、duration 10000ms，悬停暂停计时；请求失败则恢复条目并弹错误 toast；不要确认弹窗。」
- 用在哪/别用在哪：删素材、归档、重命名这类可逆操作，daily-assets 管理页正合适。不可逆操作（真删云端文件、付款）不许用，必须确认。toast 也不能是唯一撤销入口，页面里留一个回收站/历史。
- 思考一句：确认弹窗防的是误点，撤销防的也是误点，但前者打断所有人、后者只打扰点错的人。

## 4. 分面筛选 faceted filter（布局与组件 · 挂 daily-assets）
链接：https://data-table.openstatus.dev/docs/ui-components
- 长什么样：表格左侧一列筛选器：状态多选框每个选项后面带数量「error (42)」、数值是双滑块区间、日期是范围选择器；勾一个，表格和所有数量立刻跟着变。
- 机制与参数：四种筛选类型 checkbox（多选+计数）/ input（文本防抖）/ slider（双端区间）/ timerange（日期范围），状态同步到 URL（nuqs），如?level=error,warn、?latency=100-3000。难点在计数口径：官方用三遍过滤——先日期、再加非滑块算滑块的 min/max（避免拖滑块时自己的范围塌缩）、最后全量算行与计数。
- 怎么下指令：「给素材表做分面筛选：类型/日期/来源用带计数的多选框，文件大小用双滑块，筛选状态同步 URL 可分享；计数按『除本维度外其余条件』计算，滑块上下限不随自身拖动收缩。」
- 用在哪/别用在哪：daily-assets 按日期/类型/集数找素材、日志表、订单表。数据少于一屏就别上，搜索框足够；筛选维度超过 5 个要分组折叠。
- 思考一句：分面筛选的价值是「数量预览」——用户点之前就知道点完剩多少，不会筛出空结果才后悔。

## 5. 游戏对话盒与打字机文本 dialogue box + typewriter text（游戏前端 · 挂 AgentScape）
链接：https://aigamedev.ai/tutorials/game-dialogue-box-design/
- 长什么样：屏幕下方居中一个不贴边的窄盒子，左上角站着说话人头像和名字牌，文字一个字一个字蹦出来；按一下整句立刻显示完，再按一下才进下一句，右下角有个小箭头上下跳提示可继续。
- 机制与参数：打字速度 30–60 字/秒（Ren'Py 文档示例 40），逗号句号后额外停顿几拍；盒宽约 560px、每行约 35 字、每盒最多 2–3 行一个意思；绝不自动翻页——阅读速度因人而异。中文按字 reveal 天然整齐，英文要按 grapheme cluster 切分防 emoji 拆碎。
- 怎么下指令：「做游戏对话盒：底部居中宽 560px，头像+名字牌压在盒左上角，文字 45 字/秒逐字显示、标点后停顿，第一次点击补全整句、第二次进下一句，不自动翻页，句末显示跳动继续箭头。」
- 用在哪/别用在哪：AgentScape 的 NPC 对话、短剧互动版台词。别用在产品 UI 的聊天/通知里，那里要一次给全、可搜索。
- 思考一句：打字机不是装饰，是把「说话的节奏」还给玩家——节奏由玩家按键控制，所以不烦人；自动翻页的打字机才烦人。

## 6. 中文标点挤压与中西文间距 text-spacing-trim + text-autospace（字体排版）
链接：https://www.w3.org/International/articles/styling/inline-space.en.html
- 长什么样：中文段落里「《标题》。」「（注）」这类全角标点自带半个字的空白，连排时出现大窟窿、行首引号把整行顶得缩进；修好后标点贴紧、行首齐平，中英文混排「用 React 写」自动留一丝小间隙不用手敲空格。
- 机制与参数：text-spacing-trim: trim-start 把行首开标点压成半宽、normal 折叠相邻标点间空隙，靠字体 OpenType 的 halt/chws 特性，Chrome/Edge 123+ 支持、Firefox/Safari 忽略（渐进增强，不报错）。text-autospace: normal 自动给汉字与拉丁字母/数字间加距，2025-11 起各主流浏览器 Baseline（Chrome 140 / Safari 18.4 / Firefox 145），默认是关的要手动开。
- 怎么下指令：「中文正文加 text-spacing-trim: trim-start 和 text-autospace: normal，行高 1.7–1.8，标点用全角，不再手敲中英文间空格；不支持的浏览器保持原样即可。」
- 用在哪/别用在哪：简报归档页、短剧剧本展示、一切中文长文。代码块、等宽对齐场景别开 autospace，会破坏对齐。
- 思考一句：中文排版的高级感大半来自标点——字距人人会调，标点窟窿才是业余和专业的分界。

## 7. Figma Sites 预置交互 pre-built interactions（设计工具）
链接：https://www.figma.com/blog/introducing-figma-sites/
- 长什么样：在 Figma 里画好页面，选中元素点一下「跑马灯 marquee / 鼠标视差 mouse parallax / 灯箱 lightbox / 打字机 typewriter / 乱码揭示 scramble text」，不用写代码就能发布成真网站；滚动视差、滚动变形、hover/pressed 状态是 Sites 独有、Design 里没有的。
- 机制与参数：本质是把常用动效做成参数化预置：marquee 给方向和速度，parallax 给位移系数，scramble 给字符集和揭示时长。描述词汇值得偷：scramble text 就是文字先乱码跳动再逐字锁定成真字（GSAP ScrambleText 同款，duration 约 1–1.2s、revealDelay 0.25–0.3s、chars 选 upperCase 最干净）。
- 怎么下指令：「标题入场用 scramble text：乱码 0.3s 后从左到右逐字锁定，总时长 1.2s，字符集只用大写字母，真实文本留在 DOM 里给读屏，prefers-reduced-motion 时直接显示终稿。」
- 用在哪/别用在哪：落地页、作品集快速验证动效想法；正式产品里 scramble 只配短标题/导航 hover，正文用它等于不让读。
- 思考一句：Figma 把动效做成下拉菜单，说明这些效果已经从「炫技」变成「词汇」——你的任务正是把词汇说准。

## 8. 聚光卡片 spotlight card / cursor glow
链接：https://webdevpuneet.com/ui-snippets/spotlight-card/
- 先用大白话：深色卡片，鼠标在上面移动时，像有一束手电光跟着鼠标在卡片表面游走，离鼠标近的那段边框也被照亮；鼠标离开光就熄了，卡片恢复平静。
- 专业说法：指针追踪径向渐变光晕 + 遮罩边框辉光。pointermove 把鼠标相对卡片的坐标写进 CSS 变量 --mx/--my，表面层是 radial-gradient(200px circle at var(--mx) var(--my), rgba(120,160,255,.16), transparent 65%)；边框层是::after 同款更亮的渐变，用 padding:1px + mask-composite: exclude 只留 1px 边框环。opacity 只在 hover 时淡入。
- 怎么下指令：「给深色卡片网格加 spotlight：pointermove 写 --mx/--my（不触发框架重渲染），表面 200px 径向光晕透明度约 0.16，边框用 mask-composite: exclude 做 1px 辉光环，hover 淡入；(hover:none) 触屏和 reduced-motion 下禁用，焦点框另行保留。」
- 用在哪/别用在哪：功能卡、定价卡、AgentScape 官网式展示区。文字密集的阅读卡别用，光会抢注意力；也别让它暗示卡片可点而其实不可点。
- 思考一句：它贵气的原因是「光源一致」——表面和边框被同一束光照亮，大脑立刻信了这是真实材质。

## 9. 极光网格渐变 + 噪点 grain mesh/aurora gradient（视觉效果）
链接：https://nodlume.dev/gradients/mesh-and-aurora
- 长什么样：深色背景上几团柔和的彩色光晕互相融化，像极光/熔岩灯，表面还有一层极细的胶片颗粒，不再是光滑的塑料渐变。
- 机制与参数：CSS 没有 mesh-gradient 函数，靠叠 3–5 层 radial-gradient 色池（位置错开、强度 16%/12%/8% 递减，中心留平静给文字）；极光版把色池拉成宽高比 >2:1 的椭圆贴顶部。噪点层用 SVG feTurbulence（baseFrequency 0.8–0.9）生成，opacity 0.03–0.08、mix-blend-mode: overlay，同时治渐变色带 banding。漂移动画只动 transform，18s 左右 ease-in-out alternate 慢漂。
- 怎么下指令：「做极光背景：深底上叠 3 层椭圆径向渐变色池（主色 14%/10% 透明度），18s transform 慢漂，盖一层 feTurbulence 噪点 opacity 0.05 overlay 混合；文字区对比度按最亮色池验算，reduced-motion 时静止。」
- 用在哪/别用在哪：hero 区、登录页、短剧海报页背景。数据密集的后台别用；大面积 blur 滤镜在低端机掉帧，优先纯渐变叠层。
- 思考一句：噪点是「不完美税」——加 5% 颗粒，画面立刻从 AI 模板变成印刷品。

## 10. 容器查询 container queries（布局与组件）
链接：https://csstoolkit.net/blog/css-container-queries-guide/
- 长什么样：同一张素材卡，放在宽的主区域时是左图右文横排，拖进窄侧栏自动变上下堆叠——它看的不是屏幕宽度，而是自己所在盒子的宽度。
- 机制与参数：父级声明 container-type: inline-size（95% 场景用这个，只查宽度、高度自由生长），子级写 @container (min-width: 420px) { 横排}；还能用 cqw/cqi 单位（容器宽度的 1%）做随盒缩放的字号。尺寸查询已 Baseline 广泛可用（Chrome 105+ / Firefox 110+ / Safari 16+），style 查询（按 --variant 等自定义属性换肤）2026-05-19 进 Baseline。Tailwind v4 用 @container 类 + @md: 变体。
- 怎么下指令：「素材卡改容器查询：外层 container-type: inline-size，卡宽 <420px 上下堆叠、≥420px 左图右文，标题字号用 clamp 配合 cqi；不要用视口媒体查询，同一组件在侧栏和主区都要自适应。」
- 用在哪/别用在哪：会被搬来搬去的组件——卡片、播放器、工作台面板。整页骨架（导航收起、栅格列数）仍归媒体查询；别把 container-type: size 用在靠内容撑高的元素上，会塌成 0 高。
- 思考一句：媒体查询问「屏幕多大」，容器查询问「我有多大」——组件化时代后者才是对的问题。

---
未覆盖待补：游戏主菜单/暂停菜单、过场黑边 letterbox、触觉反馈、下拉刷新、bento 网格、滚动条与选区样式。

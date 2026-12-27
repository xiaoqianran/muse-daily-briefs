# 每日前端 UI/UX 描述学习 · 2026-12-27

今天周日，10 个新效果 + 本周小结。主线：把「看不见的计算」说清楚——动态高度、框选、聚合、FLIP，都是先算再画。

## 1. 动态高度虚拟列表 dynamic-height virtual list
- 一手链接：https://tanstack.com/virtual/latest/docs/api/virtualizer
- 长什么样：上万条高度不一的卡片（有的两行字、有的带图）快速滚动不卡，滚动条长度真实；只渲染屏幕附近约 20–40 条，其余是占位高度。
- 机制与参数：先用 `estimateSize` 猜一个偏大的高度（如 100px）占位，渲染后用 `measureElement`（ref + `data-index`，底层 `getBoundingClientRect`/ResizeObserver）量真实高度，修正后续条目的 `translateY(start)`；总高 `getTotalSize()`。`overscan` 常用 5–10 条防白屏。
- 怎么下指令：「做一个动态高度虚拟列表，要求 estimateSize 先估 100px、每行挂 measureElement 实测修正、overscan=8，滚动时不跳位、不白屏。」
- 用在哪/别用在哪：daily-assets 上千资产、简报归档列表正合适；几百条以内别上，查找（Ctrl+F）和无障碍都会变差。
- 思考一句：虚拟列表的本质是拿「滚动条真实感」换性能，估高估错就会跳——估大不估小。

## 2. 图表框选刷选 chart brush selection
- 一手链接：https://www.visactor.io/vchart/guide/tutorial_docs/Chart_Concepts/Brush
- 长什么样：在散点图上拖一个框（矩形或任意多边形），框内点保持鲜艳，框外点变淡到 20% 透明；松手后下方表格只剩框内数据。
- 机制与参数：`brushType` 四种：`x`/`y` 只选一个轴方向、`rect` 矩形、`polygon` 自由多边形；`inBrush.colorAlpha=1`、`outOfBrush.colorAlpha=0.2`；事件 `brushChange` 返回选中数据。关键是选区要存数据坐标，不要存像素，缩放/改尺寸后才不漂移。
- 怎么下指令：「给散点图加 brush 框选，要求 brushType='rect'、框外点透明度 0.2、brushChange 时联动过滤下方表格，双击清除选区。」
- 用在哪/别用在哪：数据探索、资产按尺寸/日期圈选；给普通用户看的展示图别加，没人会发现能拖。
- 思考一句：框选把「筛选条件」从表单变成手势，快，但必须有可见的清除入口。

## 3. 地图标记聚合 marker clustering
- 一手链接：https://maplibre.org/maplibre-gl-js/docs/examples/display-html-clusters-with-custom-properties/
- 长什么样：地图缩小时，密集的点合并成一个带数字的圆（「128」），圆越大数量越多；放大后圆逐层散开成单个标记；点圆自动放大一层。
- 机制与参数：GeoJSON source 开 `cluster:true`，`clusterRadius` 默认 50px（示例用 80）、`clusterMaxZoom` 约 14–17（超过就不再聚合）；用 `step` 表达式按 `point_count` 分档变色变大（如 <100 蓝 20px、100–750 黄 30px、≥750 粉 40px）；`clusterProperties` 可在聚合里累加分类计数，画成环形图标记。
- 怎么下指令：「地图标记做聚合，要求 clusterRadius=50、clusterMaxZoom=14、按 point_count 三档变色，点击聚合圆平滑放大到散开层级。」
- 用在哪/别用在哪：上百个点位（门店、资产地理分布）必备；几十个点直接画，聚合反而藏信息。
- 思考一句：聚合半径是产品决策不是性能参数——它决定用户在什么缩放下「看见什么」。

## 4. FLIP 布局动画 FLIP animation（GSAP Flip）
- 一手链接：https://gsap.com/docs/v3/Plugins/Flip/
- 长什么样：点筛选按钮，卡片网格瞬间重排，但每张卡不是跳过去，而是滑到新位置；消失的卡淡出、新卡淡入，像有物理连续性。
- 机制与参数：四步 First 记录位置/尺寸/旋转 → Last 改 DOM 到终态 → Invert 用 transform 把元素「假装」放回旧位置 → Play 把 transform 动画到零。GSAP 写法：`Flip.getState('.card')` 改布局后 `Flip.from(state,{duration:0.6,ease:'power2.inOut',stagger:0.03,absolute:true})`；`scale:true` 用缩放代替宽高更省性能，`data-flip-id` 让两个不同元素互相对应。
- 怎么下指令：「筛选重排用 GSAP Flip，要求先 getState 再改 DOM、duration 0.5s、stagger 0.03、absolute:true，进出元素淡入淡出。」
- 用在哪/别用在哪：daily-assets 筛选/排序、AgentScape 面板布局切换；元素上千时测量成本高，先限量。
- 思考一句：FLIP 的聪明在于只动画 transform（便宜），把昂贵的布局只算一次。

## 5. 前后对比滑杆 before/after comparison slider（描述训练）
- 一手链接：https://img-comparison-slider.sneas.io/examples.html
- 长什么样（人话）：两张同尺寸图叠在一起，中间一条竖线带圆形手柄，左右拖线，左边露原图、右边露处理后，像拉窗帘一样对比。
- 专业描述：上层图用 `clip-path: inset(0 X% 0 0)` 裁剪，分隔线位置 `value` 为 0–100 百分比（默认 50）；`direction` 可横/竖，`hover` 模式鼠标移动即跟随，键盘方向键可调（默认开启）；样式变量 `--divider-width`（默认 1px）、`--divider-color`。组件不到 12kB、gzip 小于 4kB（2026-12-27 查官网示例页）。
- 怎么下指令：「做一个 before/after 对比滑杆，要求 value 初始 50、支持拖拽和键盘方向键、分隔线 2px 带圆形手柄，两图同尺寸同裁切。」
- 用在哪/别用在哪：图像工作台看修复/超分前后、短剧定妆图对比最直观；两图构图不一致时别用，缝会骗人。
- 思考一句：对比滑杆的可信度全在「两图严格对齐」，UI 再花哨也救不了错位。

## 6. 类型化自定义属性 @property typed custom property
- 一手链接：https://css.dev/at-rules/property
- 长什么样：卡片边框有一圈渐变光带缓慢绕圈旋转；或进度环从 0% 平滑扫到 72%，而不是跳变。
- 机制与参数：普通 CSS 变量是文本，浏览器不知道中间值，动画会在 50% 处跳变；`@property --angle { syntax:"<angle>"; inherits:false; initial-value:0deg; }` 给变量类型后可插值，再 `background:conic-gradient(from var(--angle),...)` + `@keyframes` 把 `--angle` 转到 360deg，2–4s linear infinite。`syntax`/`inherits` 必填，写错整条规则静默失效。
- 怎么下指令：「用 @property 注册 --angle 为 <angle>，做 conic-gradient 旋转渐变边框，要求 3s linear infinite，并尊重 prefers-reduced-motion 停转。」
- 用在哪/别用在哪：生成中/加载中的卡片描边、进度环；满屏都转就是噪音，只给「正在工作」的元素。
- 思考一句：这是「给变量加类型」解锁动画，代价是写错不报错——调试时先查注册规则。

## 7. 右键上下文菜单 context menu（Radix）
- 一手链接：https://www.radix-ui.com/themes/docs/components/context-menu
- 长什么样：在文件卡片/画布物体上右键（触屏长按），指针处弹出小菜单：重命名、复制、删除（红色），带快捷键提示；子菜单向侧边展开，靠近屏幕边缘自动翻转方向。
- 机制与参数：Radix Context Menu 遵循 WAI-ARIA menu 模式，漫游 tabindex 键盘导航、Esc 关闭、Shift+F10/Menu 键也能开；菜单定位在指针处而非触发元素，碰撞检测留约 8px 边距；支持 checkbox/radio 项和分组分隔线。
- 怎么下指令：「给资产卡片加右键菜单，要求 Radix Context Menu、删除项红色、带快捷键标注，同时保留可见的 … 按钮打开同一菜单。」
- 用在哪/别用在哪：AgentScape 画布物体、daily-assets 卡片的快捷操作；绝不能是唯一入口——没人能「看见」右键菜单。
- 思考一句：上下文菜单是加速器不是大门，可见按钮和它必须共用同一份动作列表。

## 8. 文本平衡换行 text-wrap: balance / pretty
- 一手链接：https://css.dev/properties/text-wrap
- 长什么样：标题两行长度接近，不再第一行满、第二行只剩一个词；段落最后一行不再孤零零一个词。
- 机制与参数：`text-wrap:balance` 让各行字符数均衡，只对少行数生效（Chromium ≤6 行、Firefox ≤10 行）；`text-wrap:pretty` 用更慢算法优化段落结尾（孤词、连续连字符），适合正文；Tailwind 对应 `text-balance`/`text-pretty`。不支持的浏览器自动回退普通换行。
- 怎么下指令：「标题加 text-wrap:balance、正文段落加 text-wrap:pretty，不要全局 * 设置，检查中文标题不出现单字孤行。」
- 用在哪/别用在哪：简报站标题、落地页大标题立竿见影；长列表每行都加 pretty 是浪费性能。
- 思考一句：一行 CSS 修掉最常见的排版尴尬，属于「不加是疏忽」的细节。

## 9. 受击方向指示 damage direction indicator
- 一手链接：https://uitoolbox.magikorp.com/docs/damageindicator
- 长什么样：被打时屏幕中心周围出现一段红色弧形楔子，指向攻击来源方向；玩家转身，楔子跟着转，始终指着敌人；同时屏幕边缘闪一圈红晕。背后挨打，楔子在正下方。
- 机制与参数：角度 = 攻击者方位角 − 玩家朝向角（只算地面投影，抬头低头不影响）；默认半径为短边 0.3、楔子弧宽 40°、厚 14px、持续 1500ms 后半段淡出；20° 内的连续命中合并刷新同一楔子，最多同时 8 个；强度 0–1 控制不透明度，可用 `damage/maxHealth*4` 让轻击更淡。无方向伤害（中毒/坠落）只闪边缘 `Flash()`。
- 怎么下指令：「做受击方向指示，要求楔子弧宽 40°、持续 1.5s、角度随玩家朝向实时修正、同方向 20° 内命中合并，强度按伤害比例缩放。」
- 用在哪/别用在哪：AgentScape 若做战斗/交互验证，这是「AI 操作可证明」之外的玩家可读性标配；纯展示场景不需要。
- 思考一句：它把「我被谁打了」从猜谜变成一瞥，核心是角度必须相对相机而不是世界。

## 10. 步骤条 stepper / wizard progress
- 一手链接：https://v5.mui.com/material-ui/react-stepper/
- 长什么样：一排圆点加连线：已完成打勾、当前高亮放大、未到灰色；每步下面有短标签。手机上变成竖排，或只剩「第 2/5 步」加圆点。
- 机制与参数：`activeStep`（0 起）控制当前步，`orientation` 横/竖，`alternativeLabel` 把标签放圆点下方；线性模式必须按序完成、非线性可任意跳；每步可标记 optional（可选）、error（出错红标）；移动端 MobileStepper 有 text/dots/progress 三种紧凑形态。
- 怎么下指令：「做一个横向步骤条，要求 activeStep 受控、已完成打勾、出错步红标、标签不超过 4 个字，窄屏自动切竖排。」
- 用在哪/别用在哪：Modal 部署向导、资产导入流程（选文件→校验→入库）；只有两步别用步骤条，一个按钮就够。
- 思考一句：步骤条卖的是「还剩多少」的确定感，步数超过 5–6 它自己就变成压力来源。

## 本周小结（2026-12-21 至 12-27，共 70 个）
- 动效/滚动：SplitText 拆行揭示、滚动逐字点亮、视差、滚动驱动动画、退出动画、今天的 FLIP——「滚动与布局变化怎么动」基本成体系。
- 交互/手势：框选、吸附参考线、捏合缩放、拖拽幽灵、侧滑、右键菜单、图表 brush——画布类交互是本周最厚的一块，直接服务 AgentScape。
- 布局/组件：bento、瀑布流、树形控件、数据表、虚拟列表（定高+动态高）、步骤条、骨架交叉淡入。
- 视觉：辉光 bloom、gooey、边框光束、@property 旋转边框、暗色圆形扩散。
- 游戏：轮盘菜单、小地图、冷却扇形、血条残影、键位绑定、3D 热点、轨道控制、受击方向指示。
- APP/原生：预测式返回、下拉刷新、灵动岛、涟漪状态层。
- 还没覆盖：音频波形 UI、节点连线拖拽细节、可调分栏 split view、游戏设置页进阶、中文排版纵深（竖排/注音）、Figma 新功能跟进。
- 下周补：优先音频波形（短剧配音轨用得上）和节点连线（AgentScape 能力图），再补分栏与设置页。

归档与推送状态见本期报告末尾说明。

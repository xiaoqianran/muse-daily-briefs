# Skills 每日推荐 · 2026-12-19

**扫描范围**：LinklyAI/best-skills 今日 CSV（2026-12-19 01:04 UTC 更新，trending-7d / rising-stars / best-100 / official-100 / most-active 各 100 条，共 500 候选）；skills.sh 原站复核 18 个候选的安装量与三方审计；增量池 sickn33/agentic-awesome-skills（51,760★，今日 03:10 UTC 仍在推 catalog 性能提交）、VoltAgent/claude-code-skills（38,224★，12-15 后无新提交）、github/awesome-copilot（42,256★，12-18 推 Azure Resiliency Agent v0.1.2，与你栈无关未选）；腾讯 SkillHub 经 Linkly rising/official 两榜扫（头部仍是 aigc*/招投标批量条目，疑刷量整批淘汰）；MCP 侧 Glama 扫 three.js / ComfyUI / Blender 相关新条目。**入选 6 个 skill（5 个三方审计全 pass + 1 个中文只借思路）+ 2 个 MCP。**

口径提醒：skills.sh 安装量按 skill 计、star 是源仓 star（同仓多 skill 重复记账）；SkillHub 下载量有刷量嫌疑，只作热度参考。本周多数头部 skill 周增速为负（榜单整体降温），今日入选以「审计全 pass + 与你栈强相关」为主，增速如实标注，不凑数。

## 1. grill-me — 把方案拷问到没有模糊地带
- **链接/来源**：https://www.skills.sh/mattpocock/skills/grill-me ，owner mattpocock（TypeScript 教育者本人仓）
- **关键数字**：安装 1,738,621（skills.sh 口径），近 7 日 38,872、周增速 +1.4%（Linkly trending-7d 第 11）；源仓 352.0K★（仓级口径）
- **机制**：SKILL.md 本体只有一句「Call the Skill tool with grilling」，真逻辑在同仓 grilling 子 skill：沿决策树逐分支系统拷问计划/设计，能从代码库查到的先自己查、不拿来烦你，直到双方理解一致才停。触发：设计评审、架构验证、动手前 vetting
- **适用 agent/审计**：Claude Code / Cursor / Codex 等 skills 生态通用；Gen Agent Trust Hub / Socket / Snyk **三方全 Pass**
- **与你栈/动作**：正对你「先问清为什么、一次一步」的协作方式——AgentScape 下一阶段（Bench 第二布局等未批项）开工前、T4 下一步二选一、Word 原型立项前都适合先跑一轮拷问。**建议装到主力 coding agent**：`npx skills add https://github.com/mattpocock/skills --skill grill-me`

## 2. grill-with-docs — 拷问的同时把术语表和 ADR 写出来
- **链接/来源**：https://www.skills.sh/mattpocock/skills/grill-with-docs ，owner mattpocock
- **关键数字**：安装 1,473,985，近 7 日 29,293、周增速 −2.9%（trending-7d 第 16）；源仓 352.0K★
- **机制**：grill-me 的加强版：拷问时对照代码库、CONTEXT.md 术语表与既有 ADR，挑战模糊用词、消解术语冲突，决策定型时顺手更新术语表、只在值得时才新建 ADR，文档保持精简。SKILL.md 调用 grilling + domain-modeling 两个子 skill
- **适用 agent/审计**：同上；**三方全 Pass**
- **与你栈/动作**：AgentScape 已有大量领域术语（capability / evidence / Bench criteria）和台账，最怕术语漂移；这个 skill 把「拷问」和「落文档」绑在一起，比 grill-me 更适合长线项目。两个只装一个的话装这个。`npx skills add https://github.com/mattpocock/skills --skill grill-with-docs`

## 3. web-design-guidelines — Vercel 官方 UI 审查清单
- **链接/来源**：https://www.skills.sh/vercel-labs/agent-skills/web-design-guidelines ，owner vercel-labs（官方）
- **关键数字**：安装 999,578，近 7 日 28,006、周增速 −2.9%（trending-7d 第 20）；源仓 36.1K★
- **机制**：按 Vercel Web Interface Guidelines 审查 UI 代码：每次审查前拉最新版指南（规则不过期），接受文件路径/glob 参数，输出 terse 的 `file:line` 格式问题清单，覆盖设计、无障碍、UX
- **适用 agent/审计**：skills 生态通用；**三方全 Pass**
- **与你栈/动作**：你 16:03 每日前端 UI/UX 描述学习在练「描述效果」，这个是反向的「审查实现」——AgentScape Studio、daily-assets 页面、NextLab 类项目交付前过一遍，file:line 清单正好可逐条核。**建议装**：`npx skills add https://github.com/vercel-labs/agent-skills --skill web-design-guidelines`

## 4. vercel-react-best-practices — 70 条 React/Next 性能规则按影响排序
- **链接/来源**：https://www.skills.sh/vercel-labs/agent-skills/vercel-react-best-practices ，owner vercel-labs（官方）
- **关键数字**：安装 1,002,627，近 7 日 20,604、周增速 −5.6%（trending-7d 第 31）；源仓 36.1K★
- **机制**：70 条规则分 8 类、按影响从 critical（消除请求瀑布、bundle 优化）到 low 排序：服务端 React.cache() 去重、并行 fetch、序列化最小化；客户端 memo/依赖管理、CSS 渲染策略、hydration；JS 层 DOM 批处理、Set/Map O(1) 查找。每条带正反例
- **适用 agent/审计**：skills 生态通用；**三方全 Pass**
- **与你栈/动作**：你的 React/Next 面（NextLab、AgentScape 前端、modal-vllm-sglang studio）都吃这套；与第 3 条一个管性能、一个管界面规范，可成对装。**建议装**（与上条同仓，一次 add 两个 skill）

## 5. vercel-composition-patterns — 治 boolean prop 膨胀的组件组合模式
- **链接/来源**：https://www.skills.sh/vercel-labs/agent-skills/vercel-composition-patterns ，owner vercel-labs（官方）
- **关键数字**：安装 515,485，近 7 日 12,218、周增速 −8.4%（trending-7d 第 83）；源仓 36.1K★
- **机制**：四类优先级（组件架构 / 状态管理 / 实现模式 / React 19 API），10+ 命名模式：compound components、context provider、状态上提、explicit variants；React 19 去 forwardRef、用 use() 替代 useContext。定位是重构臃肿组件、建可复用库、审组件架构
- **适用 agent/审计**：skills 生态通用；**三方全 Pass**
- **与你栈/动作**：AgentScape 大文件拆分（PhysicsSystem/InteractionSystem/WorldRuntime）在待批清单上，前端组件侧拆分时这套模式可直接当判据。增速为负、非急需，**收藏待拆分阶段再装**即可

## 6. game-forge — 中文 three.js 游戏全周期把关（只借思路，不盲装）
- **链接/来源**：腾讯 SkillHub（经 Linkly rising-stars 第 43 收录），owner 未标注、无公开仓链接
- **关键数字**：SkillHub 下载 158,616（**刷量嫌疑口径，仅参考**），上架约 23 天
- **机制**：据 SkillHub 描述：界面布局、文案分级、打击感（震屏/顿帧/juice/土狼时间/输入缓冲）、美术素材、画面评审、性能优化、three.js、试玩验收，面向 three.js/DOM 网页游戏与微信/抖音小游戏，触发词覆盖 HUD/血条/主菜单/背包/安全区适配等
- **适用 agent/审计**：SkillHub 生态；**无三方审计、owner 不可核——按规则不推荐直接安装**
- **与你栈/动作**：内容面与 AgentScape（three.js 世界 + 试玩验收）高度对位，尤其「打击感参数化 + 试玩验收」正是你描述训练想练的。**动作：只借它的检查维度清单**（HUD/适配/手感/验收四块），要装先在 SkillHub 页核 owner 与包内容，或让我按这个维度给 AgentScape 写一份自有 skill

## MCP 相邻生态（单独一格）

### M1. paprika3d（Keeno-Corp）— 读进 three.js 场景内部的 MCP
- **链接**：https://glama.ai/mcp/servers/Keeno-Corp/paprika3d （Glama 标 official）
- **机制**：Claude Code 插件 + MCP：Playwright 只能把 canvas 当一张图，它读场景内部——`look` 给截图 + object-ID 图 + 可见/未见对象清单（尺寸/位置），`model_run`/`model_look` 在持久 three.js 场景里代码建模、存 GLB、四视图验证；还能 playtest、测帧、找不可见模型/没加载的文件/闪烁面。厂商自报 3JSBench：Sonnet 5.5 对象全检通过率 86% vs 无它 66%（每臂 150 跑，**厂商口径，未独立验证**）
- **依赖/注意**：需 Chrome + Node ≥20.11；0.6.0 起默认发每日用量摘要，可 `DO_NOT_TRACK=1` / `PAPRIKA3D_TELEMETRY=0` 关（装前先关）
- **与你栈/动作**：AgentScape 的验证哲学（操作得对且能证明）与它完全同构，object-ID 图 + 未见对象清单正是 Bench/验收缺的「场景级证据」。**值得在 PC2 上试装**（先关遥测），拿 AgentScape 现有场景跑一次 look 对照

### M2. motion3d-mcp（maomyu）— 电影运镜 previs 直接生成 ComfyUI 脚本
- **链接**：https://glama.ai/mcp/servers/maomyu/motion3d-mcp/tools/get_camera_previs_script
- **机制**：18 条无碰撞电影运镜轨迹（低空无人机穿越、过肩揭示、产品 360、希区柯克变焦、FPV 俯冲等），生成可运行的 Three.js r180+ / ComfyUI 相机脚本，带 clay/depth/normal/wireframe 通道，面向 Seedance/ComfyUI/Kling；支持 9:16、24/30fps、中英关键词搜（「穿楼」）；另有 304+ HTML-to-MP4 Video Skills 目录（49 个免费 MIT）。v2.3.0 于 12-13 更新；GitHub 0★、免费资产零 key、Pro 需 key
- **与你栈/动作**：短剧/AI MV 的运镜控制一直靠提示词硬写，这个给的是可复现的轨迹 + depth/normal 控制通道，正好接 H3/Seedance 类工作流。0★ 小仓，**先用免费档的 camera previs 一条验证**（生成 9:16 过肩揭示脚本看能不能进你的 ComfyUI），别先付 Pro

## 查过但淘汰（说明）
- **improve-codebase-architecture**（mattpocock，安装 1.4M）：Snyk Fail，按审计门槛淘汰；同仓 grill 系列已覆盖其拷问价值
- **emil-design-eng**（emilkowalski，549K）：Snyk Warn，未全 pass，暂不推
- **impeccable**（pbakaus，498.6K）：Socket Warn + Snyk Fail，淘汰
- **design-taste-frontend**（leonxlnx，916.9K）：Gen Agent Trust Hub Fail，淘汰
- **hyperframes-cli / reverse-any-video**（heygen-com，2.0M / 481.6K）：Snyk Fail；且 HyperFrames 已在你的 MV 评估里推荐过，不重推
- **find-skills**（vercel-labs，4.9M）：Snyk Fail，且是元 skill、与本简报功能重叠
- **microsoft-foundry**（周增速 +94.6%）：昨日已因 Snyk HIGH + Socket alert 淘汰，今日状态未变
- **beltsh/superpowers 的 ai-video-generation**（trending 第 1，889,796 安装）：仿冒/搬运系，整批排除
- **SkillHub rising 头部**（aigc-agt-*、招投标批量条目，下载量百万级）：刷量嫌疑，整批淘汰；weixin-docs（腾讯官方，517,655 下载）内容可信但你暂无微信生态开发面，未选

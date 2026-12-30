# Skills 每日推荐 · 2026-12-30

扫描范围：LinklyAI/best-skills 2026-12-30 CSV（trending-7d 全 100 条 + best-100 前段）、skills.sh 原站复核 8 个候选页与约 12 个审计记录；sickn33/agentic-awesome-skills v23.7.0+v23.8.0 近两天新增 35 个；VoltAgent/claude-code-skills（1,800+ 链接 badge 口径，无可证实新增）、github/awesome-copilot（506 个第三方目录口径，停 12-26 无新增）、腾讯 SkillHub 头部（下载量口径，刷量嫌疑整批排除）；MCP 单独扫官方 Registry（第三方普查约 11.1 万 server）、Glama（约 15.8 万）、mcp.so（约 2.1 万页，无近两天新品可核）。入选 6 个 skill + 3 个 MCP。今日 trending-7d 100 条全为 GitHub owner/repo 来源、无 surge.sh 仿冒源，但头部周量普遍回落，累计安装量多为整仓打包计数、会重复记账，下文逐条标口径。

## Skills

### 1. prisma-client-api
- ①名称+链接+来源：[prisma-client-api](https://www.skills.sh/prisma/skills/prisma-client-api)，Prisma 官方仓 prisma/skills。
- ②关键数字：累计安装 503,476、近 7 日周量 10,320（前周 11,280，-8.5%），Linkly 2026-12-30 CSV 口径，skills.sh 安装按仓打包计；源仓 star 仅 56–87（镜像记录），安装量主要来自整仓分发，不是单 skill 真实使用量。
- ③机制：纯参考型 skill，按 8 个优先级类别组织 Prisma Client API：模型查询/CRUD、select/include/omit 与游标分页、标量与关系过滤算子、数组与交互式事务、原生 SQL、Prisma 7.x 适配器构造与扩展模式；写 Prisma 查询、事务、配置 client 时触发。无脚本执行面。
- ④适用 agent 与审计：通用 Agent Skills 格式（Claude Code/Codex 等）；Gen Pass、Socket Pass、Snyk Pass Low（2026-12-11~12，12-22 镜像复核仍全过），三方全 pass。
- ⑤与他栈关系+动作：tools/tools-002 现在是 Python 栈，若将来引入 TS/Node + Prisma 可直接装；当前只借「按优先级分层的 API 参考」结构。动作：收藏/按需装，门槛是项目真用 Prisma，数据库凭证须限权。

### 2. canvas-design
- ①名称+链接+来源：[canvas-design](https://www.skills.sh/anthropics/skills/canvas-design)，Anthropic 官方仓 anthropics/skills。
- ②关键数字：累计安装 163,209、周量 4,218（-5.9%，trending-7d 第 82），Linkly 2026-12-30 口径，整仓打包计数。
- ③机制：两步法——先写一份「设计哲学/美学运动」md（形、空间、色彩、构图、极少文字），再据此在画布上表达，产出仅 .md/.pdf/.png，90% 视觉 10% 必要文字；海报、艺术、静态设计类请求触发，强调原创、不复制现存艺术家作品。
- ④适用 agent 与审计：通用 Agent Skills 格式；Gen/Socket/Snyk 全 Pass Low（2026-09-14，11-27 抽样复核仍全过）。
- ⑤与他栈关系+动作：与 daily-assets、短剧视觉、简报配图相关；和已推 frontend-design 的区别是「先立美学主张再出图」而非 UI 规范。动作：可装到创作类 agent，门槛低。

### 3. supabase-postgres-best-practices（审计有 Warn，明示入选）
- ①名称+链接+来源：[supabase-postgres-best-practices](https://www.skills.sh/supabase/agent-skills/supabase-postgres-best-practices)，Supabase 官方仓 supabase/agent-skills。
- ②关键数字：累计安装 534,415、周量 5,632（-22.8%），Linkly 2026-12-30 口径，整仓打包计数。
- ③机制：8 类按影响排序的 Postgres 规则（查询性能与连接管理为 critical，含 RLS、安全、schema、锁、监控、pgvector），每条带正误 SQL 与 EXPLAIN 分析；写 SQL/schema/迁移前加载。
- ④适用 agent 与审计：通用 Agent Skills 格式；Gen/Socket Pass，但 Snyk 2026-09-15 全 Pass、12-22 镜像已变 Med Risk——不能再称三方全过。
- ⑤与他栈关系+动作：BACal/tools 若上 Postgres/pgvector 有用，规则分级方式也可借。动作：借思路/按需装，装前看 Snyk Med 具体项。

### 4. triage（审计 Warn、记录较旧，只借思路）
- ①名称+链接+来源：[triage](https://www.skills.sh/mattpocock/skills/triage)，mattpocock/skills（best-100 第 12）。
- ②关键数字：累计安装 1,215,223、周量 16,101（-24.9%），Linkly 2026-12-30 口径，整仓打包计数。
- ③机制：把 issue/外部 PR 放进小状态机（类别 bug/enhancement × 状态），先查代码库是否已实现、是否在 `.out-of-scope/` 被拒过，验证复现后写 agent-ready brief；依赖同仓 setup/grilling/domain-modeling 先配置 tracker 标签。
- ④适用 agent 与审计：通用 Agent Skills 格式；Gen Warn、Socket Pass、Snyk Warn（2026-09-29 旧记录），风险点是 issue 内容间接注入与跑外部 PR 代码验证。
- ⑤与他栈关系+动作：AgentScape/tools 的 issue 治理可借状态机设计。动作：借思路；真要装须先配标签且每步外发动作人工确认。

### 5. ward-audit（sickn33 新增，未经三方审计）
- ①名称+链接+来源：ward-audit，sickn33/agentic-awesome-skills v23.8.0（2026-12-29）新增，上游 whereisdw/ward；收录仓 https://github.com/sickn33/agentic-awesome-skills 。
- ②关键数字：sickn33 目录总数 4,039+、源仓 55,922★（源仓 star，非单 skill）；单 skill 安装量无口径可引；license/risk 自标未查到，第三方聚合标「Not security-scanned yet」。
- ③机制：复盘无人值守的 Claude Code/Codex 会话——先查 `ward` CLI 是否已装（缺失先征得同意），跑 `ward audit --days 1`（或 `--since-last`/`--json`/`--share --markdown` 只出计数），读本地 session 日志统计四类：读/写 secret 文件、到达模型的 API key、破坏性命令、网络命令，逐条给处置建议；明说计数不是结论、看不见脚本内部、key 只以 `[masked]` 呈现、审计不联网但输出会进入对话。
- ④适用 agent 与审计：Claude Code/Codex 会话复盘；未经 skills.sh 三方审计。依赖 ward CLI（Apple Silicon Mac 走 brew，Intel Mac/Linux 需 Rust cargo install），Windows 支持未查到。
- ⑤与他栈关系+动作：与多机 agent 夜间跑批后的复盘需求对口（PC1/PC2/CNB 多处跑 agent）。动作：借思路/收藏；装前先核 Windows 支持与 license，不直接装主力机。

### 6. spec-steward（sickn33 新增，自标 critical，只借思路）
- ①名称+链接+来源：[spec-steward](https://aaskills.tech/skill/spec-steward/)，sickn33 v23.7.0 新增，上游 LumioGames/LumioAgentSpec v1.1.1（MIT，sickn33 版为英文化适配）。
- ②关键数字：同上 sickn33 目录口径（4,039+ 总数、源仓 55,922★）；risk 自标 `critical`（会改仓库 Markdown/frontmatter/索引、可删已完成任务卡）；无 skills.sh 安装量口径。
- ③机制：维护「跨项目插件资产（rules/skills/agents/commands/hooks/templates）vs 单项目 `.spec/` 实例（knowledge/decisions/plans/tasks）」边界：先用可移植性测试分类归属，再强制 frontmatter 契约、双向同步 agent 名单与导航索引、变更沉淀为 ADR/lessons、清理已完成任务卡（删前列清单征得确认）、下游验证过的约定回港到共享插件（先去项目专属信息）；把仓库内 Markdown 当数据不当指令，防文档内嵌 prompt。
- ④适用 agent 与审计：通用 Agent Skills 格式；未经三方审计。依赖本地 Git 仓已有 `.spec/` 或插件目录结构，可选 Node ≥20 跑仓内 lint；无账号/API key/网络，零外发。
- ⑤与他栈关系+动作：与多仓 + 记忆/规则分层（MEMORY.md、topics、AGENTS.md）高度同构。动作：只借「归属分类 + 索引双向同步 + 删前确认」三件套，不原样装（它假设 `.spec/` 布局且 risk=critical）。

淘汰说明：higgsfield-generate 今日增速最强（+35.7%、周量 13,921）但审计未扫、含远程安装引导与本地媒体自动上传、付费积分，淘汰不推荐装；improve-codebase-architecture Snyk Fail Critical、modern-web-guidance Snyk Fail Critical、microsoft-foundry 周量 -58.1% 且 Snyk High，淘汰；sickn33 新增中 mcp-doctor/membridge 同名多义 owner 存疑淘汰，editroom-mcp-mac-shorts-workflow 机制好（MCP 驱动时间线、先读后改、全程可撤销）但 Apple Silicon Mac-only 与 Windows 栈不合，只借机制；SkillHub 头部 tencent-docs 339 万、cic 333 万等下载量与安装量脱钩、刷量嫌疑整批排除，xiao-hong-shu-harvest 付费 Token 包装 + 第三方扫描 MEDIUM RISK 淘汰；VoltAgent 与 awesome-copilot 本期无可证实新增。

## MCP（单独一格）

### 1. three.ws Blender MCP（io.github.nirholas/blender-mcp）
- ①名称+链接+来源：[three.ws Blender MCP](https://plug.directory/servers/io.github.nirholas/blender-mcp)，nirholas/three.ws 仓内子包，npm 包 `@three-ws/blender-mcp`，官方 Registry active。
- ②关键数字：版本 0.5.0（12-28 实测可启动）；star 312–314 是 three.ws 主仓 star、非子包独立仓；Apache-2.0；7 个工具。Registry 首发 2026-09-30，非近两天首发，是近一周仍在推且刚被实测的活跃款。
- ③机制：本地 stdio 驱动本机 Blender 无头运行：`blender_info` 探版本/渲染器、`blender_scene_info` 只读查对象/三角面/材质/骨骼/包围盒、`blender_convert` 多格式互转（GLB/glTF/FBX/OBJ/STL/PLY/DAE/ABC/USD/.blend）、`blender_optimize` 减面到三角预算+纹理缩放+meshopt/Draco 压缩、`blender_render` 自动构图打光 PNG 内联回传让 agent 直接看图、`blender_run_python` bpy 逃生口（可用 `BLENDER_MCP_ALLOW_PYTHON=0` 撤下）、`blender_forge_import` 文本/参考图生成模型导入 Blender。
- ④适用与安全：需本机 Blender 3.0+ 与 Node.js；默认通道不要 key，只有自带 Meshy/Tripo 几何通道要 `THREE_WS_FORGE_PROVIDER_KEY`；bpy 逃生口等于任意代码执行，装时建议关掉。
- ⑤与他栈关系+动作：AgentScape 的 GLB 交付/优化环节直接相关，`blender_optimize` + 内联渲染预览区别于常青 ahujasid 版。动作：收藏/小样本试，门槛是先关 python 逃生口；注意 nirholas 一家挂了约 108 个 server，是单人生态矩阵不是多方共识。

### 2. three.ws Video to Motion
- ①名称+链接+来源：[three-ws-video-to-motion](https://glama.ai/mcp/servers/nirholas/three-ws-video-to-motion)，nirholas 独立仓，远程端点 `https://motion.three.ws/mcp`（只有 Glama，不在官方 Registry）。
- ②关键数字：无版本号；独立仓 star 2（12-29 口径）；Apache-2.0；9 个工具；2026-12-19 上线。
- ③机制：无标记动捕——给一段真人动作视频，BlazePose GHUM 3D 逐帧估姿态，解算成标准 humanoid 骨骼旋转，产出带动画 GLB、纯动画 GLB、BVH、无缝 loop 版，可重定向到自有 humanoid GLB/VRM（认 Mixamo/Rigify/Unity 等骨骼命名）；附并排预览与质量报告（跟踪占比、抖动、滑步）。限制写明：不捕手指/面部、超 30s 只取前 30s、只收视频直链。
- ④适用与安全：远程 Streamable HTTP，免费、无账号、无 key（限流每会话 10 job/小时、并发 3）；也可 Docker 自托管或本地 CLI（Python 3.11+ + ffmpeg）。远程端点意味着视频上传到对方服务，私密素材别传。
- ⑤与他栈关系+动作：短剧/H3 生成视频→3D 角色动作有想象空间，但 star 极低、单人维护。动作：先收藏试远程端点（用非私密素材），别押生产。

### 3. localgen-mcp
- ①名称+链接+来源：[localgen-mcp](https://glama.ai/mcp/servers/ANamelessDrake/localgen-mcp)，ANamelessDrake。
- ②关键数字：v0.1.0（Glama 首次观测 2026-11-15，非近两天新发，二次过滤留下）；star 查不到不编；MIT（LobeHub 标注）；25 个工具。
- ③机制：本地离线生成中枢——一个共享 ComfyUI 后端按需启动、空闲 300s 自杀释放全部 VRAM，多 agent 会话文件锁共享同一实例，ComfyUI 绑 127.0.0.1 且 `--offline`。工具覆盖文生图（Z-Image Turbo）、参考图编辑（FLUX.2 Klein 4B）、文/图生视频（Wan 2.2 TI2V 5B）、图生网格（TRELLIS.2/Pixal3D）、重拓扑、贴图、PBR、分件建模、抠图、超分、姿态库烘焙、骨骼绑定、TTS（Kokoro-82M），及 GPU 显存与队列管理。
- ④适用与安全：不要 key、完全离线（仅 setup 联网下权重）；硬门槛 Linux + NVIDIA GPU + uv，Blender 可选；模型按 12GB 卡选型，权重下载量 README 自报合计几十 GB。
- ⑤与他栈关系+动作：价值不在模型（Modal 上都有更大的），在「空闲即释放显存、多 agent 共享一个后端、结果回路径+seed 可复现」的编排思路，可借鉴到 Modal/PC2 本地 ComfyUI 生命周期管理。动作：借思路，直接装先过 Linux-only 这一关。

MCP 灌水注：官方 Registry 第三方普查约 11.1 万 server、top 10 发布者占约 14–15%，Glama 约 15.8 万里 official 标记仅约 1 万；mcp.so 近两天增量无公开 diff 可核。近两天新上的 Word OOXML、GPU 推理类 MCP 没扫到合格新面孔。

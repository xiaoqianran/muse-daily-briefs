# Skills 每日推荐 · 2027-01-01

## 扫描范围

今天实际看了：① LinklyAI/best-skills 今日刷新（pushed 2027-01-01T01:01Z，872★）的 trending-7d / rising-stars / best-100 各 100 条 + raw skills-sh 三视图各 600 条（三视图排序一致，疑假期冻结，有效池 600 个唯一 skill；surge.sh/*-kit 仿冒 0 条）；② skills.sh 原站逐个复核 41 个页面（安装量、仓 star、Gen/Socket/Snyk 三方审计）；③ sickn33/agentic-awesome-skills v23.9.0（2026-12-31 发布，新增 38 个、目录 4,077 条）+ VoltAgent/claude-code-skills（12-31 两批约 24 个新收录）+ github/awesome-copilot（12-31 新增 3 个 external plugin）+ 腾讯 SkillHub 公开 API（trending 约 90 条几乎整批 downloads 几十万至 350 万、installs=0，整批排除；关键词池 ComfyUI 308 / 飞书 3,351 / 公众号 9,815 / Three.js 120 / GPU 387 条，头部均为常青旧款、verified=false）；④ MCP 单独一格：官方 Registry 近 3 天 8,583 条二次过滤（3D 97 / ComfyUI·视频 40 / GPU 50 / Office 61 / 验证 7，可重叠）、Glama API 401 需 key 改网页检索、mcp.so JS 空壳无新品可核。

入选 8 个 skill + 3 个 MCP。口径先说清：skills.sh 安装量按仓打包重复记账（同仓每个 skill 数字近乎相同），不是单个 skill 的真实安装数；star 是源仓 star；SkillHub 下载量有刷量嫌疑。本周大盘：600 条中周量为正且 ≥800 的只有 larksuite/cli 全家（约 +43%）、higgsfield-ai 全家、weread、neon 新件，其余普遍 −15%~−30%（元旦周）。审计 Fail 直接淘汰：higgsfield-generate（+35.7%、周量 13,921 是视频类增速王，但 Gen Fail 且 SKILL.md 要求 curl 远程脚本装 CLI）、design-taste-frontend、orchestration、sentry-cli（Gen Fail）；hyperframes-cli/media-use/reverse-any-video、lark-im/lark-base、weread-skills（+14.9%）、browser-use、modern-web-guidance、neon-postgres、supabase 等（Snyk Fail）；browser-fingerprint-audit 源仓仅 8★ 却有 178,220 安装，量级不匹配疑刷量淘汰。

## Skills

### 1. lark-openapi-explorer — larksuite/cli（飞书官方）
- 链接：https://www.skills.sh/larksuite/cli/lark-openapi-explorer ，来源仓 larksuite/cli（18.6K★，skills.sh 页口径）。
- 关键数字：安装 521,701、周量 7,295、7 日增速 +43.5%（skills.sh 页 + Linkly raw，整仓打包口径，本周少数正增长）。
- 机制：现有 lark-* skill 覆盖不到时，从飞书官方 markdown 文档库（open.feishu.cn/llms.txt 逐层索引）挖掘原生 OpenAPI，再用 `lark-cli api` 裸调；依赖 lark-cli，先读 lark-shared。源仓 SKILL.md 已实抓核实。
- 适用 agent 与审计：通用 Agent Skills 格式（Claude Code / Codex 等）；Gen Pass / Socket Pass / Snyk Warn。
- 与他栈关系 + 动作：中文办公线补「长尾接口自助挖掘」这一格，比再装一个 lark-drive（同仓同周量 7,383，本期二选一）更偏 agent 工程。建议：装到主力 coding agent，与已推的 lark-doc/sheets/whiteboard/markdown/slides/shared 拼成完整飞书面；门槛是本机已配 lark-cli 登录态。

### 2. domain-modeling — mattpocock/skills
- 链接：https://www.skills.sh/mattpocock/skills/domain-modeling ，来源仓 mattpocock/skills（363.0K★，页面口径）。
- 关键数字：安装 1,170,294、周量 21,050、增速 −25.6%（整仓口径；跌幅与大盘一致，靠周量绝对值入选）。
- 机制：主动构建/打磨项目领域模型——挑战术语、造边界场景、即时落 `GLOSSARY.md` 与 ADR（`docs/adr/`）；源仓 `skills/engineering/domain-modeling/SKILL.md` 已核。
- 适用 agent 与审计：通用格式；Gen/Socket/Snyk 三 Pass。
- 与他栈关系 + 动作：AgentScape 的 object→evidence→capabilities 术语体系正需要这种「边聊边落词表+决策记录」的纪律，和已推的 grill-me/grill-with-docs/codebase-design 同族但补了落盘。建议：装到 CodeBuddy/Claude Code，拿 AgentScape 的 capability 命名先试一轮。

### 3. apple-design — emilkowalski/skills
- 链接：https://www.skills.sh/emilkowalski/skills/apple-design ，来源仓 emilkowalski/skills（69.7K★）。
- 关键数字：安装 410,874、周量 11,720、增速 −22.5%（整仓口径）。
- 机制：把 Apple WWDC 设计翻译到 Web：流体物理动效、手势/拖拽/sheet、动量与可中断过渡、半透明材质、光学字距、reduced-motion；源仓 `skills/apple-design/SKILL.md` 已核。
- 适用 agent 与审计：通用格式；三 Pass。
- 与他栈关系 + 动作：tools/tools-002 极简 UI 与前端 UI/UX 学习线的直接素材——「可中断过渡+动量」正是他要的那种能描述给另一个 AI 实现的效果词。建议：收藏并装到做 UI 的 agent；同仓 animation-performance/review-animations 源仓已无 SKILL.md（疑改名），本期不推。

### 4. webapp-testing — anthropics/skills（官方）
- 链接：https://www.skills.sh/anthropics/skills/webapp-testing ，来源仓 anthropics/skills（213.9K★，Linkly 标 is_official=true）。
- 关键数字：安装 247,751、周量 5,561、增速 −19.4%（整仓口径）。
- 机制：原生 Python Playwright 脚本测本地 Web 应用，含 `with_server.py` 自动起停单个/多个服务再跑自动化。
- 适用 agent 与审计：通用格式；Gen Pass / Socket Warn / Snyk Warn（无 Fail）。
- 与他栈关系 + 动作：AgentScape dev server（PC2 5174）与 tools web UI 的验收闭环——起服务→跑浏览器断言→关服务一条龙，和他「实测才算数」对口。建议：装到主力 coding agent，门槛是本地有 Playwright Python 环境；与已推 playwright-cli 分工：那个是 CLI 操作，这个是脚本化测试。

### 5. claymation — fournarin/claymation（经 VoltAgent 新收录）
- 链接：https://github.com/fournarin/claymation/tree/main/skills/claymation ，上游 owner fournarin，VoltAgent 12-31 新收录（只收 README 链接，不托管 SKILL.md）。
- 关键数字：上游仓 2,201★（2026-12-31 仍在 push）、MIT；无 skills.sh 安装量口径。这是本批 B 组唯一有真实社区量的新收录。
- 机制：教 agent 做定格黏土风 3D 场景/循环/小游戏，基于 three.js，浏览器运行或无头渲染 PNG/MP4/WebP/GIF；四要素写死——压痕不规则形体、哑光蜡质材质、「on twos」12fps + 帧间表面微抖（the boil）、微缩布景+柔光+浅景深宏镜头；`assets/lib/` 处理材质/时间/布景，agent 负责建模与姿态；还能把用户图片转黏土版。
- 适用 agent 与审计：通用格式；**未经 skills.sh 三方审计**，只借思路/沙箱试。
- 与他栈关系 + 动作：AgentScape 是 Three.js + 一切可交互，这套「材质+时间+布景」配方可直接借为一种风格化渲染预设/演示场景，也对口短剧的风格化镜头。建议：先借配方做一个演示场景验证，不整装进主流程。

### 6. fp-budget-context-and-kv-cache — MoonlightClarity/blackice-skills（经 sickn33 v23.9.0 新增）
- 链接：https://github.com/sickn33/agentic-awesome-skills/tree/main/skills/fp-budget-context-and-kv-cache ，上游 MoonlightClarity/blackice-skills（156 个 first-principles skill 合集），2026-12-30 收录。
- 关键数字：上游仓 0★（新仓，无社区验证）、Apache-2.0、sickn33 自标 risk=safe（自标不算审计）。
- 机制：纯方法论——从模型 config 读层数/KV head 数/head dim/保留 token/并发/cache dtype，按 `B×T×L×Hkv×D×(sK+sV)` 算 KV cache 字节数，再加 block 分配与元数据开销，区分预留容量与活 token、共享 prefix 与逻辑重复；明确滑动窗口/共享前缀/压缩 cache 对公式的修正，并要求与实测峰值对账。
- 适用 agent 与审计：通用格式；**未经三方审计**。
- 与他栈关系 + 动作：直接对口 Modal 上 Qwen4-35B-A3B / vLLM / SGLang 的 context 与并发预算、选卡估算（PRO 6000 vs B300 装不装得下先算 KV 再谈）。建议：只借公式与对账清单，不整装 blackice 全集。

### 7. provecheck — nawangdorjay/provecheck（经 sickn33 v23.9.0 新增，2026-12-31 收录）
- 链接：https://github.com/sickn33/agentic-awesome-skills/tree/main/skills/provecheck ，上游 nawangdorjay/provecheck（self 提交）。
- 关键数字：上游仓 0★、MIT（上游仓，index 中 license=NOASSERTION）、sickn33 自标 risk=critical（因需装 CLI 跑命令）。
- 机制：写 `checks.yaml` 声明可测阈值（图非空白、视频真在动、JSON 字段、命令输出等），跑 provecheck CLI 输出 PASS/FAIL 表（实际值 vs 期望值），exit 1 直到全过；skill 明确要求「修产物、不许改阈值」，把 PASS 表当完成证据。依赖 Node ≥22 + 从 GitHub 装 CLI。
- 适用 agent 与审计：通用格式；**未经三方审计**。
- 与他栈关系 + 动作：与 AgentScape「AI operates correctly and can prove it」同构，也对口他查远端字节、实测才算数的验收习惯；视频「真在动」检查可用于 H3 出片质检。建议：只借 checks.yaml 思路或沙箱试跑，0★ 新工具勿直接进主流程。

### 8. sightline — sao-coding/sightline（经 VoltAgent 新收录）
- 链接：https://github.com/sao-coding/sightline/tree/main/skills/sightline ，上游 owner sao-coding。
- 关键数字：上游仓 20★、AGPL-3.0（传染性，只借思路/独立进程调用）、2026-12-29 push；无安装量口径。
- 机制：Windows-only 只读观测 CLI（命令 `sight`）：截指定窗口/区域/弹窗、等 UI 稳定、检测 UI 是否变化、截图像素↔屏幕坐标映射（含 DPI）、列窗口（hwnd/pid/exe/title）、录 GIF、测进程树 CPU/RAM 时序；永不点击/打字/移鼠标，输出单行 JSON + 图片文件路径（非 base64）。需另行安装其 exe（skill 本体不含二进制）。
- 适用 agent 与审计：通用格式 + Windows exe；**未经三方审计**。
- 与他栈关系 + 动作：对口 PC1/PC2 Windows 自动化里「操作与观测分离」——AgentDock/ego 之外补一个只读证据层，坐标映射对 GUI agent 尤其有用。建议：收藏借思路；真装要先过 AGPL + 未签名 exe 两道门槛。

备选未占位：tdd / prototype（mattpocock，三 Pass，周量 19,030 / 17,712）、cloudflare 主路由与 neon-ai-gateway（+5.1%）、impeccable、executing-plans（obra，三 Pass）、blueprint-review（awesome-copilot 新增，codalio 11★ MIT，只借评审清单）、kokonutui（2,554★ 前端组件目录，弱相关）。淘汰：runcrate（租卡厂商+与 gpu-rental-budget 重叠）、podcast-production（弱相关）、mozhenzhen 模真真（0★ 营销）、reify-deterministic-3d（不支持 Windows 原生）、SkillHub 头部整批（下载/安装脱钩）。

## MCP 相邻生态（单独一格）

### M1. game-assets — Rare-Works
- 链接：https://github.com/Rare-Works/game-assets ，Registry v0.103.0，2026-12-31 更新；88★ / 9 forks、MIT、2026-12-19 建仓仍在高速迭代，star 与年龄匹配。
- 机制：本地 stdio（PyPI `game-assets`，uvx 启动，也有 npm/Claude 插件/Blender·Godot·Unity·Unreal 面板），README 可数 14 个工具（asset_search/preview/place/finalize/audit/lod/restore/sources 等）。按项目风格搜免费游戏美术，默认只放行 CC0，允许署名后才放 CC-BY 并自动写 credit 行；可直接放进打开的场景，`asset_finalize` 生成 LOD1 GLB，`asset_audit` 查占位残留、无来源文件、AI 生成标记。源库含 Kenney 3D kits 4,451 个 GLB、Google Poly 9,971、Objaverse 6,015、Quaternius 等（作者自报，未逐项核实）。
- 风险/动作：无账号无 key 可用，个别源（Poly Pizza、Sketchfab）需自备 token 为可选；会从外部下载资产，靠 asset_audit 留痕。直接对应 12-31 五类可复用资产库的「GLB 实体」一类，且带 LOD+许可证闸门——AgentScape AssetCompiler 的现成取材口，建议先在 Blender 场景试搜一批 CC0 道具验证质量（未批准安装）。

### M2. gdharness — Aureliolo
- 链接：https://github.com/Aureliolo/gdharness ，Registry v1.4.80，2027-01-01 更新；123★ / 19 forks、MIT、2026-09-08 建仓。
- 机制：32 个工具 / 185 个操作 + 10 个 `godot://` 资源 + 7 个 prompt，让 coding agent 建场景、跑游戏、测试、调试 Godot 4 项目，含取 CC0 资产、启动检查、导出构建、写 CI、撤销单次调用。作者自报 CI 在 Windows/Linux/macOS 上对 Godot 4.8 逐工具实测（未独立核实）；release 有 Sigstore 签名+SBOM。无遥测、无账号、无 key。
- 风险/动作：需 Godot ≥4.7 + Node ≥22；他主力 Three.js 而非 Godot，直接装用价值有限——入选理由是验证闭环形态（build→play→test→debug→undo 全在 MCP 内）可作 AgentScape「AI 操作可证明」的对照样本；日后碰 Godot 则是现成首选。只借思路。

### M3. safe-docx — UseJunior
- 链接：https://github.com/UseJunior/safe-docx ，Registry v0.32.0，2026-12-30 更新；54★ / 10 forks、Apache-2.0、2026-02-20 建仓。
- 机制：本地 MCP+CLI（npm `@usejunior/safe-docx`，stdio），对 .docx/.odt 做读取、搜索、外科式编辑、比较、转换、保存，保留原格式，可同时产出干净版与 tracked-changes 版。工具总数 README 未明示，未核实。
- 风险/动作：本地运行、无账号 key；页眉页脚/批注/修订覆盖深度未核实——正是他 Word 保真线的验收项，建议拿合成样本（黄绿标+批注+页眉）与 Docxodus、docx4j_py 同场测，而不是直接替换（合成样本测试此前已提出、未批准）。

MCP 淘汰节选：Comfy-Org/comfy-cloud-mcp v1.15.0（官方云端 GPU，需账号登录，与本地/Modal 路线不符，但值得知道官方在推云端形态）；ANVIL（7★、license 未明、自报 172/172 全抓无第三方证据）；HYEXE/blender-studio-mcp、ChrisWu132/real-3d-models、Sophon-LLC/sophon-mcp（均 0★）；GPU 类除已推 Inference-AIops 外全是租卡/比价/x402 付费包装，本期无新合格项。

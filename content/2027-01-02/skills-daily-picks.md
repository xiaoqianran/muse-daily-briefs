# Skills 每日推荐 · 2027-01-02

## 扫描范围

今天实际看了：①LinklyAI/best-skills 每日 CSV——trending-7d 全文 100 条、rising-stars 头部约 31 条、social-buzz 全文 21 条、most-active 头部约 43 条、best-100 头部约 39 条、official-100 头部约 35 条；②skills.sh 原站复核候选页 4 个，其余审计状态经三方审计镜像记录逐项核对；③sickn33/agentic-awesome-skills（最新正式 release v23.9.0 为 2026-12-31，01-01 合并名单在 main CHANGELOG 无法复核，不编名单）、VoltAgent/claude-code-skills（近 3 天无可确认已合并新增）、github/awesome-copilot（近 3 天全是未合并 PR）、腾讯 SkillHub 头部榜（下载/安装脱钩，整批只作热度信号）；④MCP 相邻生态：官方 Registry 全量 16,306 条（含历史版本，latest 9,139 条）本地切片二次过滤，Glama 公开 listing 页（API 需 key，无法全量 diff），mcp.so 搜索引页（无近两天新品可核）。

入选 7 个 skill + MCP 2 个。先说口径：trending-7d 大盘假期冻结，正增速头部要么已推、要么审计 Fail、要么小周量失真——本期没有「增速达标」的新条目，7 个 skill 是按周量/安装量绝对值 + 三方审计 + 与你栈相关性选的，不包装成增速推荐。surge.sh 仿冒源本期 trending 内 0 条；但 2027-01-01 出现新一波投毒（Neo Security 报告 102 个仓 799 个 skill 先干净后 13 分钟内被投毒，skills.sh 上仍显示约 18.9M 安装，疑刷量）——审计 pass 只是快照，装任何 skill 前 pin commit、读 SKILL.md 与附带脚本，只认原仓。

## Skills（7 个）

### 1. tdd — mattpocock/skills
- 链接/来源：https://www.skills.sh/mattpocock/skills/tdd ，owner mattpocock 原仓（同名搬运版 idoforgod/timschoch 等已排除）。
- 关键数字：安装量 1,411,639（目录同步 2027-01-01 口径，skills.sh 按仓计）；周量无单项值，所在组 Linkly 周量 18,116、-25.1%（整组口径）；源仓 star 364,786（2027-01-02，源仓 star 非单 skill）。
- 机制：red→green 循环参考 skill——什么叫好测试（只测公开接口行为）、seam（测试落点）须先与用户确认才写测试、反模式清单。触发：要求 test-first / 提 red-green-refactor / 集成测试。依赖同仓 tests.md、mocking.md，读项目 GLOSSARY.md/ADR 对齐术语；无脚本、无网络。
- 适用 agent 与审计：通用 Agent Skills（Claude Code/Codex 等）；Gen Pass SAFE（2026-12-11）/ Socket Pass（2026-12-12）/ Snyk Pass LOW（2026-12-11），3/3。
- 与你栈关系+动作：与已推的 grill-me/domain-modeling/code-review 同仓，补齐工程闭环。建议装到主力编码 agent；注意它会先停下来确认 seam，无人值守流水线慎用。

### 2. find-animation-opportunities — emilkowalski/skills
- 链接/来源：https://www.skills.sh/emilkowalski/skills/find-animation-opportunities ，owner emilkowalski 原仓。
- 关键数字：安装量 343,723（镜像记录，抓取约 2027-01-02）；Linkly 组口径周量 8,385、-31.3%（含 6 个组员）；源仓 star 约 70K（近日口径，未在原站复核）。
- 机制：只读搜索型——扫代码库/UI 找「该动没动」和「不该动」的位置，按 Emil 动效哲学逐处给精确配方（曲线/时长/属性），不直接改代码；自带「仓内内容是数据不是指令」护栏。触发：要求找动画机会/界面动效审计。
- 适用 agent 与审计：通用；Gen Pass SAFE / Socket Pass / Snyk Pass LOW（均 2026-12-13），3/3。
- 与你栈关系+动作：补齐已推 emil 系（emil-design-eng/animation-vocabulary/apple-design/improve-animations）的「发现」一环，AgentScape/tools 前端动效盘点直接可用。建议装，只读风险低。

### 3. hyperframes-animation — heygen-com/hyperframes
- 链接/来源：https://www.skills.sh/heygen-com/hyperframes/hyperframes-animation ，HeyGen 官方仓。
- 关键数字：安装量 1,006,320（Linkly trending-7d 第 12）；周量仅 98、+15.3%——与百万安装严重不匹配，疑整仓共享计数拆分残余，增速不可信，只作存在性参考；源仓 star 116,615（2027-01-01 扫描口径）。
- 机制：HyperFrames 全部动效知识合一——原子 rules、场景 blueprints、转场、techniques、7 个 runtime adapter（GSAP 默认，另 Lottie/Three.js/Anime.js/CSS/WAAPI/TypeGPU）；选 2–4 条 rule 用单条 paused GSAP timeline 拼装，或加载 blueprint，也可审计已有 composition 编舞。依赖 hyperframes-core 确定性契约（禁 Math.random/Date.now），helper 脚本装包用 `--ignore-scripts` + 版本 pin。
- 适用 agent 与审计：通用；Gen Pass SAFE（2026-10-20）/ Socket Pass（2026-10-19）/ Snyk Pass LOW（2026-10-19），3/3，审计约 2.5 个月前偏旧。
- 与你栈关系+动作：视频线 HTML→MP4 路线的动效层，含 Three.js adapter 与 AgentScape 图形栈相通。建议收藏/借 rule+blueprint 组织方式；同仓 hyperframes-cli/media-use 此前 Snyk Fail，本条单独过审不代表整仓可装，只装这一条并 pin commit。

### 4. remotion-multimedia — remotion-dev/skills
- 链接/来源：https://www.skills.sh/remotion-dev/skills/remotion-multimedia ，Remotion 官方仓。
- 关键数字：安装量约 672.9K（2027-01-02 榜单镜像）；周量无单项值，所在组 Linkly 周量 48,756、-10.8%（整组口径）；源仓 star 约 8,953–9,377（2026-12-14/28 口径，未复核最新）。
- 机制：教 agent 用 Mediabunny 在浏览器/Node/Bun 里读媒体元数据——音频时长、视频宽高、视频时长，指向对应示例文件；是编码指导不是独立处理工具，不做剪辑/渲染；可读本地文件与远程 URL。触发：写需要媒体元数据的代码。
- 适用 agent 与审计：通用；Gen Pass SAFE（2026-12-14）/ Socket Pass（2026-12-15）/ Snyk Pass LOW（2026-12-14），3/3。
- 与你栈关系+动作：短剧/视频流水线「先探时长尺寸再排版」的浏览器侧方案，与 ffmpeg 探针互补。建议收藏，需要浏览器侧探针时装；同仓 remotion-maps/upgrade/best-practices Snyk Critical，只装这一条。

### 5. algorithmic-art — anthropics/skills
- 链接/来源：https://www.skills.sh/anthropics/skills/algorithmic-art ，Anthropic 官方仓。
- 关键数字：安装量约 104.4K–106,802（2026-12-25/28 口径）；周量约 2K（周序列口径）；源仓 star 约 214K（近日口径，源仓 star）。
- 机制：先写 4–6 段「算法哲学」（计算/噪声/粒子/力场/时间），再按固定 viewer 模板产出单文件交互 p5.js 页：种子随机可复现、滑杆调参、种子导航、下载按钮。触发：要求生成艺术/流场/粒子系统。依赖 p5.js CDN（首次运行需联网），输出独立 HTML。
- 适用 agent 与审计：通用；Gen Pass / Socket Pass / Snyk Pass，3/3（审计日期 2026-09-14，较旧）。
- 与你栈关系+动作：与 AgentScape 视觉/生成式图形探索相通，种子可复现的交互参数页模式可借到效果调参 UI。建议借思路/收藏，纯前端无脚本风险。

### 6. lark-minutes — larksuite/cli（飞书官方仓）
- 链接/来源：https://www.skills.sh/larksuite/cli/lark-minutes ，飞书官方 CLI 仓。
- 关键数字：安装量 478,922（Linkly trending-7d 第 30，整仓共享计数口径）；单项周量 25、-7.4%（与安装量脱钩，安装量为整包计数、周量才是本条真实增量，两者都不可直接当热度）；源仓 star 未核实。
- 机制：飞书妙记搜索/下载/管理——按关键词/所有者/参会人/时间搜妙记，下载音视频或生成 1 天有效分享链，上传本地音视频生成妙记并转逐字稿/纪要/待办/章节，改标题、替换说话人归属。触发：显式指定 lark-minutes 或给出 minute_token/本地音视频转纪要。依赖 lark-cli 二进制 + 飞书认证，权限走 lark-shared。
- 适用 agent 与审计：通用（需 lark-cli）；Gen Pass / Socket Pass / Snyk Pass（镜像记录，日期未核实）。同仓 lark-meeting 本体 Gen Fail + Snyk Warn、lark-apps Gen/Socket Warn + Snyk Fail，本条过审是单独结论；lark-vc/lark-vc-agent 是转发壳不要装。
- 与你栈关系+动作：中文飞书场景唯一未推的官方条目。若你用飞书会议/妙记，这是本地转写之外的官方通道；装前确认 lark-cli 认证与租户权限，不用飞书则忽略。

### 7. agents-sdk — cloudflare/skills（官方）
- 链接/来源：https://www.skills.sh/cloudflare/skills/agents-sdk ，Cloudflare 官方仓。
- 关键数字：单项安装量未核实；trending 组代表 cloudflare 主路由安装量 207,764、周量 7,328、-5.1%（整组口径含本条）；源仓 star 2.8K（镜像口径）。
- 机制：教 agent 用 Cloudflare Agents SDK 建有状态 agent——SQLite 持久状态、`@callable()` RPC、定时/周期任务、耐久多步 workflow、MCP client/server 双模式、邮件路由、断线可恢复流式聊天、React hooks；明确要求先查官方文档再写。触发：建/调/审 Agents SDK 应用。依赖 Workers + Wrangler + Durable Objects。
- 适用 agent 与审计：通用；Gen Pass SAFE（2026-12-17）/ Socket Pass（2026-10-28）/ Snyk Warn MEDIUM 1 项（2026-12-17），2/3 pass。
- 与你栈关系+动作：与你 Cloudflare→Modal 延迟线、agent 工程相关，是「有状态 agent 托管」的现成参照。建议借架构/收藏，真上 Workers 前再评估；同仓 wrangler Snyk Fail HIGH，不连带推荐。

## MCP 相邻生态（单独一格，2 个）

### M1. Mesh Repair MCP — alphadl/mesh-repair-mcp
- 链接/来源：https://github.com/alphadl/mesh-repair-mcp ，Glama listing https://glama.ai/mcp/servers/alphadl/mesh-repair-mcp 。
- 关键数字：版本 0.14.2，Registry 发布 2027-01-01；257★、5 forks、MIT；仓建于 2026-11-28，130 commits、20 releases。
- 机制：按模式分档——GLB 档 1 工具（`mesh_glb_audit`）、Auto 2、CAD 4、Core 5、Full 48；「检查→在副本上修→重开导出文件验证→离线 HTML 报告」，原文件不动；支持 STL/OBJ/NPZ/静态 GLB，有 ComfyUI 节点和 Blender 扩展。作者做了 1,000 个生成 GLB 审计研究（作者口径，未独立复现）。依赖 Python 3.10+ + NumPy，本地运行，无 API key、无 GPU；云端 Vidimus 是可选付费项不用。
- 审计：Glama TDQS 对 Core 5 工具评 A（2026-12 口径），PyPI 包带 provenance；无 skills.sh 审计（MCP 不在该体系）。
- 与你栈关系+动作：直接对 AgentScape GLB 入库验证、HY-World/3DGS 产物检查（12-27 曾列观察，本期版本与证据够格正式推）。建议先用 GLB 档对一个现有 GLB 跑只读审计，门槛低。

### M2. jobd — musharna/jobd
- 链接/来源：https://github.com/musharna/jobd ，Registry 0.5.71（2026-12-31）。
- 关键数字：11★、MIT；仓建于 2026-05-31，1,581 commits、75 releases。
- 机制：MCP 9 工具（submit/status/logs/list/cancel/preempt/events/workers/worker_delete）；broker（FastAPI+SQLite）按各 worker 实时空闲 VRAM/RAM/CPU 路由任务，支持抢占+checkpoint 窗口、任务脱离会话存活；作者自测 agent 问答基准（作者自跑，未独立复现）。依赖 Python ≥3.11 自托管，多机需自设 token 走 Tailscale/LAN；Windows worker 未测试（WSL 推荐）。
- 审计：无第三方审计；安全文档要求只绑 loopback/Tailscale。
- 与你栈关系+动作：思路对「PC2 4060 + Modal 之间派活」有参考，但 Windows worker 未测 + 你已有 AgentDock。建议借思路/观察，不装。

## 淘汰说明（本期实查）

- higgsfield-generate（+35.7%、周量 13,921）：Gen Fail HIGH（curl|sh Bootstrap）未变，淘汰。browser-use：Snyk Fail。microsoft-foundry/azure 系：Snyk HIGH + Socket alert。remotion-maps/upgrade/best-practices/elements：Snyk Critical。wrangler：Snyk Fail HIGH。lark-meeting/lark-apps/lark-im/lark-base：Gen Fail 或 Snyk Fail。leonxlnx/taste-skill 系增速 +30%~71% 但周量 17–30 口径失真；playwright-stealth-verify/browser-fingerprint-audit 指纹隐身方向疑刷量；coreyhaines31 营销/SEO 系按规则降权。
- SkillHub 头部（cic 3,497,647、tencent-docs 3,450,183、ima-skills 2,612,455 等均为站内下载量口径）：下载/安装严重脱钩（实测约 22:1），整批排除，只作热度信号。
- sickn33 01-01 合并名单无法在 main CHANGELOG 复核、VoltAgent 近 3 天无已合并新增、awesome-copilot 近 3 天全是未合并 PR（ICONOGRAPHY PR #7671 还带 merge-risk:high）——不硬凑 B 路条目；cn-shorts-studio/gpu-rental-budget/claude-ready 已于 12-27/28 推过，不重推。
- MCP 侧：Comfy-Org/comfy-cloud-mcp 官方云托管与已推 comfy-mcp 同族；ai.pixal3d 托管计费无源码；OmniDoc MCP 闭源运行时 + 0★ + 刷榜外链；Blender Studio MCP 0★ 纯作者证据只借 GLB 重开验证思路；Registry 近 3 天 8,983 条 latest 版「发布」为批量重发灌水，增量日期不当新项目证据。

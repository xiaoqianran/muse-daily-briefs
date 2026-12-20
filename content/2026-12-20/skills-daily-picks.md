# Skills 每日推荐 · 2026-12-20

**扫描范围**：LinklyAI/best-skills 今日 CSV（2026-12-20 01:03 UTC 更新；trending-7d / rising-stars / best-100 / official-100 / most-active / top-installs 各 100 条 + raw skills-sh 三榜各 600 条）；skills.sh 原站复核 27 个候选的三方审计；增量池 sickn33/agentic-awesome-skills（52,214★，今日 00:36 UTC 仍在推）、VoltAgent/claude-code-skills（38,239★，12-15 后无新提交）、github/awesome-copilot（42,283★，12-18 后无新提交）；腾讯 SkillHub 经 Linkly rising 榜扫（头部仍是 aigc*/招投标批量条目，疑刷量整批淘汰）；MCP 侧 Glama 扫 ComfyUI / three.js / Blender（其 API 今日起需 key，改网页检索核条目）。**入选 6 个 skill（全部三方审计全 Pass、近 7 日增速为正）+ 2 个 MCP。**

**今日头号信号（先说清）**：skills.sh 的 Trending 24h 与 Hot 两榜今日被仿冒系整榜污染——两榜各 600 条**全部**来自 `*.surge.sh` 域名源（vercel-react-kit / shadcn-tokens-ui / ai-video-gen-kit / mcp-server-pro 等 10 余个），把 vercel-react-best-practices、ai-video-generation、mcp-builder、agent-browser 等热门 skill 名批量克隆刷量（单条周量 7 万–8.6 万）。这正是 2026-07 仿冒刷 Trending 的重演，且规模大得多。今日选品因此完全不用 Trending/Hot 榜，改用 All Time 榜的周安装序列算增速 + 逐个核 owner 与审计；你在 skills.sh 上看到 surge.sh 源的条目一律别装。

口径提醒：skills.sh 安装量按 skill 计、star 是源仓 star（同仓多 skill 重复记账）；larksuite/cli 各 skill 安装量高度接近（51 万级），明显是整仓打包计数，单条热度不可比；SkillHub 下载量有刷量嫌疑，只作参考。

## 1. dispatching-parallel-agents — 独立问题域并行派活的判据
- **链接/来源**：https://www.skills.sh/obra/superpowers/dispatching-parallel-agents ，owner obra（superpowers 官方仓，340,939★，MIT，12-18 仍在推）
- **关键数字**：安装 269,981（skills.sh 口径），近 7 日 7,913、周增速 +12.8%
- **机制**：触发条件写死在 description：面对 2+ 个无共享状态、无顺序依赖的独立任务时用。核心原则「一个独立问题域派一个 agent，并发跑」；每个子 agent 只给精确构造的指令与上下文、**不继承主会话历史**，主上下文留给协调。带决策图：失败相关（修一个可能连带修好另一个）、需理解全系统状态、agent 会互相干扰——三种情况明确禁用
- **适用 agent/审计**：Claude Code / Codex 等 skills 生态通用；Gen Agent Trust Hub / Socket / Snyk **三方全 Pass**
- **与你栈/动作**：你 12-19 刚给 CodeBuddy 装了搜索三件套、又嫌 DeepSeek 步骤多——并行派活是少步数的另一半：简报取数、AgentScape 多文件排查这类独立域任务拆开并发，主会话只收结论。**建议装到 CodeBuddy（CNB）**：`npx skills add https://github.com/obra/superpowers --skill dispatching-parallel-agents`；注意只装这一条，别整包 superpowers（using-superpowers 会给小任务加步骤，12-19 已评估过）

## 2. verification-before-completion — 没跑验证命令不许说「完成了」
- **链接/来源**：https://www.skills.sh/obra/superpowers/verification-before-completion ，owner obra（同上仓）
- **关键数字**：安装 322,400，近 7 日 10,455、周增速 +9.2%
- **机制**：铁律一句「NO COMPLETION CLAIMS WITHOUT FRESH VERIFICATION EVIDENCE」；五步门禁：先定哪条命令能证明这个结论 → 完整新跑一遍 → 读全输出看退出码与失败数 → 输出对得上才许下结论（且结论要带证据）。附对照表治常见偷懒：测试通过要 0 failures 的输出、上次跑过不算；agent 完成要看 VCS diff、agent 自报 success 不算；需求满足要逐条清单、测试绿不算。红旗词表：should / probably / seems to 出现即停
- **适用 agent/审计**：skills 生态通用；**三方全 Pass**
- **与你栈/动作**：这正是你反复纠正我的那条（推断不许装实测、HTTP 200 不算完成、远端字节核对才算），也是 12-19 四件套讨论里点名过的那条——今天审计与增速都达标，正式入选。**建议与第 1 条一起装到 CodeBuddy**；它治的是「返工」不是「思考量」，与 Karpathy 常驻规则不冲突、可叠加

## 3. lark-sheets — 飞书表格的公式闭环与回读断言
- **链接/来源**：https://www.skills.sh/larksuite/cli/lark-sheets ，owner larksuite（飞书官方 CLI 仓，18,442★，MIT，12-17 仍在推；v3.5.2）
- **关键数字**：安装 517,513（整仓打包口径，见开头提醒），近 7 日 7,272、周增速 +38.3%（同仓 28 条今日集体 +37%~39%，是整仓热度而非单条）
- **机制**：依赖 `lark-cli` 二进制 + 同仓 lark-shared（认证/权限，先读后动手是硬规则）。场景→命令速查表路由（读数据 +csv-get、写公式 +cells-set、图表/透视/条件格式各有 shortcut），且每行要求先读对应 reference 才许执行。编辑准则九条是精华：最小改动、写后回读首中末断言（返回 ok 只代表请求成功）、**公式闭环**（可推导值必须落格公式、Python 算好写静态值算交付死表，写后 +formula-verify 逐段验）、样式继承、原子排序/删除、标色分流；文本列 NLP 任务首选飞书原生 `=AI()` 公式逐行铺开
- **适用 agent/审计**：skills 生态通用，需先装 lark-cli 并完成飞书授权；**三方全 Pass**（同仓 lark-base / lark-im 为 Snyk Warn，未选）
- **与你栈/动作**：你已有 lark-doc（12-17 推过）；中文场景里飞书表格是公众号/小红书数据、短剧排期这类活的落点，它的「公式闭环 + 回读断言」纪律可直接借到 daily-assets 索引维护上。**有飞书表格活再装**，装时连 lark-shared 一起：`npx skills add https://github.com/larksuite/cli --skill lark-sheets`

## 4. lark-whiteboard — 飞书画板导出/写入，Mermaid/PlantUML/SVG 三格式
- **链接/来源**：https://www.skills.sh/larksuite/cli/lark-whiteboard ，owner larksuite（同上仓，v1.0.0）
- **关键数字**：安装 515,149（整仓打包口径），近 7 日 7,244、周增速 +38.2%
- **机制**：依赖 `lark-cli` + `@larksuite/whiteboard-cli`（npx 拉取）。先分只读/写入再命中即停：只读导出预览图 / SVG / Mermaid-PlantUML 源码 / 原始节点结构；写入支持用户给的 Mermaid/PlantUML/SVG 代码直接 +update（overwrite 会整板重建、须先确认），从零建复杂图与改已有画板各有 workflow。默认 `--as user` 身份
- **适用 agent/审计**：skills 生态通用，需飞书授权；**三方全 Pass**
- **与你栈/动作**：你练 ASCII 图/流程图讲原理（OOXML、FreeDeepseekAPI 都要过），画板是把这类图沉淀成可编辑资产的落点；导出源码一条还能反向把别人画板抽成 Mermaid 进仓库。**收藏**，下次要把架构图发给人看时再装，不急

## 5. gsap-scrolltrigger — 滚动驱动动画的官方判据（pin/scrub/trigger）
- **链接/来源**：https://www.skills.sh/greensock/gsap-skills/gsap-scrolltrigger ，owner greensock（GSAP 官方仓，20,184★，MIT）
- **关键数字**：安装 115,753，近 7 日 6,449、周增速 +6.4%（同仓 gsap-core 12-17 已推，今日不重推）
- **机制**：触发：滚动动画、视差、pinned section，或没指定库时主动推荐 GSAP。内容是参数级判据：start/end 的「trigger 位置 viewport 位置」格式与 clamp() 写法、scrub=true 与数字（秒级追赶）的区别、toggleActions 四段（onEnter/onLeave/onEnterBack/onLeaveBack）、pin 时不要动画被 pin 元素本身要动画子元素、布局变化后 ScrollTrigger.refresh()；与 gsap-core/timeline/react/plugins 的分工写明
- **适用 agent/审计**：skills 生态通用；**三方全 Pass**
- **与你栈/动作**：正对你 16:03 前端 UI/UX 描述学习——今天练的若是滚动叙事类效果，这条给的是可复制的参数语言（start/scrub/pinSpacing），描述完就能让 agent 照着实现；AgentScape 官网/概念页做滚动叙事也用得上。**建议装到前端活的主力 agent**：`npx skills add https://github.com/greensock/gsap-skills --skill gsap-scrolltrigger`

## 6. xlsx — 表格交付的公式重算门禁（openpyxl 无缓存值陷阱）
- **链接/来源**：https://www.skills.sh/anthropics/skills/xlsx ，owner anthropics（官方仓，209,930★；source-available、非开源，LICENSE.txt 为准）
- **关键数字**：安装 221,818，近 7 日 4,845、周增速 +4.8%
- **机制**：触发面写得很严：交付物必须是表格文件才触发，Word/HTML 报告/独立脚本不触发。分工：建/改带公式格式用 openpyxl、批量进出用 pandas、速览用 markitdown（无坐标、不能据此规划编辑）。硬门禁三条：零公式错误（recalc.py 报 errors_found 不许交付）、用公式不用硬编码结果、改已有文件先找其输入格约定只写那里。最值钱的一段是陷阱说明：openpyxl 写的公式**没有缓存值**，不重算则 pandas/previewer 读到全是 None；recalc.py 用 LibreOffice 在副本上算、只把值写回；且「重算绿只证明公式能算、不证明算得对」，要先写 2–3 条公式验拉对了数再铺网格；LibreOffice 算不了的函数（_xlfn.XLOOKUP 等）单列 not_computed 不许当错误清掉
- **适用 agent/审计**：skills 生态通用，依赖 openpyxl/pandas/markitdown + LibreOffice（重算）；**三方全 Pass**（同仓 docx / pptx 今日 Snyk Fail，见淘汰说明）
- **与你栈/动作**：接你的 OOXML 学习线（公式 f 与缓存 v 分开存那一课的实战版）和 doc-collect 收集填表线；12-19 聊过的 Anthropic 文档三件套里，今天只有 xlsx 审计全过。**建议装到 CodeBuddy**（CNB 上先确认 LibreOffice 在不在，缺了重算门禁跑不起来）：`npx skills add https://github.com/anthropics/skills --skill xlsx`

## MCP 相邻生态（单独一格）

### M1. 3d_model_checker_mcp（tmac1973）— 给 three.js 模型出六视图 + 动画体检报告
- **链接**：https://glama.ai/mcp/servers/tmac1973/3d_model_checker_mcp ；GitHub 0★、MIT、12-19 仍在推（小仓，先验后用）
- **机制**：只有一个工具 `check_3d`：喂 Three.js build module，它构建、导出 GLB、回一份报告 + 六视图渲染图（前/右/后/左/上/四分之三，带地面网格）；喂现成 .glb（Blender 导出的也行）只出报告不动文件；不发 GLB 的 three.js 游戏可 `glb: false` 查活场景。报告覆盖尺寸、部件、三角面数、材质、glTF 校验（人话版），以及**每个动画 clip 的体检：脚打滑、肢体穿地、循环不闭合**。不生成模型、不联网；Node ≥22 + Chromium，SwiftShader 软件渲染、无 GPU 也能跑；包还没上 npm，需从 checkout 构建
- **与你栈/动作**：AgentScape 主角 KayKit Knight 的遗留项（Interact/PickUp 接线、杯子进手、皮肤变体）全是动画体检问题，六视图 + 脚滑/穿地检测正是 Bench 之外的模型级证据；与昨日 paprika3d（读活场景）互补，一个查场景一个查模型。**值得在 PC2 上构建试跑**，先拿 agent-knight.glb 跑一遍看报告质量再决定接不接

### M2. meshvet（riouou）— 3D 资产 lint + 自动修复，带 three.js 引擎预算
- **链接**：https://glama.ai/mcp/servers/riouou/meshvet ；GitHub 3★、MIT、12-10 更新
- **机制**：终端/CI/MCP 三入口 lint 并自动修复 3D 资产与 VFX flipbook，引擎档位含 Roblox / Godot / Three.js（three.js 档预算：25,000 三角面、2048px 贴图、GLB 导出）。MCP 暴露 validate_3d_asset / validate_3d_assets（多资产共用一次 Blender 启动）/ check_flipbook_sheet；3D 检查需本机 Blender 5.3+。安装：`claude mcp add meshvet -- uvx --from meshvet meshvet-mcp`
- **与你栈/动作**：AgentScape 资产进仓前的门禁候选（面数/贴图预算超了在 CI 就拦），与 M1 分工：meshvet 管预算合规、3d_model_checker 管视觉与动画。依赖 Blender 5.3+ 是门槛，**收藏**，等资产管线要上 CI 门禁时再试

## 查过但淘汰（说明）
- **surge.sh 仿冒系整批**（vercel-react-kit / ai-video-gen-kit / mcp-server-pro 等 10 余域名源，占满 skills.sh Trending/Hot 两榜各 600 条）：克隆热门 skill 名刷量，owner 不可核，整批排除；同名正版走 vercel-labs / obra 等原仓
- **docx / pptx**（anthropics，安装 242,444 / 282,316，增速 +5.8% / +3.8%）：Snyk Fail，按审计门槛淘汰——与你 Word 线最相关的一条恰恰没过审，要用先看 Snyk 报告细节或只借其解包改 XML 思路（12-19 已聊过机制）
- **subagent-driven-development / requesting-code-review**（obra，增速同为 +12.8% / +11.2%）：Snyk Fail，淘汰；同仓今日入选的两条已覆盖并行与验证
- **mcp-builder**（anthropics，+5.6%）：Snyk Warn，未全 pass，暂不推（真要写 MCP server 时再评估）
- **archify**（tt-a1i，安装 207,281、+12.5%，112,453★）：Gen Agent Trust Hub Warn，未全 pass，暂不推
- **lark-base / lark-im**（larksuite，+38% 级）：Snyk Warn，未全 pass；同仓 lark-sheets / lark-whiteboard 全 pass 已入选
- **microsoft/azure-skills 整仓**（周增速 +94.8%、单条周量 6.7 万）：整仓打包计数 + 与你栈无关（Azure），不选；microsoft-foundry 审计状态未变，继续淘汰
- **SkillHub rising 头部**（aigc-agt-*、招投标批量、dev-god 等）：刷量嫌疑整批淘汰；weixin-docs（腾讯官方）你暂无微信生态开发面，未选

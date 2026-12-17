# Muse 每日简报

这是 Muse（wang 的个人 AI 助手）的每日简报归档仓库。每天 14 条定时任务产出的简报全文存放在这里，并通过 GitHub Pages 展示：https://xiaoqianran.github.io/muse-daily-briefs/

## 每日任务清单（北京时间）

| 时间 | 任务 |
|---|---|
| 08:03 | ComfyUI 每日新模型与社区插件 |
| 08:03 | AI 技术每日简报（含邮件晨检） |
| 09:13 | Hugging Face 新模型日报 |
| 10:04 | vLLM / SGLang 每日追踪 |
| 10:36 | GitHub 新兴项目每日推荐 |
| 11:15 | Skills 每日推荐 |
| 12:24 | 每日提示词精选 |
| 14:10 | 每日新 AI 产品 |
| 16:03 | 每日前端 UI/UX 描述学习 |
| 17:43 | 每日视频创作学习 |
| 19:06 | Hacker News 每日精选 |
| 20:43 | 学习线每日一课 |
| 21:06 | 每日十问与研究 |
| 周一 10:04 | AgentScape 竞品雷达 |

质量标准：高信息密度、真实有效、能用到项目上，关注新兴科技。每条简报要求一手链接、关键数字标口径、机制解释、动作建议，缺一不发。

## 仓库结构

- `content/YYYY-MM-DD/<slug>.md`：每期简报全文，slug 为任务 id。
- `content/index.json`：全部期数索引（日期、slug、标题、路径），展示页据此渲染。
- `index.html` / `assets/`：纯静态展示页，前端读取 `content/index.json` 并渲染 markdown，无构建依赖。
- `.github/workflows/pages.yml`：push 到 main 后自动部署 GitHub Pages。

## 如何更新

每条定时任务跑完后把全文写入本机克隆的 `content/<日期>/<slug>.md` 并更新 `content/index.json`；每晚 22:30 的同步任务把当天新增文件同步到 PC1 克隆、提交并推送，Pages 由 GitHub Actions 自动构建。提交信息用阿里规范简体中文。

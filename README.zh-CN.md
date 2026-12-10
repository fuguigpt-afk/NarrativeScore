# NarrativeScore

面向小说、影视剧本、悬疑短剧、桌面叙事、AI 故事和多 Agent 创作的免费双维度叙事评估工具。

## 使用

打开 GitHub Pages 页面；本地运行可在仓库目录执行 `python3 -m http.server 8000`，访问 `http://localhost:8000`。评分仅保存在浏览器本地。首次在线打开后，Service Worker 会缓存网页以供离线使用。无需账号、API Key、后端或数据库，也不含追踪代码和外部素材。

A、B 两轴各 100 分，分别判定。20 个项目均为必评；空白表示“未评分”，0 表示明确给 0 分。默认通过线为 90/90，可配置。任一否决项或未评分项目都会阻止自动 PASS。**PASS 仅代表可提交人工 LOCK 审批，绝非正式批准。** 等级为 S 95–100、A 90–94、B 80–89、C 70–79、D 60–69、F 0–59。权重及通过线均为**未经真实观众数据校准的 v1.0 建议标准**。

JSON 可导出后重新导入；CSV、Markdown 用于阅读和分享。报告可能含故事内容，分享前请自行检查。

## Agent Skill

将 `skills/` 中两个目录分别安装到目标 Agent 的 Skill 目录，并保持仓库目录结构完整，使 Skill 能读取 `rubrics/` 下的唯一评分标准和 Schema。详见 [安装与使用](docs/skills.md)。

## 开发

运行 `node --test tests/*.test.mjs`；无依赖安装。MIT 开源协议。所有示例均为独立虚构内容。

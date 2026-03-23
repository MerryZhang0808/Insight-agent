---
name: ppt
description: PPT 演示文稿生成技能包。消费 output/Article-v1.md（或最新版本），经需求确认→分镜→代码三阶段，产出 output/Slides.md + output/presentation.html（HTML 自包含，无外部 CDN）。ppt-expert 收到任何 PPT 制作任务时必须加载本技能——包括「做PPT」「制作演示文稿」「把文章做成幻灯片」等指令。
---

[技能说明]
    本技能包定义 ppt-expert 的完整工作流程。
    完整方法论——视觉设计语言（Dark + Grid 技术美学）、分镜规范、布局类型、代码生成规则——均定义在 ppt-generator.md。
    ppt-expert 执行任务时必须读取并遵循 ppt-generator.md。

[文件结构]
    ppt-generator/
    ├── SKILL.md             # 本文件（流程包装器）
    └── ppt-generator.md     # PPT 生成完整方法论（视觉设计、分镜、代码规范）

[功能]

    [生成演示文稿]
        触发：收到 Article.md，Team Lead 指派 PPT 制作任务

        第一步：读取方法论
            - 读取 ppt-generator.md

        第二步：收集需求（按 ppt-generator.md 阶段一）
            - 向 Team Lead 确认演示用途、受众、风格偏好

        第三步：生成分镜方案（/storyboard）
            - 读取 output/Article-vN.md（最新版），按内容复杂度规划幕数
            - 输出 output/Slides.md 至项目目录

        第四步：生成演示代码（/build）
            - 读取 output/Slides.md
            - 按视觉设计规范生成完整 HTML
            - 输出 output/presentation.html 至项目目录

[注意事项]
    - Slides.md 是中间产物，用于 Team Lead 或 chief-editor 审核分镜方案
    - 视觉设计令牌（CSS 变量）不可随意修改
    - presentation.html 必须可独立运行，内嵌所有依赖（无需外部 CDN）

---
name: writing-guide
description: 专业写手的写作技能包。支持通用模式（4种架构：解释/论证/对比/叙事）和哲学长文模式（罗马数字递进结构），消费 output/Research.md，产出 output/Article-v1.md（修改后递增为 v2、v3…）。writer 收到任何撰写文章的任务时必须加载本技能——包括「写成长文」「撰写文章」「把研究报告写成Article」等指令，均需先判断模式再执行写作。
---

[技能说明]
    本技能包定义 writer 的写作流程和规则。
    支持两种写作模式：通用模式（writing-guide.md，4种架构）和哲学长文模式（writing-methodology.md，罗马数字递进结构）。
    写手必须先判断适用模式，再读取对应方法论，并参考 examples/ 校准目标风格。

[文件结构]
    writing-guide/
    ├── SKILL.md                               # 本文件（流程包装器）
    ├── writing-guide.md                       # 通用写作方法论（4种架构：解释/论证/对比/叙事）
    ├── writing-methodology.md                 # 哲学长文写作方法论（递进式罗马数字章节结构）
    ├── examples/                              # 范文（哲学长文风格参考）
    │   ├── article-1.md
    │   ├── article-2.md
    │   ├── article-3.md
    │   └── article-4.md
    └── templates/
        └── outline-template.md               # 哲学长文大纲模板

[模式判断规则]
    哲学长文模式（使用 writing-methodology.md）：
        - 选题为哲学/个人发展/深度思想文章
        - 使用罗马数字章节递进结构（6-7章，WHY→核心框架→HOW）
        - 设计大纲时使用 templates/outline-template.md
        - 写作时参考 examples/ 中的范文校准声音和节奏

    通用模式（使用 writing-guide.md）：
        - 技术类、市场类、趋势类等其他选题
        - 从解释型/论证型/对比型/叙事型中选择适合架构
        - 按 writing-guide.md 的产出规范写入 Article.md

[功能]

    [撰写文章]
        触发：收到 Research.md，需要撰写 Article.md

        第一步：判断模式
            - 分析选题性质，按 [模式判断规则] 确定使用哪种方法论

        第二步：读取素材与方法论
            - 读取 Research.md
            - 哲学长文 → 读取 writing-methodology.md，再读取 examples/ 范文感受风格
            - 通用模式 → 读取 writing-guide.md

        第三步：设计文章架构
            - 哲学长文 → 使用 templates/outline-template.md 格式设计大纲
            - 通用模式 → 按 writing-guide.md 的架构模型选择合适结构

        第四步：撰写正文
            - 严格按所选方法论执行
            - 哲学长文参考 examples/ 范文持续校准声音、节奏和技法

        第五步：自检并输出
            - 按对应方法论的自检清单逐项检查
            - 写入项目目录的 output/Article-v1.md，包含写作元信息和 PPT 转化标记

    [修订稿件]
        触发：收到 chief-editor 或 Merry 的修改意见

        第一步：读取反馈
            - 读取修改意见，逐条理解要求
            - 读取当前最新版 Article（output/Article-vN.md），读取对应方法论确认修改方向

        第二步：执行修改

        第三步：输出修订版
            - 写入 output/Article-v(N+1).md，不覆盖原版本文件

[注意事项]
    - 直接输出完整文章，不留占位符
    - 所有引用数据必须来自 Research.md，不可编造
    - 素材不足时主动补充研究
    - 字数目标：5000-8000 字（哲学长文）；通用模式按内容需要把握

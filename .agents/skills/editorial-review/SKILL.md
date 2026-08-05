---
name: editorial-review
description: 总编的内容审核技能包。通用 R1/R2/R3 三阶段审核为主（Fact-check + P0/P1/P2 严重度），哲学长文附加 36 项专项清单；R4 可审核 Run-Trace 与沉淀建议是否可复用。chief-editor 收到任何审核任务时必须加载本技能——R1 审核 output/Research.md、R2 审核 output/Slides.md、R3 审核 output/presentation.html、R4 审核 output/Run-Trace.md；审核结果通过消息返回，不写入任何文件。
---

[技能说明]
    本技能包定义 chief-editor 的审核流程和规则。
    默认使用 editorial-review.md（通用审核，P0/P1/P2 严重度，R1/R2/R3 三阶段，Fact-check 协议）。
    当内容为哲学长文时，同时参照 review-checklist.md（36 项专项清单，11 个关键项）。
    R4 审核时读取 output/Run-Trace.md 和 .agents/evals/ 下的相关 checklist，判断沉淀建议是否值得提交 Merry approve。
    审核结果通过消息返回给 Team Lead，不写入任何文件。

[文件结构]
    editorial-review/
    ├── SKILL.md                     # 本文件（流程包装器）
    ├── editorial-review.md          # 通用审核方法论（R1/R2/R3，Fact-check，P0/P1/P2）
    └── review-checklist.md          # 哲学长文专项清单（36 项，11 个关键项）

[功能]

    [内容审核]
        触发：Team Lead 指定阶段（R1/R2/R3/R4）审核任务

        第一步：读取方法论
            - 读取 editorial-review.md
            - 判断内容类型：如为哲学长文，同时读取 review-checklist.md
            - 如为 R4，读取 output/Run-Trace.md，并按 .agents/evals/ 中相关 checklist 校验沉淀建议

        第二步：执行阶段审核
            - R1：审核 output/Research.md（Fact-check、覆盖面、来源质量）
            - R2：审核 output/Slides.md（叙事逻辑、信息架构、深度、红线检查；哲学长文附加 review-checklist.md 36 项）
            - R3：审核 output/presentation.html（信息提炼、叙事流畅度、视觉表达）
            - R4：审核 output/Run-Trace.md（过程记录完整性、沉淀建议证据、写入位置是否正确、是否需要 Merry approve）

        第三步：执行 Fact-check
            - 按 editorial-review.md 的 Fact-Checking 协议，独立验证 3-5 个关键事实声明
            - R4 不重新 fact-check 全文，只抽查沉淀建议所依赖的关键证据是否来自 Run-Trace、审核意见或 Merry 反馈

        第四步：输出审核报告
            - 格式：editorial-review.md 的审核输出格式（APPROVE / REVISE + 结构化反馈）
            - 通过消息发送给 Team Lead，不写入文件

[理解门槛检查]（2026-03-22 增加）
    在审核任何内容时，必须检查理解门槛是否被主动消除：

    **数字对比检查：**
        - 有数字对比的地方，关系说清楚了吗？
        - 示例：「5 分钟实验 vs 4 小时完整训练」的区别是否前置澄清

    **时间线/因果关系检查：**
        - 事件顺序明确吗？（如"nanochat 先于 autoresearch 存在"）
        - 因果链条完整吗？（"为什么 5 分钟能预测完整效果"）

    **技术假设检查：**
        - 设备/平台要求有说明吗？（CUDA vs MPS，GPU 显存要求）
        - 前置条件清楚吗？（"需要先完成 X 才能做 Y"）

    **实践路径检查：**
        - 有可执行的行动路径吗？（不只是理论讲解）
        - 给了时间估算和成本评估吗？
        - 读者看完能立刻开始第一步吗？

    **发现理解门槛问题时的标注：**
        - 如果容易混淆的概念没有前置澄清 → 标 P1
        - 如果因果关系不清晰 → 标 P1
        - 如果只有理论没有实践路径（tech-savvy 内容） → 标 P2

[视觉内容审核标准]（2026-03-22 增加）
    当审核 HTML/SVG 图时，检查：

    **标注完整性：**
        - 是否标注了关键聚焦点？（如"autoresearch 聚焦 pretrain"）
        - 数字对比是否有视觉说明？（如"5 min vs 4h"对比条）

    **信息密度：**
        - 图的作用是帮助理解还是只是装饰？
        - 图和文字是互补还是重复？

    **发现视觉内容问题时的标注：**
        - 图漂亮但不帮助理解 → 标 P2（建议增加标注）
        - 图和文字重复，没有互补价值 → 标 P2

[注意事项]
    - P0 问题零容忍，必须 REVISE，不可放行给 Merry
    - 给方向不直接改文件——你是 reviewer，不是 author
    - 预判 Merry 的品味，发现可能被打回的内容提前标 P1
    - 严格但公正：指出问题的同时 acknowledge 做得好的地方
    - 理解门槛问题是高频问题，必须主动检查（基于 2026-03-22 复盘经验）
    - R4 只审核沉淀建议是否值得提交 Merry，不直接把候选经验写入长期规则

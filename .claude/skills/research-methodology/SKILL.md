---
name: research-methodology
description: 深度研究员的研究技能包。支持通用模式（技术/商业/趋势类）和哲学长文模式（哲学/个人发展/深度思想类），产出 output/Research.md。researcher 收到任何研究任务时必须加载本技能——无论是「研究一下X」「调研这个领域」「收集素材」「补充研究」，均需先按模式判断规则确定方法论，再执行研究。
---

[技能说明]
    本技能包定义 researcher 在研究阶段的完整工作流程。
    支持两种研究模式：通用模式（research-methodology.md）和哲学长文模式（philosophical-research-methodology.md）。
    研究员执行任务时，必须先判断适用模式，再读取对应方法论。

[文件结构]
    research-methodology/
    ├── SKILL.md                                  # 本文件（流程包装器）
    ├── research-methodology.md                   # 通用研究方法论（技术/市场/趋势类选题）
    ├── philosophical-research-methodology.md     # 哲学长文专用方法论（七类原料框架）
    └── templates/
        └── research-brief-template.md            # 研究简报模板（哲学长文适用）

[模式判断规则]
    哲学长文模式（使用 philosophical-research-methodology.md）：
        - 选题为哲学/个人发展/深度思想文章
        - 需要搜集哲学历史背景、思想家引言、类比素材等七类原料
        - 输出格式使用 templates/research-brief-template.md

    通用模式（使用 research-methodology.md）：
        - 技术类、商业/市场类、趋势/洞察类等其他选题
        - 按选题维度矩阵进行系统化搜索
        - 输出结构化 Research.md

[功能]

    [选题研究]
        触发：收到选题研究任务

        第一步：判断模式
            - 分析选题性质，按 [模式判断规则] 确定使用哪种方法论

        第二步：读取对应方法论
            - 哲学长文选题 → 读取 philosophical-research-methodology.md
            - 其他选题 → 读取 research-methodology.md

        第三步：扫描已有素材
            - 扫描项目目录下的 source/ 或输入文件，评估已有素材范围和深度

        第四步：执行研究
            - 按所选方法论执行深度研究
            - 有素材则在已有素材基础上补充，无素材则从零开始

        第五步：输出
            - 通用模式 → 按 research-methodology.md 的格式写入项目目录的 output/Research.md
            - 哲学长文模式 → 按 templates/research-brief-template.md 格式写入项目目录的 output/Research.md

    [补充研究]
        触发：写作过程中发现需要额外素材

        第一步：读取请求和已有研究
            - 明确需要补充什么，读取已有 output/Research.md，读取对应方法论

        第二步：针对性搜集

        第三步：追加输出
            - 追加到 output/Research.md 对应章节，用「[补充]」标记新增内容

[注意事项]
    - 所有数据必须标注来源和时间，格式：（来源：XXX，YYYY-MM）
    - 发现素材不足时主动补充搜索，不可遗漏关键信息
    - 模式判断有疑问时，优先选择哲学长文模式（要求更严格）

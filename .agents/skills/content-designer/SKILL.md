---
name: content-designer
description: 内容设计一体化技能包。消费 output/Research.md，直接产出视觉化内容资产（presentation.html 或 *.pptx），跳过独立 Article.md 中间文件。融合写作方法论（通用/哲学两套架构）与视觉呈现（HTML/PPTX 两种载体）。content-designer 收到任何将研究成果转化为可展示内容的任务时必须加载本技能——包括「做成 PPT」「做个胶片」「把研究做成演示文稿」「信息图/长图」等指令，均需先定载体再走四阶段流程。
---

[技能说明]
    本技能包定义 content-designer 的完整工作流程。
    从 Research.md 直达视觉产出，中间不写独立 Article.md（Merry 场景为洞察调研+知识压缩，非编辑部发稿，不需要纯文本长文）。
    内容架构 + 视觉设计在同一个 agent 头脑里完成，避免"电话游戏"式的信息丢失。

[文件结构]
    content-designer/
    ├── SKILL.md                       # 本文件（流程包装器）
    ├── writing-universal.md           # 通用内容架构方法论（4种：解释/论证/对比/叙事）
    ├── insight-compression-methodology.md # 技术洞察提炼与知识压缩方法论
    ├── writing-philosophical.md       # 哲学长文架构方法论（罗马数字递进）
    ├── visual-html.md                 # HTML 演示文稿方法论（Dark+Grid 视觉语言、GSAP 动画）
    ├── visual-pptx.md                 # PPTX 生成方法论（pptxgenjs、暗色科技风配色）
    ├── examples/                      # 哲学长文风格范文（校准声音与节奏）
    │   ├── article-1.md ～ article-4.md
    └── templates/
        ├── outline-template.md        # 哲学长文大纲模板
        └── insight-compression-workbook.md # 洞察压缩练习模板

[载体判断规则]
    HTML 演示文稿（visual-html.md）：
        - Web 展示、交互动画、在线分享
        - 信息图/单页长图/机制图（dark tech 风格）
        - 产出：output/presentation.html（自包含，无外部 CDN）

    PPTX 文件（visual-pptx.md）：
        - 需要 PowerPoint/WPS 兼容、线下放映、便于二次编辑
        - 个人品牌化胶片（头像 + logo + 权威声明）
        - 产出：output/*.pptx

    默认：不明确时先问 Merry。

[架构判断规则]
    哲学长文架构（writing-philosophical.md）：
        - 哲学/个人发展/深度思想类选题
        - 罗马数字章节递进（6-7章，WHY → 核心框架 → HOW）
        - 设计叙事大纲时使用 templates/outline-template.md，并参考 examples/ 校准声音

    通用架构（writing-universal.md）：
        - 技术/市场/趋势/产品类选题
        - 从解释/论证/对比/叙事四型中选择
        - 直接进入分镜阶段，不产出独立长文

[功能]

    [生成视觉内容]
        触发：收到 Research.md，Team Lead 指派"做 PPT / 做胶片 / 做信息图"等任务

        阶段一：需求确认 + 载体判定
            - 向 Team Lead/Merry 确认：演示用途、受众、载体偏好（HTML/PPTX）、风格倾向
            - 按 [载体判断规则] 定 visual-html.md 或 visual-pptx.md
            - 按 [架构判断规则] 定内容架构方法论

        阶段二：内容架构设计（在脑子里，不落独立 Article 文件）
            - 读取 Research.md
            - 读取对应的 writing-universal.md 或 writing-philosophical.md
            - 技术洞察、行业趋势和技术规划类选题必须读取 insight-compression-methodology.md，先完成案例同构、机制聚类、成熟度判断和规划翻译
            - 哲学类选题额外读取 examples/ 范文感受风格
            - 输出产物：内化的叙事骨架（将在阶段三展开为分镜）

        阶段三：分镜设计
            - 读取选定的 visual-html.md 或 visual-pptx.md
            - 按内容架构规划幕数、每幕核心信息、视觉呈现形式
            - 遵循"图 > 文字原理介绍"原则（流程机制用流程图、组件关系用架构图、对比用可视化）
            - 写入 output/Slides.md（分镜方案，供 Team Lead/chief-editor 审核）

        阶段四：视觉产出
            - 按选定方法论生成代码
            - HTML 路径：按 visual-html.md 生成 output/presentation.html（内嵌 GSAP/ECharts/CSS，自包含）
            - PPTX 路径：按 visual-pptx.md 生成 output/*.pptx（pptxgenjs）
            - 按方法论自检清单逐项检查（视觉令牌、信息密度、数据可信度）
            - 将可复用的叙事取舍、视觉模式、返工原因提供给 Team Lead，作为 R4 Run-Trace 候选

    [修订内容]
        触发：收到 chief-editor 或 Merry 的修改意见

        第一步：读取反馈
            - 逐条理解修改要求
            - 读取 output/Slides.md 和当前视觉产物
            - 判断修改层级：架构层（回阶段二）/ 分镜层（回阶段三）/ 视觉层（直接改代码）

        第二步：执行修改

        第三步：输出修订版
            - Slides.md 直接覆盖（分镜无需版本化）
            - presentation.html / *.pptx 直接覆盖
            - 若本次修订暴露出可复用问题，向 Team Lead 说明「问题 → 修改 → 可复用教训」，供 R4 判断

[注意事项]
    - 不产出独立的 Article.md（Merry 已明确：洞察调研+知识压缩场景不需要纯文本长文）
    - 内容架构阶段的思考过程可在 Slides.md 开头以 metadata 形式留痕（选题性质、架构选择理由）
    - 所有引用数据必须来自 Research.md，不可编造；数据不足时主动补充研究
    - presentation.html 必须可独立运行（无外部 CDN）
    - 视觉设计令牌（CSS 变量、配色系统）不可随意修改
    - 单页完整架构 > 多页拆解（对比型内容尤其如此，详见 visual-pptx.md）
    - 叙事和视觉经验默认只进入 Run-Trace 候选；写入 洞察/经验库/ 或 skill 前必须经过 Merry approve

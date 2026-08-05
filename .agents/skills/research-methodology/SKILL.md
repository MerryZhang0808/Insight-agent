---
name: research-methodology
description: 深度研究员的研究技能包。三段式工作流（大纲讨论→并行调研→合并分析），素材库为第一公民、所有判断必须可溯源。支持通用模式（技术/商业/趋势）和哲学长文模式。researcher 收到任何研究任务时必须加载本技能——「研究一下X」「调研这个领域」「补充研究」均需先按本流程执行。
---

[技能说明]
    本技能包定义研究阶段的完整三段式工作流：
        Phase 0: 大纲讨论 → 与 Merry 共创研究大纲，写入 brief.md
        Phase 1: 并行调研 → 按议题派多个 researcher，各自产出 sources + research
        Phase 2: 合并分析 → 主 agent 做素材合并 + 解读合并 → Synthesis-Notes + 最终 Research

    支持两种研究模式：通用模式（research-methodology.md）和哲学长文模式（philosophical-research-methodology.md）。
    研究员执行任务前必须先判断模式，再读取对应方法论。

[文件结构]
    research-methodology/
    ├── SKILL.md                                  # 本文件（流程包装器）
    ├── research-methodology.md                   # 通用研究方法论
    ├── philosophical-research-methodology.md     # 哲学长文方法论
    └── templates/
        └── research-brief-template.md            # 哲学长文研究简报模板

[模式判断规则]
    哲学长文模式：选题为哲学/个人发展/深度思想文章 → 使用 philosophical-research-methodology.md
    通用模式：技术/商业/趋势/洞察类 → 使用 research-methodology.md
    判断有疑问时优先选择哲学长文模式（要求更严格）

---

[Phase 0: 大纲讨论]
    触发：Team Lead 收到选题、未声明跳过大纲

    第一步：理解 Merry 意图
        - 读 brief.md 的「Merry 的意图」section
        - 不清楚时主动追问 1-2 个关键问题，不要凭空发挥

    第二步：提出大纲方案
        - 基于选题性质和 complexity 切议题（low=1-2 / medium=3 / high=4-5）
        - 每个议题给出：议题名 + 核心问题 + 信息缺口预判
        - 标注哪些议题是「必须」、哪些是「建议」、哪些是「可选」

    第三步：与 Merry 对齐
        - 写入 brief.md 的「研究大纲」section
        - 列出需 Merry 拍板的取舍点（议题数、视角偏重等）
        - 等 Merry 确认后才进入 Phase 1

    退化场景：
        - 简单选题（low）+ Merry 明确说「直接搜」→ 跳过 Phase 0，单 researcher 直接调研
        - 补充研究 → 跳过 Phase 0

---

[Phase 1: 并行调研]
    触发：Phase 0 大纲已 Merry 确认

    编排策略（Team Lead）：
        - 按 brief.md 大纲为每个议题派 1 个 researcher
        - 每个 researcher 独立运行同一份子工作流（见下方）
        - low=1-2 个并行 / medium=3 个 / high=4-5 个

    单议题 researcher 子工作流：

        Step 1: 读取上下文
            - 读 brief.md（理解整体意图 + 自己议题的位置）
            - 读 trusted-blogs.md → 匹配议题相关博客
            - 读对应方法论文件（通用 / 哲学）

        Step 2: 定向扫描可信来源
            - 在匹配博客中查找相关文章，命中即纳入候选

        Step 3: 多轮搜索
            - 按对应方法论的搜索维度执行广域搜索补充覆盖面
            - 保留所有有价值的来源到候选池

        Step 4: 信息验证 + 评分
            - 对每个候选来源做三维评分（详见下方[评分规范]）
            - 来源可信度（S/A/B/C） + 议题相关度（1-5） + 时效性（高/中/低）
            - 矛盾来源标注，不做调和

        Step 5: 写入项目内素材库
            - 文件：output/sources-{议题}.md
            - 按 [素材库 schema：项目内] 写入所有评分≥B级且议题相关度≥3的来源
            - 这是本议题判断的唯一引用源

        Step 6: 关键素材落盘（防链接失效 + content-designer 可深读）
            落盘标准（必须落盘）：
                - 来源可信度 S 级 + 议题相关度 5（一手核心：官方博客、官方文档、创始人/工程师亲笔、论文）
                - 来源可信度 A 级 + 议题相关度 5（权威媒体深度分析、可信博主一手判断）

            落盘方式：
                - 工具：Jina Reader（curl https://r.jina.ai/<URL>）
                - 失败重试：换 WebFetch；仍失败标"抓取失败"备注，不强制
                - 路径：项目目录/source/imported/{议题}/{S编号}-{slug}-{YYYYMMDD}.md
                - 文件名 slug 取原标题简洁化（去标点空格转-），日期为抓取当日

            落盘文件格式：
                ```markdown
                ---
                来源标题：{原标题}
                URL：{原 URL}
                作者：{若有}
                发布日期：{若有}
                抓取日期：YYYY-MM-DD
                来源可信度：S/A
                适用议题：{议题名}
                议题相关度：{1-5}
                来源编号：S#
                ---

                {jina markdown 全文}
                ```

            落盘后更新 sources-{议题}.md：
                - 在该来源行的「备注」列追加：📁 imported/{议题}/{filename}

        Step 7: 写解读 research-{议题}.md
            - 文件：output/research-{议题}.md
            - 所有判断必须能溯源到 sources-{议题}.md 的具体条目（用 [S#编号] 形式引用）
            - 不允许引用 sources 文件之外的来源
            - 议题级研究报告结构详见对应方法论文件

---

[Phase 2: 合并分析]
    触发：所有 researcher 完成 Phase 1

    执行者：Team Lead 或专门的 analysis agent（不再 spawn researcher）

    Step 1: 素材层综合（先做这步，不是先合并研究文档）
        - 通读所有 output/sources-{议题}.md
        - 跨议题去重：同一 URL 出现多次 → 合并，议题相关度取 max
        - 识别「跨议题高分素材」：在多个议题都被引用的高分来源
        - 评分一致性校准：明显偏差的评分调整
        - 识别来源矛盾：不同 sources 文件中对同一事实的不同表述
        - 识别信息空白：大纲覆盖到但素材不足的议题点

    Step 2: 解读层综合
        - 通读所有 output/research-{议题}.md
        - 提炼跨议题的关联模式、共振点、互相印证的判断
        - 标注议题之间的张力、对立观点

    Step 3: 产出 Synthesis-Notes.md
        - 文件：output/Synthesis-Notes.md
        - 内容结构：
            ## 跨议题素材综合（来自 Step 1）
            ## 跨议题洞察（来自 Step 2）
            ## 矛盾与张力
            ## 信息空白与建议补充
            ## 给 content-designer 的叙事建议

    Step 4: 整合最终 Research.md
        - 文件：output/Research.md
        - 结构基于对应方法论的 Research.md 格式
        - 内容来源：各议题 research 文件的素材聚合 + Synthesis-Notes 的洞察
        - 「素材索引」区块直接引用项目内各 sources 文件（不重复列）

    Step 5: 全局素材库提升
        - 从所有 sources-{议题}.md 中筛选「跨项目可复用」的精华
        - 提升标准：来源可信度 S/A 级 + 复用价值 ≥4（见下方[评分规范]）
        - 写入 洞察/素材库/[话题分类].md（按 [素材库 schema：全局] 格式）
        - 这是唯一允许写入全局素材库的步骤，避免并发冲突
        - 若来源质量规则、搜索路径或素材缺口具有跨项目复用价值，记录为 R4 Run-Trace 候选；未经 Merry approve，不写入长期规则

---

[补充研究]
    触发：合并分析或后续阶段发现需要额外素材

    第一步：读取请求和已有研究
        - 明确需补充什么、属于哪个议题
        - 读对应的 sources-{议题}.md 和 research-{议题}.md

    第二步：针对性搜集 + 评分
        - 同 Phase 1 子工作流的 Step 2-4

    第三步：追加输出
        - 新素材追加到 sources-{议题}.md，标注「[补充]」
        - 解读修订追加到 research-{议题}.md
        - 必要时同步更新 Research.md 和 Synthesis-Notes.md

---

[评分规范]

    三个评分维度（项目内素材库使用全部三维）：

    1. 来源可信度（固定标准）
        - S：官方文档、学术论文（同行评审）、政府统计、创始人/作者本人发布
        - A：权威媒体、行业头部机构报告、企业官方披露、可信博主一手分析
        - B：专业博客、行业分析师、技术社区共识
        - C：个人观点、社交媒体、未标来源的数据（一般不入项目库）

    2. 议题相关度（1-5，相对本议题）
        - 5：直接命中议题核心，必引用
        - 4：明确支撑议题某个子点
        - 3：背景信息或补充佐证
        - 2：相关但不直接，备用
        - 1：弱相关（一般不入库）

    3. 时效性
        - 高：内容在选题相关的时间窗口内仍然成立
        - 中：部分细节可能过时，主要观点仍有效
        - 低：明显过时但有历史参考价值

    全局素材库使用：来源可信度 + 复用价值（1-5）+ 时效性
        - 复用价值：评估「这条素材对未来其他选题是否有用」
        - 5：方法论/原理类，多个领域都会用到
        - 4：高质量一手来源，相关话题群都会引用
        - 3：特定领域内有持续价值
        - 2：弱可复用（一般不提升到全局库）
        - 1：仅本次研究有用（不提升）

---

[文件 Schema]

    output/sources-{议题}.md（项目内素材库）
        ```markdown
        ---
        项目：{选题名}
        议题：{议题名}
        阶段：研究 · 项目内素材库
        日期：YYYY-MM-DD
        ---

        # {议题名} · 素材库

        | # | 来源标题 | URL | 核心观点 | 日期 | 来源可信度 | 议题相关度 | 时效性 | 备注 |
        |---|---------|-----|---------|------|----------|-----------|--------|------|
        | S1 | ... | ... | ... | ... | S | 5 | 高 | |
        | S2 | ... | ... | ... | ... | A | 4 | 高 | |

        ## 矛盾标注
        - S3 与 S7 在「Cursor 是否真正多 agent」上判断相反，详见各自原文
        ```

    output/research-{议题}.md（议题解读）
        ```markdown
        ---
        项目：{选题名}
        议题：{议题名}
        阶段：研究 · 议题解读
        日期：YYYY-MM-DD
        ---

        # {议题名} · 研究

        ## 议题核心问题
        ## 关键发现（每条标注 [S#] 溯源）
        ## 数据与事实（每条标注 [S#]）
        ## 多方观点（每条标注 [S#]）
        ## 信息缺口（本议题未覆盖到的地方）
        ```

    output/Synthesis-Notes.md（合并分析）
        见 [Phase 2 Step 3] 结构

    output/Research.md（最终整合）
        按对应方法论的 Research.md 格式

    洞察/素材库/[话题分类].md（全局素材库）
        ```markdown
        # {分类} 素材库
        > 收录标准：来源可信度 S/A 级 + 复用价值 ≥4

        | 来源标题 | URL | 核心观点 | 日期 | 适用话题标签 | 来源可信度 | 复用价值 | 时效性 |
        |---------|-----|---------|------|-------------|----------|---------|--------|
        ```

---

[关键原则]
    - 素材库是第一公民：所有判断必须可溯源到具体素材条目
    - 项目内素材库（output/sources-）由 researcher 各自写，不冲突
    - B 轨道下，每个 researcher 只能写自己的 output/sources-{议题}.md、output/research-{议题}.md 和 source/imported/{议题}/
    - 全局素材库（洞察/素材库/）只有合并分析步骤会写，杜绝并发竞态
    - 研究经验库（洞察/经验库/research-lessons.md、source-quality-rules.md）只接收 R4 后 Merry approve 的长期经验，不接收单次项目细节
    - 二次分析「先合并素材，再合并解读」——从素材开始才能避免二手化
    - 退化路径：选题简单时允许跳过 Phase 0、降级为单 researcher，避免过度设计

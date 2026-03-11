# Vibe Coding 的一年：从 Meme 到工程范式

## 内容复杂度评估

- 总内容量：8个核心概念（vibe coding 演化、Peter 故事、OpenClaw 架构、Pi SDK 哲学、验证范式、安全悖论、三条路径、身份重生）
- 信息层次：3层（宏观趋势 -> 技术深挖 -> 哲学反思）
- 数据复杂度：高（增长数据、安全数据、生产力数据、时间线）
- 逻辑结构：递进式（现象 -> 技术 -> 方法论 -> 风险 -> 分化 -> 反思）

## 幕数规划：12 幕

---

### S1 · 封面：从 Meme 到工程范式
- 这幕目标：建立主题张力，制造认知冲突——一个概念 12 个月从诞生到"过时"
- 布局类型：封面（全屏标题 + 副标题 + 时间线提示）
- 主标题：Vibe Coding 的一年
- 副标题：从 Meme 到工程范式，从狂欢到清醒
- 视觉元素：极简深色背景 + 科技绿强调
- 动效：标题 Word Dissolve 入场

---

### S2 · 12 个月，一个概念的生死
- 这幕目标：用两句对立引言建立叙事张力
- 布局类型：Grid-2
- 左卡片标题：2025.02 诞生
- 左卡片引言："There's a new kind of coding I call 'vibe coding'..." — Andrej Karpathy
- 左卡片要点：Collins 年度词汇 / Merriam-Webster 月内收录 / 从 Twitter meme 到文化现象
- 右卡片标题：2026.02 "过时"
- 右卡片引言："Vibe coding is a slur." — Peter Steinberger
- 右卡片要点：Karpathy 自己宣布过时 / 提出 agentic engineering / 概念完成完整生命周期
- 标签：#VibeCoding #AgenticEngineering #范式转移
- 动效：左右卡片依次 Push 入场

---

### S3 · Peter Steinberger：Burnout to Builder
- 这幕目标：展示 OpenClaw 背后的人物弧线——从 burnout 到重燃创造热情
- 布局类型：Flow（Timeline 时间轴布局）
- 节点1：2011 — PSPDFKit 诞生（"闲着没事"做的 PDF SDK）
- 节点2：2023 — 约 1 亿欧元出售（13 年自筹资金，零融资）
- 节点3：Burnout — "profound sense of emptiness"，单程票去马德里
- 节点4：2024 — AI 重燃创造热情（44 个 AI 项目）
- 节点5：2025.04 — "I was annoyed that it didn't exist, so I just prompted it into existence."
- 标签：#Builder #Bootstrapping #AIRenaissance
- 动效：Timeline 节点逐步展开

---

### S4 · OpenClaw 架构：不是 Chatbot Wrapper
- 这幕目标：展示 OpenClaw 的 5 大核心架构创新
- 布局类型：Grid-3（上方2卡片 + 下方3卡片，或 3列布局取关键3个）
- 卡片1标题：Hub-and-Spoke Gateway
- 卡片1要点：单一控制面连接所有消息平台 / WhatsApp、Telegram、Discord、Signal、iMessage 统一入口
- 卡片2标题：Lane Queue 串行执行
- 卡片2要点：默认串行处理防竞态条件 / 串行不是性能妥协，是安全边界
- 卡片3标题：Semantic Snapshot
- 卡片3要点：解析 accessibility tree 而非截图 / token 成本大幅降低，准确性更高
- 标签：#Architecture #AgentOS #DesignDecision
- 动效：卡片依次 Zoom 入场

---

### S5 · OpenClaw 架构（续）：Memory 与自修改
- 这幕目标：展示双系统 Memory 和自修改能力，引出安全隐患
- 布局类型：Grid-2
- 左卡片标题：双系统 Memory
- 左卡片要点：JSONL Transcript = 事实审计（发生了什么）/ Markdown Memory = 知识提炼（学到了什么）/ 对应 episodic memory vs semantic memory
- 右卡片标题：自修改能力
- 右卡片要点：Agent 可重写自己的源码 / 最危险也最强大的特性 / 强大与风险的根本悖论
- 标签：#Memory #SelfModification #Paradox
- 动效：卡片 Push 入场

---

### S6 · 增长奇迹：OpenClaw vs React
- 这幕目标：用数据冲击力展示 OpenClaw 的增长速度
- 布局类型：ChartFocus
- 图表类型：折线图（时间轴对比）
- 数据系列1：OpenClaw — 72h: 60K stars / 14d: 190K stars / 2月: 超越 React
- 数据系列2：React — 10+ 年达到同等数字
- 图表讲解：React 花了十多年达到的数字，OpenClaw 用了不到两个月。开发者社区已准备好接受"帮你活着"的 AI 基础设施。
- 标签：#Growth #GitHubStars #Adoption
- 动效：折线图绘制动画 + Counter 数字递增

---

### S7 · Pi SDK：4 个工具的极简哲学
- 这幕目标：展示 Pi SDK 极简设计的核心洞察——约束产生创造力
- 布局类型：Grid-2
- 左卡片标题：Pi SDK 的 4 个工具
- 左卡片要点：read / write / edit / bash — 就这四个 / system prompt < 1000 tokens / 247,000 stars 项目的核心引擎
- 左卡片引言："what you leave out matters more than what you put in." — Armin Ronacher
- 右卡片标题：vs MCP 协议膨胀
- 右卡片要点：MCP = 越来越多工具 + 复杂 schema + 长 system prompt / Pi 不支持 MCP（刻意选择）/ bash 就是万能接口，协议是抽象泄漏
- 标签：#Minimalism #PiSDK #ConstraintDriven
- 动效：左卡片 Dissolve + 右卡片 Push

---

### S8 · "我不读代码"——新验证范式
- 这幕目标：展示 Peter 的工作流方法论和验证范式转变
- 布局类型：DataFirst
- 数据指标1：6,600+ commits/月
- 数据指标2：600 commits/天（单日最高）
- 数据指标3：5-10 个并行 AI agent
- 数据指标4：$1,100/月 AI 工具花费
- 数据指标5：10-20x 生产力提升
- 关键结论："审核 prompt 比审核 code 更高效——prompt 是人类语言，10 秒判断方向；审核几百行代码需要几十分钟。"
- 标签：#Verification #PromptFirst #BlastRadius
- 动效：Counter 数字递增动画

---

### S9 · 验证方法论三支柱
- 这幕目标：展示 Peter 工作流的三大工程原则
- 布局类型：Grid-3
- 卡片1标题：Blast Radius Management
- 卡片1要点：任务拆到最小 / 每个 agent 只负责一小块 / 3 行代码出问题 git revert 就行
- 卡片2标题：Atomic Commits
- 卡片2要点：每个 agent 自动创建粒度化 commit / 版本历史干净可追溯 / 每个改动自成一体
- 卡片3标题：闭环验证
- 卡片3要点：Agent 自己编译、lint、测试、验证 / 人类只审核 diff 和业务逻辑 / "不读代码" ≠ "不管代码"
- 标签：#Methodology #AtomicCommits #ClosedLoop
- 动效：卡片依次 Stagger Fade

---

### S10 · 安全：Agent 时代的阿喀琉斯之踵
- 这幕目标：用安全数据泼冷水，展示 agentic AI 的根本悖论
- 布局类型：DataFirst
- 全屏引言："From a security perspective, OpenClaw is an absolute nightmare." — Cisco
- 数据指标1：7.7% 恶意率（ClawHub 10,700+ Skills 中 820+ 恶意）
- 数据指标2：45% AI 代码无法通过安全测试
- 数据指标3：2.74x AI 代码漏洞率 vs 人工代码
- 数据指标4：75% 更高的逻辑错误概率
- 关键结论：Agent 越强大越自主，被攻击后损害越大。安全基础设施建设远落后于 agent 能力膨胀。
- 标签：#Security #Vulnerability #Paradox
- 动效：Counter 递增 + 红色警告色强调

---

### S11 · 三条路径分化
- 这幕目标：清晰展示 AI 编程的三条演化路径及其区别
- 布局类型：Grid-3
- 卡片1标题：Vibe Coding
- 卡片1副标题：面向非程序员的快速原型
- 卡片1要点：自然语言描述需求 / 基于"能不能跑"评估 / 适合原型和个人项目
- 卡片1底注：核心技能：描述需求、判断可用性
- 卡片2标题：Vibe Engineering
- 卡片2副标题：Simon Willison 的中间地带
- 卡片2要点：AI 生成 + 人类审核 / 保持工程纪律 / 84% 开发者的实际状态
- 卡片2底注：核心技能：审核代码、设计测试、理解架构
- 卡片3标题：Agentic Engineering
- 卡片3副标题：Karpathy 2.0
- 卡片3要点：编排 agent 团队 / reason -> act -> observe 循环 / 99% 时间不直接写代码
- 卡片3底注：核心技能：编排策略、验证设计、blast radius 管理
- 标签：#ThreePaths #Evolution #MaturityCurve
- 动效：三卡片依次 Slide 入场

---

### S12 · 结语：Less Is More
- 这幕目标：留下核心洞察，引发思考
- 布局类型：封面式（全屏金句 + 三行总结）
- 主引言：生成代码不难，验证代码才难；使用 agent 不难，约束 agent 才难；让 AI 做更多事不难，确保它做的是对的事才难。
- 三行总结：
  - Pi SDK 选择 4 个工具而非 40 个
  - Peter 从一堆 MCP 工具精简到最小工具链
  - 从 more 到 less 的认知转变，比任何新模型的发布都更有意义
- 结尾留白："然后只做那些。"
- 动效：文字逐行 Typewriter 入场

---

## 分镜汇总

| 幕次 | 布局 | 核心信息 | 内容量控制 | 拆分状态 |
|------|------|----------|------------|----------|
| S1 | 封面 | 主题与张力建立 | 标题+副标题 | OK |
| S2 | Grid-2 | 概念的诞生与"死亡" | 2卡片各3要点 | OK |
| S3 | Flow-Timeline | Peter 的人生弧线 | 5节点 | OK |
| S4 | Grid-3 | OpenClaw 架构创新（上） | 3卡片各2要点 | OK |
| S5 | Grid-2 | OpenClaw 架构创新（下） | 2卡片各3要点 | OK |
| S6 | ChartFocus | 增长数据对比 | 1图表+讲解 | OK |
| S7 | Grid-2 | Pi SDK vs MCP | 2卡片各3要点 | OK |
| S8 | DataFirst | Peter 生产力数据 | 5指标+结论 | OK |
| S9 | Grid-3 | 验证方法论 | 3卡片各3要点 | OK |
| S10 | DataFirst | 安全数据警告 | 4指标+引言+结论 | OK |
| S11 | Grid-3 | 三条路径分化 | 3卡片各3要点+底注 | OK |
| S12 | 封面式 | 核心洞察与留白 | 引言+3行总结 | OK |

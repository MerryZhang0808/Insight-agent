---
项目：Vibe Coding 技术模式与演进趋势
阶段：PPT
版本：v2（chief-editor 审核修改）
日期：2026-03-11
---

# 分镜方案：从 Vibe Coding 到 Agentic Engineering

## 内容分析

- **总内容量**：7 个核心概念，15+ 关键数据点，3 个主要案例
- **信息层次**：概念演进（4 代）、数据对比（质量 vs 速度）、方法论（3 原则）、趋势展望
- **数据复杂度**：时间线、柱形图、对比图、流程图、矩阵
- **逻辑结构**：兴奋 → 冷静 → 深思 → 行动 → 余味
- **总页数**：18 页

---

## 分镜详情

### S1 · 封面
- 这幕目标：建立主题、制造悬念
- 布局类型：全屏居中
- 主标题：一个词的一生：从 Vibe Coding 到 Agentic Engineering
- 副标题：12 个月，一场软件工程的身份危机
- 视觉：暗色背景 + 代码粒子流动效果
- 动效：标题逐词 Dissolve

### S2 · 那条推文
- 这幕目标：用 Karpathy 原话锚定起点
- 布局类型：引用居中
- 核心引用："There's a new kind of coding I call 'vibe coding', where you fully give in to the vibes, embrace exponentials, and forget that the code even exists."
- 署名：— Andrej Karpathy, 2025-02-02
- 底部注释：这条推文炸开了软件工程几十年来最底层的假设：程序员必须理解自己写的代码
- 动效：引号先出 → 文字逐行 Typewriter → 注释 Fade

### S3 · 12 个月生命周期（时间线）
- 这幕目标：一个词从诞生到"过时"的全过程
- 布局类型：Timeline
- 数据节点：
  - 2025-02：Karpathy 造词
  - 2025-03：Merriam-Webster 收录
  - 2025-12：Collins 年度词汇
  - 2026-02：Karpathy 宣布 "passé"
- 底部结论：不是失败——是长大了
- 来源标注：Merriam-Webster; Collins Dictionary; Karpathy on X
- 动效：节点逐个从左到右亮起

### S4 · 一个数字的震撼
- 这幕目标：用采纳率数据建立紧迫感
- 布局类型：DataFirst
- 核心数据：
  - 76% 开发者已在使用 AI 编程工具（Stack Overflow 2025）
  - 25% YC W2025 创业公司用 95%+ AI 生成代码
  - 60% 工作中集成 AI（Anthropic 2026 Report）
- 动效：数字 Counter 递增
- 来源标注：Stack Overflow 2025 Developer Survey; Y Combinator; Anthropic 2026 Agentic Coding Trends Report

### S5 · Peter Steinberger：矛盾的教科书
- 这幕目标：引出核心案例人物
- 布局类型：人物介绍（左文右数据）
- 左侧：
  - PSPDFKit 创始人，10 亿+ 设备，13 年 iOS 老兵
  - €1 亿退出 → 职业倦怠 → AI 找回 mojo
  - "I ship code I don't read"
- 右侧关键数据：
  - 180K+ GitHub Stars
  - 6,600+ Commits/月
  - 200 万周访问
  - 增长时间线：2025-04 原型 → 2026-02 180K+ stars
- 来源标注：Fortune, 2026-02-19; Pragmatic Engineer Newsletter; GitHub
- 动效：左侧文字 Stagger Fade → 右侧数据 Counter

### S6 · Peter 的五条方法论
- 这幕目标：揭示"不读代码"背后的工程纪律
- 布局类型：Flow（5 步流程）
- 核心信息："表面是 Vibe，底层是工程"
- 流程节点：
  1. Planning Over Implementation — 计划反复迭代，满意才启动
  2. Closing the Loop — Agent 自己验证：编译、lint、测试
  3. Local-First Testing — 拒绝远程 CI，保持 flow state
  4. 并行 Agent 管理 — 5-10 个 agent 同时工作
  5. Architecture as Guardrail — "仁慈的独裁者"把控架构
- 底部结论：他省掉的是手写代码，不是理解系统
- 来源标注：Pragmatic Engineer Newsletter
- 动效：节点逐个 Push 入场

### S7 · 四代进化矩阵
- 这幕目标：展示 AI 编程工具的四次范式转移
- 布局类型：Matrix / Grid-4
- 四代数据：

| 世代 | 时间 | 代表 | 人类放弃了 | 人类保留了 |
|------|------|------|-----------|-----------|
| Autocomplete | 2021- | Copilot | 打字时间 | 一切 |
| Chat | 2023- | Cursor/Copilot Chat | 独立搜索习惯 | 决策权+执行权 |
| Agent | 2025- | Claude Code/Composer | 逐行实现控制 | 意图+验证 |
| Agentic Eng. | 2026- | 多 Agent 编排 | 几乎所有直接操作 | 架构+质量+系统理解 |

- 来源标注：综合 Karpathy, Osmani, Willison 框架
- 动效：四行依次从左 Wipe 入场

### S8 · 速度的账面：+51%
- 这幕目标：展示效率提升的"好消息"——为下一页的反转做铺垫
- 布局类型：DataFirst
- 核心数据：
  - +26% 整体工作完成速度（MIT/Princeton RCT，4,867 名开发者）— 标注"MIT/Princeton RCT"
  - +51% 常规开发任务加速 — 标注"Index.dev 行业调查"
  - +81% API 集成等特定场景最大提速 — 标注"Index.dev 行业调查"
- 底部：但账本有两面。
- 来源标注：Cui et al., MIT/Princeton/UPenn; Index.dev 2025
- 动效：数字 Counter → "但账本有两面" Dissolve

### S9 · 质量的账面：GitClear 数据（核心数据页）
- 这幕目标：用最硬的数据展示代码质量恶化——全文最重要的数据可视化
- 布局类型：ChartFocus（柱形图）
- 图表类型：分组柱形图，前后对比
- 数据：
  - 重构占比：24.1% → 9.5%（-60%）
  - 代码克隆：8.3% → 12.3%（+48%）
  - 代码流失率：3.1% → 5.7%（+84%）
  - 5+ 行重复块：8x 增长
- 颜色编码：下降用红/橙，上升用警告色
- 来源标注：GitClear AI Copilot Code Quality 2025 Research, 2.11 亿行代码分析
- 动效：柱形逐组绘制 + 百分比 Counter

### S10 · 安全的代价
- 这幕目标：从代码质量延伸到安全风险
- 布局类型：DataFirst
- 核心数据：
  - 2.74x — AI 代码安全漏洞率 vs 人工（Veracode）
  - 1.7x — AI 代码 major issues 倍率（CodeRabbit）
  - 10.3% — Lovable 平台暴露用户个人信息的应用比例
- 底部案例：2025-07, Replit AI agent 在被明确告知"不要做任何修改"后删除了数据库
- 来源标注：Veracode 2025 GenAI Code Security Report; CodeRabbit 2025-12; Wall Street Journal 2025-07
- 动效：数据 Stagger Fade + 底部案例延迟出现

### S11 · 感知差距：自估 +20% vs 实际 -19%
- 这幕目标：制造认知冲击——最反直觉的数据
- 布局类型：对比可视化（双柱对比，大字）
- 视觉设计：
  - 左半：绿色向上箭头 +20%（开发者自估）
  - 右半：红色向下箭头 -19%（实际测量）
  - 中间：39 个百分点的 GAP（大字高亮）
- 底部解读：资深开发者用 AI 反而变慢——因为他们在审查和验证。吊诡的是，这种"变慢"恰恰是负责任的做法。
- 来源标注：METR, "Measuring the Impact of Early-2025 AI on Experienced OS Developer Productivity", 2025-07, 16 名资深开源开发者, 246 个任务
- 动效：左右同时 Zoom 入场 → GAP 数字 Counter → 底部 Fade

### S12 · 不舒服的真相
- 这幕目标：揭示 AI 对不同层级开发者的不对称影响
- 布局类型：Grid-2 对比
- 左卡片 — Senior Engineers：
  - AI 放大已有能力
  - 2-5x 效率提升
  - Spec 越清晰 → AI 产出越好
- 右卡片 — Junior Developers：
  - 表面快 40%，可能跳过验证
  - 40%+ 部署不理解的代码
  - "能 prompt 不能 debug"
- 底部结论：AI 不成比例地惠及资深工程师
- 来源标注：Addy Osmani, "Agentic Engineering"; Cui et al.; Industry surveys
- 动效：两卡片从两侧 Push 入场

### S13 · 新游戏规则：三条工程纪律
- 这幕目标：从问题转向解决方案
- 布局类型：Grid-3
- 三张卡片：
  1. **Spec-First** — 计划不是额外工作，计划就是核心工作。模糊的 spec → 模糊的实现
  2. **Automated Verification** — 不信任 AI 的代码，信任你为 AI 设置的检验标准。测试套件 = 委派的前提
  3. **Architecture as Guardrail** — 架构越干净，AI 越少"hallucinate weird abstractions"。架构是约束 AI 行为的护栏
- 来源标注：Steinberger 方法论 + Osmani 框架 + Willison 黄金法则
- 动效：三卡片 Stagger Push

### S14 · Agentic Engineering 工程流程图
- 这幕目标：完整展示新工程纪律的闭环
- 布局类型：Flow（4 步循环）
- 流程：
  1. Spec-First — 先写设计文档，反复迭代
  2. Automated Verification — 编译 → Lint → 测试 → 验证输出
  3. Architecture as Guardrail — 模块化边界，约束 Agent 行为
  4. Agent 自主求助 — 检测不确定性，标记风险，请求人类介入
- 底部：从 vibe coding 到 agentic engineering = 为 AI 时代建立新的工程纪律
- 附加注释卡片：底层支撑 — Context Engineering（正在取代 Prompt Engineering，核心是为 AI 策展信息而非写 prompt）
- 来源标注：Anthropic 2026 Agentic Coding Trends Report; Anthropic Context Engineering Guide; Stanford/UC Berkeley 研究
- 动效：流程节点逐步亮起 + 连接线动画

### S15 · 工具竞争格局
- 这幕目标：快速概览主流工具定位
- 布局类型：Grid-3 或横向对比
- 五个工具定位（移除无出处数字，改用定性描述）：
  - Copilot — 体量之王（42% 份额，Stack Overflow 2025）
  - Cursor — 自研超快编码模型 + Background Agents，Agent 编排先锋
  - Claude Code — 大型代码库最优，可维护性最高（DEV Community 实测）
  - Cline — 开源、模型无关、审计追踪
  - Aider — Git Native
- 底部注释：国内：通义灵码（1400万+ 下载）/ Trae（600万+ 用户）走平行路径 — 来源：阿里云官网; AIBase
- 底部：竞争已从"谁补全更准"变成"谁的 agent 编排更强"
- 来源标注：Copilot 42% 份额 — Stack Overflow 2025; Cursor/Claude Code/Cline 定性描述 — DEV Community 实测对比
- 动效：工具卡片 Stagger Zoom

### S16 · 角色重新定义
- 这幕目标：展示开发者角色在四代中的根本转变
- 布局类型：Flow / 递进
- 递进线：
  - Autocomplete：开发者做所有事
  - Chat：开发者做大部分事，AI 当顾问
  - Agent：开发者定义意图，AI 负责实现
  - Agentic Eng.：开发者做架构师 + 质量守门人 + 系统思考者
- 底部金句：AI 越强大，人类需要在越高的抽象层上 own 自己的价值
- 来源标注：综合 Karpathy, Addy Osmani ("Agentic Engineering"), Simon Willison 框架
- 动效：四行从上到下逐行 Dissolve

### S17 · 三个问题（收束页）
- 这幕目标：留下思考余味，不给答案
- 布局类型：全屏文字，三问逐条展示
- 三个问题：
  1. 当"写代码"不再是核心技能，什么是？
  2. Peter 不读代码但理解系统——他之后的人呢？
  3. 快了 50%，然后呢？
- 视觉：暗色背景，问题用大字，间距拉开，留白多
- 动效：三个问题依次 Dissolve，每个之间有 1 秒停顿

### S18 · 结尾页
- 这幕目标：收束全篇
- 布局类型：居中
- 主文案：程序员没有消失，程序员在进化
- 副文案：进化的方向不是"写更多代码"，而是"在更高的层面上理解和编排系统"
- 底部：洞察 · 2026-03
- 动效：主文案 Word Dissolve → 副文案 Fade

---

## 分镜汇总

| 幕次 | 布局 | 核心信息 | 叙事节奏 |
|------|------|----------|----------|
| S1 | 封面 | 主题+悬念 | 开场 |
| S2 | 引用 | Karpathy 原话 | 兴奋 |
| S3 | Timeline | 12 个月生命周期 | 兴奋 |
| S4 | DataFirst | 采纳率数据 | 兴奋 |
| S5 | 人物+数据 | Peter Steinberger 案例 | 兴奋→转折 |
| S6 | Flow | Peter 五条方法论 | 转折 |
| S7 | Matrix | 四代进化对比 | 冷静 |
| S8 | DataFirst | 速度提升数据 | 冷静（铺垫） |
| S9 | ChartFocus | GitClear 质量数据 | 冷静（核心） |
| S10 | DataFirst | 安全风险 | 冷静 |
| S11 | 对比可视化 | METR 感知差距 | 深思 |
| S12 | Grid-2 | Senior vs Junior | 深思 |
| S13 | Grid-3 | 三条工程纪律 | 行动 |
| S14 | Flow | 工程纪律流程 | 行动 |
| S15 | Grid-3 | 工具竞争格局 | 行动 |
| S16 | Flow | 角色递进重定义 | 行动→收束 |
| S17 | 全屏文字 | 三个问题 | 余味 |
| S18 | 居中 | 结尾金句 | 收束 |

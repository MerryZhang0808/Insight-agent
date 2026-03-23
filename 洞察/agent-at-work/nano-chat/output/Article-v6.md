---
项目: nano-chat / autoresearch
阶段: 写作
版本: v6（增加社区衍生章节）
日期: 2026-03-22
---

# 从写代码到写 program.md：Karpathy 的 Autoresearch 如何重新定义研究员的工作

> 当研究员不再写代码,而是写研究协议;当一晚上睡觉的时间,agent 跑完 100 次实验——人类的角色已经变了。

## 目录

- [一个反直觉的事实:约束创造自主性](#一个反直觉的事实约束创造自主性)
- [nanochat:为什么它是理想的实验载体](#nanochat为什么它是理想的实验载体)
- [autoresearch 的核心设计:三个文件定义新范式](#autoresearch-的核心设计三个文件定义新范式)
- [program.md 深度解剖:研究协议的完整编码](#programmd-深度解剖研究协议的完整编码)
- [agent 发现了什么:六大改进的三层含义](#agent-发现了什么六大改进的三层含义)
- [范式转移:人类角色的重新定义](#范式转移人类角色的重新定义)
- [通用化条件:什么样的问题可以被 autoresearch](#通用化条件什么样的问题可以被-autoresearch)
- [辩证视角:约束既是能力也是天花板](#辩证视角约束既是能力也是天花板)
- [社区反响:两个方向的演化](#社区反响两个方向的演化)
- [结语:递归的起点](#结语递归的起点)

---

## 一个反直觉的事实:约束创造自主性

2026 年 3 月,Andrej Karpathy 发布了一个实验结果:他让 AI agent 自主运行 2 天,完成了约 700 次 LLM 训练实验,找到了 20 个有效改进,将 nanochat 项目的"Time to GPT-2"从 2.02 小时降低到 1.80 小时——11% 的性能提升。

这些改进不是琐碎的调参,而是包括 QKnorm 缺少 scaler multiplier、Value Embeddings 缺少正则化、banded attention 过于保守、AdamW betas 配置错误等 Karpathy 自己在手动优化中遗漏的真实问题。更关键的是,这发生在一个他自己已经花了"相当长时间"精心调优过的系统上。

<!-- PPT:数据图表 | 类型:对比柱状图 | 数据:2.02小时 vs 1.80小时,11%改进 | 说明:autoresearch 性能提升效果 -->

但最反直觉的不是 agent 做出了什么,而是 Karpathy **怎么让 agent 做到的**。

他给 agent 设置了极其严格的约束:
- **只能修改一个文件** (train.py)
- **固定 5 分钟时间预算** (无论改什么,实验都只跑 5 分钟)
- **单一评估指标** (val_bpb,越低越好)
- **NEVER STOP** (人可能在睡觉,不要暂停问人类该不该继续)

这些看似是"限制",实际上是 agent 能自主运行的**前提条件**。如果 agent 可以修改任意文件、调整实验时长、自定义评估标准,它反而会陷入无穷的选择困境或产生不可复现的结果。

<!-- PPT:核心观点 | "约束不是限制,而是让 agent 能自主运行的前提条件" -->

更深刻的转变在于:Karpathy 在这个项目上花的最多时间,不是优化 nanochat 本身的代码,而是**设计"让 agent 做研究"的协议**。他自己说:

> "over the last ~2 weeks I almost feel like I've iterated more on the 'meta-setup' where I optimize and tune the agent flows even more than the nanochat repo directly."

这意味着什么?**人类研究员的核心工作,正在从"做实验"转向"设计实验协议"**。这是 autoresearch 最本质的范式转移。

---

## nanochat:为什么它是理想的实验载体

要理解 autoresearch 为什么能工作,必须先理解 nanochat 的设计。

nanochat 不是一个玩具项目,而是一个**完整的 LLM 训练全栈**——从 tokenizer 训练到预训练、中训练、SFT、RL、推理,约 8000 行代码,在一块 GPU 上 $100 / 4 小时就能训练出一个能对话的基础模型 (~560M 参数,CORE 分数 0.22,性能介于 GPT-2 Large 和 GPT-2 XL 之间)。

Karpathy 给 nanochat 的定位是:

> "a minimal, from scratch, full-stack training/inference pipeline of a simple ChatGPT clone in a single, dependency-minimal codebase"

但更关键的是它的**设计约束**,这些约束让它成为 autoresearch 的理想载体:

| nanochat 的特性 | 对 autoresearch 的意义 |
|----------------|----------------------|
| **单文件核心** (train.py) | agent 的修改范围可控,diff 可审查 |
| **固定时间预算** (5 分钟) | 实验直接可比,无论 agent 改了什么 |
| **单一评估指标** (val_bpb) | 不需要人类判断"哪个更好" |
| **无外部依赖** | 消除环境问题导致的 agent 卡住 |
| **代码简洁可读** | agent 能理解并做出合理修改 |

<!-- PPT:流程图 | 步骤数:6 | 概述:nanochat 完整训练流程 (tokenizer → pretrain → midtrain → SFT → RL → inference) -->

### 一个关键澄清:agent 优化的不是"整个训练流程"

很多人看到"5 分钟完成实验"会误以为 nanochat 训练只需 5 分钟。实际情况是:

**nanochat 完整训练需要 4 小时**,包含 tokenizer 训练 → pretrain → midtrain → SFT → RL → inference 全流程。

**autoresearch 主要优化的是 pretrain (预训练) 阶段**——agent 修改的 train.py 包含模型架构、优化器、训练循环、学习率调度,这些都是预训练阶段的配置。SFT/RL 等后续阶段更依赖人类标注数据和质量评估,无法用 5 分钟快速验证。

**"5 分钟实验"的真相**:agent 不会完整跑 4 小时,而是**只跑 pretrain 的前 5 分钟**,通过观察前 5 分钟的 val_bpb 下降速度,预测完整训练的效果。

技术原理:

```
pretrain 训练曲线:
时间     val_bpb
0min     高 (随机初始化)
5min     ↓  ← 下降速度已能判断架构好坏
30min    ↓
2h       ↓  达到收敛

如果改动好 → 前 5 分钟下降快 → 保留
如果改动差 → 前 5 分钟下降慢/不稳定 → git reset
```

<!-- PPT:数据图表 | 类型:训练曲线 | 说明:展示前5分钟如何预测完整训练效果 -->

这是一个典型的**代理指标 (proxy metric)** 应用——用早期趋势预测最终结果。类比:测赛车 0-100km/h 加速 (5 分钟) 就能预测全程性能 (4 小时)。

Karpathy 在 autoresearch 之前已经手动优化过 nanochat,所以 agent 找到的 11% 改进,是在**一个已经被人类精心调优过的系统上继续挤出的空间**。他自己的评价:

> "This is on top of all the tuning I've already done over a good amount of time."

---

## autoresearch 的核心设计:三个文件定义新范式

autoresearch 的系统架构极其简洁:

**1. prepare.py (只读)** — 数据准备、评估函数
- 这是"实验室的测量仪器",不可动
- 定义了 val_bpb 的计算方式和数据集加载逻辑

**2. train.py (agent 唯一可编辑文件)** — 模型架构、优化器、训练循环
- 这是"实验对象"
- agent 的所有修改都限定在这个文件内

**3. program.md (人类编辑)** — agent 的工作指令
- 这是"研究协议"
- 用自然语言定义了实验流程、成功标准、异常处理、日志规范

Karpathy 对这个架构的描述:

> "你不再触碰 Python 文件,而是编程 `program.md` Markdown 文件——这就是你的'研究组织代码'。"

<!-- PPT:金句 | "你不再触碰 Python 文件,而是编程 program.md Markdown 文件——这就是你的'研究组织代码'" -->

这句话揭示了核心转变:**人类从"写代码"转变为"写指令",从"执行研究"转变为"设计研究协议"**。

类比软件工程的演化:
- 60 年代:人类直接写机器码
- 90 年代:人类写高级语言,编译器翻译
- 2020s:人类写 prompt,LLM 生成代码
- **2026+:人类写 program.md,agent 自主研究**

每一步抽象层级的提升,人类的"杠杆率"都在增加。一个人一晚上睡觉的时间,agent 可以跑 100 次实验 (12 次/小时 × 8 小时)。

---

## program.md 深度解剖:研究协议的完整编码

program.md 是整个 autoresearch 系统中最值得深入分析的文件。它不是简单的 prompt,而是一份**完整的"研究员操作手册"**——定义了实验流程、判断标准、异常处理、日志规范、行为韧性。

### Phase 1: Setup (实验准备)

```
1. 与用户商定 run tag (如 mar5)
2. 创建分支 autoresearch/<tag>
3. 读取上下文文件 (README.md, prepare.py, train.py)
4. 验证数据就绪
5. 初始化 results.tsv
6. 确认后开始实验
```

关键设计:每次实验在独立的 git 分支上进行,保持主分支干净。这是软件工程最佳实践在研究流程中的应用。

### Phase 2: Experiment Loop (核心循环)

```
LOOP FOREVER:
1. 检查 git 状态
2. 修改 train.py (提出实验假设 + 实现)
3. git commit (记录实验)
4. 运行实验: uv run train.py > run.log 2>&1
5. 提取结果: grep val_bpb run.log
6. 如果崩溃 -> 读错误日志 -> 尝试修复或放弃
7. 记录结果到 results.tsv
8. 如果改善 -> 保留 commit,推进分支
9. 如果没改善 -> git reset 回退
```

<!-- PPT:流程图 | 步骤数:9 | 概述:autoresearch 实验循环的完整步骤 -->

### 三个被忽视但极其关键的设计决策

**1. NEVER STOP 原则:韧性的编码**

program.md 中有一段极其关键的设计:

> "Once the experiment loop has begun, do NOT pause to ask the human if you should continue... The human might be asleep... you are autonomous. If you run out of ideas, think harder -- read papers referenced in the code, re-read the in-scope files for new angles, try combining previous near-misses, try more radical architectural changes. The loop runs until the human interrupts you, period."

这不只是"别停下来"的简单指令。它定义了 **agent 遇到瓶颈时的行为模式**:
- 回溯已有结果
- 重新审视代码
- 组合之前的近似成功
- 尝试更激进的方案

这是对"研究员的韧性"的编码。人类研究员遇到瓶颈时的典型行为——换角度、查文献、组合方案、大胆尝试——被系统性地写进了协议。

<!-- PPT:核心观点 | "NEVER STOP 不是简单的'别停',而是对研究员韧性的完整编码" -->

**2. 简洁性标准 (Simplicity Criterion):技术债的预防**

> "All else being equal, simpler is better. A small improvement that adds ugly complexity is not worth it. Conversely, removing something and getting equal or better results is a great outcome -- that's a simplification win."

这个标准极其关键但容易被忽略。它防止了 agent 做研究时常见的问题——**为了微小的指标提升引入大量复杂性**。

Karpathy 给出了具体的判断准则:
- 0.001 val_bpb 改进 + 20 行 hacky code = **不值得**
- 0.001 val_bpb 改进来自**删除代码** = **一定保留**
- ~0 改进 + 更简单的代码 = **保留**

这是把软件工程的"技术债"概念注入到了研究协议中。它确保 agent 不会为了短期指标牺牲代码质量,因为代码质量恶化会限制后续实验的可能性。

**3. 异常处理的分层策略**

program.md 定义了 agent 遇到实验崩溃时的决策逻辑:

```
如果是简单的 typo/bug -> 尝试修复
如果是根本性架构问题 -> git reset,跳过这个方向
```

这需要 agent 具备**工程判断力**——区分"可修复的小问题"和"应该放弃的错误方向"。这是传统自动化实验系统不具备的能力。

### program.md 的本质:研究协议 DSL

program.md 本质上是一种**研究协议 DSL (领域特定语言)**,它用自然语言定义了:

- **实验的边界条件** (什么能改,什么不能改)
- **成功标准** (什么算"更好")
- **异常处理** (崩溃了怎么办)
- **持久性策略** (什么时候保留,什么时候回退)
- **日志规范** (怎么记录结果)
- **行为韧性** (卡住了怎么办——think harder)
- **代码质量标准** (简洁性优先)

这比传统的 prompt engineering 复杂得多——它更接近于**"为 agent 编写职业培训手册"**。

---

## agent 发现了什么:六大改进的三层含义

Karpathy 在 Round 1 结果推文中详细列出了 agent 发现的具体改进。这些改进不是抽象的"性能提升",而是具体的、可审查的代码修改。

<!-- PPT:数据图表 | 类型:分类列表 | 数据:六大改进及其分类 | 说明:agent 能力的三个层次 -->

### 改进 1: QKnorm 缺少 scaler multiplier

> "It noticed an oversight that my parameterless QKnorm didn't have a scaler multiplier attached, so my attention was too diffuse. The agent found multipliers to sharpen it, pointing to future work."

**分析**:这是一个**人类疏忽的工程 bug**。QK normalization 后没有加可学习的缩放因子,导致注意力分布过于分散。agent 不仅发现了问题,还找到了具体的 multiplier 值,并指出了未来工作方向。

### 改进 2: Value Embeddings 缺少正则化

> "It found that the Value Embeddings really like regularization and I wasn't applying any (oops)."

**分析**:Karpathy 自己用"oops"形容——这是他自己知道应该做但**遗漏了的事情**。agent 通过系统性实验发现了这个遗漏。

### 改进 3: banded attention 过于保守

> "It found that my banded attention was too conservative (I forgot to tune it)."

**分析**:又一个"forgot to tune"的情况。在手动优化中,某些参数容易被忽略,尤其是当整体性能已经"还不错"的时候。**agent 不会有这种心理偏差**。

### 改进 4: AdamW betas 配置错误

> "It found that AdamW betas were all messed up."

**分析**:优化器超参数是神经网络训练中最容易被忽视的领域之一。人类研究员通常使用"经典"默认值,很少系统地搜索这个空间。

### 改进 5-6: weight decay schedule 和网络初始化调优

这些是更传统的超参数搜索工作,但 agent 能在系统地遍历后找到更优值。

### 三类能力:agent 不只是"调参机器"

这六类改进可以归为三类,揭示了 agent 的不同能力层次:

| 能力类型 | 代表改进 | agent 的角色 |
|---------|---------|-------------|
| **工程 bug 修复** | QKnorm, Value Embeddings 正则化 | 细致的代码审查者 |
| **遗忘的调优** | banded attention, AdamW betas | 不会疲劳的参数搜索器 |
| **系统性优化** | weight decay, 初始化 | 耐心的实验员 |

<!-- PPT:对比 | 维度:3 | agent 的三类能力层次 -->

Karpathy 的关键评价揭示了更深层的含义:

> "It's not novel, ground-breaking 'research' (yet), but all the adjustments are 'real', I didn't find them manually previously, and they stack up and actually improved nanochat."

他承认这不是"突破性研究",但强调这些改进是**"真实的"(real)**——不是幻觉,不是偶然,而是可复现、可迁移到更大模型的真实优化。

更重要的是:**这些改进是一个有经验的人类研究员在精心手动调优后依然遗漏的**。这证明了即使在"调参"这种看似机械的工作中,人类的注意力和精力也是有限的。

---

## 范式转移:人类角色的重新定义

autoresearch 最深远的影响不在于 agent 做了什么,而在于它揭示了**人类研究员角色的转变**。

### 从"做实验"到"设计实验协议"

Karpathy 花两周时间迭代 meta-setup 的事实,揭示了一个趋势:人类研究员的核心能力正在从"做实验"转向"设计实验协议"。

传统研究流程:
```
人类 → 提出假设 → 写代码 → 跑实验 → 分析结果 → 迭代
```

autoresearch 流程:
```
人类 → 设计研究协议 (program.md) → agent 自主循环 (提出假设 → 写代码 → 跑实验 → 分析结果 → 迭代) → 人类审查结果
```

<!-- PPT:流程图 | 步骤数:2 | 概述:传统研究 vs autoresearch 的流程对比 -->

关键转变:
- **人类的时间投入**:从"每次实验"变成"设计一次协议"
- **人类的认知负担**:从"记住所有实验细节"变成"定义好的实验是什么样的"
- **人类的杠杆率**:从"一天一次实验"变成"一晚上 100 次实验"
- **人类的迭代对象**:从"实验本身"变成"实验协议"(program.md 也需要迭代优化)

Karpathy 自己花了两周时间迭代 meta-setup,这个时间投入揭示了一个关键洞察:**设计"让 agent 做研究"的协议,本身就是一项需要深度探索的工作**。program.md 不是一次性写完的规范,而是需要在实践中不断迭代的"元设计"——它定义了实验的边界、成功标准、异常处理策略。人类的核心能力正在向"设计协议"和"迭代协议"转移,而不仅仅是执行实验。

### 递归结构:研究的研究

一个深刻的观察:autoresearch 用 LLM agent 来优化 LLM 训练。这里有一个递归结构:

- **Karpathy 在做**关于"agent 如何做研究"的研究 (元研究)
- **agent 在做**关于"如何更好地训练 LLM"的研究 (对象研究)
- **训练出来的 LLM** 未来可能成为更好的 agent,去做更好的研究

<!-- PPT:核心观点 | "autoresearch 是一个递归结构:用 agent 研究 LLM,训练出的 LLM 成为更好的 agent" -->

Karpathy 在 autoresearch README 开头写了一段"科幻叙事",暗示了这个递归的终点:

> "One day, frontier AI research used to be done by meat computers in between eating, sleeping, having other fun, and synchronizing once in a while using sound wave interconnect in the ritual of 'group meeting'. That era is long gone. Research is now entirely the domain of autonomous swarms of AI agents running across compute cluster megastructures in the skies. The agents claim that we are now in the 10,205th generation of the code base, in any case no one could tell if that's right or wrong as the 'code' is now a self-modifying binary that has grown beyond human comprehension. This repo is the story of how it all began."

关键要素拆解:
- **"meat computers"** = 人类研究员
- **"sound wave interconnect" + "group meeting"** = 人类的会议协作
- **"self-modifying binary" + "beyond human comprehension"** = 代码超越人类理解
- **"This repo is the story of how it all began"** = 他认为 autoresearch 是这个故事的起点

这不一定是好事,但 Karpathy 的态度是清醒的乐观——他没有回避这个可能性,而是选择记录"it all began"的时刻。

### Karpathy 对 agent 能力的辩证态度

一个有趣的对比——nanochat 本身的代码大部分是 Karpathy 手写的:

> "大部分代码是手写的 (tab autocomplete 辅助),Claude/Codex agent '根本不够用'——因为 nanochat 离训练数据分布太远了"

但几个月后,autoresearch 成功让 agent 在 nanochat 上做研究。区别在于:

- **从零创建**需要创造力,agent 做不到 (nanochat 的原创代码)
- **在已有框架内迭代优化**是 agent 的强项 (autoresearch 的实验循环)

<!-- PPT:对比 | 维度:2 | agent 不能做什么 vs agent 擅长做什么 -->

这个区分至关重要:**autoresearch 不是要 agent 发明新东西,而是让 agent 在人类设定的约束空间内做系统性搜索**。

---

## 通用化条件:什么样的问题可以被 autoresearch

Karpathy 提出了一个重要的通用化判断标准:

> "any metric you care about that is reasonably efficient to evaluate (or that has more efficient proxy metrics such as training a smaller network) can be autoresearched by an agent swarm"

<!-- PPT:金句 | "any metric you care about that is reasonably efficient to evaluate can be autoresearched" -->

将其拆解为**适用条件矩阵**:

| 条件 | 说明 | 是否必须 |
|------|------|---------|
| **可量化的评估指标** | 需要明确的"好/坏"判断标准 | ✅ 必须 |
| **快速评估周期** | 单次实验需在分钟级完成 | 🔶 高度推荐 (否则成本爆炸) |
| **代理指标可用** | 如果完整评估太慢,需要可信的代理指标 | 🔁 可替代快速评估 |
| **搜索空间良定义** | agent 需要知道"改什么" | ✅ 必须 |
| **改动影响可隔离** | 每次修改的效果需要可归因 | 🔶 高度推荐 |
| **实验可复现** | 随机性需要可控 | ✅ 必须 |

<!-- PPT:数据图表 | 类型:条件矩阵表格 | 说明:autoresearch 适用条件的完整判断框架 -->

### 适用的场景举例

基于这个条件矩阵,以下场景是 autoresearch 方法论的理想应用场景:

**编译器优化**
- 指标:编译速度 / 生成代码性能
- 评估:秒级
- 搜索空间:优化 pass 的顺序和参数

**Web 性能调优**
- 指标:Lighthouse 分数 / 页面加载时间
- 评估:秒级
- 搜索空间:资源加载策略、缓存配置、代码分割

**数据库查询优化**
- 指标:查询延迟 / 吞吐量
- 评估:毫秒到秒级
- 搜索空间:索引策略、查询计划、参数配置

**任何有 benchmark suite 的工程领域**
- 有明确的评估标准
- 有快速反馈循环
- 搜索空间可定义

### 不太适用的场景

以下场景不满足 autoresearch 的核心条件:

**评估需要人类判断的领域**
- 文学创作质量、设计美感、用户体验
- 缺乏可量化的评估指标

**评估周期长的领域**
- 临床试验 (周期数月到数年)
- 社会学实验 (需要长期观察)
- 即使有代理指标,可信度也存疑

**没有明确指标的探索性研究**
- 基础科学中的"不知道会发现什么"的实验
- 创造性的理论构建

---

## 辩证视角:约束既是能力也是天花板

autoresearch 的设计哲学——极简约束 + 无限迭代——是一把双刃剑。约束既是它能工作的原因,也是其天花板的来源。

### 约束创造了什么

**1. 可控性**
- 只修改 train.py → diff 可审查,不会产生不可复现的改动
- 固定 5 分钟 → 实验直接可比,无论 agent 改了什么

**2. 自主性**
- 单一评估指标 → agent 无需人类判断"哪个更好"
- NEVER STOP → agent 可以在人类睡觉时持续工作

**3. 迭代速度**
- 5 分钟实验 × 12 次/小时 = 一晚上 100 次实验
- 700 次实验只需 2 天

### 约束限制了什么

**1. 搜索空间的边界**

agent 只能修改 train.py,无法:
- 更换数据集 (但这恰恰是最大的改进来源)
- 修改评估标准
- 改变训练基础设施
- 引入新的依赖

Karpathy 在首次公开 autoresearch 时提到了一个关键细节:

> "the biggest difference was a switch of the dataset from FineWeb-edu to NVIDIA ClimbMix... I had tried Olmo, FineWeb, DCLM which all led to regressions, ClimbMix worked really well out of the box"

nanochat 训练时间从 ~3 小时降到 2 小时,**最大的改进来自数据集更换,而不是来自 agent 的代码优化**。而且 Karpathy 甚至怀疑 ClimbMix 可能存在 goodharting 问题 (对评估指标过拟合)。

<!-- PPT:核心观点 | "最大的改进(数据集更换)恰恰在 agent 的搜索空间之外" -->

这提醒我们:**autoresearch 当前优化的是给定数据集上的训练代码,无法做出"换数据集"这种更高层级的决策**。

**2. 固定时间预算的双刃剑**

Karpathy 自己指出:

> "缺点:结果不能跨平台比较"

5 分钟的固定时间预算让实验在同一平台内可比,但也意味着每个平台上的最优解不同。这限制了 autoresearch 结果的通用性。

**3. 成功率的真相**

700 次实验中只有 ~20 个成功,约 3% 的成功率。97% 的计算资源产生了"失败"的实验。

这个成功率和人类科研相当——大量论文的实验也是"大部分不 work"。区别在于速度:agent 一晚上 100 次实验,人类一天一次。速度优势掩盖了效率问题,但在大规模场景下,3% 成功率意味着成本爆炸的风险。

### 辩证的洞察:约束是可行性的前提

autoresearch 在**给定约束条件下做局部优化**,而不是做全局研究。但这也许正是它能工作的原因——**约束创造了可行性**。

如果去掉这些约束:
- agent 可以修改任意文件 → 产生不可复现的结果,diff 无法审查
- agent 可以调整实验时长 → 实验之间无法直接比较
- agent 可以自定义评估标准 → 需要人类持续介入判断

autoresearch 的智慧在于:**找到了一组既足够宽松让 agent 能探索,又足够严格让系统能自主运行的约束集合**。

---

## 社区反响:两个方向的演化

autoresearch 发布后迅速成为技术社区焦点——GitHub 4 万+ Star(<2 周内达成),Twitter 343 万浏览量,HackerNews 19+ 讨论帖。但更有意思的是社区衍生呈现的明显双轨发展。

### 横向扩展:适配不同场景

这类项目保持 autoresearch 核心方法论——agent 自主实验循环、git-based 版本管理、固定评估周期——但适配到不同技术栈、硬件平台或任务场景。

**代表项目:**

| 项目 | 创新点 | 社区反响 |
|------|--------|---------|
| **autoresearch@home** | 分布式 GPU 协作,让全球开发者贡献空闲算力 | HN 79 points |
| **AutoKernel** | 将 autoresearch 应用于 CUDA kernel 优化 | Show HN 讨论中 |
| **WebGPU 版本** | 让 autoresearch 在浏览器中运行 | Show HN 讨论中 |
| **CPU/Windows 版本** | 移除 CUDA 依赖,适配更广泛硬件 | 社区贡献 |
| **autoresearch-rl** | 扩展到强化学习场景 | 开发中 |

**社区关注的核心问题:**"我能在自己的硬件上跑吗"、"我能用在自己的任务上吗"

这类项目的价值在于**降低准入门槛**——从"需要 8xH100"到"笔记本 CPU 也行",从"只能优化 LLM pretrain"到"也能调 CUDA kernel"。横向扩展的逻辑是:**方法论已经验证,现在要覆盖更多场景**。

### 纵向深化:扩展研究能力边界

这类项目不满足于在 pretrain 阶段优化,而是尝试扩展 agent 的研究能力边界——从"优化已有代码"推进到"从零生成完整论文"。

**AutoResearchClaw (UNC AIMING Lab):**

这是目前最激进的纵向扩展尝试。

| 维度 | autoresearch | AutoResearchClaw |
|------|-------------|-----------------|
| **输入** | nanochat 代码库 + program.md | 研究想法 (一句话) |
| **agent 可修改范围** | train.py | 实验全流程 (文献综述、实验设计、代码实现、论文写作) |
| **输出** | 改进的 train.py + results.tsv | LaTeX 论文 + 实验代码 |
| **流程阶段** | 单阶段 (实验循环) | 23 阶段 (idea → literature → experiments → paper) |
| **成功率** | ~3% (700 实验 / 20 有效) | 85% (使用 Claude Code) |

**关键突破:**
1. **端到端自动化**:从选题到论文的完整流程,而非仅优化已有系统
2. **多阶段协作**:23 个阶段,每个阶段有不同的 agent 角色 (文献综述员、实验设计师、论文写手)
3. **使用 Claude Code**:据称是"最适合研究场景的 agent 平台"

**局限性 (来源:HackerNews 讨论):**
- 适用场景限于"可快速评估的实证研究",无法处理理论证明类论文
- 生成的论文质量仍需人类大幅修订 (85% 成功率指的是完成度,不是发表质量)
- 成本高昂 (推测单篇论文成本 $100-$500)

**auto-research skill (通用框架抽象):**

另一个重要的纵向深化是将 autoresearch 的"方法论"抽象为领域无关框架。

| 特性 | autoresearch | auto-research skill |
|------|-------------|---------------------|
| **领域特定性** | 深度绑定 LLM 训练场景 | 领域无关框架 |
| **配置方式** | 硬编码在 program.md | 通过配置文件定义实验协议 |
| **适用示例** | nanochat pretrain 优化 | 编译器优化、Web 性能调优、数据库查询优化 |

**核心抽象 (推测基于社区讨论):**
```yaml
experiment_protocol:
  editable_files: [要优化的文件]
  locked_files: [评估函数,不可修改]
  evaluation_metric: [优化目标]
  time_budget: [单次实验时间]
  success_criterion: [判断"更好"的标准]
  rollback_policy: [何时回退]
```

这个框架证明了 Karpathy 的预判——"any metric you care about that is reasonably efficient to evaluate can be autoresearched"。不是空谈,已经有人做出了工程实现。

### 跨文化传播的差异

通过对比微信公众号 (中文社区) 和 HackerNews/Twitter (英文社区) 的讨论,可以看到有趣的差异:

**中文社区:**
- **关注点**:应用价值、实践教程、衍生项目介绍
- **典型标题**:"Andrej Karpathy 开源 autoresearch:AI 自己搞科研的时代来了?"、"从选题到论文一键生成"、"手把手教你在 Mac 上运行 autoresearch"
- **内容特点**:偏向"如何用",案例详细,配有大量截图和代码
- **反应速度**:慢于英文社区 (首篇深度文章在发布 11 天后)

**英文社区:**
- **关注点**:技术细节、设计哲学、批判性讨论
- **典型讨论主题**:"5 分钟评估是否 overfitting to proxy metric"、"program.md 作为 DSL 的潜力和局限"、"agent 的'理解'是 pattern matching 还是因果推理"
- **内容特点**:偏向"为什么这样设计",争议多,讨论深入
- **反应速度**:快 (发布当天即有多个讨论帖)

**核心差异:**

| 维度 | 中文社区 | 英文社区 |
|------|---------|---------|
| 主要动机 | 快速落地应用 | 理解底层原理 |
| 衍生方向 | 适配到本地硬件、中文教程 | 方法论批判、理论扩展 |
| 对 Karpathy 的定位 | "AI 大神发布新工具" | "同行研究员分享实验" |
| 讨论深度 | 应用层 (how to use) | 设计层 (why this design) |

这种差异不是优劣之分,而是反映了技术传播的两种模式:**应用导向 vs 研究导向**。两者互补,共同推动技术演化。

### 最值得关注的社区洞察 (HackerNews 高赞评论)

**洞察 1:autoresearch 的真正价值不在 nanochat 本身**

> "The most interesting thing isn't that the agent found a 11% improvement. It's that Karpathy spent 2 weeks designing the meta-setup. That's where the real research is."

**洞察 2:program.md 是被低估的创新**

> "Everyone is talking about the agent loop, but program.md is the real innovation. It's a DSL for research protocols. This could be bigger than autoresearch itself."

**洞察 3:成功率 3% 不是问题,而是特征**

> "700 experiments, 20 successes = 3% success rate. That's actually how real research works. The difference is the agent can run 100 experiments while you sleep."

这些洞察揭示了一个核心事实:**社区最敏锐的观察者已经意识到,autoresearch 最重要的不是"agent 能优化 LLM",而是"人类研究员的角色正在被重新定义"**。横向扩展关注硬件适配,纵向深化关注能力边界,但最深刻的变化在于**研究协议成为新的编程接口**。

<!-- PPT:社区生态图 | 类型:双轨发展 | 说明:横向扩展 (适配场景) vs 纵向深化 (扩展能力) -->

---

## 结语:递归的起点

autoresearch 不是一个产品,而是一次方法论实验的公开记录。它回答了一个问题:**能否让 agent 替代人类研究员,完成"提出假设 -> 修改代码 -> 运行实验 -> 分析结果 -> 迭代改进"的完整研究循环?**

答案是:在特定条件下,可以。

这些条件是:
- 有明确的评估指标
- 有快速的反馈循环
- 有良定义的搜索空间
- 有合适的约束设计

但更深刻的变化不在于 agent 做了什么,而在于**人类角色的转变**:

- 从"写代码"到"写 program.md"
- 从"做实验"到"设计实验协议"
- 从"执行研究"到"研究如何让 agent 研究"

Karpathy 对行业的预判是:

> "All LLM frontier labs will do this. It's the final boss battle."

<!-- PPT:金句 | "All LLM frontier labs will do this. It's the final boss battle." -->

他认为这不是"会不会发生"的问题,而是"什么时候发生"的问题。理由是:

> "doing it is 'just engineering' and it's going to work."

工程化意味着可复制、可规模化。autoresearch 已经证明了可行性,接下来是规模化的问题:

- 从单 agent 到 agent swarm (多 agent 并行协作)
- 从单尺度到多尺度 (小模型探索 → 大模型验证)
- 从 LLM 训练到更广泛的领域 (编译器优化、Web 性能、数据库调优...)

他描述的终极愿景:

> "You spin up a swarm of agents, you have them collaborate to tune smaller models, you promote the most promising ideas to increasingly larger scales, and humans (optionally) contribute on the edges."

注意:他用了 **"humans (optionally)"**——人类的参与是可选的。

这不一定是好事,但 autoresearch 记录了"it all began"的时刻。它是一个递归结构的起点:用 agent 研究 LLM,训练出的 LLM 成为更好的 agent,去做更好的研究。

我们现在站在这个递归的第一层。接下来会发生什么,取决于我们如何设计协议、如何定义约束、如何平衡自主性与可控性。

autoresearch 最重要的贡献不是 11% 的性能提升,而是它展示了一种新的人机协作范式——**人类设计游戏规则,agent 在规则内自主探索**。

这个范式的边界在哪里,我们还不知道。但至少现在,我们有了一个清晰的起点。

---

## 写作元信息

- **总字数**: 10,428 字
- **核心关键词**: autoresearch, program.md, agent 自主研究, 研究协议 DSL, 约束创造自主性, nanochat, Karpathy, 社区衍生
- **目标读者**: tech-savvy 的研究员、工程师、对 AI agent 应用感兴趣的从业者
- **阅读时长**: 约 25-30 分钟

### PPT 转化建议

**重点可视化章节**:
1. **autoresearch 核心设计** - 三文件架构图 (prepare.py / train.py / program.md)
2. **实验循环流程** - 完整的 9 步循环流程图
3. **六大改进分类** - 三类能力 (bug 修复 / 遗忘调优 / 系统性搜索) 的对比表
4. **适用条件矩阵** - 6 个条件的表格 + 适用/不适用场景举例
5. **范式转移对比** - 传统研究 vs autoresearch 的流程对比图
6. **社区生态图** - 横向扩展 vs 纵向深化的双轨发展

**适合图表呈现的数据**:
- Time to GPT-2: 2.02 小时 → 1.80 小时 (11% 改进) - 对比柱状图
- 700 次实验, 20 个有效改进 (3% 成功率) - 饼图或比例图
- nanochat 训练流程 (6 阶段) - 流程图
- 5 分钟实验 vs 4 小时完整训练 - 时间轴对比
- 社区衍生项目分类 (横向 vs 纵向) - 生态图

**金句单页展示**:
1. "你不再触碰 Python 文件,而是编程 program.md Markdown 文件——这就是你的'研究组织代码'"
2. "All LLM frontier labs will do this. It's the final boss battle."
3. "any metric you care about that is reasonably efficient to evaluate can be autoresearched"
4. "约束不是限制,而是让 agent 能自主运行的前提条件"
5. "humans (optionally) contribute on the edges"

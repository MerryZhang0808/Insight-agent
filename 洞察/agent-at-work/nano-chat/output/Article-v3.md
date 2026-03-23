---
项目：nano-chat
阶段：写作
版本：v3（以 autoresearch 方法论为主线重写，聚焦"从写代码到写 program.md 的范式转移"）
日期：2026-03-20
---

# 从写代码到写 program.md：Karpathy 的 autoresearch 正在改写科研的操作系统

> 当一个顶级研究员两周时间不是在调模型，而是在写一份 Markdown 文件——这件事本身就是信号。

## 目录

- I. 700 次实验，20 个发现，0 个人类
- II. 三个文件，一套哲学
- III. program.md：写给 agent 的职业培训手册
- IV. 约束即自由：autoresearch 最反直觉的设计原则
- V. agent 发现了什么——以及人类为什么没发现
- VI. 从写代码到写 program.md：这到底意味着什么
- VII. 边界在哪里：autoresearch 不能做什么
- VIII. 你的问题能不能被 autoresearch
- 结语：递归

---

## I. 700 次实验，20 个发现，0 个人类

<!-- PPT:金句 | "700 次实验，20 个发现，0 个人类——这是两天内发生的事" | 适合作为开篇冲击页 -->

2026 年 3 月，Andrej Karpathy 上床睡觉。他的 agent 没有。

一个 AI agent 在两天里自主修改了约 700 次训练代码，运行了约 700 次实验，找到了大约 20 个有效改进。这些改进把 nanochat 的"Time to GPT-2"——在 8 台 H100 上从零训到 GPT-2 水平所需的时间——从 2.02 小时压缩到 1.80 小时，11% 的提升。所有改进可以迁移到更大的模型，而且全部可叠加（来源：Karpathy 推文，2026-03-10）。

这些改进不是 agent 拍脑袋试出来的随机噪声。它发现 Karpathy 的 QK normalization 实现里缺了一个可学习的缩放因子，发现 Value Embeddings 没有加正则化（Karpathy 自己用"oops"形容），发现 AdamW 的 betas 配置有误，发现 banded attention 的参数过于保守。这些全都是有经验的人类研究员在手动优化中遗漏的细节（来源：Karpathy 推文，2026-03-10）。

Karpathy 的反应是：

> "This is on top of all the tuning I've already done over a good amount of time."

翻译：在我已经花了很多时间手动调优的基础上，agent 还能再压出 11%。

这个项目叫 autoresearch。5 天内拿到了 28,000 个 GitHub stars。但数字不是重点。

重点是：Karpathy 在这两天里自己几乎没碰代码。他做的事只有一件——**写了一份 Markdown 文件**。

这份文件叫 `program.md`，它是整个 autoresearch 的灵魂。理解它，就理解了 Karpathy 真正在做什么。

---

## II. 三个文件，一套哲学

<!-- PPT:核心观点 | "整个 autoresearch 只有三个文件——约束是它能工作的原因" -->

autoresearch 的全部架构可以用三个文件讲清楚：

| 文件 | 角色 | 谁能碰 |
|------|------|--------|
| `prepare.py` | 数据准备、评估函数 | 没有人碰——它是实验室的天平 |
| `train.py` | 模型架构、优化器、训练循环 | agent 唯一可编辑的文件 |
| `program.md` | agent 的工作指令 | 人类编辑——这是"研究协议" |

（来源：autoresearch README，Karpathy，2026-03）

Karpathy 说了一句话，定义了整个项目的精神内核：

> "你不再触碰 Python 文件，而是编程 `program.md` Markdown 文件——这就是你的'研究组织代码'。"

<!-- PPT:金句 | "你不再触碰 Python 文件，而是编程 program.md" | Karpathy 原话，适合单页展示 -->

三个文件，各司其职。prepare.py 是不变量——评估标准不能被 agent 修改，否则它可以"作弊"让指标好看。train.py 是搜索空间——agent 在这里面自由探索。program.md 是规则手册——人类在这里编码"什么是好的研究"。

这个架构的精妙之处在于它的极简。没有框架，没有配置系统，没有数据库，没有调度器。三个文件，一套哲学。

但"极简"不等于"简单"。program.md 内部的设计复杂度远超表面。

---

## III. program.md：写给 agent 的职业培训手册

<!-- PPT:核心观点 | "program.md 不是一个 prompt——它是一份完整的研究员操作手册" -->

如果你以为 program.md 只是一个花哨的 prompt，你低估了 Karpathy 的设计。

它更像一份给新入职的研究员写的操作手册——从"第一天到岗怎么设置环境"到"凌晨三点卡住了怎么办"都有章法。

**Phase 1: Setup（实验准备）**

agent 不是上来就跑实验。它先和用户商定一个 run tag（比如 `mar5`），创建独立的 git 分支（`autoresearch/<tag>`），然后通读所有上下文文件——README.md、prepare.py、train.py。确认数据就绪后才开始。

这是在教 agent"上手一个新项目的正确姿势"：先读文档，再建环境，最后才动手。很多人类工程师都做不到。

**Phase 2: Experiment Loop（核心循环）**

```
LOOP FOREVER:
  1. 检查 git 状态
  2. 修改 train.py（提出实验假设 + 实现）
  3. git commit（记录这次实验）
  4. 运行实验（5 分钟固定时间预算）
  5. 提取结果：grep val_bpb
  6. 如果崩溃 → 读错误日志 → typo 就修，根本问题就跳过
  7. 记录结果到 results.tsv
  8. 如果改善 → 保留 commit，推进分支
  9. 如果没改善 → git reset 回退
```

（来源：program.md，autoresearch repo，Karpathy，2026-03）

<!-- PPT:流程图 | 步骤数:9 | 概述:autoresearch 核心实验循环——修改→提交→运行→评估→保留或回退 -->

每一步都值得拆开看。

**git commit 每次实验**：不是做完再提交，而是每次实验都是一个 commit。崩了就 reset，成功了就保留。这让整个实验历史完全可追溯、可回退、可复现。这是把软件工程的版本控制方法论直接灌进了科研流程。

**results.tsv 不提交到 git**：日志和代码分离。实验记录不污染代码历史。

**崩溃处理的分级判断**：agent 不是遇到错误就停下来等人。它会读错误日志，判断问题性质——如果是 typo 就修，如果是根本性问题就放弃这次实验跳到下一个。这不是简单的 try-catch，这是工程判断力。

**5 分钟固定时间预算**：每次实验强制限时 5 分钟。不管 agent 改了什么——改了一行还是重写了半个模型——评估成本相同。这让所有实验在同一把尺上可比。

然后是整份文件里最关键的设计——

### NEVER STOP 原则

> "Once the experiment loop has begun, do NOT pause to ask the human if you should continue... The human might be asleep... you are autonomous. If you run out of ideas, think harder -- read papers referenced in the code, re-read the in-scope files for new angles, try combining previous near-misses, try more radical architectural changes. The loop runs until the human interrupts you, period."

（来源：program.md，autoresearch repo，Karpathy，2026-03）

<!-- PPT:金句 | "If you run out of ideas, think harder." | program.md 原文，适合作为单页展示 -->

这不只是"别停下来"。它定义了 agent 在耗尽常规思路后的行为模式：回溯已有结果寻找新角度、重读代码发现遗漏、组合之前的近似成功、尝试更激进的架构变化。

这是在编码"研究员的韧性"。一个好的研究员不会因为前几个实验没 work 就放弃。他会换角度、换假设、换组合。NEVER STOP 把这个品质写进了协议里。

粗算一下：agent 大约每 5 分钟跑一次实验。一小时 12 次，一晚 8 小时就是 100 次。Karpathy 睡一觉起来，桌上摆着 100 个实验结果。

### 简洁性标准（Simplicity Criterion）

> "All else being equal, simpler is better. A small improvement that adds ugly complexity is not worth it. Conversely, removing something and getting equal or better results is a great outcome -- that's a simplification win."

（来源：program.md，autoresearch repo，Karpathy，2026-03）

这是 program.md 中最容易被忽略、但可能最重要的设计。

Karpathy 给出了具体的判断标准：
- val_bpb 提升 0.001，但加了 20 行 hacky code → 不值得
- val_bpb 提升 0.001，来自删除代码 → 一定保留
- 约等于 0 的提升 + 更简洁的代码 → 保留

这是把软件工程里"技术债"的概念注入到了研究协议中。它防止了一个 agent 做研究时最常见的退化模式：为了微小的指标提升不断堆叠复杂性，直到代码变成一团不可维护的 hack。

program.md 不是一个 prompt。它是一份用自然语言写成的研究协议 DSL（领域特定语言），定义了：

| 维度 | program.md 如何处理 |
|------|-------------------|
| 实验边界 | 只改 train.py，prepare.py 不能碰 |
| 成功标准 | val_bpb 下降即为改善 |
| 异常处理 | typo 就修，根本问题就跳过 |
| 持久性策略 | 改善保留 commit，没改善 git reset |
| 日志规范 | results.tsv 记录每次实验，不提交到 git |
| 行为韧性 | NEVER STOP，卡住了 think harder |
| 代码质量 | 简洁性优先于微小的性能提升 |

<!-- PPT:对比 | 维度:7 | program.md 的七个设计维度——从边界到质量标准 -->

这比你在 ChatGPT 里输入的 prompt 复杂得多。它更接近于"为 agent 编写职业培训手册"。

---

## IV. 约束即自由：autoresearch 最反直觉的设计原则

<!-- PPT:核心观点 | "给 agent 更多自由不一定更好——恰当的约束释放了 agent 的效能" -->

直觉告诉你：给 agent 更大的自由度，它应该能找到更好的答案。

autoresearch 的设计完全反过来。它用极度严格的约束——只能改一个文件，只有 5 分钟时间，只看一个指标——换来了 agent 可以完全自主运行。

这是怎么工作的？

| 约束 | 直觉上的"限制" | 实际效果 |
|------|---------------|---------|
| 只改 train.py | agent 不能做数据集选择、不能改评估逻辑 | 每次修改的 diff 可审查，不会走偏 |
| 5 分钟固定预算 | 某些实验可能需要更长时间 | 所有实验成本相同，可直接比较 |
| 单一指标 val_bpb | 忽略了泛化性、鲁棒性等维度 | agent 不需要人类判断"哪个更好" |
| 代码自包含、无外部依赖 | 不能引入新库和工具 | 消除环境问题，agent 不会卡在 pip install 上 |
| git 分支隔离 | 多余的版本管理开销？ | 主分支永远干净，失败实验一键回退 |

每一条约束都不是拍脑袋定的。它们共同构成了一个条件：**让 agent 可以在没有人类介入的情况下安全地无限运行**。

如果 agent 可以改评估函数，它可能会"作弊"——让 val_bpb 看起来更好而不是真的更好。如果时间预算不固定，不同实验之间不可比。如果有外部依赖，agent 可能卡在环境配置上。如果没有 git 回退机制，一次失败的实验就可能破坏整个代码库。

约束不是限制。约束是让自主性成为可能的前提条件。

这个设计哲学有一个更深层的含义：**autoresearch 的约束设计本身就是一种研究能力**。Karpathy 花了将近两周时间迭代 meta-setup——不是写代码，不是跑实验，而是反复试验"怎么设置 agent 的工作条件"。

> "over the last ~2 weeks I almost feel like I've iterated more on the 'meta-setup' where I optimize and tune the agent flows even more than the nanochat repo directly."

（来源：Karpathy 推文，2026-03-06）

这揭示了一个重要事实：autoresearch 的核心创新不在于"让 agent 跑实验"——这个想法并不新鲜。核心创新在于**约束系统的设计**——在什么粒度上放手、在什么粒度上管控、用什么机制保证 agent 的自主运行不会失控。

---

## V. agent 发现了什么——以及人类为什么没发现

<!-- PPT:核心观点 | "agent 发现的改进分为三类：bug 修复、遗忘的调优、系统性搜索" -->

让我们看看 agent 在 Round 1 里具体发现了什么。这些不是抽象的"20 个改进"，每一个都是一个微型故事。

**第一类：工程 bug 修复**

QKnorm 缺少 scaler multiplier。Karpathy 实现 QK normalization 时遗漏了一个可学习的缩放因子，导致注意力分布过于分散。agent 不仅发现了这个问题，还找到了具体的 multiplier 值。

Value Embeddings 缺少正则化。Karpathy 自己说"oops"——他知道应该加，但忘了。

这类发现说明 agent 可以充当**极其细致的代码审查者**。人类在长期开发中会对自己的代码产生盲区，尤其是那些"大体上 work"的模块。agent 没有这种心理盲区。

**第二类：遗忘的调优**

banded attention 参数过于保守。Karpathy 用了"forgot to tune"——不是不知道该调，而是在大量工作中忘记了。

AdamW betas 配置错误。优化器超参数是神经网络训练中最容易被搁置的领域。人类研究员通常用默认值，很少系统性地搜索这个空间。

这类发现揭示了 agent 作为**不会疲劳的参数搜索器**的价值。人类会在项目进行到"差不多"的时候停下来，agent 不会。

**第三类：系统性优化**

weight decay schedule 调优、网络初始化参数调优。这些是传统的超参数搜索工作，但 agent 通过系统遍历找到了人类未曾试过的更优组合。

Karpathy 的总结很到位：

> "It's not novel, ground-breaking 'research' (yet), but all the adjustments are 'real', I didn't find them manually previously, and they stack up and actually improved nanochat."

（来源：Karpathy 推文，2026-03-10）

<!-- PPT:数据图表 | 类型:分组柱形图 | 数据:三类能力（bug修复2个、遗忘调优2个、系统性搜索2个）| 说明:agent发现的6大改进按能力类型分类 -->

注意他用的词："not yet"。他清楚当前的 agent 做的是"调参+bug 修复"级别的工作，不是真正的科学发现。但他同样清楚：这些改进是叠加的，是人类手动优化未能找到的，是在一个已经被专家深度优化过的项目上再挤出来的。

3% 的成功率（20/700）看起来不高。但换个角度——人类科研的实验成功率大概也就这个量级。区别在于速度。agent 一晚上跑 100 次，人类研究员一天做 1 次。

---

## VI. 从写代码到写 program.md：这到底意味着什么

<!-- PPT:核心观点 | "人类的角色从'做研究'变成了'设计让 agent 做研究的流程'" -->

让我们把目前的线索拉到一起，回答一个核心问题：autoresearch 的出现，到底意味着什么？

**表面故事**：AI agent 可以做超参数搜索了。效率不错，11% 改进。

**深层故事**：人类研究员的工作内容发生了层级跃迁。

看一组类比：

| 时代 | 人类的工作 | 机器的工作 |
|------|-----------|-----------|
| 手工编程时代 | 写机器码 | 执行指令 |
| 高级语言时代 | 写 C/Python | 编译/解释 |
| AI 辅助编程 | 写 prompt/需求 | 生成代码 |
| **autoresearch** | **写 program.md** | **设计实验、执行实验、分析结果、迭代改进** |

每一次跃迁，人类的"杠杆率"都在增加。一个人写 program.md，agent 一晚上替你跑 100 个实验。但每一次跃迁，人类直接接触的"实体"也在变——从机器指令到源代码到自然语言到研究协议。

Karpathy 自己花两周不写代码、只写 program.md 这件事本身就是最好的证据。他的时间不是花在"做实验"上，而是花在"设计让 agent 做实验的系统"上。

这是一种递归结构：**人类在做关于"agent 如何做研究"的研究。** 元研究。

<!-- PPT:流程图 | 步骤数:3 | 概述:递归结构——Karpathy 做关于 agent 做研究的研究 -->

这个结构有几个深刻的含义：

**含义一：研究能力的定义正在改变**

如果 agent 可以做实验、分析结果、提出下一步假设，那"做实验"这个能力就不再是研究员的核心价值。核心价值上移到了"设计实验框架"——定义搜索空间、设定评估标准、编码质量判断。

**含义二：program.md 是一种新的编程接口**

传统的编程接口是 API——你调函数，函数返回结果。program.md 是一种更高层的接口——你描述"什么是好的研究行为"，agent 用这些规则自主运行。它用自然语言定义了边界条件、成功标准、异常处理、行为韧性。这不是 prompt engineering。这是 protocol engineering。

**含义三：Karpathy 对此的判断异常坚定**

> "All LLM frontier labs will do this. It's the final boss battle."

> "doing it is 'just engineering' and it's going to work."

（来源：Karpathy 推文，2026-03-10）

他不认为这是一个可选的创新。他认为这是所有前沿 AI 实验室必然会走的路。而且他用了"final boss battle"——不是某个阶段的优化，是终局之战。

他对未来的想象更激进：

> "You spin up a swarm of agents, you have them collaborate to tune smaller models, you promote the most promising ideas to increasingly larger scales, and humans (optionally) contribute on the edges."

（来源：Karpathy 推文，2026-03-10）

注意他写的是 "humans (optionally)"。人类的参与是**可选的**。

---

## VII. 边界在哪里：autoresearch 不能做什么

<!-- PPT:核心观点 | "autoresearch 的局限性和它的优势来自同一个源头——约束" -->

对一个方法论的最大尊重不是无条件赞美，而是精准地划出它的边界。

**局限一：搜索空间之外的决策仍然属于人类**

在 autoresearch 的首次公开推文中，Karpathy 透露了一个关键细节：nanochat 训练时间从约 3 小时降到 2 小时，最大的改进不是 agent 贡献的——是他把数据集从 FineWeb-edu 换成了 NVIDIA ClimbMix。

> "the biggest difference was a switch of the dataset from FineWeb-edu to NVIDIA ClimbMix... I had tried Olmo, FineWeb, DCLM which all led to regressions, ClimbMix worked really well out of the box"

（来源：Karpathy 推文，2026-03-06）

agent 不能换数据集，不能修改评估标准，不能改变训练基础设施，不能引入新的依赖。最大的改进恰恰发生在 agent 的搜索空间之外。

这不是 bug，这是 feature——但也是天花板。autoresearch 在**给定约束条件下做局部优化**，全局决策仍然是人类的工作。

**局限二：研究还是调参？**

Karpathy 自己坦诚了这一点："It's not novel, ground-breaking 'research' (yet)。" Round 1 的 20 个改进本质上是：bug 修复 + 超参数优化 + 配置调优。这是科研中最机械、最可自动化的部分。

但 Karpathy 的反论也有力：这些改进是"真实的"，它们叠加产生了 11% 的显著效果，而且是人类专家手动优化未能发现的。

**局限三：固定时间预算的跨平台问题**

Karpathy 自己指出：5 分钟的固定时间预算让实验在同一平台内可比，但也意味着每个平台上的最优解不同。在 H100 上最优的架构未必在 A100 上也最优。结果的通用性受到限制。

**局限四：agent 的"理解"是什么**

agent 在做实验时，真的"理解"了为什么某个改进有效吗？Karpathy 的描述暗示了某种程度的推理能力：

> "It really looked at the sequence of results of experiments and used that to plan the next ones."

（来源：Karpathy 推文，2026-03-10）

这是 pattern matching 还是因果理解？现在无法确定。但对 autoresearch 的实际效果来说，这个区分可能不重要——管它是不是"真正理解"，它 work 了。

**局限五：成本和效率的黑箱**

700 次实验中只有约 20 个成功——约 3% 的成功率。97% 的算力被"浪费"了。agent 运行 2 天的 GPU 成本和 API 调用成本都没有公开。在规模化应用中，这个经济账需要算清楚。

这些局限和 autoresearch 的优势来自同一个源头：约束。约束让它能工作，也划定了它的天花板。理解这一点，才能判断它在你的场景里能不能用。

---

## VIII. 你的问题能不能被 autoresearch

<!-- PPT:核心观点 | "判断你的问题能否 autoresearch 化的五个条件" -->

这可能是读者最关心的问题。Karpathy 给出了一个通用化判断标准：

> "any metric you care about that is reasonably efficient to evaluate (or that has more efficient proxy metrics such as training a smaller network) can be autoresearched by an agent swarm"

（来源：Karpathy 推文，2026-03-10）

把这句话拆解成可操作的判断框架：

<!-- PPT:对比 | 维度:5 | autoresearch 适用性判断框架——五个必要条件 -->

| 条件 | 问自己 | 必要程度 |
|------|--------|---------|
| **可量化的评估指标** | 你能不能用一个数字说清楚"什么算好"？ | 必须 |
| **快速评估周期** | 单次实验能在分钟级完成吗？ | 高度推荐 |
| **良定义的搜索空间** | agent 知道该改什么吗？能划定"这些文件可以动，其他不能"吗？ | 必须 |
| **改动影响可隔离** | 每次修改的效果能归因到这次修改吗？（vs 多个改动混在一起） | 高度推荐 |
| **实验可复现** | 随机性可控吗？跑两次同样的实验会得到一样的结果吗？ | 必须 |

**能 autoresearch 的场景**：
- 编译器优化（指标：编译速度/生成代码性能，评估快速）
- Web 性能调优（指标：Lighthouse 分数，评估秒级）
- 数据库查询优化（指标：查询延迟，评估快速）
- 任何有 benchmark suite 的工程领域

**不太能 autoresearch 的场景**：
- 评估需要人类判断的领域（文学创作质量、设计美感）
- 评估周期很长的领域（临床试验、社会学实验）
- 没有明确指标的探索性研究
- 搜索空间没有边界的开放问题

一个有趣的补充数据点：Shopify CEO Tobi Lütke 用了类似的方法做了 37 次实验，获得了 19% 的性能提升。虽然具体领域不同，但方法论是同构的——约束搜索空间、自动化实验循环、以指标为导向迭代。这说明 autoresearch 的核心模式不局限于 LLM 训练（来源：chief-editor R1 审核补充）。

---

## 结语：递归

<!-- PPT:金句 | "如果连'提出正确问题'的能力也可以被自动化，我们的答案就只是把问题往上推了一层" | 适合作为结尾思考页 -->

autoresearch 的 README 开头有一段科幻叙事，值得完整引用：

> "One day, frontier AI research used to be done by meat computers in between eating, sleeping, having other fun, and synchronizing once in a while using sound wave interconnect in the ritual of 'group meeting'. That era is long gone. Research is now entirely the domain of autonomous swarms of AI agents running across compute cluster megastructures in the skies."

（来源：autoresearch README，Karpathy，2026-03）

"meat computers"是人类研究员。"sound wave interconnect"是我们开会时发出的声音。"group meeting"是那个古老的仪式。

Karpathy 接着写：

> "This repo is the story of how it all began."

他认为 autoresearch 是那个故事的起点。

这个判断对不对，现在没人能说。但有一个结构值得认真对待。

当 agent 开始能做实验，人类的价值退到了"提出正确的问题"——写 program.md，设计研究协议。

但 program.md 今天是人写的。如果 agent 能力继续提升，它能不能也自动生成研究策略？不只是跑实验，而是自己决定跑什么实验、从什么假设出发？

如果连"提出正确问题"的能力也可以被递归地外包出去，那"人类的价值在于提出正确的问题"这个答案，就只是在更高一层上把问题推迟了——不是终点，而是下一个等待被追问的节点。

这不一定是一个需要现在回答的问题。甚至可能是一个没有终态的问题——每次给出答案，答案本身就又成了被递归的对象。

但这个递归结构值得留着。跟着 autoresearch 的版本号一起迭代。

---

## 写作元信息

- **总字数**：约 5,800 字
- **核心关键词**：autoresearch、program.md、Karpathy、范式转移、agent 研究、约束设计、研究协议、nanochat
- **目标读者**：有技术背景的 AI 从业者和研究者（理解 GPU/训练流程基本概念），以及关注"AI 如何改变知识生产方式"的深度思考者
- **阅读时长**：约 20 分钟
- **PPT 转化建议**：
  - 第 I 章（700 次实验数据）：开篇冲击页，大数字+金句
  - 第 III 章（program.md 七个维度表格）：适合信息图或结构化幻灯片
  - 第 III 章（核心实验循环）：9 步流程图是视觉核心
  - 第 IV 章（约束-效果对照表）：适合对比表格，强调"约束即自由"的反直觉
  - 第 V 章（三类能力分类）：分组图表，6 大改进按类型分类
  - 第 VI 章（人类工作层级跃迁表）：时间线/层级图
  - 第 VIII 章（适用性判断框架）：5 条件决策表，读者最有行动价值的页面
  - 结语（递归结构）：单页思考题，留白收尾

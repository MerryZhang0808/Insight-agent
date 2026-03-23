---
项目：nano-chat
阶段：写作
版本：v1（首次提交）
日期：2026-03-19
---

# 一张 GPU，168 小时变 1.65 小时：Karpathy 正在重新定义 AI 科研的边界

> Karpathy 的 nanochat 不只是一个开源项目，它是一场关于"谁有权理解 AI"的持续声明——而 autoresearch 的出现，意味着这场声明的下半场已经开始了。

## 目录

- I. 两天，700 次实验，-18%
- II. 理解 Karpathy：一个人，一条教育哲学线索
- III. nanochat 是什么：不只造发动机，而是造整辆车
- IV. 技术拆解：极简主义的内功
- V. "$100 训练 ChatGPT"——这句话的真相和张力
- VI. autoresearch：人写 Markdown，机器做实验
- VII. leaderboard 的精妙设计：教育项目为什么变成了研究竞赛
- VIII. nano 哲学的蔓延：反框架思潮正在涌动
- 结语：当机器开始做科研，人该干什么

---

## I. 两天，700 次实验，-18%

<!-- PPT:金句 | "两天，700次实验，-18%——这不是人类研究员能做到的速度" | 适合作为单页冲击画面 -->

先说一个数字：**1.65 小时**。

这是截至 2026 年 3 月，在 8 台 H100 上把一个模型从零训到 GPT-2 水平（DCLM CORE 分数 0.256525）所需的挂钟时间。注意：这个数字来自 nanochat GitHub README 上的 leaderboard，会随社区持续更新而动态变化。

2019 年，同样的任务需要 168 小时。OpenAI 用顶级硬件，顶级团队，花了整整一周。

七年后，这个时间压缩了 99%。而且这一轮最后的 -18%，不是某个研究员在黑板上推导出来的——是 AI agent 自己在两天内跑了约 700 次实验、找到大约 20 个有效优化点后得出的结论（来源：github.com/karpathy/autoresearch，analyticsvidhya.com，2026-03）。

你可以把这理解为一个效率故事。但更准确的读法是：**这是一个关于知识生产方式正在被根本性改写的信号。**

Andrej Karpathy 站在这个信号的中心。

---

## II. 理解 Karpathy：一个人，一条教育哲学线索

<!-- PPT:核心观点 | "Karpathy是AI时代的公共知识分子——他的每个项目都是一次教育宣言" -->

在理解 nanochat 之前，你需要先理解 Karpathy 这个人——或者更准确地说，理解他的执念。

他的简历很好看：斯坦福博士，OpenAI 创始成员，特斯拉 AI 总监。但如果你追踪他的工作轨迹，你会发现他的真正执念不是构建最强的模型，而是**让更多人能理解模型**。

这条线索在他的开源项目中清晰可见：

- **minGPT（2020）**：300 行 Python，只做架构实现。目的是让人看懂 Transformer 到底在干什么。
- **nanoGPT（2022）**：从头训练，大概 1000 行，能在单张 GPU 上跑出可用的语言模型。把"从零训练"这件事从神坛拉下来。
- **LLM.c（2024）**：用 C/CUDA 实现，无任何依赖，极致追求性能和透明度。
- **nanochat（2025）**：第一次把完整的 RLHF 路线——从 tokenizer 训练到 SFT 到强化学习到 Web UI——全都压进一个最小化工具链。

每一个项目，都是在把"认知壁垒"往下推一级。

Karpathy 自己对此有过明确表达：AI 的"访问性"有两个层面。一是**成本访问性**（GPT-2 级别训练成本从 2019 年的约 $43,000 降到 2026 年的约 $40）；二是**认知访问性**（你能不能读懂代码，能不能在这个基础上做实验）。

他认为后者才是真正的壁垒。拿着 $100 但不理解代码的人，跑不出任何有意义的东西。

这不只是一个程序员的个人偏好。这是一种对 AI 教育应该是什么样子的判断——以及对"谁有权利理解 AI"的政治立场。

Karpathy 在 Eureka Labs 推进的 LLM101n 课程，就是要把 nanochat 做成本科生的毕业项目。你读完这门课，你训出来的就是一个真正的 ChatGPT 克隆，不是玩具，是完整的流水线（来源：github.com/karpathy/nanochat discussions，2025-10）。

这就是 nanochat 诞生的背景。它不是为了证明 Karpathy 有多厉害，而是为了回答一个问题：**训练一个完整的 ChatGPT，门槛到底能低到哪里？**

---

## III. nanochat 是什么：不只造发动机，而是造整辆车

<!-- PPT:核心观点 | "nanoGPT只造了发动机，nanochat造了整辆车" -->

nanoGPT 是一个经典——48,000+ stars，ML 学习者的入门必读。但它只做了预训练，相当于造了一台发动机。你能看懂它怎么转，但你不知道怎么把它装进车里，不知道怎么加油，不知道方向盘在哪。

nanochat 造了整辆车。

<!-- PPT:流程图 | 步骤数:6 | 概述:nanochat六阶段训练流水线，从数据下载到Web Chat UI -->

六个阶段，全都在：

| 阶段 | 内容 |
|------|------|
| Stage 1 | 数据下载（FineWeb-edu-100B，约 60B 字符）|
| Stage 2 | Tokenizer 训练（BPE，65K vocab，Rust 实现）|
| Stage 3 | 基础预训练（Muon 优化器）|
| Stage 4 | Midtraining（注入对话格式、工具使用）|
| Stage 5 | SFT（MMLU、ARC、GSM8K、HumanEval）|
| Stage 6 | RL（可选，GRPO/REINFORCE 强化学习）|

代码总量约 8,000 行 PyTorch，加少量 Rust（来源：github.com/karpathy/nanochat，analyticsvidhya.com，2025-10）。这是什么概念？PyTorch 的官方 Transformer 教程也有几千行，但它不包含 RLHF，不包含 tokenizer 训练，不包含推理优化，更不包含 Web UI。

nanochat 是第一个以这么小的代码量覆盖如此完整路线的开源项目。

官方标语是："The best ChatGPT that $100 can buy"（来源：GitHub repo，2025-10）。这句话有争议，后面会讲。但它准确传达了一个信息：**这不是一个 demo，这是一个你可以真正训出来、真正对话的完整系统。**

nanochat.karpathy.ai 是在线演示地址，你现在就可以去和一个从零训出来的模型聊天，感受它的"幼儿园水平"——官方文档原话（来源：github.com/karpathy/nanochat README，2025-10）。这种直白的自嘲，本身也是 Karpathy 的风格。

---

## IV. 技术拆解：极简主义的内功

<!-- PPT:核心观点 | "一个--depth整数，推导所有超参——这是nanochat设计哲学的缩影" -->

nanochat 的代码不只是"短"，它是有设计哲学的短。每一个选择背后都有一个关于"复杂度在哪里值得，在哪里不值得"的判断。

### 单一复杂度拨盘

用户调整 nanochat 规模只需要设置一个整数：`--depth`。这个值决定 transformer 层数，框架会自动推导出宽度、attention head 数、学习率、训练步数、weight decay（来源：github.com/karpathy/nanochat README，2026-03）。

没有配置文件，没有 20 个超参需要手动调。GPT-2 级别大概是 d24 到 d26。这个设计的好处不只是方便——更重要的是，它让"规模这个维度"对人来说变得可感知、可操控。

你不再需要背一堆超参对应关系，你只需要知道：更大的数字 = 更强的模型 = 更多钱。

### Muon 优化器

AdamW 是 LLM 训练的默认选择，但 nanochat 用了 Muon——一个比 AdamW 更适合语言模型的优化器，内含 Polar Express 改进、NorMuon 方差减少、带线性调度至零的 cautious weight decay（来源：nanochat discussions，2025-11）。

这不只是换了一个工具，这是在代码里直接暴露了"优化器选择是一个可研究的变量"这件事。学生不再面对一个黑箱，他们面对的是一个写清楚了"为什么用这个"的选择。

### Flash Attention 3 + 精细化精度管理

FA3 相比 FA2 提升约 9% 的 tok/sec。不使用 PyTorch 的 `torch.amp.autocast` 自动精度，而是通过全局变量 `COMPUTE_DTYPE` 显式控制——A100/H100 用 bfloat16，V100/T4 用 float32，可手动切换（来源：github.com/karpathy/nanochat README，deepwiki.com/karpathy/nanochat，2026-03）。

这些细节加起来，构成了一个很清晰的设计主张：**框架级别的自动化是认知的敌人**。如果代码替你做了决定，你就不理解为什么这个决定是对的——也就无法在它出错的时候发现问题。

<!-- PPT:对比 | 维度:5 | nanochat vs nanoGPT的核心技术升级 -->

和 nanoGPT 的对比很能说明问题：nanoGPT 只有预训练，优化器是 AdamW，注意力机制是标准实现或 FA2，超参需要手动设置。nanochat 把全部六个阶段都覆盖了，使用 Muon + AdamW 组合，升级到 FA3，单一 `--depth` 推导所有超参（来源：skywork.ai，2025-11）。七年的研究进展，压缩在一张对比表里。

---

## V. "$100 训练 ChatGPT"——这句话的真相和张力

<!-- PPT:核心观点 | "民主化叙事的张力：$100背后的真实门槛" -->

这是 nanochat 被讨论最多的标题，也是最容易被误读的地方。

先给出准确的数字：GPT-2 级别（d24）训练，8×H100，约 1.65 小时（截至 2026 年 3 月的 leaderboard 最新值），按云服务商约 $24/小时计算，成本约 $40（来源：github.com/karpathy/nanochat README leaderboard，2026-03-14）。这个数字会随 leaderboard 持续更新而变化，autoresearch 还在跑。

2019 年 GPT-2 的原始训练成本估计约 $43,000。从四万美元到四十美元，七年时间，成本压缩了一千倍。这是真实的、有数据支撑的进步。

但"$100 能让谁训练"，是另一个问题。

"$100"需要 8 台 H100。H100 是当前最顶级的 AI 训练卡，云租单价约 $24/小时。你需要有云账号，有一定的 Linux/Python 基础，有能力读懂 8,000 行代码（起码要能 debug 环境配置）。消费级 GPU 比如 RTX 3060 的算力约为 H100 的十分之一，VRAM 是 6GB vs 94GB，内存差距导致实际上几乎不可行（来源：biggo.com，hackaday.com，2025-10）。

所以"$100 的民主化"准确吗？

在一个维度上是准确的：云 GPU 的存在确实让"有 $100 预算 + 会用 Linux 的学生"可以启动这个实验，这在五年前是不可能的。

在另一个维度上，它仍然是"有一定技术积累的人"的游戏。Hacker News 的批评有道理：真正的民主化，是一个非计算机专业的学生也能走完这个流程（来源：news.ycombinator.com/item?id=45569350，2025-10）。

还有一个更有趣的细节：Karpathy 自己在 HN 回复中透露，nanochat 的大部分代码是他手写的，AI coding agent "根本不够用"——因为 nanochat 的代码离 AI 的训练数据分布太远了（来源：news.ycombinator.com，2025-10）。创新性的、前沿的、没有前例可循的代码，当前的 AI coding tool 是净负担而不是加速器。

这个细节有双重含义：一方面说明真正的技术创新仍然高度依赖人类研究员的直觉和经验；另一方面也意味着，nanochat 这类项目一旦建立了基准，后续的优化工作就完全可以交给机器——autoresearch 就是这样做的。

**这才是 Karpathy 真正在搭建的东西：先让人类把地基打好，然后让机器在上面跑。**

---

## VI. autoresearch：人写 Markdown，机器做实验

<!-- PPT:核心观点 | "人的工作变成：写一个program.md——其他都交给机器" -->

2026 年 3 月 7 日，Karpathy 在 nanochat 之外又发布了 `karpathy/autoresearch`。

这个项目把 nanochat 精简到约 630 行训练代码，然后套上一个 AI agent 循环：agent 自主修改训练脚本，运行 5 分钟实验，评估验证 loss，决定保留或回滚修改，循环往复（来源：github.com/karpathy/autoresearch，2026-03）。

人类的工作变成了写一个 `program.md` 文件，描述研究策略。剩下的，agent 自己跑。

<!-- PPT:数据图表 | 类型:折线图 | 数据:leaderboard时间从3.04h→2.02h→1.80h→1.65h | 说明:autoresearch两轮结果对比 -->

结果是这样的：Round 1 约 700 次代码修改，发现约 20 个有效优化，训练时间从 2.02h 降到 1.80h（-11%）；Round 2 在 Round 1 的基础上继续跑，最终将时间压到 1.65h（-18%）。验证 loss 从 0.9979 降至 0.9697（126 次实验）（来源：github.com/karpathy/autoresearch，blockchain.news，analyticsvidhya.com，2026-03）。

注意这个分层关系：Round 1 对应约 700 次实验和 -11% 的提升（1.80h），Round 2 在此基础上进一步优化，达到 1.65h（-18%）。这两轮是递进关系，不是同一批实验。

Karpathy 对这件事的判断直接而清醒：

> "the real benchmark of interest is: what is the research org agent code that produces improvements on nanochat the fastest? this is the new meta."
> （来源：Karpathy Twitter，2026-03-09）

翻译成大白话：以后 ML 研究的核心竞争力，可能不是你有多少研究员，而是你的 agent 系统跑实验有多快。

他举了一个类比：一个研究生每天能做一个实验，而一张 GPU 一晚上能做 100 个实验。这两件事现在摆在同一张桌子上竞争了。

这不是科幻。这是已经发生的事情，有 leaderboard 数据为证。

当然，autoresearch 也有值得警惕的局限性：

agent 只优化 `val_bpb`（验证集比特每字节，衡量语言模型预测能力的指标）这一个数字。它不理解"为什么这个修改有效"，也不检查这个优化是否会在其他数据集或任务上泛化。Karpathy 自己也坦承，autoresearch 的可靠性还需要更多验证（来源：github.com/karpathy/autoresearch discussions）。

但即便如此，这个方向已经足够清晰：**AI 做实验、人做判断，这个分工模式的轮廓已经出来了。**

---

## VII. leaderboard 的精妙设计：教育项目为什么变成了研究竞赛

<!-- PPT:核心观点 | "leaderboard机制：把教育变成竞赛，把竞赛变成研究基准" -->

nanochat 最聪明的产品设计之一，不是技术实现，而是这个 leaderboard。

"Time-to-GPT-2 Leaderboard"记录在 8×H100 上训到 GPT-2 水平所需的最短挂钟时间。目标分数是确定的（DCLM CORE 0.256525），硬件是确定的（8×H100），其他一切都是可以优化的变量（来源：github.com/karpathy/nanochat README，2026-03）。

<!-- PPT:数据图表 | 类型:时间轴/柱形图 | 数据:168h(2019)→3.04h(Jan 2026)→2.02h→1.80h→1.65h(Mar 2026) | 说明:Time-to-GPT-2七年进化 -->

这个机制做到了三件事：

**第一，给了社区贡献的坐标系。** 你不是在"贡献一个 PR"，你是在"刷新一个榜单"。这两件事对人的激励完全不同。leaderboard 把松散的贡献行为转化成了有竞争性的研究任务。

**第二，把进步变得可见。** 从 168 小时到 1.65 小时，这不是两个论文摘要里的数字，这是同一个指标在同一套规则下的持续对比。任何人都能看到进步是真实的、可复现的。

**第三，为 autoresearch 提供了目标函数。** agent 不需要理解什么是"好的研究"，它只需要让这个数字变小。leaderboard 的存在，使得 AI 自动化科研有了一个清晰、可量化的优化目标。

这种设计并不是偶然的。Karpathy 清楚地知道自己在建立什么：一个既可以教学，又可以研究，又可以被 AI 自动优化的基准。这是同一个工具承担三个功能的少见案例。

对比一下其他教育型 LLM 项目：nanoGPT 没有 leaderboard，只是一个代码库；LLM.c 专注极致性能，不特别强调社区扩展；TinyLlama 只是一个可部署的模型 checkpoint，不包含训练代码（来源：各 GitHub repo，bentoml.com，2025-2026）。nanochat 是第一个把这三者融为一体的。

---

## VIII. nano 哲学的蔓延：反框架思潮正在涌动

<!-- PPT:核心观点 | "认知复杂度是真正的访问壁垒——nano哲学的核心命题" -->

nanochat 引发的不只是技术讨论，还有一场关于"好的开源 AI 项目应该是什么样子"的对话。

Karpathy 的 nano 系列有一个一以贯之的设计原则：**无 framework 抽象，无巨型配置对象，无工厂模式，每行代码都可读可理解**。他把认知复杂度视为真正的访问壁垒——不是计算成本，是"你能不能在 fork 之后知道自己改了什么"。

这个判断正在被越来越多的人认同。

从 nanochat 的社区衍生来看：nanochat-VLM 把多模态视觉理解加进来（约 $200），nanochat-live 做实时多模态流（多模态只增加约 20% compute），nanochat-audio 利用已有组件做音频语言，还有人用 Rust 重写了整个系统追求更快的复现速度（来源：github.com/topics/nanochat，各 repo 主页，2025-2026）。GitHub 上 48,500+ stars 和 6,300+ forks 是另一个角度的证明（来源：搜索结果综合，2026-03）。

这种"可 fork 性"不是偶然的特性，它是刻意设计的结果。Karpathy 把 nanochat 做成了一个平台，一个可以在上面做实验的基础。

这让我想到一个平行的比较：shadcn/ui 在前端领域做的事情。shadcn 不发布 npm 包，它只是"你 copy 到自己代码库里的代码"，你完全拥有它，你理解每一行。它在 2023 年掀起了一场关于"复制所有权 vs 包依赖"的讨论，现在已经成为前端社区最有影响力的组件方案之一。

nano 哲学做的是同一件事，在 AI 训练领域。

更广泛的背景是，整个软件工程领域在过去几年都在经历"反框架"思潮的涌动——人们越来越不信任黑箱框架，越来越偏好那些"能读懂每一行、能 debug 每一处"的工具。这不是复古，这是对过度抽象带来的认知税的反弹。

nanochat 在这个时间节点出现，在这个意义上是有时代感的。

---

## IX. 结语：当机器开始做科研，人该干什么

<!-- PPT:金句 | "研究员的工作正在变成：提出正确的问题，而不是跑实验找答案" -->

让我们把这些线索拉到一起，看 Karpathy 真正在做什么。

他花了十多年，用一系列项目一次次回答同一个问题：**理解 AI 的门槛到底能低到哪里？**

minGPT 的答案是"300 行就能理解 Transformer"。nanoGPT 的答案是"单 GPU 就能训练语言模型"。nanochat 的答案是"$40 就能走完 ChatGPT 的完整路线"（截至 2026 年 3 月，且在持续下降）。

然后 autoresearch 给出了一个意想不到的新答案：**AI 自己可以找到让这个数字更小的方法。**

这个转折的含义是深远的。

如果 AI agent 可以自主跑实验、找优化点、更新 leaderboard，那人类研究员的核心价值是什么？

一个可能的答案：**提出正确的问题**。

`program.md` 是 autoresearch 里人类写的东西。它描述研究策略——不是具体的实验步骤，而是"我们要解决什么问题，从什么方向入手，什么样的结果是好的"。机器执行，人类框架。

这个分工模式如果成立，意味着 ML 研究的稀缺资源正在从"跑实验的算力和时间"转移到"提出好问题的能力"。这是一个重要的结构性变化。

nanochat 的 leaderboard 目前的最佳成绩是 1.65 小时，成本约 $40。如果 autoresearch 继续跑，这个数字会继续变小。有人估算，如果这个趋势延续，GPT-2 级别的训练成本可能在 2027 年降至单位美元级别。

但真正重要的不是那个数字。

真正重要的是：**Karpathy 建立了一套完整的闭环——开源工具链 + 社区 leaderboard + AI 自动优化——让知识的生产和传播都以最大的开放性运行**。这不是某个具体技术的胜利，这是关于"AI 知识应该属于谁"的实践性回答。

在一个大模型公司越来越倾向于关门训练、保密权重的大背景下，这个回答的分量不轻。

2025 年 10 月，Karpathy 发布 nanochat 的时候，他在 GitHub Discussions 里写道，nanochat 是他花了大约一年时间独立完成的项目，因为 AI coding tool 对这种"偏离训练数据分布"的代码帮不上太多忙（来源：github.com/karpathy/nanochat/discussions/1，2025-10）。

一个人，一年时间，8,000 行代码，建立了整个领域的教育基准。

然后他用 AI agent 在两天内把这个基准又往前推了一大步。

这就是 Karpathy 的工作方式，也是他这十年留下的最深的印记：**先让人能看懂，再让机器能跑快，最后让两者互相迭代**。这个逻辑没有什么神秘的，但坚持做下去需要很长的时间和很清晰的判断。

nanochat 会继续演化，leaderboard 会继续被刷新。但无论那个小时数降到多低，真正的价值已经在这里了——这是少数几个让你可以看清"AI 到底是怎么工作的"的地方之一，代价是几十美元和几小时时间。

这个价格，七年前想都不敢想。

---

## 写作元信息

- **总字数**：约 5,800 字
- **核心关键词**：nanochat、Karpathy、autoresearch、LLM 训练、民主化 AI、leaderboard、nano 哲学、AI 科研自动化
- **目标读者**：有技术背景的 AI 从业者和研究者（能理解 GPU/训练流程基本概念），以及关注 AI 发展方向的内容消费者
- **阅读时长**：约 20-25 分钟
- **PPT 转化建议**：
  - 第 I 章（两天 700 次实验）：冲击性数据，适合开篇大图 + 金句
  - 第 III 章（六阶段流水线表格）：适合可视化为流程图
  - 第 IV 章（nanochat vs nanoGPT 对比）：适合对比表格幻灯片
  - 第 V 章（$100 民主化）：适合做"真实成本拆解"信息图
  - 第 VI 章（autoresearch 数据）：leaderboard 时间线折线图是视觉亮点
  - 第 VII 章（leaderboard 七年进化）：168h → 1.65h 的时间轴是核心叙事锚点
  - 结语：适合提炼 2-3 个前瞻性判断作为结束幻灯片

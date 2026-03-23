---
项目：nano-chat / autoresearch
阶段：研究
版本：v2（基于一手资料重新生成，聚焦 autoresearch 方法论）
日期：2026-03-20
---

# Karpathy 的 Autoresearch 方法论：用 Agent 做学术研究的范式转移

## 研究概述

### 选题背景

2026 年 3 月，Andrej Karpathy 在 nanochat 项目基础上发布了 autoresearch——一个让 AI agent 自主进行 LLM 训练优化实验的系统。这不是一个产品发布，而是一次方法论实验：**能否让 agent 替代人类研究员，完成"提出假设 -> 修改代码 -> 运行实验 -> 分析结果 -> 迭代改进"的完整研究循环？**

答案是肯定的。agent 在 2 天内自主完成约 700 次实验，找到了 ~20 个有效改进，将 nanochat 的"Time to GPT-2"从 2.02 小时降低到 1.80 小时（11% 改进）。这些改进全部可迁移到更大模型。

### 研究范围

本报告聚焦三个层面：
1. **nanochat 作为实验基底**：为什么它是 autoresearch 的理想载体
2. **autoresearch 方法论**：agent 如何做研究的完整协议设计
3. **范式推广**：这套方法的适用条件、局限性和更广泛的影响

### 关键发现摘要

1. **autoresearch 的核心设计哲学是"极简约束 + 无限迭代"**：只允许 agent 修改一个文件（train.py），固定 5 分钟时间预算，单一优化指标（val_bpb）。这些约束不是限制，而是让 agent 能自主运行的前提条件。
2. **Karpathy 花在"元设计"上的时间超过了直接优化 nanochat 本身**：他几乎两周时间在迭代"怎么设置 agent 的工作流"，而不是直接改代码。这意味着 autoresearch 的真正产出不仅是更好的模型，而是一套可复用的研究协议。
3. **program.md 是整个系统的灵魂**：它不是简单的 prompt，而是一份完整的"研究员操作手册"——定义了实验流程、判断标准、异常处理、日志规范。它让 agent 有了研究员的"职业素养"。
4. **agent 发现的改进超出了 Karpathy 手动优化的范围**：包括 QKnorm 缺少 scaler multiplier、Value Embeddings 缺少正则化、banded attention 过于保守、AdamW betas 配置错误等——这些都是有经验的人类研究员也可能遗漏的细节。
5. **这套方法的适用条件是"可快速评估的指标"**：Karpathy 明确说，任何你关心的、可以高效评估的指标（或有高效代理指标的），都可以用 agent swarm 来自动研究。

---

## 核心概念

### 关键澄清：autoresearch 优化的是什么？

**常见误解需要先消除：**

很多人看到"5 分钟完成实验"会以为 nanochat 训练只需 5 分钟，或者 autoresearch 在优化整个训练流程。实际情况是：

**1. nanochat 完整训练需要 4 小时，不是 5 分钟**

```
完整流程（$100 / 4h）：
tokenizer 训练 → pretrain → midtrain → SFT → RL → inference
```

**2. autoresearch 主要优化的是 pretrain（预训练）阶段**

- agent 修改的 train.py 包含：模型架构、优化器、训练循环、学习率调度
- 这些都是**预训练阶段**的配置
- SFT/RL 等后续阶段更依赖人类标注数据和质量评估，无法用 5 分钟快速评估

**3. "5 分钟实验"的真相：用早期趋势预测完整效果**

- autoresearch 不会完整跑 4 小时，而是**只跑 pretrain 的前 5 分钟**
- 通过观察前 5 分钟的 val_bpb 下降速度，预测完整训练的效果
- 类比：测赛车 0-100km/h 加速（5 分钟）就能预测全程性能（4 小时）

**技术原理：**
```
pretrain 训练曲线：
时间     val_bpb
0min     高（随机初始化）
5min     ↓  ← 下降速度已能判断架构好坏
30min    ↓
2h       ↓  达到收敛

如果改动好 → 前 5 分钟下降快 → 保留
如果改动差 → 前 5 分钟下降慢/不稳定 → git reset
```

**4. nanochat 在 autoresearch 之前就已经完整可训练**

- 2025-10：Karpathy 手写 8000 行，已经是能工作的 ChatGPT 克隆
- 2026-03：autoresearch 在这个**已优化过的系统**基础上，继续挤出 11% 性能

Karpathy 原话：
> "This is on top of all the tuning I've already done over a good amount of time."

**5. agent 找到的 6 大改进全在 pretrain 范围内**

| 改进 | 所属阶段 |
|------|---------|
| QKnorm 缺 scaler multiplier | pretrain 架构 |
| Value Embeddings 正则化 | pretrain 架构 |
| banded attention 调参 | pretrain 架构 |
| AdamW betas 配置 | pretrain 优化器 |
| weight decay schedule | pretrain 训练策略 |
| 网络初始化 | pretrain 初始化 |

**所以完整图景：**

autoresearch 优化的是训练"发动机"（pretrain），让整个流程跑得更快。700 次实验都是在测试不同的发动机调校方案，每次只需跑 5 分钟就能判断好坏。

---

### nanochat：研究基底的设计

nanochat 不是 autoresearch 的目的，而是它的载体。理解 nanochat 的设计选择，才能理解 autoresearch 为什么能工作。

**nanochat 的定位**（来源：karpathy 推文，2025-10-13）：

> "a minimal, from scratch, full-stack training/inference pipeline of a simple ChatGPT clone in a single, dependency-minimal codebase"

关键设计参数：
- **完整的 LLM 训练全栈**：tokenizer 训练 -> 预训练 -> 中训练 -> SFT -> RL -> 推理，约 8000 行代码
- **单一复杂度旋钮**：`--depth` 参数控制模型规模，其他参数自动跟随缩放
- **自包含**：无外部依赖（仅 PyTorch + 少量小包），无分布式训练，一个 GPU 即可运行
- **成本可控**：$100 / 4 小时即可训练出一个能对话的基础模型

**为什么 nanochat 是理想的 autoresearch 基底：**

| 特性 | 对 autoresearch 的意义 |
|------|----------------------|
| 单文件核心（train.py） | agent 的修改范围可控，diff 可审查 |
| 固定时间预算（5 分钟） | 实验直接可比，无论 agent 改了什么 |
| 单一评估指标（val_bpb） | 不需要人类判断"哪个更好" |
| 无外部依赖 | 消除环境问题导致的 agent 卡住 |
| 代码简洁可读 | agent 能理解并做出合理修改 |

（来源：autoresearch README，karpathy，2026-03）

### autoresearch：核心架构

autoresearch 的系统由三个文件构成：

1. **`prepare.py`**（只读）：数据准备、评估函数。这是"实验室的测量仪器"，不可动。
2. **`train.py`**（agent 唯一可编辑文件）：模型架构、优化器、训练循环。这是"实验对象"。
3. **`program.md`**（人类编辑）：agent 的工作指令。这是"研究协议"。

Karpathy 的原话：

> "你不再触碰 Python 文件，而是编程 `program.md` Markdown 文件——这就是你的'研究组织代码'。"

（来源：autoresearch README，karpathy，2026-03）

这是一个深刻的范式转移：**人类从"写代码"转变为"写指令"，从"执行研究"转变为"设计研究协议"。**

### program.md：研究协议的完整解剖

program.md 是整个 autoresearch 系统中最值得深入分析的文件。它定义了一个完全自主的研究循环协议。

**Phase 1: Setup（实验准备）**

```
1. 与用户商定 run tag（如 `mar5`）
2. 创建分支 `autoresearch/<tag>`
3. 读取上下文文件（README.md, prepare.py, train.py）
4. 验证数据就绪
5. 初始化 results.tsv
6. 确认后开始实验
```

关键设计：每次实验在独立的 git 分支上进行，保持主分支干净。

**Phase 2: Experiment Loop（核心循环）**

```
LOOP FOREVER:
1. 检查 git 状态
2. 修改 train.py（提出实验假设 + 实现）
3. git commit（记录实验）
4. 运行实验：uv run train.py > run.log 2>&1
5. 提取结果：grep val_bpb run.log
6. 如果崩溃 -> 读错误日志 -> 尝试修复或放弃
7. 记录结果到 results.tsv
8. 如果改善 -> 保留 commit，推进分支
9. 如果没改善 -> git reset 回退
```

（来源：program.md，autoresearch repo，karpathy，2026-03）

**协议中的关键设计决策：**

| 设计决策 | 原理 | 效果 |
|---------|------|------|
| 固定 5 分钟时间预算 | 实验可比性：无论改了什么，成本相同 | agent 可自由尝试任何架构变化 |
| 只改 train.py | 范围可控，diff 可审查 | 防止 agent 走偏或产生不可复现的改动 |
| git commit 每次实验 | 完整的实验历史 | 可追溯、可复现、可回退 |
| results.tsv 不提交 git | 日志与代码分离 | 避免实验日志污染代码历史 |
| 崩溃后尝试修复 vs 放弃的判断 | agent 需要工程判断力 | "typo 就修，根本问题就跳过" |
| NEVER STOP | 人可能在睡觉 | 12 次实验/小时 x 8 小时 = 100 次实验/晚 |
| 简洁性标准 | 同等效果下更简单的代码优先 | 防止代码质量随迭代恶化 |

**NEVER STOP 原则的深层含义：**

program.md 中有一段极其关键的设计：

> "Once the experiment loop has begun, do NOT pause to ask the human if you should continue... The human might be asleep... you are autonomous. If you run out of ideas, think harder -- read papers referenced in the code, re-read the in-scope files for new angles, try combining previous near-misses, try more radical architectural changes. The loop runs until the human interrupts you, period."

（来源：program.md，autoresearch repo，karpathy，2026-03）

这不只是"别停下来"的简单指令。它定义了 agent 遇到瓶颈时的行为模式：回溯已有结果、重新审视代码、组合之前的近似成功、尝试更激进的方案。这是对"研究员的韧性"的编码。

**简洁性标准（Simplicity Criterion）——被忽视的设计亮点：**

> "All else being equal, simpler is better. A small improvement that adds ugly complexity is not worth it. Conversely, removing something and getting equal or better results is a great outcome -- that's a simplification win."

（来源：program.md，autoresearch repo，karpathy，2026-03）

这个标准极其关键但容易被忽略。它防止了 agent 做研究时常见的问题——为了微小的指标提升引入大量复杂性。Karpathy 给出了具体的判断准则：

- 0.001 val_bpb 改进 + 20 行 hacky code = 不值得
- 0.001 val_bpb 改进来自删除代码 = 一定保留
- ~0 改进 + 更简单的代码 = 保留

这是把软件工程的"技术债"概念注入到了研究协议中。

---

## 数据与事实

### nanochat 性能数据

**基础训练成本与性能**（来源：nanochat Discussion #1，karpathy，2025-10-13）：

| 配置 | 参数量 | 训练时间 | 成本 | CORE 分数 | 对标 |
|------|--------|---------|------|-----------|------|
| depth=20, 8xH100 | ~560M | ~3 小时 | ~$72 | 0.22 | > GPT-2 Large, < GPT-2 XL |
| 全流程（含 mid+SFT） | ~560M | 3h51m | ~$92.4 | -- | -- |
| depth=30, 24 小时 | 更大 | 24 小时 | ~$576 | -- | FLOPs 约等于 GPT-3 Small 125M |

**评估指标体系**（来源：nanochat Discussion #1，karpathy，2025-10-13）：

| 指标 | BASE | MID | SFT | RL | 说明 |
|------|------|-----|-----|----|----|
| CORE | 0.2219 | -- | -- | -- | tokenizer-invariant 基础指标 |
| ARC-Easy | -- | 0.3561 | 0.3876 | -- | 常识推理（简单） |
| ARC-Challenge | -- | 0.2875 | 0.2807 | -- | 常识推理（困难） |
| MMLU | -- | 0.3111 | 0.3151 | -- | 多学科知识 |
| GSM8K | -- | 0.0250 | 0.0455 | 0.0758 | 数学推理 |
| HumanEval | -- | 0.0671 | 0.0854 | -- | 代码生成 |

**关键技术细节**（来源：nanochat Discussion #1，karpathy，2025-10-13）：

- val_bpb（bits per byte）作为核心指标：tokenizer-invariant，不同 vocab size 可直接比较
- `--depth` 是唯一的复杂度旋钮，其他参数自动跟随缩放
- 使用 Muon 优化器（矩阵参数）+ AdamW（embeddings）
- Engine 类实现 KV Cache + prefill/decode + Python tool use sandbox

### autoresearch 实验数据

**首次公开时的数据**（来源：karpathy 推文，2026-03-06）：

- 12 小时内完成 110 次修改
- validation loss 从 0.862415 降至 0.858039（depth=12 模型）
- GPT-2 训练时间从 ~3 小时降至 2 小时（主要因为数据集从 FineWeb-edu 换成 NVIDIA ClimbMix）
- 推文数据：59 万次查看，657 次转帖，6,444 个喜欢

**Round 1 结果**（来源：karpathy 推文，2026-03-10）：

- 运行时间：~2 天（depth=12 模型）
- 总实验次数：约 700 次自主修改
- 有效改进：~20 个
- 优化效果：validation loss 下降
- 性能改善：Time to GPT-2 从 2.02 小时降至 1.80 小时（11% 改进）
- 迁移性：所有改进均可迁移至更大模型（depth=24），且全部可叠加
- 推文数据：343.3 万次查看，2,763 次转帖，19,235 个喜欢，11,021 个书签

### 关键时间线

| 时间 | 事件 | 来源 |
|------|------|------|
| 2025-10-13 | nanochat 发布，~8000 行代码，完整 LLM 训练栈 | karpathy 推文 |
| 2026-03-06 | autoresearch 首次公开，GPT-2 训练时间降至 2 小时 | karpathy 推文 |
| 2026-03-10 | Round 1 结果发布：~20 个有效改进，11% 性能提升 | karpathy 推文 |

---

## 案例分析

### 案例 1：agent 发现的六大改进（Round 1 详解）

Karpathy 在 Round 1 结果推文中详细列出了 agent 发现的具体改进。这些是理解 agent 研究能力的最佳证据。

（来源：karpathy 推文，2026-03-10）

**改进 1：QKnorm 缺少 scaler multiplier**

> "It noticed an oversight that my parameterless QKnorm didn't have a scaler multiplier attached, so my attention was too diffuse. The agent found multipliers to sharpen it, pointing to future work."

分析：这是一个**人类疏忽的工程 bug**。QK normalization 后没有加可学习的缩放因子，导致注意力分布过于分散。agent 不仅发现了问题，还找到了具体的 multiplier 值，并指出了未来工作方向。

**改进 2：Value Embeddings 缺少正则化**

> "It found that the Value Embeddings really like regularization and I wasn't applying any (oops)."

分析：Karpathy 自己用"oops"形容——这是他自己知道应该做但遗漏了的事情。agent 通过实验发现了这个遗漏。

**改进 3：banded attention 过于保守**

> "It found that my banded attention was too conservative (I forgot to tune it)."

分析：又一个"forgot to tune"的情况。在手动优化中，某些参数容易被忽略，尤其是当整体性能已经"还不错"的时候。agent 不会有这种心理偏差。

**改进 4：AdamW betas 配置错误**

> "It found that AdamW betas were all messed up."

分析：优化器超参数是神经网络训练中最容易被忽视的领域之一。人类研究员通常使用"经典"默认值，很少系统地搜索这个空间。

**改进 5-6：weight decay schedule 和网络初始化调优**

这些是更传统的超参数搜索工作，但 agent 能在系统地遍历后找到更优值。

**综合分析——三类能力：**

这六类改进可以归为三类：
1. **工程 bug 修复**（QKnorm, Value Embeddings 正则化）-- agent 作为"细致的代码审查者"
2. **遗忘的调优**（banded attention, AdamW betas）-- agent 作为"不会疲劳的参数搜索器"
3. **系统性优化**（weight decay, 初始化）-- agent 作为"耐心的实验员"

Karpathy 的关键评价：

> "This is on top of all the tuning I've already done over a good amount of time."

> "It's not novel, ground-breaking 'research' (yet), but all the adjustments are 'real', I didn't find them manually previously, and they stack up and actually improved nanochat."

（来源：karpathy 推文，2026-03-10）

### 案例 2：元设计的迭代——"研究的研究"

Karpathy 在 autoresearch 首次公开推文中透露了一个关键细节：

> "over the last ~2 weeks I almost feel like I've iterated more on the 'meta-setup' where I optimize and tune the agent flows even more than the nanochat repo directly."

（来源：karpathy 推文，2026-03-06）

这意味着：
- autoresearch 的核心工作不是"让 agent 跑实验"，而是**设计实验协议**
- Karpathy 尝试了多种 agent 设置方式（"after trying a few approaches for how to set things up"），最终才找到当前的方案
- 人类的角色从"做研究"变成了"设计让 agent 做研究的流程"

这是一个递归结构：**人类在做关于"agent 如何做研究"的研究**。

### 案例 3：数据集选择——agent 搜索空间之外的"最大改进"

在 autoresearch 首次公开推文中，Karpathy 提到了一个非 agent 驱动的重要发现：

> "the biggest difference was a switch of the dataset from FineWeb-edu to NVIDIA ClimbMix... I had tried Olmo, FineWeb, DCLM which all led to regressions, ClimbMix worked really well out of the box (to the point that I am slightly suspicious about goodharting, though reading the paper it seems ~ok)."

（来源：karpathy 推文，2026-03-06）

这很有意思：nanochat 训练时间从 ~3 小时降到 2 小时，**最大的改进来自数据集更换，而不是来自 agent 的代码优化**。而且 Karpathy 甚至怀疑 ClimbMix 可能存在 goodharting 问题（对评估指标过拟合）。

这提醒我们 autoresearch 当前的局限：**它优化的是给定数据集上的训练代码，无法做出"换数据集"这种更高层级的决策**。agent 的搜索空间被 program.md 严格框定，框外的决策仍然属于人类。

### 案例 4：Karpathy 对 agent 编码能力的辩证态度

一个有趣的对比——nanochat 本身的代码大部分是 Karpathy 手写的：

> "大部分代码是手写的（tab autocomplete 辅助），Claude/Codex agent '根本不够用'——因为 nanochat 离训练数据分布太远了"

（来源：Hacker News 讨论，karpathy 回应，2025-10）

但几个月后，autoresearch 成功让 agent 在 nanochat 上做研究。区别在于：
- **从零创建**需要创造力，agent 做不到（nanochat 的原创代码）
- **在已有框架内迭代优化**是 agent 的强项（autoresearch 的实验循环）

这个区分至关重要：autoresearch 不是要 agent 发明新东西，而是让 agent 在人类设定的约束空间内做系统性搜索。

---

## 多方观点

### Karpathy 本人的三层定位

**第一层：对当前成果的谨慎**

> "It's not novel, ground-breaking 'research' (yet), but all the adjustments are 'real'..."

> "I am mildly surprised that my very first naive attempt already worked this well on top of what I thought was already a fairly manually well-tuned project."

（来源：karpathy 推文，2026-03-10）

**第二层：对行业影响的确信**

> "All LLM frontier labs will do this. It's the final boss battle."

> "doing it is 'just engineering' and it's going to work."

（来源：karpathy 推文，2026-03-10）

**第三层：对终极愿景的想象**

> "You spin up a swarm of agents, you have them collaborate to tune smaller models, you promote the most promising ideas to increasingly larger scales, and humans (optionally) contribute on the edges."

（来源：karpathy 推文，2026-03-10）

注意：他用了"humans (optionally)"——人类的参与是可选的。

### autoresearch README 的"科幻叙事"——Karpathy 的长期愿景

README 开头的叙事值得完整引用，因为它揭示了 Karpathy 对终局的想象：

> "One day, frontier AI research used to be done by meat computers in between eating, sleeping, having other fun, and synchronizing once in a while using sound wave interconnect in the ritual of 'group meeting'. That era is long gone. Research is now entirely the domain of autonomous swarms of AI agents running across compute cluster megastructures in the skies. The agents claim that we are now in the 10,205th generation of the code base, in any case no one could tell if that's right or wrong as the 'code' is now a self-modifying binary that has grown beyond human comprehension. This repo is the story of how it all began."

（来源：autoresearch README，karpathy，2026-03）

关键要素拆解：
- "meat computers" = 人类研究员
- "sound wave interconnect" + "group meeting" = 人类的会议协作
- "self-modifying binary" + "beyond human comprehension" = 代码超越人类理解
- "This repo is the story of how it all began" = 他认为 autoresearch 是这个故事的起点

### 可能的争议点和局限性

**1. 这是"研究"还是"调参"？**

Karpathy 自己承认 agent 目前做的不是"novel, ground-breaking research"。Round 1 的 20 个改进本质上是：bug 修复 + 超参数优化 + 配置调优。这是研究中最机械、最可自动化的部分。

但 Karpathy 的论点是：**这些改进是"真实的"，它们叠加起来产生了显著效果（11%），而且是人类手动优化未能发现的。**

**2. 实验成功率的问题**

700 次实验中只有 ~20 个成功，约 3% 的成功率。这意味着 97% 的计算资源被"浪费"了。在大规模场景下，这个效率是否可接受？

但换个角度：这和人类科研的成功率差不多。大量论文的实验也是"大部分不 work"。agent 的优势在于速度——一晚上 100 次实验 vs 人类一天一次。

**3. 固定时间预算的双刃剑**

Karpathy 自己指出：

> "缺点：结果不能跨平台比较"

（来源：autoresearch README，karpathy，2026-03）

5 分钟的固定时间预算让实验在同一平台内可比，但也意味着每个平台上的最优解不同。这限制了 autoresearch 结果的通用性。

**4. 搜索空间的边界**

agent 只能修改 train.py，不能：
- 更换数据集（前面提到最大的改进恰恰来自数据集更换）
- 修改评估标准
- 改变训练基础设施
- 引入新的依赖

这意味着 autoresearch 在**给定约束条件下做局部优化**，而不是做全局研究。但这也许正是它能工作的原因——约束创造了可行性。

**5. agent 的"理解"深度**

agent 在做实验时，真的"理解"了为什么某个改进有效吗？还是纯粹的 trial and error？Karpathy 的描述暗示 agent 确实展示了某种程度的"推理"：

> "It really looked at the sequence of results of experiments and used that to plan the next ones."

（来源：karpathy 推文，2026-03-10）

但这种"推理"是否只是 pattern matching，还是真正的因果理解，目前无法确定。

---

## 趋势洞察

### autoresearch 方法论的通用化条件

Karpathy 提出了一个重要的通用化判断标准：

> "any metric you care about that is reasonably efficient to evaluate (or that has more efficient proxy metrics such as training a smaller network) can be autoresearched by an agent swarm"

（来源：karpathy 推文，2026-03-10）

将其拆解为适用条件矩阵：

| 条件 | 说明 | 是否必须 |
|------|------|---------|
| 可量化的评估指标 | 需要明确的"好/坏"判断标准 | 必须 |
| 快速评估周期 | 单次实验需在分钟级完成 | 高度推荐（否则成本爆炸） |
| 代理指标可用 | 如果完整评估太慢，需要可信的代理指标 | 可替代快速评估 |
| 搜索空间良定义 | agent 需要知道"改什么" | 必须 |
| 改动影响可隔离 | 每次修改的效果需要可归因 | 高度推荐 |
| 实验可复现 | 随机性需要可控 | 必须 |

**适用的场景举例：**
- 编译器优化（指标：编译速度/生成代码性能，评估快速）
- Web 性能调优（指标：Lighthouse 分数，评估秒级）
- 数据库查询优化（指标：查询延迟，评估快速）
- 任何有 benchmark suite 的工程领域

**不太适用的场景：**
- 评估需要人类判断的领域（文学创作质量、设计美感）
- 评估周期长的领域（临床试验、社会学实验）
- 没有明确指标的探索性研究

### 从"单 agent 循环"到"agent swarm"

Karpathy 在 Round 1 推文中透露了下一步方向：

> "I am going to kick off 'round 2', and in parallel I am looking at how multiple agents can collaborate to unlock parallelism."

（来源：karpathy 推文，2026-03-10）

这暗示了 autoresearch 的演化路径：

```
当前：单 agent + 单 GPU + 串行实验
  |
  v
Round 2：多 agent + 并行实验
  |
  v
未来愿景：agent swarm + 多尺度（小模型探索 -> 大模型验证）
```

他描述的规模化路径：

> "You spin up a swarm of agents, you have them collaborate to tune smaller models, you promote the most promising ideas to increasingly larger scales"

（来源：karpathy 推文，2026-03-10）

这是一个**层级式搜索架构**：底层 agent 在小模型上高频试错，有潜力的改进被"晋升"到更大模型上验证。这和生物进化中"小种群快速变异 + 自然选择"的逻辑同构。

### program.md 作为新型"编程接口"

autoresearch 最深远的影响可能不在 LLM 训练领域，而在于它展示了一种新的人机协作范式：

**传统范式：** 人类写代码 -> 机器执行
**新范式：** 人类写 program.md -> agent 读懂 -> agent 写代码 -> agent 执行 -> agent 判断 -> agent 迭代

program.md 本质上是一种**研究协议 DSL（领域特定语言）**，它用自然语言定义了：
- 实验的边界条件（什么能改，什么不能改）
- 成功标准（什么算"更好"）
- 异常处理（崩溃了怎么办）
- 持久性策略（什么时候保留，什么时候回退）
- 日志规范（怎么记录结果）
- 行为韧性（卡住了怎么办——think harder）
- 代码质量标准（简洁性优先）

这比传统的 prompt engineering 复杂得多——它更接近于"为 agent 编写职业培训手册"。

### 对"人类研究员"角色的重新定义

Karpathy 两周花在 meta-setup 上的事实揭示了一个趋势：**人类研究员的核心能力正在从"做实验"转向"设计实验协议"。**

类比软件工程的演化：
- 60 年代：人类直接写机器码
- 90 年代：人类写高级语言，编译器翻译
- 2020s：人类写 prompt，LLM 生成代码
- **2026+：人类写 program.md，agent 自主研究**

每一步抽象层级的提升，人类的"杠杆率"都在增加。一个人一晚上睡觉的时间，agent 可以跑 100 次实验。

### 递归性：agent 研究 agent

一个深刻的观察：autoresearch 用 LLM agent 来优化 LLM 训练。这里有一个递归结构——

- Karpathy 在做关于"agent 如何做研究"的研究（元研究）
- agent 在做关于"如何更好地训练 LLM"的研究（对象研究）
- 训练出来的 LLM 未来可能成为更好的 agent，去做更好的研究

Karpathy 在 README 的科幻叙事中暗示了这个递归的终点："the 'code' is now a self-modifying binary that has grown beyond human comprehension"——代码自我修改，超越人类理解。

这不一定是好事，但 Karpathy 的态度是"this repo is the story of how it all began"。他对此保持着清醒的乐观。

---

## 社区衍生与跨文化传播

### 发布反响：从 GitHub 到全球技术社区

autoresearch 发布后迅速成为技术社区焦点：
- **GitHub**：4 万+ Star，<2 周内达成（来源：微信公众号文章《Andrej Karpathy 开源 autoresearch》，2026-03-17）
- **Twitter**：Round 1 推文获得 343.3 万次查看，2,763 次转帖，19,235 个喜欢（来源：karpathy 推文，2026-03-10）
- **HackerNews**：19+ 讨论帖，最热门的"Scaling Karpathy's Autoresearch"获得 231 points 和 94 条评论（来源：HN Algolia API，2026-03-22）

### 两个方向的衍生：横向扩展 vs 纵向深化

社区的衍生工作呈现明显的双轨发展：

**方向 1：横向扩展——适配不同场景**

这类项目保持 autoresearch 的核心方法论（agent 自主实验循环），但适配到不同的技术栈、硬件平台或任务场景。

| 项目 | 创新点 | 状态 |
|------|--------|------|
| **autoresearch@home** | 分布式 GPU 协作，让全球开发者贡献空闲算力 | 79 points on HN |
| **AutoKernel** | 将 autoresearch 应用于 CUDA kernel 优化 | Show HN 讨论中 |
| **WebGPU 版本** | 让 autoresearch 在浏览器中运行 | Show HN 讨论中 |
| **CPU/Windows 版本** | 移除 CUDA 依赖，适配更广泛硬件 | 社区贡献 |
| **autoresearch-rl** | 扩展到强化学习场景 | 开发中 |

**关键洞察（来源：HackerNews 讨论）：**
- 开发者关注的核心问题是"我能在自己的硬件上跑吗"和"我能用在自己的任务上吗"
- 这类项目的价值在于降低准入门槛，让更多人能复现和实验

**方向 2：纵向深化——扩展研究范围**

这类项目不满足于在 pretrain 阶段优化，而是尝试扩展 agent 的研究能力边界。

**案例：AutoResearchClaw（UNC AIMING Lab）**

这是目前最激进的纵向扩展尝试，试图将 autoresearch 的边界从"优化已有代码"推进到"从零生成完整论文"。

（来源：微信公众号文章《从选题到论文一键生成：最新"论文虾"》，2026-03-18）

| 维度 | autoresearch | AutoResearchClaw |
|------|-------------|-----------------|
| **输入** | nanochat 代码库 + program.md | 研究想法（一句话） |
| **agent 可修改范围** | train.py | 实验全流程（文献综述、实验设计、代码实现、论文写作） |
| **输出** | 改进的 train.py + results.tsv | LaTeX 论文 + 实验代码 |
| **流程阶段** | 单阶段（实验循环） | 23 阶段（idea → literature → experiments → paper） |
| **成功率** | ~3%（700 实验 / 20 有效） | 85%（使用 Claude Code） |
| **时间周期** | 2 天（700 次实验） | 未公开（推测数天到数周） |

**AutoResearchClaw 的关键突破：**
1. **端到端自动化**：从选题到发表的完整流程，而非仅优化已有系统
2. **多阶段协作**：23 个阶段，每个阶段有不同的 agent 角色（literature reviewer、experiment designer、paper writer）
3. **使用 Claude Code**：据称是"最适合研究场景的 agent 平台"（来源：作者博客）

**局限性（来源：HackerNews 讨论）：**
- 适用场景限于"可快速评估的实证研究"，无法处理理论证明类论文
- 生成的论文质量仍需人类大幅修订（"85% 成功"指的是完成度，不是发表质量）
- 成本高昂（API 调用 + 计算资源，推测单篇论文成本 $100-$500）

**案例：auto-research skill（通用框架抽象）**

另一个重要的纵向深化是将 autoresearch 的"方法论"抽象为通用框架。

（来源：微信公众号文章《Andrej Karpathy 开源 autoresearch》，2026-03-17）

| 特性 | autoresearch | auto-research skill |
|------|-------------|---------------------|
| **领域特定性** | 深度绑定 LLM 训练场景 | 领域无关框架 |
| **配置方式** | 硬编码在 program.md | 通过配置文件定义实验协议 |
| **适用示例** | nanochat pretrain 优化 | 编译器优化、Web 性能调优、数据库查询优化 |

**关键贡献：**
将 autoresearch 的设计哲学（极简约束 + 无限迭代 + git-based 实验管理）提炼为可复用的"研究协议模板"。

**框架的核心抽象（推测，来源：社区讨论）：**
```yaml
experiment_protocol:
  editable_files: [要优化的文件]
  locked_files: [评估函数，不可修改]
  evaluation_metric: [优化目标]
  time_budget: [单次实验时间]
  success_criterion: [判断"更好"的标准]
  rollback_policy: [何时回退]
```

**意义：**
auto-research skill 证明了 Karpathy 的预判——"any metric you care about that is reasonably efficient to evaluate can be autoresearched"。这不是空谈，而是有人已经做出了工程实现。

### 跨文化传播：中美社区的不同关注点

通过对比微信公众号（中文社区）和 HackerNews/Twitter（英文社区）的讨论，可以看到有趣的差异：

**中文社区（微信公众号）：**
- **关注点**：应用价值、实践教程、衍生项目介绍
- **典型标题**：
  - "Andrej Karpathy 开源 autoresearch：AI 自己搞科研的时代来了？"
  - "从选题到论文一键生成：最新'论文虾'把 Karpathy 的 autoresearch 往前推了十步"
  - "手把手教你在 Mac 上运行 autoresearch"
- **内容特点**：偏向"如何用"，案例详细，配有大量截图和代码
- **反应速度**：慢于英文社区（首篇深度文章出现在发布 11 天后）

**英文社区（HackerNews/Twitter）：**
- **关注点**：技术细节、设计哲学、批判性讨论
- **典型讨论主题**：
  - "5 分钟评估是否会导致 overfitting to proxy metric"
  - "program.md 作为 DSL 的潜力和局限"
  - "agent 的'理解'是 pattern matching 还是因果推理"
- **内容特点**：偏向"为什么这样设计"，争议多，讨论深入
- **反应速度**：快（发布当天即有多个讨论帖）

**核心差异的背后：**

| 维度 | 中文社区 | 英文社区 |
|------|---------|---------|
| 主要动机 | 快速落地应用 | 理解底层原理 |
| 衍生方向 | 适配到本地硬件、中文教程 | 方法论批判、理论扩展 |
| 对 Karpathy 的定位 | "AI 大神发布新工具" | "同行研究员分享实验" |
| 讨论深度 | 应用层（how to use） | 设计层（why this design） |

**值得关注的观察：**
- AutoResearchClaw（UNC 实验室，美国）走的是"纵向深化"路线
- autoresearch@home（全球分布式协作）走的是"横向扩展"路线
- 中文社区更关注"怎么用在我的场景"，英文社区更关注"这个方法的天花板在哪"

这种差异不是优劣之分，而是反映了技术传播的两种模式：**应用导向 vs 研究导向**。两者互补，共同推动技术演化。

### 最值得关注的社区洞察（来源：HackerNews 高赞评论）

**洞察 1：autoresearch 的真正价值不在 nanochat 本身**

> "The most interesting thing isn't that the agent found a 11% improvement. It's that Karpathy spent 2 weeks designing the meta-setup. That's where the real research is."

（来源：HackerNews 讨论，231 points 帖子中的高赞评论）

**洞察 2：program.md 是被低估的创新**

> "Everyone is talking about the agent loop, but program.md is the real innovation. It's a DSL for research protocols. This could be bigger than autoresearch itself."

（来源：HackerNews 讨论）

**洞察 3：成功率 3% 不是问题，而是特征**

> "700 experiments, 20 successes = 3% success rate. That's actually how real research works. The difference is the agent can run 100 experiments while you sleep."

（来源：HackerNews 讨论）

### 未来衍生的可能方向（基于社区讨论）

| 方向 | 技术挑战 | 潜在影响 |
|------|---------|---------|
| **多模态研究**（图像/视频领域） | 评估指标更复杂，需要人类判断 | 扩展到计算机视觉、视频生成等领域 |
| **理论研究支持**（数学证明、算法设计） | 需要形式化推理能力，非试错可解决 | 可能需要符号推理与神经网络结合 |
| **跨领域协作**（生物、化学、物理） | 实验成本高、周期长、风险大 | 需要更可靠的代理指标和模拟器 |
| **自适应 program.md**（agent 学习改进研究协议本身） | 递归复杂度高，容易失控 | 终极自动化：agent 不仅做研究，还优化"如何做研究" |

---

## 素材索引

### 一手资料（全部来自 Karpathy 本人，S 级）

| 素材 | 来源 | 时间 | 核心内容 |
|------|------|------|---------|
| nanochat 发布推文 | X @karpathy | 2025-10-13 | nanochat 的定位、设计目标、性能数据 |
| nanochat 发布推文 thread #2 | X @karpathy | 2025-10-13 | GitHub 链接、Discussion 指引、示例对话 |
| nanochat Discussion #1 | GitHub | 2025-10-13 | 完整的技术 walkthrough，含训练配置和评估结果 |
| autoresearch 首次公开推文 | X @karpathy | 2026-03-06 | agent 迭代的初步结果，数据集选择的影响，元设计的洞察 |
| autoresearch Round 1 推文 | X @karpathy | 2026-03-10 | 6 大改进详情，通用化愿景，"all labs will do this" |
| autoresearch README | GitHub | 2026-03 | 核心思想、三文件架构、设计选择的亲述 |
| program.md | GitHub | 2026-03 | 完整的 agent 研究协议——Setup、Experiment Loop、日志规范 |

### 社区资料（A/B 级）

| 素材 | 来源 | 时间 | 核心内容 | 可靠性 |
|------|------|------|---------|--------|
| Karpathy：让大模型自动优化 nanochat，基本失败了 | 微信公众号 Daily Buffer | 2026-02-07 | autoresearch 之前的失败尝试，模型能力瓶颈 | A（引用 Karpathy 推文） |
| Andrej Karpathy 开源 autoresearch：AI 自己搞科研的时代来了？ | 微信公众号 Daily Buffer | 2026-03-17 | 社区反响（4万 Star）、auto-research skill 框架 | A（引用一手资料） |
| 从选题到论文一键生成：最新"论文虾"把 Karpathy 的 autoresearch 往前推了十步 | 微信公众号 | 2026-03-18 | AutoResearchClaw 详细介绍（UNC AIMING Lab，23 阶段，85% 成功率） | B（来源于项目文档） |
| HackerNews 搜索结果：autoresearch karpathy | HN Algolia API | 2026-03-22 | 19 个讨论帖，最热门"Scaling Karpathy's Autoresearch"（231 points, 94 comments） | A（公开 API，一手讨论） |
| HackerNews 社区讨论 | 多个讨论帖 | 2026-03 | autoresearch@home、WebGPU 版本、CPU 版本等衍生项目 | A（开发者直接讨论） |

### 关键引用索引（写手可直接使用）

| 编号 | 引用 | 出处 | 适用场景 |
|------|------|------|---------|
| Q1 | "你不再触碰 Python 文件，而是编程 program.md Markdown 文件——这就是你的'研究组织代码'" | autoresearch README | 范式转移的核心表述 |
| Q2 | "It's not novel, ground-breaking 'research' (yet), but all the adjustments are 'real'" | 推文 2026-03-10 | Karpathy 对成果的谨慎定位 |
| Q3 | "All LLM frontier labs will do this. It's the final boss battle." | 推文 2026-03-10 | 对行业影响的预判 |
| Q4 | "over the last ~2 weeks I almost feel like I've iterated more on the 'meta-setup'" | 推文 2026-03-06 | 人类角色转变的证据 |
| Q5 | "humans (optionally) contribute on the edges" | 推文 2026-03-10 | 终极愿景中人类角色 |
| Q6 | "any metric you care about that is reasonably efficient to evaluate... can be autoresearched" | 推文 2026-03-10 | 通用化判断标准 |
| Q7 | "If you run out of ideas, think harder" | program.md | agent 韧性的编码 |
| Q8 | "meat computers... synchronizing once in a while using sound wave interconnect in the ritual of 'group meeting'" | autoresearch README | 长期愿景的诗意表达 |
| Q9 | "Seeing the agent do this entire workflow end-to-end and all by itself as it worked through approx. 700 changes autonomously is wild" | 推文 2026-03-10 | Karpathy 的个人震撼 |
| Q10 | "All else being equal, simpler is better... removing something and getting equal or better results is a great outcome" | program.md | 简洁性标准 |
| Q11 | "a minimal, from scratch, full-stack training/inference pipeline of a simple ChatGPT clone" | 推文 2025-10-13 | nanochat 的定位 |
| Q12 | "This is on top of all the tuning I've already done over a good amount of time" | 推文 2026-03-10 | agent 超越有经验人类的证据 |

---

## 研究备注

### 信息缺口

1. **Round 2 及后续结果**：截至本研究时点（2026-03-20），Karpathy 尚未详细公布 Round 2 的结果细节。多 agent 协作的效果未知。
2. **具体的 agent 选择**：Karpathy 未在这些一手资料中公开说明使用了哪个 LLM 作为 agent。nanochat repo 有 .claude 目录，暗示可能使用了 Claude，但未确认。
3. **失败实验的详细分析**：700 次实验中只有 ~20 个成功（约 3% 成功率），其他 680 次实验的失败模式未公开。
4. **成本数据**：agent 运行 2 天的 GPU 成本和 API 调用成本未公开。
5. **program.md 的迭代历史**：Karpathy 花了两周优化 meta-setup，但中间版本未公开。
6. **ClimbMix goodharting 问题**：Karpathy 对 ClimbMix 数据集"slightly suspicious about goodharting"，但未深入分析。

### 可靠性评估

| 结论 | 置信度 | 依据 |
|------|--------|------|
| autoresearch 在 nanochat 上产生了真实的、可叠加的改进 | **高** | Karpathy 本人确认，数据明确（11% 改进），代码提交可审查 |
| 改进可迁移至更大模型 | **中高** | Karpathy 确认 depth=24 模型可迁移，但更广泛的迁移未验证 |
| program.md 的设计决策（极简约束 + 无限迭代）是关键成功因素 | **高** | 直接从一手资料（program.md 原文）分析得出 |
| 所有前沿 LLM 实验室都会采用类似方法 | **中** | Karpathy 的判断，逻辑合理，但缺乏其他实验室的公开信息 |
| program.md 范式将推广到 LLM 训练以外的领域 | **中** | Karpathy 提出了通用化条件，逻辑自洽，但缺乏实际案例 |
| agent 目前的研究能力局限于"调参 + bug 修复"级别 | **高** | Karpathy 自己承认 "not novel research yet"，Round 1 改进的具体内容支持此判断 |

### 建议写手重点关注的角度

1. **"从写代码到写 program.md"的范式转移**：这是最有深度、最有延展性的叙事线。不只是说"agent 能做研究了"，而是说"人类的角色变了，杠杆率变了"。

2. **program.md 的设计哲学深入拆解**：展示"如何为 agent 设计研究协议"不是一个简单的 prompting 问题，而是一种新的工程学。重点分析：极简约束原则、NEVER STOP 原则、简洁性标准、异常处理策略。

3. **"极简约束 + 无限迭代"的设计原则**：这是 autoresearch 最反直觉的地方——给 agent 更多自由不一定更好，恰当的约束反而释放了 agent 的效能。约束设计是一门学问。

4. **agent 发现的六大改进作为微型案例**：每一个改进都展示了 agent 在什么层面上能超越有经验的人类研究员。可以归纳为三类能力：bug 修复、遗忘调优、系统性搜索。

5. **递归性**：Karpathy 用 agent 研究 LLM 训练，而 agent 本身就是 LLM。人类在做"关于 agent 如何做研究的研究"。这里有一个深刻的递归结构值得展开。

6. **通用化的判断框架**：读者最关心的是"这跟我有什么关系"。帮他们判断自己的问题是否可以 autoresearch 化——给出适用条件矩阵。

7. **搜索空间边界的辩证分析**：数据集更换带来了最大改进，但那恰恰在 agent 的搜索空间之外。约束既是 autoresearch 能工作的原因，也是其天花板的来源。

8. **谨慎但不要低估**：保持 Karpathy 自己的谨慎态度（"not novel research yet"），同时展现他的激进预判（"all labs will do this"），让读者自己判断。

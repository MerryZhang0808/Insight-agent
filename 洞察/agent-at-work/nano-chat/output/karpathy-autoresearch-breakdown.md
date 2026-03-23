# Karpathy autoresearch 方法论拆解

> 基于 program.md、autoresearch README、nanochat discussions、X 推文的一手资料综合分析
> 整理日期：2026-03-19

---

## 一句话本质

> **把研究员 20 年的工作习惯编码成 Markdown，让 agent 代替自己做实验。**
> 人的角色从「做研究」变成「设计研究系统」。

---

## 两个仓库的关系

```
┌─────────────────────────────────────────────────────┐
│                    nanochat/                        │
│  ┌──────────────────┐    ┌───────────────────────┐  │
│  │ .claude/skills/  │    │ tasks/                │  │
│  │ read-arxiv-paper │    │ ARC / MMLU / GSM8K    │  │
│  │                  │    │ HumanEval / SpellingBee│  │
│  │ 输入侧：         │    │                       │  │
│  │ 论文消化工具     │    │ 验证侧：固定评测基准   │  │
│  └──────────────────┘    └───────────────────────┘  │
│           │                          ↑              │
│     knowledge/                       │              │
│     summary_xxx.md ─────────────────┤              │
│     （论文→nanochat 视角的启示）      │              │
└───────────────────────────────────── ┼ ─────────────┘
                                       │
┌──────────────────────────────────────┼─────────────┐
│              autoresearch/           │             │
│                                      │             │
│  program.md  ←  人类持续打磨         │             │
│      ↓                               │             │
│  train.py    ←  agent 唯一可改的文件  │             │
│      ↓                               │             │
│  val_bpb     ←  唯一判断标准 ────────┘             │
│      ↓                                             │
│  results.tsv ←  实验记录（不进 git）               │
└─────────────────────────────────────────────────────┘
```

---

## 三层工作流

```
Layer 1 · 文献输入
──────────────────────────────────────────────────────
  Karpathy 听说一篇论文
       ↓
  给 Claude 一个 arxiv URL
       ↓
  read-arxiv-paper skill 下载 TeX 源文件（不是 PDF）
       ↓
  生成 knowledge/summary_tag.md
  重点：不是"论文讲了什么"
       而是"对 nanochat 意味着什么实验 idea"


Layer 2 · 自主实验
──────────────────────────────────────────────────────
  LOOP FOREVER:
  ┌──────────────────────────────────────┐
  │  1. 看当前 git 状态                  │
  │  2. 想实验 idea，改 train.py         │
  │  3. git commit                       │
  │  4. uv run train.py（固定 5 分钟）   │
  │  5. 读 val_bpb 结果                  │
  │     ├─ 更低 → advance（保留 commit） │
  │     └─ 更高/相同 → git reset         │
  │  6. 记录到 results.tsv               │
  │  卡住？→ 读 knowledge/ 找灵感        │
  │  不停止，不问人                       │
  └──────────────────────────────────────┘


Layer 3 · 多维验证
──────────────────────────────────────────────────────
  autoresearch 发现的改进 → 合并到 nanochat 主分支
       ↓
  用 tasks/ 做全面评测
  ARC-E/C · MMLU · GSM8K · HumanEval · ChatCORE
       ↓
  验证：改进真的 generalize，不只是 val_bpb 好看
```

---

## 人机分工边界

| 人类负责 | Agent 负责 |
|---------|-----------|
| 决定关注哪些论文 | 想具体的实验 idea |
| 设计评测基准（tasks/） | 改 train.py 的代码 |
| 编写 program.md 协议 | 判断 keep / discard |
| 设定目标（val_bpb 最低） | 处理 crash 和 bug |
| 设定时间预算（5 分钟/次） | 循环直到被打断 |
| 定期看 results.tsv，判断方向 | 卡住时主动翻论文 |
| 打断实验 | —— |

**人出现的节点：开始前 + 结果出来后。中间全是机器。**

---

## 五个核心设计决策

### 1. 单一可量化目标

```
val_bpb（validation bits per byte）
  ↑
为什么选这个指标？
  · bits per byte 是 tokenizer-invariant（不同词表大小可比）
  · 单一数字 → agent 每次实验后立刻知道成功/失败
  · 没有模糊性 → NEVER STOP 成为可能
```

### 2. 固定时间预算 > 固定步数

```
❌ 固定步数的问题：
   大模型 vs 小模型，不同 batch size
   → 计算量完全不同 → 无法公平比较

✓ 固定 5 分钟的好处：
   · 所有实验在同一维度竞争
   · 1 小时 ≈ 12 次实验
   · 8 小时睡眠 ≈ 100 次实验
   · autoresearch 自动找"你的平台"的最优解
```

### 3. CAN / CANNOT 边界设计

```
CANNOT（锁死）                CAN（完全自由）
─────────────────────         ─────────────────────
prepare.py（只读）             train.py 里的一切：
evaluation harness             · 模型架构
安装新包                       · 优化器
                               · 超参数
                               · batch size
                               · 训练循环

设计逻辑：防止 reward hacking（直接改评测函数作弊）
边界越清晰 → agent 在边界内越敢大胆探索
```

### 4. git 做状态管理 + results.tsv 分离

```
git log = "什么有效"（代码变化历史）
results.tsv = "什么被试过"（实验数据记录）

两种知识性质不同，分开存：
  · results.tsv 不进 git（不污染代码历史）
  · 每次实验一个 commit（代码库始终在已知好状态）
  · 失败 → git reset（干净回滚）
```

### 5. Simplicity Criterion 写入价值观

```
AI 的默认倾向 → 做更多、加更多、复杂度膨胀

Karpathy 在 program.md 里显式注入：

  "0.001 val_bpb 提升 + 20 行 hacky 代码 → 不值得"
  "删代码得到同等结果 → 这是赢"
  "改善约 0 但代码更简洁 → 保留"

这不是技术约束，是在给 AI 的审美编程。
```

---

## Karpathy 花时间在哪

> *"over the last ~2 weeks I almost feel like I've iterated more on the 'meta-setup' where I optimize and tune the agent flows even more than the nanochat repo directly."*
> — Karpathy，2026-03-06 推文

```
传统研究员的时间分配：
  做实验 ████████████████████ 80%
  设计框架 ████ 20%

Karpathy 的时间分配（autoresearch 阶段）：
  打磨 program.md ████████████ 50%+
  看结果判断方向 ████████ 30%+
  做实验 ██ <20%（agent 做的）
```

**他的研究对象悄悄换了：从"怎么训更好的模型"变成了"怎么让 agent 更好地研究怎么训模型"。**

---

## Round 1 验证：agent 真的有用吗？

700 次自主实验后，agent 发现了这些 Karpathy **自己没找到**的问题：

| 发现 | 性质 |
|------|------|
| QKnorm 没有 scaler multiplier，attention 过于 diffuse | 设计疏漏 |
| Value Embeddings 没有加 regularization | 遗忘 |
| Banded attention 设置太保守 | 未调优 |
| AdamW betas 设置错误 | 参数错误 |
| Weight decay schedule 未调优 | 未调优 |
| 网络初始化未优化 | 未调优 |

**结果：Time-to-GPT-2 从 2.02h → 1.80h（-11%），全部改进可叠加，对大模型也 generalize。**

> *"It's not novel, ground-breaking 'research' (yet)"* — Karpathy 自评

agent 发现的是系统性的疏漏，不是突破性创新。但这些疏漏在手工调优中很难被全部找到。

---

## 这套方法能推广吗？

Karpathy 在 Round 1 推文里说：

> *"any metric you care about that is reasonably efficient to evaluate can be autoresearched by an agent swarm"*

**通用化条件：**

```
✓ 目标可以被量化（有 val_bpb 等价物）
✓ 评估速度足够快（5 分钟内能跑完一次实验）
✓ 有一个可修改的"train.py"（实验空间存在）
✓ 有一个不可改的"prepare.py"（评估标准固定）
```

**他的终极判断：**

> *"All LLM frontier labs will do this. It's the final boss battle."*

---

## 一手资料索引

| 文件 | 内容 |
|------|------|
| `source/program.md` | autoresearch agent 指令完整原文 |
| `source/autoresearch-readme.md` | autoresearch 仓库 README 完整原文 |
| `source/nanochat-discussion1.md` | nanochat 项目介绍 discussion 完整原文 |
| `source/karpathy-tweets.md` | 4 条关键推文完整原文 |

# autoresearch README

**来源：** https://github.com/karpathy/autoresearch
**作者：** karpathy，2026-03

---

*One day, frontier AI research used to be done by meat computers in between eating, sleeping, having other fun, and synchronizing once in a while using sound wave interconnect in the ritual of "group meeting". That era is long gone. Research is now entirely the domain of autonomous swarms of AI agents running across compute cluster megastructures in the skies. The agents claim that we are now in the 10,205th generation of the code base, in any case no one could tell if that's right or wrong as the "code" is now a self-modifying binary that has grown beyond human comprehension. This repo is the story of how it all began. -@karpathy, March 2026*

---

## 核心思想

给 AI agent 一个小但真实的 LLM 训练环境，让它自主实验一整夜。它修改代码，训练 5 分钟，检查结果是否改善，保留或丢弃，然后重复。你早上醒来看到实验日志，希望模型更好了。

训练代码是 nanochat 的简化单 GPU 实现。

**核心理念：你不再触碰 Python 文件，而是编程 `program.md` Markdown 文件——这就是你的"研究组织代码"。**

## 三个核心文件

- **`prepare.py`** — 固定常量、数据准备、评估。不修改。
- **`train.py`** — agent 编辑的唯一文件。模型、优化器、训练循环，一切皆可改。
- **`program.md`** — 一个 agent 的基础指令。人类编辑这个文件。

## 设计选择（Karpathy 亲自解释）

**单文件修改：** agent 只动 train.py。保持范围可控，diff 可审查。

**固定时间预算（5分钟）的两个好处：**
1. 实验直接可比，无论 agent 改了什么（模型大小、batch size、架构）
2. autoresearch 会找到在该时间预算内对你的平台最优的模型
（缺点：结果不能跨平台比较）

**自包含：** 无外部依赖（PyTorch + 少量小包），无分布式训练，无复杂配置。一个 GPU，一个文件，一个指标。

## 启动 agent

```
Hi have a look at program.md and let's kick off a new experiment! let's do the setup first.
```

program.md 本质上是一个超轻量级的"skill"。

## 小型机器支持建议（给想在 MacBook 上跑的人）

1. 换更低熵数据集（如 TinyStories）
2. 降低 vocab_size（8192 → 4096 → ... → 256 字节级）
3. 降低 MAX_SEQ_LEN（甚至到 256）
4. 降低 EVAL_TOKENS
5. 降低 DEPTH（默认 8，可试 4）
6. WINDOW_PATTERN 只用 "L"（去掉 banded attention）
7. 降低 TOTAL_BATCH_SIZE（到 2^14 ~16K）

## Notable forks

- MacOS: miolini/autoresearch-macos, trevin-creator/autoresearch-mlx
- Windows RTX: jsegov/autoresearch-win-rtx
- AMD: andyluo7/autoresearch

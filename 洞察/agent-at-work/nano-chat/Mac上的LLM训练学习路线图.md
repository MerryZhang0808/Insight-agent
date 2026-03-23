# Mac 上的 LLM 训练学习路线图

**针对配置：** Mac Studio M4 Max / 14核集显 / 36GB统一内存 / 4TB存储
**起点水平：** 对模型训练了解非常基础 / 根本不懂
**最终目标：** 理解完整的 LLM 训练流程（从 tokenizer 到对话模型）

---

## 为什么需要这个路线图？

**核心挑战：**
- nanochat 是完整的生产级系统（8000行代码），对零基础来说太陡峭
- nanochat 基于 NVIDIA CUDA，你的 Mac 用 Apple Silicon MPS，存在兼容性问题
- 直接啃 nanochat = 同时面对"概念不懂" + "代码复杂" + "环境适配"三重困难

**策略：**
分层递进，从能在 Mac 上跑的小项目开始，逐步建立概念和实践经验，最后再决定是否/如何上 nanochat。

---

## 学习路线总览

```
阶段 0: 概念基础（视频学习）
  ↓ 1-2周
阶段 1: 动手小项目（nanoGPT on Mac）
  ↓ 2-4周
阶段 2: 概念深化（理解完整流程）
  ↓ 1-2周
阶段 3: nanochat 探索（评估 + 选择路径）
  ↓ 按需进行
阶段 4: 进阶实践（深入某个方向）
```

**总时间估算：** 2-3 个月（业余时间，每周投入 5-10 小时）

---

## 阶段 0：概念基础（1-2周）

### 目标
理解"训练一个语言模型"到底在做什么，建立最基本的直觉。

### 必修资源

**1. Karpathy 的 GPT 从零构建视频（必看）**
- 标题：[Let's build GPT: from scratch, in code, spelled out](https://www.youtube.com/watch?v=kCc8FmEb1nY)
- 时长：约 2 小时
- 内容：从零手写一个小 GPT，逐行讲解
- 为什么重要：Karpathy 是最好的 AI 教育者，这个视频专为"不懂的人"设计

**2. 理解核心概念**

看完视频后，确保你能用自己的话解释：
- [ ] 什么是 token？为什么要把文本变成数字？
- [ ] 什么是 Transformer？
- [ ] 什么是 attention？为什么它重要？
- [ ] 什么是"训练"？损失函数是什么？
- [ ] 预训练 vs 微调的区别？

**3. 可选补充（如果视频看不懂）**
- 3Blue1Brown 的神经网络系列（数学直觉）
- StatQuest 的 Transformer 讲解（概念可视化）

### 验收标准
- 看完 Karpathy 视频，能画出"训练流程图"
- 理解"为什么模型能生成文本"
- 不急着动手，概念清楚了再进下一步

---

## 阶段 1：动手小项目 — nanoGPT on Mac（2-4周）

### 为什么选 nanoGPT？

| 特性 | nanoGPT | nanochat | 说明 |
|------|---------|----------|------|
| 代码量 | ~500行 | ~8000行 | 10倍差距 |
| 功能范围 | 只做预训练 | 完整流程 | 先学基础 |
| Mac 兼容性 | 社区验证过 | 未知 | 降低风险 |
| 训练时间 | 几小时 | 4小时起 | Mac 能胜任 |
| 学习曲线 | 平缓 | 陡峭 | 适合入门 |

### 具体操作步骤

#### Step 1: 环境准备（第1天）

```bash
# 1. 确认 Python 环境（推荐 3.10+）
python3 --version

# 2. 安装 PyTorch (支持 Apple MPS)
pip3 install torch torchvision torchaudio

# 3. 验证 MPS 可用
python3 -c "import torch; print(torch.backends.mps.is_available())"
# 应该输出: True

# 4. Clone nanoGPT
git clone https://github.com/karpathy/nanoGPT.git
cd nanoGPT
```

#### Step 2: 第一个实验 — 莎士比亚文本生成（第2-3天）

```bash
# 1. 准备数据集（只有1MB，很快）
python data/shakespeare_char/prepare.py

# 2. 开始训练（字符级模型，最小配置）
python train.py config/train_shakespeare_char.py

# 预期：
# - 训练会开始（看到 loss 逐步下降）
# - Mac Studio 36GB 内存非常够用
# - 可能需要几小时（看你的 depth/batch size）
```

**观察重点：**
- 终端输出的 loss 数字在变小 = 模型在学习
- 每隔一段时间会保存 checkpoint
- 显存/内存占用情况

#### Step 3: 生成文本（第3-4天）

```bash
# 训练几个 epoch 后，用模型生成文本
python sample.py --out_dir=out-shakespeare-char

# 预期：
# - 早期：乱码
# - 中期：像英文了
# - 后期：像莎士比亚的风格
```

**里程碑时刻：**
当你看到模型生成的文本从乱码变成"看起来像英语"的那一刻，你就理解了"训练"的本质。

#### Step 4: 调参实验（第1-2周）

尝试修改 `config/train_shakespeare_char.py`：

```python
# 实验1：增加模型大小
n_layer = 6  # 默认是 4，改成 6
n_head = 6   # 默认是 4，改成 6

# 实验2：调整学习率
learning_rate = 1e-3  # 默认 6e-4，试试更大/更小

# 实验3：改 batch size
batch_size = 32  # 默认 64，试试 32 或 128
```

**观察：**
- 哪些改动让训练更快？
- 哪些让生成质量更好？
- 哪些导致内存不够？

#### Step 5: 换数据集实验（第2-3周）

尝试训练其他数据：

```bash
# OpenWebText（更大的数据集，需要下载）
python data/openwebtext/prepare.py
python train.py config/train_gpt2.py

# 或者用你自己的文本数据
# 创建 data/mydata/ 目录，放入 .txt 文件
```

### 阶段 1 验收标准

- [ ] 成功在 Mac 上训练出能生成文本的模型
- [ ] 理解 loss 下降 = 模型在学习
- [ ] 能调整参数并观察效果变化
- [ ] 看懂 nanoGPT 的主要代码结构（train.py, model.py）
- [ ] 能解释"预训练在做什么"

### 常见问题

**Q: 训练很慢怎么办？**
- 减小 `n_layer` 和 `n_head`（模型变小）
- 减小 `batch_size`（每步处理更少数据）
- 减少 `max_iters`（少训练几轮）

**Q: MPS 报错怎么办？**
- 检查 PyTorch 版本是否最新
- 搜索 GitHub Issues："nanoGPT MPS"
- 如果实在不行，改用 CPU（慢但能跑）：
  ```python
  device = 'cpu'  # 在 config 文件里改
  ```

**Q: 内存不够怎么办？**
- 36GB 对 nanoGPT 来说非常充裕，不应该出现
- 如果真遇到，减小 `batch_size`

---

## 阶段 2：概念深化 — 理解完整流程（1-2周）

### 目标
从"只做预训练"（nanoGPT）到"理解完整 ChatGPT 训练流程"（nanochat 的理论基础）

### 学习清单

**1. 理解训练的各个阶段**

| 阶段 | 目的 | 输入 | 输出 | 你在 nanoGPT 做过吗？ |
|------|------|------|------|--------------------|
| tokenizer 训练 | 文本 → 数字映射 | 文本语料 | vocab.json | ✓（用的现成的） |
| pretrain（预训练） | 学习语言模式 | 大量文本 | base 模型 | ✓（这就是你做的） |
| midtrain（中训练） | 数据混合调优 | 高质量数据 | mid 模型 | ✗ |
| SFT（指令微调） | 学会听指令 | 对话数据 | 对话模型 | ✗ |
| RL（强化学习） | 优化回答质量 | 人类反馈 | 对齐模型 | ✗ |

**2. 深入理解你没做过的部分**

阅读资料：
- [ ] [Illustrating Reinforcement Learning from Human Feedback (RLHF)](https://huggingface.co/blog/rlhf)（HuggingFace 博客）
- [ ] nanochat 的 README 和 Discussion #1（理解完整流程）
- [ ] autoresearch 的 Research.md（理解现代训练方法）

**3. 对比 nanoGPT vs nanochat**

建立映射关系：

```
nanoGPT 你已经懂的：
- train.py → 训练循环
- model.py → Transformer 架构
- loss 计算 → 优化目标

nanochat 的扩展：
+ prepare.py → tokenizer + 数据准备
+ mid/SFT/RL 阶段 → 从"能说话"到"会对话"
+ Engine 类 → 推理优化（KV Cache）
```

### 阶段 2 验收标准

- [ ] 能画出完整训练流程图（tokenizer → ... → 对话模型）
- [ ] 理解为什么需要 SFT（预训练模型不会听指令）
- [ ] 理解为什么需要 RLHF（SFT 模型质量不够）
- [ ] 知道 autoresearch 在优化哪个阶段（pretrain）
- [ ] 清楚 nanoGPT 和 nanochat 的能力边界

---

## 阶段 3：nanochat 探索 — 评估 + 选择路径（1-2周）

### 第一步：评估 Mac 兼容性

**我可以帮你做的调研（需要时告诉我）：**
1. 去 nanochat GitHub 看代码：有没有硬编码 `.cuda()`？
2. 搜 Issues/Discussions：有人在 Mac 上跑过吗？
3. 评估适配难度：需要改多少代码？

**可能的结果：**
- ✅ 场景 A：已有人适配好 MPS，可以直接用
- ⚠️ 场景 B：需要改少量代码（几十处 device 设置）
- ❌ 场景 C：用了 CUDA 专属操作，Mac 跑不了

### 第二步：根据兼容性选择路径

#### 路径 A：Mac 能跑（场景 A/B）

**行动方案：**
```bash
# 1. Clone nanochat
git clone https://github.com/karpathy/nanochat.git
cd nanochat

# 2. 如果需要适配 MPS（场景 B）
# - 全局替换 .cuda() 为 .to(device)
# - 设置 device = 'mps' if torch.backends.mps.is_available() else 'cpu'

# 3. 从最小 depth 开始测试
python train.py --depth=8  # 或看文档的最小配置

# 4. 观察能否跑起来
```

**预期挑战：**
- 训练时间可能比 H100 慢很多（但能跑）
- 可能遇到 MPS 兼容性 bug（需要调试）

**投入时间：** 1-2 周摸索 + 若干周实际训练/学习

#### 路径 B：Mac 跑不了（场景 C）

**替代方案：**

**选项 1：租云 GPU（推荐）**
- 平台：RunPod / Lambda Labs / Vast.ai
- 配置：1×H100 或 A100
- 成本：$2-3/小时
- 用法：需要时租几小时，跑完就停
- 优点：能跑完整 nanochat，成本可控
- 适合：你已经通过 nanoGPT 建立了基础，想体验完整流程

**选项 2：继续深入 nanoGPT**
- 在 Mac 上深度玩 nanoGPT，足够学习核心概念
- 等 nanochat 社区出 Mac 适配版本
- 或等你有机会接触 NVIDIA GPU

**选项 3：读代码为主**
- Clone nanochat，重点读代码、理解架构
- 不实际训练，用 autoresearch 的 Research.md 理解实验结果
- 学习"设计"而非"运行"

### 第三步：深入 nanochat（如果走路径 A）

**学习重点（不需要全懂，选感兴趣的）：**

1. **tokenizer 部分**
   - 怎么训练一个 tokenizer？
   - BPE 算法如何工作？

2. **pretrain → midtrain 转换**
   - 为什么要 midtrain？
   - 数据配比怎么调？

3. **SFT 阶段**
   - 对话数据长什么样？
   - 怎么训练"听指令"？

4. **RLHF（如果有）**
   - Reward model 如何训练？
   - PPO 算法在做什么？

5. **autoresearch 机制**
   - program.md 如何设计研究协议？
   - agent 如何自主实验？

**实践建议：**
- 不要试图一次性跑完整流程（4 小时 + $100）
- 先跑最小配置（depth=8），验证流程
- 重点理解架构，不要陷入超参数调优

### 阶段 3 验收标准

- [ ] 清楚知道 nanochat 在你的 Mac 上是否可行
- [ ] 如果可行：至少成功跑通一个小规模实验
- [ ] 如果不可行：选定了替代方案（云 GPU / 深入 nanoGPT / 读代码）
- [ ] 理解 nanochat 的架构设计（至少知道每个文件在做什么）

---

## 阶段 4：进阶实践 — 深入某个方向（开放式）

### 目标
根据你的兴趣，在某个方向深入探索。

### 方向选择

**方向 1：深入 autoresearch 方法论**
- 研究 program.md 的设计哲学
- 尝试在 nanoGPT 上实现简化版 autoresearch
- 学习"如何设计 agent 研究协议"

**方向 2：优化训练效率**
- 学习混合精度训练（fp16/bf16）
- 理解 gradient accumulation
- 研究 Muon 优化器（nanochat 用的）

**方向 3：数据工程**
- 学习如何清洗/准备训练数据
- 尝试不同的数据配比
- 理解 tokenizer 对模型的影响

**方向 4：模型架构探索**
- 尝试修改 Transformer 架构（如 banded attention）
- 对比不同优化器（AdamW vs Muon）
- 复现 autoresearch 发现的 6 大改进

**方向 5：实际应用**
- 训练一个针对特定领域的小模型（如代码生成）
- 学习如何部署推理服务
- 研究量化和加速技术

### 项目示例

**初级项目：**
- 用 nanoGPT 训练一个"古诗生成器"
- 用 nanoGPT 训练一个"代码补全模型"（用 Python 代码数据集）

**中级项目：**
- 在 nanoGPT 基础上实现简单的 SFT（收集对话数据微调）
- 实现一个简化版 autoresearch（自动调参循环）

**高级项目（如果 nanochat 能跑）：**
- 完整训练一个小规模 ChatGPT 克隆
- 尝试改进 autoresearch 的 program.md
- 探索多 agent 协作优化

---

## 学习资源汇总

### 必备资源

**视频教程：**
- Karpathy "Let's build GPT" (2小时) - 必看
- Karpathy "Neural Networks: Zero to Hero" 系列 - 可选
- 3Blue1Brown "Neural Networks" 系列 - 补充数学直觉

**代码仓库：**
- [nanoGPT](https://github.com/karpathy/nanoGPT) - 阶段1主战场
- [nanochat](https://github.com/karpathy/nanochat) - 阶段3目标
- autoresearch（nanochat 的一部分）- 方法论学习

**文档和论文：**
- Attention Is All You Need（Transformer 原论文）- 可选
- HuggingFace RLHF 博客 - 理解 SFT/RL
- 本项目的 Research.md - 理解 autoresearch

### Mac 专属资源

**MPS (Metal Performance Shaders) 相关：**
- [PyTorch MPS 官方文档](https://pytorch.org/docs/stable/notes/mps.html)
- [Apple ML Compute](https://developer.apple.com/metal/pytorch/)
- GitHub 搜索："nanoGPT MPS" / "PyTorch M1"

**社区支持：**
- Reddit r/MachineLearning（搜"Apple Silicon"）
- PyTorch Discuss 论坛
- Karpathy 的 Twitter（他经常解答问题）

---

## 常见陷阱和注意事项

### 陷阱 1：想一口吃成胖子
- ❌ 错误：直接啃 nanochat 8000 行代码
- ✅ 正确：从 nanoGPT 500 行开始，逐步递进

### 陷阱 2：只看不做
- ❌ 错误：看了一堆视频/论文，没跑过代码
- ✅ 正确：边看边做，实践第一

### 陷阱 3：在环境问题上卡太久
- ❌ 错误：花几周解决 MPS 兼容性问题
- ✅ 正确：遇到环境问题超过2天搞不定 → 换方案（租云 GPU / 用 CPU）

### 陷阱 4：追求完美参数
- ❌ 错误：花大量时间调超参数，追求最优 loss
- ✅ 正确：关注理解流程，loss 下降就行

### 陷阱 5：跳过基础概念
- ❌ 错误：不理解 attention 就开始训练
- ✅ 正确：阶段 0 的概念基础必须扎实

---

## 时间规划建议

### 业余学习（每周 5-10 小时）

| 周数 | 阶段 | 主要任务 | 里程碑 |
|------|------|---------|--------|
| 第1-2周 | 阶段0 | 看 Karpathy 视频 + 理解基础概念 | 能解释"训练在做什么" |
| 第3周 | 阶段1 | nanoGPT 环境搭建 + 第一个实验 | 训练出莎士比亚生成器 |
| 第4-5周 | 阶段1 | 调参实验 + 换数据集 | 理解参数对模型的影响 |
| 第6周 | 阶段1 | 读 nanoGPT 代码，理解架构 | 能修改模型结构 |
| 第7-8周 | 阶段2 | 学习 SFT/RLHF 概念 + 读 nanochat 文档 | 理解完整训练流程 |
| 第9-10周 | 阶段3 | 评估 nanochat Mac 兼容性 + 选择路径 | 确定下一步方向 |
| 第11周+ | 阶段4 | 根据兴趣深入探索 | 开放式学习 |

### 全职学习（每周 20-30 小时）

上述时间可以压缩到 **1.5-2 个月**。

---

## 如何知道自己进步了？

### 阶段性检验

**第2周结束：**
- [ ] 能不看笔记解释：token、attention、loss、训练

**第6周结束：**
- [ ] 训练出了能生成连贯文本的模型
- [ ] 能看懂 nanoGPT 的核心代码
- [ ] 知道如何调整模型大小和训练参数

**第10周结束：**
- [ ] 理解 pretrain → SFT → RLHF 的完整流程
- [ ] 知道 autoresearch 在优化什么
- [ ] 对 nanochat 的可行性有明确判断

**3个月后：**
- [ ] 独立训练过至少 3 个不同的模型
- [ ] 能自己设计一个小规模训练实验
- [ ] 有信心阅读和修改训练代码
- [ ] 理解现代 LLM 训练的核心挑战

---

## 遇到困难怎么办？

### 技术问题

**搜索路径：**
1. 项目的 GitHub Issues（90% 问题都有人问过）
2. Stack Overflow / Reddit
3. Claude / GPT（贴代码问错误）

**求助清单：**
- PyTorch 官方论坛（MPS 相关问题）
- Karpathy 的 Twitter（他很活跃）
- 本项目的我（随时可以问）

### 概念问题

**理解困难时：**
1. 换个资源（视频看不懂试博客，博客看不懂试视频）
2. 降低难度（看不懂 Transformer 论文，先看科普视频）
3. 实践驱动（概念不懂，先跑代码，再回来看概念）

### 动力问题

**感觉卡住时：**
- 记录进展（每周写学习笔记）
- 降低预期（不需要成为专家，理解核心就好）
- 找到应用场景（为什么要学这个？解决什么问题？）

---

## 最后的建议

### 学习心态

**记住三点：**

1. **Karpathy 也是一步步学的**
   - nanochat 是他多年积累的结晶
   - 不要期望几个月就全懂

2. **实践 > 完美**
   - 代码能跑、能生成文本 = 成功
   - 不要纠结最优参数

3. **理解原理 > 记住细节**
   - 知道"为什么这样设计"比记住每个参数重要
   - 细节可以查，原理要真懂

### 何时寻求帮助

**随时可以问我（在这个项目里）：**
- nanochat 的 Mac 兼容性调研（我可以去看代码）
- 看不懂某段代码（可以一起读）
- 训练遇到错误（贴日志我帮你分析）
- 学习路线调整（根据实际进展优化计划）

### 成功的标志

**3个月后，如果你能做到以下任意一项，就算成功：**

- ✅ 独立训练一个能生成连贯文本的模型
- ✅ 理解 autoresearch 的设计哲学并能解释给别人听
- ✅ 修改 nanoGPT/nanochat 的某个模块并成功训练
- ✅ 设计一个自己的小规模训练实验

**最重要的：**
你不再觉得"模型训练"是黑魔法，而是清楚知道每一步在做什么。

---

## 更新记录

- 2026-03-22：创建初版，基于 nanochat/autoresearch 学习经验

---

**祝学习顺利！记住：慢即是快，基础扎实比速度重要。**

如果在学习过程中遇到任何问题，随时回到这个项目找我。

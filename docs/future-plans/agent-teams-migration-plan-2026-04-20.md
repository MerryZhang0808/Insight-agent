---
项目：Insight Agent · Codex sub-agent 轨道 SOP
阶段：双轨运行方案（实验线）
版本：v2
日期：2026-05-30
状态：B 轨道实验线 · 按需启用 · single-agent 主线并行打磨中
---

# Insight Agent · Codex Sub-Agent 轨道 SOP（v2）

> **定位更新**（2026-05-30）：本文档已从旧 Claude 多 agent 方案改造为 Codex sub-agent / delegation 方案。项目采用双轨：`single-agent`（A 轨道 · 主线 · 默认）+ `agent-teams`（B 轨道 · 实验线 · 按需启用）。默认选题走 A 轨道，只有 Merry 明确要求「走 agent-teams / 派团队并行」时才启用 B 轨道。

## 核心原则

B 轨道底层机制是 Codex sub-agent delegation，状态由 Team Lead、`brief.md` 和文件产物维护：

- **Team Lead 是唯一 orchestrator**：负责拆任务、spawn sub-agent、分配文件边界、整合结果、向 Merry 汇报。
- **sub-agent 做 bounded task**：每个 sub-agent 只拿一个清晰、可交付、可验证的任务。
- **并行只用于真正独立的工作**：不同研究议题、独立 fact-check、独立视觉 QA 可以并行；阻塞主路径的任务由 Team Lead 本地推进。
- **文件是主交接面**：Research / sources / Slides / presentation 是正式交接物；跨 agent 沟通由 Team Lead 摘要转发。
- **写入边界必须显式声明**：每个 sub-agent 只能写自己负责的文件，不回滚别人改动。
- **没有 sub-agent 工具就退回 A 轨道**：不硬凑多 agent，不用 shell 脚本模拟团队。

## 启用门槛

在声明 `mode: agent-teams` 前逐条确认：

- Merry 明确要求走 B 轨道，或明确要求派多个 researcher / agent 并行。
- 当前 Codex 会话可用 sub-agent / delegation 工具。
- 任务存在可拆分的独立子问题，且并行收益大于协调成本。
- Team Lead 能为每个 sub-agent 指定清晰输出和文件边界。
- Merry 接受实验线的不确定性：wall-clock 可能更快，但总 token 和协调成本可能更高。

不满足以上条件时，走 A 轨道。

## Team 结构

```
Team: insight-{选题}

Team Lead: 当前 Codex 主会话
  - 跟 Merry 沟通
  - 维护 brief.md
  - 拆任务和 spawn sub-agent
  - 整合产出
  - 执行最终质量门控

Sub-agents:
  - researcher-{议题}       议题级研究，写 sources-{议题}.md + research-{议题}.md
  - analysis-integrator     可选，辅助合并研究；默认由 Team Lead 本地合并
  - content-designer        内容设计与视觉产出；通常不和研究并行，等 Research.md 稳定后启动
  - fact-checker            可选，独立核查关键事实；只返回审核意见，不改正文
  - visual-qa               可选，检查 HTML/PPTX 视觉和引用一致性；只返回问题清单
```

## 任务拆分规则

### 可以 spawn 的任务

- 多个研究议题彼此独立：技术机制、商业格局、用户案例、争议风险等。
- fact-check 可以独立验证，不会改写作者文件。
- 视觉 QA 可以独立检查最终产物，不会修改代码。
- 某个明确补充研究问题：例如「只查 OpenCode 多 agent 实现细节」。

### 不该 spawn 的任务

- 下一步马上依赖它的阻塞任务。
- 需要持续和 Merry 共创方向的任务。
- 文件边界不清楚、容易和其他 agent 同时改同一文件的任务。
- 需要统一叙事判断的内容设计核心任务。content-designer 可作为单独 agent，但不要拆成 writer + ppt-expert。

## 标准流程

### Phase 0：大纲共创

Team Lead 本地完成：

1. 读取 `brief.md`、`user-profile.md`、`soul.md`。
2. 和 Merry 对齐研究意图、边界和不要什么。
3. 在 `brief.md` 写入：
   - `mode: agent-teams`
   - `complexity`
   - 研究大纲
   - sub-agent 拆分方案
   - 文件写入边界

Phase 0 不 spawn，避免方向没定就并行发散。

### Phase 1：并行研究

Team Lead 按议题 spawn `researcher-{议题}`。

每个 researcher 的任务模板：

```text
你是 researcher-{议题}。
目标：围绕 {议题} 完成独立研究。
必须读取：brief.md、.agents/skills/research-methodology/SKILL.md，以及对应 methodology。
写入边界：只允许写 output/sources-{议题}.md、output/research-{议题}.md、source/imported/{议题}/。
禁止修改：brief.md、output/Research.md、其他 researcher 文件、Slides.md、presentation.html。
输出要求：所有判断必须能溯源到 sources-{议题}.md 的 S# 条目；最终回复列出写入文件和仍有疑问。
注意：你不独占工作区，不要回滚或覆盖别人改动。
```

Team Lead 在 sub-agent 运行期间做非重叠工作：

- 整理 brief 状态。
- 准备合并框架。
- 补充全局素材库索引。
- 不重复 researcher 已被派发的研究任务。

### Phase 2：研究合并

默认由 Team Lead 本地完成，必要时可 spawn `analysis-integrator` 做只读辅助。

产出：

- `output/Synthesis-Notes.md`
- `output/Research.md`

合并规则：

- 先合并 `sources-*`，再合并 `research-*`。
- 对重复 URL 去重，对冲突来源显式标注。
- Research.md 只引用项目内 sources 编号。
- 对信息缺口写明「已知未知」，不要用顺滑文字糊过去。

### Phase 3：R1 审核

可选 spawn `fact-checker`，也可由 Team Lead 使用 `editorial-review` skill 本地审。

fact-checker 任务边界：

```text
你是 fact-checker。
目标：审核 output/Research.md 的 3-5 个关键事实声明。
只读文件，不修改任何文件。
输出：APPROVE / REVISE + P0/P1/P2 问题清单 + 每条事实的验证状态。
```

P0 必须回到 researcher 或 Team Lead 修正后重新审。

### Phase 4：内容设计

通常由 Team Lead 或单个 `content-designer` sub-agent 执行，不拆成 writer 和 ppt-expert。

写入边界：

- `output/Slides.md`
- `output/presentation.html` 或 `output/*.pptx`
- 必要的本地辅助脚本（如 `output/package.json` / `generate-ppt.js`）

要求：

- 必须读取 `output/Research.md` 和 `.agents/skills/content-designer/SKILL.md`。
- 不产出独立 `Article.md`。
- 发现研究支撑不足时，向 Team Lead 返回明确补充研究问题，由 Team Lead 决定是否 spawn 补充 researcher。

### Phase 5：R2/R3 审核与视觉 QA

R2 审核 `Slides.md`，R3 审核最终视觉产物。

可选并行：

- `chief-editor`：按 `editorial-review` 做内容审核。
- `visual-qa`：检查 HTML/PPTX 的视觉、引用、交互、移动端/桌面端问题。

两者都只返回问题清单，不直接改作者文件。修改由 content-designer 或 Team Lead 执行。

## Team Lead 编排协议

### spawn 前检查

每次 spawn 前，Team Lead 必须明确：

- 这个任务是否真的可并行。
- 这个任务的输出文件是什么。
- 这个 sub-agent 不允许碰哪些文件。
- 主会话接下来能做什么非重叠工作。

### wait 策略

- 不 reflexively wait。
- 只有下一步被 sub-agent 结果阻塞时才 wait。
- 多个 researcher 并行时，优先等「任一完成」来推进合并框架；全部完成后再写最终 Research.md。

### 整合策略

- 不盲信 sub-agent 结果。
- 快速检查文件是否存在、引用是否完整、是否越界改文件。
- 将 sub-agent 的最终回复摘要写入 brief.md 的「进展状态」。
- 有冲突时由 Team Lead 决策，不让 sub-agent 互相争抢。

## brief.md 建议结构

B 轨道项目的 `brief.md` 建议增加：

```markdown
## B 轨道编排

### Sub-agent 拆分
| agent | 任务 | 写入文件 | 状态 |
|-------|------|----------|------|
| researcher-tech | 技术机制 | output/sources-tech.md / output/research-tech.md | pending |

### 文件写入边界
- Team Lead：brief.md、output/Research.md、output/Synthesis-Notes.md
- researcher-*：各自 sources/research 文件
- content-designer：output/Slides.md、output/presentation.html
- reviewer / visual-qa：只读，不写文件

### 跨 agent 问题
- [ ] {问题} → 指派给 {agent}
```

## 回退机制

出现以下情况，立刻回退 A 轨道：

- sub-agent 工具不可用。
- sub-agent 连续两次越界写文件或产出不可整合。
- 研究方向在 Merry 反馈后发生大幅变化。
- 并行协调成本明显超过收益。

回退时：

1. Team Lead 停止新增 spawn。
2. 汇总已有有效产出。
3. 在 `brief.md` 记录「B 轨道回退原因」。
4. 用 single-agent 流水线继续完成项目。

## 成熟度指标

B 轨道可以升级为稳定选项前，至少满足：

- 跑过 3-5 个不同复杂选题。
- 每次 sub-agent 写入边界都清晰，无严重文件冲突。
- 比 A 轨道明显减少 wall-clock 或返工。
- chief-editor / visual-qa 能稳定发现真实问题，而不是制造噪音。
- Merry 认为最终质量没有因为并行而变散。

## 下一步

1. A 轨道继续作为默认主线。
2. B 轨道只在 Merry 明确要求时试跑。
3. 每个 B 轨道项目结束后复盘：哪些任务适合 spawn、哪些应该留在 Team Lead 本地、哪些 skill 需要补规则。
4. 将稳定经验回流到 `AGENTS.md`、`soul.md` 和对应 skill。

---
name: run-trace-template
description: 每个内容项目的执行轨迹模板，用于 R4 Retrospective / 经验沉淀阶段。
---

# Run-Trace 模板

> 使用方式：每个选题项目完成时，将本模板复制为该项目的 `output/Run-Trace.md`。Run-Trace 记录项目过程事实和沉淀建议，不直接改写长期规则。

```markdown
---
项目：[选题名称]
阶段：R4 Retrospective / 经验沉淀
版本：v1（首次提交）
日期：YYYY-MM-DD
---

# [选题名称] · Run-Trace

## 1. 项目目标

- Merry 原始意图：
- 运行轨道：single-agent / agent-teams
- 复杂度：low / medium / high
- 最终交付物：
- 成功标准：

## 2. 执行路径

| 阶段 | 输入 | 执行动作 | 输出 | 状态 |
|------|------|----------|------|------|
| R1 研究 | brief.md / source/ |  | output/Research.md | APPROVE / REVISE |
| R2 分镜 | output/Research.md |  | output/Slides.md | APPROVE / REVISE |
| R3 视觉 | output/Slides.md |  | output/presentation.html 或 *.pptx | APPROVE / REVISE |
| R4 复盘 | Run-Trace / 审核意见 / Merry 反馈 | 提炼可复用经验 | 沉淀建议清单 | 待 Merry approve |

## 3. 研究路径与关键来源

| 议题 | 关键来源 | 来源等级 | 支撑的判断 | 是否可复用 |
|------|----------|----------|------------|------------|
|  |  | S/A/B/C |  | 是 / 否 |

## 4. 返工与决策记录

| 时间 | 阶段 | 触发原因 | 修改动作 | 结果 | 可复用教训 |
|------|------|----------|----------|------|------------|
| YYYY-MM-DD | R1/R2/R3 |  |  |  |  |

## 5. chief-editor 审核摘要

### R1 审核
- 结论：
- P0/P1/P2：
- 已修复：
- 未修复风险：

### R2 审核
- 结论：
- P0/P1/P2：
- 已修复：
- 未修复风险：

### R3 审核
- 结论：
- P0/P1/P2：
- 已修复：
- 未修复风险：

## 6. Merry 反馈摘要

| 时间 | 反馈原话 / 摘要 | 影响阶段 | 执行动作 | 是否形成长期规则候选 |
|------|----------------|----------|----------|----------------------|
| YYYY-MM-DD |  | R1/R2/R3/R4 |  | 是 / 否 |

## 7. 最终沉淀建议

> 只提出建议，不直接写入长期规则。所有写入必须经 Merry approve。

| 建议 | 证据 | 建议写入位置 | 理由 | 状态 |
|------|------|--------------|------|------|
|  | Run-Trace 第 X 节 / 审核意见 / Merry 反馈 | user-profile.md / soul.md / .agents/skills/... / 洞察/经验库/... / .agents/evals/... / 洞察/素材库/... |  | 待 Merry approve |

## 8. 不沉淀项

| 观察 | 不沉淀原因 |
|------|------------|
|  | 单次项目特例 / 证据不足 / 时效性太强 / 与既有规则重复 |

## 9. R4 结论

- 本项目最值得复用的经验：
- 本项目不应过度泛化的地方：
- 建议 Merry approve 的写入项：
- 需要 Merry 决策的问题：
```

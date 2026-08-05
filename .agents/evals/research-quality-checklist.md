---
name: research-quality-checklist
description: R1 研究质量 eval checklist，供 chief-editor 或 Team Lead 审核 Research.md 与项目素材库。
---

# 研究质量 Checklist

## 使用场景

用于 R1 审核 `output/Research.md`、`output/sources-*.md`、`output/research-*.md`。结论分为 `PASS` / `REVISE` / `BLOCKED`。

## 必检项

- [ ] `brief.md` 中 Merry 的意图已被研究问题覆盖，不只是复述选题。
- [ ] 每个核心判断都能追溯到 `sources-*.md` 的具体来源编号。
- [ ] 关键数据包含来源、发布时间或抓取时间；没有「数据显示」「据报道」这类无主语来源。
- [ ] S/A 级关键来源已优先使用，B/C 级来源没有承担核心论证。
- [ ] 关键事实、时间线、数字对比至少抽查 3 条，并记录验证结果。
- [ ] 存在争议的议题保留了多方观点，没有强行调和。
- [ ] 信息缺口被明确标注，并说明是否影响结论。
- [ ] 研究结论区分事实、推断、判断，不把推断写成事实。
- [ ] 高分素材没有被遗漏在素材库里无人引用。
- [ ] 如有全局素材库候选，已说明复用价值，而不是把本项目素材全量搬运。

## 阻塞条件

- 核心事实与来源矛盾。
- 关键数据无来源。
- 研究结论无法从素材推出。
- Merry 明确关心的问题未覆盖。

## 输出格式

```markdown
## Research Eval

- 结论：PASS / REVISE / BLOCKED
- 主要风险：
- 必改项：
- 可选优化：
- 可进入 R2：是 / 否
```

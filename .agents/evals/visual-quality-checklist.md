---
name: visual-quality-checklist
description: R3 视觉质量 eval checklist，供 chief-editor 或 Team Lead 审核 presentation.html、PPTX 或单页 HTML。
---

# 视觉质量 Checklist

## 使用场景

用于 R3 审核 `output/presentation.html`、`output/*.pptx` 或 `output/pages/*.html`。

## 必检项

- [ ] 视觉稿能独立讲清核心故事，不依赖作者口头解释。
- [ ] 每页主视觉服务于理解，不只是装饰。
- [ ] 数据、流程、对比、机制各自选择了合适的视觉表达。
- [ ] 关键数据旁边有来源或来源标签。
- [ ] 重要文字无溢出、遮挡、过密、对比度不足。
- [ ] 单页信息量适中：读者 5-10 秒内能抓住主判断。
- [ ] 图和文字互补，不重复堆同一段信息。
- [ ] 交互或动效不干扰阅读，关键内容在静态截图中也能理解。
- [ ] 移动端或窄屏基础可读；如只面向 16:9 放映，已在 brief 或 README 中说明。
- [ ] 视觉风格与内容类型匹配：研究卡、机制图、演示页、长图不混用错误语法。

## 阻塞条件

- 页面空白、无法打开或关键资源缺失。
- 关键事实或数据在视觉稿中被误写。
- 大面积文字溢出、遮挡或不可读。
- 视觉表达改变了原本的研究判断。

## 输出格式

```markdown
## Visual Eval

- 结论：PASS / REVISE / BLOCKED
- 视觉主判断：
- 必改页面：
- 可选优化：
- 可提交 Merry：是 / 否
```

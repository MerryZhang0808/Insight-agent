# Vibe Coding 的一年 -- 演示文稿

## 项目介绍

基于深度长文《Vibe Coding 的一年：从 Meme 到工程范式，从狂欢到清醒》制作的专业 HTML 演示文稿。从 Karpathy 提出 vibe coding 到 Peter Steinberger 的 "vibe coding is a slur"，梳理 12 个月间 AI 编程从概念到工程范式的完整演化。

## 技术栈

- HTML5 + CSS3（CSS Variables / Grid / Flexbox / clamp()）
- GSAP 3.12 -- Keynote 风格动效（Dissolve / Push / Zoom / Stagger / Counter）
- ECharts 5.5 -- 数据可视化（OpenClaw vs React 增长对比折线图）
- html2canvas + jsPDF -- PDF 导出
- 单文件架构，零构建依赖

## 使用方法

1. 用浏览器打开 `presentation.html`
2. 键盘左右箭头 / 空格翻页，也支持触摸滑动
3. 点击右下角 PDF 按钮导出为横向 16:9 PDF

## 文件结构

```
.
├── Article.md            # 源长文（writer 产出）
├── Slides.md             # 分镜方案（12 幕）
├── presentation.html     # 最终演示文稿
└── README.md             # 本文件
```

## 分镜概览

| 幕次 | 布局 | 核心信息 |
|------|------|----------|
| S1 | 封面 | 主题与张力建立 |
| S2 | Grid-2 | 概念的诞生与"死亡"：Karpathy vs Peter |
| S3 | Timeline | Peter Steinberger 人生弧线 |
| S4 | Grid-3 | OpenClaw 架构创新（Gateway / Queue / Snapshot） |
| S5 | Grid-2 | 双系统 Memory 与自修改能力 |
| S6 | ChartFocus | OpenClaw vs React 增长数据 |
| S7 | Grid-2 | Pi SDK 4 工具 vs MCP 膨胀 |
| S8 | DataFirst | Peter 生产力数据与验证范式 |
| S9 | Grid-3 | 验证方法论三支柱 |
| S10 | DataFirst | 安全数据与 Agent 悖论 |
| S11 | Grid-3 | 三条路径分化 |
| S12 | 封面式 | Less Is More 结语 |

## 浏览器兼容性

- Chrome 90+ / Edge 90+ / Firefox 90+ / Safari 15+
- 推荐使用 Chrome 以获得最佳动效体验

## 设计语言

Dark + Grid 技术美学 + Keynote 动效，纯黑背景 + 科技绿强调色（#00ff88），16:9 舞台比例。

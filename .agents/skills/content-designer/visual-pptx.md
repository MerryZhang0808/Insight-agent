# PPTX 文件生成设计模式

## 适用场景

- 从可视化图（HTML/SVG）转换成 PPTX
- 需要分享给没有浏览器环境的受众
- 需要 PowerPoint/WPS 兼容的演示文稿
- 静态展示优先，不需要复杂交互和动画

**与 HTML 演示的区别**：
- HTML 演示（ppt-generator.md）：GSAP 动画、交互丰富、Web 展示
- PPTX 文件（本文档）：静态为主、兼容性强、便于分享传播

---

## 成功案例

### 案例 1：余一 Agent 分工架构（2026-03-24）

**源文件**：`洞察/agent-at-work/余一/output/yuyi-agent-division-v2.html`
**输出**：4 页 PPTX，106KB

**任务**：将单页 SVG 架构图转换成多页 PowerPoint 演示文稿

**设计要点**：

#### 1. 色彩系统（暗色科技风）
```javascript
const colors = {
  bg: "0a0a0a",        // 深黑背景
  primary: "00ff88",   // 绿色（人类余一、常规操作）
  secondary: "00d4ff", // 蓝色（AI 余一、执行）
  accent: "ff4444",    // 红色（PUA、核心工作）
  orange: "ff8800",    // 橙色（逼反思）
  purple: "ff00ff",    // 紫色（送学习、进化）
  text: "e0e0e0",      // 主文字
  textDim: "999999",   // 次要文字
  cardBg: "1a1a1a"     // 卡片背景
};
```

**颜色编码原则**：
- **边框颜色 = 信息重要度**
  - 红色边框 → 核心工作（PUA 三部曲）
  - 绿色边框 → 常规任务
  - 蓝色边框 → 决策与验收
  - 紫色边框 → 自我进化

#### 2. 布局模式

**幻灯片 1 - 标题页**：
- 居中对齐
- 多层文字模拟渐变效果（PPTX 不支持文字渐变）
- 副标题用斜体 + 灰色降低视觉权重
- 装饰线（细横线）增强设计感

**幻灯片 2 - 对比架构页**：
- 左右分栏（人类 vs AI）
- 中间异步沟通文件（枢纽）
- 简化箭头（用 `ShapeType.rightArrow` 替代复杂 SVG）
- 每侧 3 个卡片堆叠（职责分层）

**幻灯片 3 - 卡片详解页**：
- 三栏并列（PUA 三部曲）
- 大 emoji 图标（60pt）
- 彩色边框区分类别
- 要点列表（14pt，左对齐）

**幻灯片 4 - 总结页**：
- 2x2 网格（四个核心原则）
- 顶部金句框（红色边框高亮）
- 底部最终目标（蓝色边框）

#### 3. 信息架构转换

**从单页到多页的拆解逻辑**：
```
单页 HTML（1400x950 SVG）
    ↓
标题页：提炼主题 + 副标题
    ↓
架构页：保留左中右布局，简化交互箭头
    ↓
详解页：提取核心概念（PUA 三部曲），放大展示
    ↓
总结页：抽象出底层原则，2x2 卡片呈现
```

**拆解原则**：
1. 每页聚焦一个核心概念
2. 标题页必不可少（建立第一印象）
3. 复杂架构先呈现全貌，再详解局部
4. 最后一页总结抽象原则

---

## 设计原则

### 色彩使用

**有限色盘策略**：
- 选择 2-3 主色（绿/蓝/红）
- 背景用深色增强专业感（#0a0a0a）
- 卡片背景用半透明灰（#1a1a1a）
- 避免过多颜色造成视觉混乱

**色彩对比度**：
- 文字 vs 背景：至少 7:1（AAA 级）
- 边框宽度：核心内容 2-2.5pt，常规 1.5pt
- 用不透明度模拟发光效果（PPTX 限制）

**颜色语义化**：
- 绿色 = 正向/常规/人类主导
- 蓝色 = 信息/执行/AI 主导
- 红色 = 警示/核心/重点
- 紫色 = 进化/学习/循环
- 橙色 = 过渡/反思/中间态

### 布局策略

**常见布局类型**：
1. **左右对比**：人 vs AI、Before vs After
2. **三栏卡片**：并列概念、特性对比
3. **2x2 网格**：四个原则、象限分析
4. **中心枢纽**：流程图、交互关系
5. **单页完整架构**（推荐）：三列对比 + 底部总结，一页看清全貌

#### 单页完整架构设计模式（最佳实践）

**适用场景**：
- 对比型内容（人 vs AI、角色分工、Before vs After）
- 需要一眼看清整体逻辑
- 作为核心页，后续可选详解页

**布局规范**：
```
┌─────────────────────────────────────────────┐
│ 品牌区（可选）                               │
│ Logo + 头像 + 权威性声明                     │
├─────────────────────────────────────────────┤
│ 标题居中                                     │
├──────────┬──────────────┬───────────────────┤
│ 介绍/背景 │  主体 A      │   主体 B          │
│  20%     │   40%        │    40%            │
│          │              │                   │
│ • 核心问题│ ① 职责1      │ ① 职责1           │
│ • 为什么  │ ② 职责2      │ ② 职责2           │
│          │ ③ 职责3      │ ③ 职责3           │
│          │   ↓  ←──箭头连接─→  ↓             │
├──────────┴──────────────┴───────────────────┤
│ 总结条（底部，0.5-0.7 英寸高）               │
│ 核心洞察的一句话总结                         │
└─────────────────────────────────────────────┘
```

**三列分配原则**：
- 左列（介绍）：简短背景、核心问题、为什么重要（20% 宽度）
- 中列（主体A）：第一个角色的职责、特点（40% 宽度）
- 右列（主体B）：第二个角色的职责、特点（40% 宽度）
- 连接元素：箭头/虚线，**不占独立列**

**品牌元素放置**：
- Logo：左上角（0.5, 0.3）或右上角
- 头像：Logo 旁边或下方，圆形，1-1.5 英寸
- 权威性声明：Logo/头像下方，小字（"3000小时实践"/"10年经验"）

**底部总结条**：
- 高度：0.5-0.7 英寸
- 边框：用强调色（红色/主色）
- 内容：核心洞察的一句话总结，字号 14-18pt

#### 数据指标卡片设计模式（研究/实验报告必备）

**适用场景**：
- 实验报告、研究成果、项目总结
- 需要突出关键数字（实验次数、时间投入、改进幅度、成本等）
- A/B 测试结果、性能优化成果

**设计规范**：
```
┌──────────┐
│   700+   │  ← 大号数字（48-72pt，粗体）
│ 次实验   │  ← 小字说明（10-14pt）
└──────────┘
```

**卡片布局**：
- 每个卡片 1:1 或 1:1.2 比例（正方形或略高）
- 大号数字（48-72pt）+ 小字说明（10-14pt）
- 边框用颜色编码（正向=绿、中性=黄、负向但好=绿）

**数字格式**：
- 整数：700+（加号表示"超过"）
- 百分比：-11%（负数可能是好事，如改进幅度）
- 时间：20 天、3 个月
- 货币：$100、¥1000

**颜色语义**：
- 绿色（#00ff88）：成功、改进、正向指标
- 黄色/橙色（#ffd166）：中性、时间、次数
- 红色（#ff4444）：警示、成本、负向指标（谨慎使用）
- 蓝色（#00d4ff）：信息、状态、中立

**排列方式**：
- 垂直堆叠（右上角，3-4 个卡片）
- 横向并排（顶部，2-3 个卡片）
- 避免超过 5 个（信息过载）

**代码示例（PPTX）**：
```javascript
const dataCards = [
  { value: "700+", label: "次实验", color: "ffd166" },
  { value: "20", label: "天探索", color: "ffd166" },
  { value: "-11%", label: "改进幅度", color: "00ff88" }
];

dataCards.forEach((card, i) => {
  const x = 7 + (i * 1.2);
  const y = 1;

  slide.addShape(pres.ShapeType.rect, {
    x: x, y: y, w: 1, h: 1,
    fill: { color: "1a1a1a" },
    line: { color: card.color, width: 2 }
  });

  slide.addText(card.value, {
    x: x + 0.1, y: y + 0.2, w: 0.8, h: 0.4,
    fontSize: 48, bold: true, color: card.color, align: "center"
  });

  slide.addText(card.label, {
    x: x + 0.1, y: y + 0.65, w: 0.8, h: 0.25,
    fontSize: 12, color: "888888", align: "center"
  });
});
```

**代码示例（HTML/SVG）**：
```html
<!-- 数据指标区域（右上角） -->
<g id="metrics" transform="translate(1050, 40)">
  <rect x="0" y="0" width="110" height="80" rx="6"
        fill="#1a1a1a" stroke="#ffd166" stroke-width="2"/>
  <text x="55" y="40" text-anchor="middle"
        font-size="42" fill="#ffd166" font-weight="700">700+</text>
  <text x="55" y="65" text-anchor="middle"
        font-size="11" fill="#888">次实验</text>
</g>
```

#### 研究成果展示模板

**与普通技术文档的区别**：
| 维度 | 技术文档/机制图 | 研究成果展示 |
|------|----------------|-------------|
| 头像 | SVG 简化图标 | 真实照片 |
| 数据 | 埋在文字说明里 | 突出显示（卡片） |
| 布局 | 信息密集 | 分区清晰 |
| 总结 | 可选 | 必需 |
| 调性 | 工具化/说明性 | 故事化/成果性 |

**布局结构**：
```
┌─────────────────────────────────────────┐
│ 左上：研究者 + 背景                      │
│ (头像 + 姓名 + 研究主题 + 时间)          │
├─────────────────┬───────────────────────┤
│ 左侧：方法/流程  │ 右上：关键数据指标     │
│ (列表或简化图)   │ (700+ / 20天 / -11%)   │
├─────────────────┼───────────────────────┤
│ 中间：核心机制   │ 右下：设计原则/洞察   │
│ (流程图)         │ (2-3 个关键点)         │
├─────────────────┴───────────────────────┤
│ 底部：核心洞察（一句话总结）             │
└─────────────────────────────────────────┘
```

**设计要点**：
- 左上品牌区：建立权威性和真实感
- 右上数据区：立刻展示成果
- 中间流程区：简化说明"怎么做的"
- 底部总结：升华到方法论/洞察层面

**间距规范**：
```javascript
// pptxgenjs 单位：英寸
margins: {
  top: 0.5,
  bottom: 0.5,
  left: 0.5,
  right: 0.5
}

gaps: {
  cardSpacing: 0.2,   // 卡片间距
  sectionGap: 0.3,    // 段落间距
}
```

**对齐原则**：
- 标题居中，正文左对齐
- 卡片网格用 Flexbox 思维（等宽/等间距）
- 图标和文字基线对齐

### 文字层级

**字号系统**：
```javascript
fontSize: {
  h1: 54,      // 主标题（标题页）
  h2: 36,      // 页标题
  h3: 28,      // 卡片标题
  h4: 20,      // 小节标题
  body: 16,    // 副标题/角色描述
  text: 14,    // 正文
  caption: 12, // 标注/说明
  small: 11    // 细节/来源
}
```

**颜色系统**：
```javascript
textColor: {
  title: colors.primary,      // 标题用主色
  subtitle: colors.textDim,   // 副标题降低权重
  body: colors.text,          // 正文浅色
  caption: colors.textDim,    // 标注灰色
  highlight: colors.accent    // 强调用强调色
}
```

**字重与样式**：
- 标题：bold + 主色
- 正文：regular + 浅色
- 强调：bold + 强调色
- 禁用下划线和全大写（降低可读性）

### 图标与装饰

**Emoji 优于 SVG**：
- PPTX 对 SVG 支持有限
- Emoji 渲染一致，兼容性好
- 大号 Emoji（60pt）可作为视觉锚点

**装饰元素**：
- 细横线（0.03-0.05 英寸）分隔区域
- 圆角矩形（rx: 8-15）增强亲和力
- 避免过度装饰（留白是设计）

---

## 技术实现（pptxgenjs）

### 基础配置

```javascript
const pptxgen = require("pptxgenjs");
let pres = new pptxgen();

// 元数据
pres.author = "Insight Agent";
pres.title = "演示标题";
pres.subject = "主题描述";

// 添加幻灯片
let slide = pres.addSlide();
slide.background = { color: "0a0a0a" };
```

### 形状与边框

```javascript
// 卡片背景
slide.addShape(pres.ShapeType.rect, {
  x: 0.5,      // 左边距（英寸）
  y: 1.5,      // 上边距
  w: 3,        // 宽度
  h: 2,        // 高度
  fill: { color: "1a1a1a" },           // 填充色
  line: { color: "00ff88", width: 2 }  // 边框
});

// 圆角矩形
slide.addShape(pres.ShapeType.rect, {
  x: 1,
  y: 2,
  w: 8,
  h: 1,
  fill: { color: "1a1a1a" },
  line: { color: "ff4444", width: 2.5 },
  rx: 10  // 圆角半径（像素）
});
```

### 文字排版

```javascript
slide.addText("标题文字", {
  x: 1,
  y: 1,
  w: 8,
  h: 0.6,
  fontSize: 36,
  bold: true,
  color: "00ff88",
  align: "center",
  valign: "middle"
});

// 多行文字
slide.addText("• 第一条\n• 第二条\n• 第三条", {
  x: 1,
  y: 2,
  w: 7,
  h: 1,
  fontSize: 14,
  color: "e0e0e0",
  bullet: false,      // 自定义项目符号时设为 false
  lineSpacing: 20     // 行间距（pt）
});
```

### 箭头连接

```javascript
// 简单箭头（替代复杂 SVG）
slide.addShape(pres.ShapeType.rightArrow, {
  x: 3.6,
  y: 3.35,
  w: 0.6,
  h: 0.2,
  fill: { color: "00ff88" }
});

// 曲线箭头（需用 connector）
slide.addShape(pres.ShapeType.curvedConnector, {
  x: 2,
  y: 3,
  w: 2,
  h: 1,
  line: { color: "ff4444", width: 3, dashType: "dash" }
});
```

### Emoji 图标

```javascript
slide.addText("💢", {
  x: 1,
  y: 2,
  w: 0.5,
  h: 0.5,
  fontSize: 60
});

slide.addText("骂它", {
  x: 1.5,
  y: 2.1,
  w: 2,
  h: 0.3,
  fontSize: 20,
  bold: true,
  color: "ff4444"
});
```

### 模拟渐变（PPTX 限制）

**方法 1：多层文字**
```javascript
// 渐变效果用多行不同颜色模拟
slide.addText("余一 × AI 余一", {
  x: 0.5,
  y: 2.5,
  fontSize: 54,
  bold: true,
  color: "00ff88"
});

slide.addText("PUA 式智能分工", {
  x: 0.5,
  y: 3.4,
  fontSize: 48,
  bold: true,
  color: "00d4ff"
});
```

**方法 2：渐变背景 + 白色文字**
```javascript
slide.addShape(pres.ShapeType.rect, {
  x: 0,
  y: 2,
  w: 10,
  h: 2,
  fill: {
    type: "solid",
    color: "ff4444"
  }
});

slide.addText("标题", {
  x: 0,
  y: 2.5,
  w: 10,
  h: 1,
  fontSize: 48,
  color: "FFFFFF",
  align: "center"
});
```

### 网格布局

```javascript
// 2x2 网格
const principles = [
  { icon: "🎯", title: "目标导向", desc: "描述文字" },
  { icon: "🔄", title: "异步协作", desc: "描述文字" },
  { icon: "💪", title: "容错迭代", desc: "描述文字" },
  { icon: "📈", title: "持续进化", desc: "描述文字" }
];

principles.forEach((p, i) => {
  const row = Math.floor(i / 2);
  const col = i % 2;
  const x = 1.5 + col * 3.8;  // 第二列向右偏移
  const y = 3.5 + row * 1.5;  // 第二行向下偏移

  slide.addShape(pres.ShapeType.rect, {
    x: x,
    y: y,
    w: 3.3,
    h: 1.2,
    fill: { color: "1a1a1a" },
    line: { color: "00ff88", width: 1.5 }
  });

  slide.addText(p.icon, {
    x: x + 0.15,
    y: y + 0.15,
    w: 0.5,
    h: 0.5,
    fontSize: 28
  });

  slide.addText(p.title, {
    x: x + 0.7,
    y: y + 0.2,
    w: 2.4,
    h: 0.35,
    fontSize: 20,
    bold: true,
    color: "00ff88"
  });

  slide.addText(p.desc, {
    x: x + 0.2,
    y: y + 0.65,
    w: 2.9,
    h: 0.4,
    fontSize: 13,
    color: "e0e0e0"
  });
});
```

### 保存文件

```javascript
pres.writeFile({ fileName: "output.pptx" });
console.log("✓ PPT 生成成功: output.pptx");
```

---

## 工作流程

### 1. 分析源素材

**如果源文件是 HTML/SVG**：
- 读取 HTML，识别核心信息块
- 提取色彩系统（CSS 变量）
- 分析布局结构（左右、网格、堆叠）
- 识别文字层级（标题、正文、标注）

**如果源文件是文章/文档**：
- 按语义拆分章节
- 每个章节 = 1-2 页幻灯片
- 提取关键数据做可视化

### 2. 规划幻灯片结构

**基本结构**：
```
1. 标题页（必需）
2. 核心架构/总览页（1-2 页）
3. 详解页（3-5 页，每页一个重点）
4. 总结页（必需）
```

**页数控制**：
- 简单主题：4-6 页
- 复杂主题：8-12 页
- 避免超过 15 页（注意力衰减）

### 3. 编写代码

**文件命名**：`generate-ppt.js`

**代码结构**：
```javascript
// 1. 配置区
const pptxgen = require("pptxgenjs");
let pres = new pptxgen();
const colors = { ... };

// 2. 幻灯片 1
let slide1 = pres.addSlide();
// ...

// 3. 幻灯片 2
let slide2 = pres.addSlide();
// ...

// 4. 保存
pres.writeFile({ fileName: "output.pptx" });
```

### 4. 生成与测试

```bash
# 安装依赖
npm install pptxgenjs

# 生成 PPTX
node generate-ppt.js

# 用 PowerPoint/WPS 打开验收
```

**常见问题**：
- 文字溢出：减少字号或增加文本框宽度
- 边框不显示：检查颜色是否为 6 位十六进制
- Emoji 不显示：更换兼容性更好的 Emoji
- 布局错位：检查 x/y/w/h 单位是否正确（英寸）

---

## 设计检查清单

### 视觉一致性
- [ ] 色彩不超过 3 个主色
- [ ] 标题字号一致（同级标题）
- [ ] 卡片间距统一
- [ ] 边框宽度分级明确

### 信息清晰度
- [ ] 每页只有一个核心观点
- [ ] 文字不超过 3 层（标题/正文/标注）
- [ ] 避免大段文字（超过 5 行）
- [ ] 关键信息用颜色/大小突出

### 技术规范
- [ ] 所有颜色用 6 位十六进制（无 #）
- [ ] 单位统一（英寸）
- [ ] 文件路径正确
- [ ] 生成的 PPTX 可正常打开

### 品牌一致性
- [ ] 与项目其他产出（HTML 演示、文章）色彩一致
- [ ] 字体选择符合专业定位
- [ ] 不使用 Comic Sans 等非正式字体

---

## 改进方向（基于 Merry 反馈 2026-03-24）

### 从参考设计学到的（referenceyuyi.jpg）

**Merry 手动制作的版本优于自动生成的 4 页 PPTX，关键差异**：

1. **个人品牌化（P0 优先级）**
   - ✅ Logo + 头像 + 权威性声明（"3000小时探索实践"）
   - ✅ 看起来像课程/分享海报，而非普通工具 PPT
   - ❌ 自动生成版本缺少人的温度和品牌元素

2. **单页完整架构 > 多页拆解（P0）**
   - ✅ 一页看清全貌，三列清晰对比（介绍 20% | 人类 40% | AI 40%）
   - ✅ 底部总结条立刻点题
   - ❌ 自动生成的 4 页虽然每页聚焦，但打断了整体感
   - **结论**：对比型内容优先用单页，详解页作为可选

3. **连接元素不占独立列（P1）**
   - ✅ 异步沟通文件应该是箭头/连接线，而非独立的"第三列"
   - ❌ 自动生成版本给了异步文件太多视觉权重（20%）

4. **视觉对齐和紧凑度（P2）**
   - ✅ emoji 纵向对齐，行间距紧凑但仍可读
   - ❌ 自动生成版本行间距可能过大

### 下次改进清单

**HTML 生成（yuyi-agent-division-v2.html）需要改进**：
- [ ] 加入品牌元素区域（logo/头像/权威性声明）
- [ ] 优化三列布局（介绍 | 人类 | AI，而非 人类 | 异步文件 | AI）
- [ ] 底部增加总结条（一句话点题）
- [ ] 异步文件改为连接箭头，不占独立列

**PPTX 生成（generate-ppt.js）需要改进**：
- [ ] 默认生成单页完整架构，而非 4 页拆解
- [ ] 封面加入品牌元素（logo/头像/slogan）
- [ ] 详解页作为可选（有参数控制是否生成）
- [ ] 支持品牌元素参数（logoPath, avatarPath, tagline）

**方法论文档需要补充**：
- [ ] "单页完整架构"设计模式（适用场景、布局规范）
- [ ] 个人品牌化元素清单和代码模板
- [ ] "单页 vs 多页"的选择标准

### 技术限制
- [ ] PPTX 不支持文字渐变（需用图片或多层模拟）
- [ ] 复杂 SVG 路径转换成 PowerPoint 形状困难
- [ ] 动画效果有限（需手动在 PowerPoint 中添加）

### 功能增强
- [ ] 自动从 HTML 提取颜色系统
- [ ] 支持数据图表（ECharts 截图 → PPTX）
- [ ] 模板库（不同风格的预设）
- [ ] 品牌元素自动注入（读取配置文件）

### 流程优化
- [ ] 与 ppt-generator.md 的 HTML 演示打通
- [ ] 同一内容可选择输出 HTML 或 PPTX
- [ ] 自动生成缩略图预览
- [ ] HTML 和 PPTX 保持设计一致性

---

## 参考资源

- **pptxgenjs 文档**：https://gitbrent.github.io/PptxGenJS/
- **色彩对比度检查**：https://contrast-ratio.com/
- **Emoji 兼容性**：https://emojipedia.org/
- **PowerPoint 形状类型**：pptxgenjs 的 `ShapeType` 枚举

---

**最后更新**：2026-03-24
**维护者**：Insight Agent Team

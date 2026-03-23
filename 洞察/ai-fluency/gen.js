const pptxgen = require("pptxgenjs");
let pres = new pptxgen();
pres.layout = "LAYOUT_16x9";

const c = {
  primary: "D32F2F", accent: "FF9800", bg: "FFFFFF", cardBg: "FAFAFA",
  cardYellow: "FFF8E1", cardGreen: "E8F5E9", cardRed: "FFEBEE",
  textDark: "333333", textGray: "666666", blue: "1976D2",
  red: "EF5350", gray: "BDBDBD", green: "66BB6A"
};

const sh = () => ({ type: "outer", blur: 6, offset: 2, angle: 135, color: "000000", opacity: 0.08 });

// Slide 1: 标题
let s1 = pres.addSlide();
s1.background = { color: c.bg };
s1.addText("AI 使用熟练度的情况总结", {
  x: 0.5, y: 2.0, w: 9, h: 0.8, fontSize: 44, bold: true, color: c.primary, align: "center"
});
s1.addText("Google × Anthropic 双重视角：从采用深度到行为质量", {
  x: 0.5, y: 3.0, w: 9, h: 0.5, fontSize: 18, color: c.textGray, align: "center"
});
s1.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.3, w: 10, h: 0.05, fill: { color: c.accent } });

// Slide 2: Google - 用户分层
let s2 = pres.addSlide();
s2.background = { color: c.bg };
s2.addText("📊 Google 视角：使用者分层", {
  x: 0.5, y: 0.4, w: 9, h: 0.5, fontSize: 32, bold: true, color: c.primary
});
s2.addText("2025年12月 | n=4,464 员工", {
  x: 0.5, y: 0.95, w: 9, h: 0.3, fontSize: 12, color: c.textGray
});

[[0.8, "60%", "Non-Users", "不使用 AI", c.gray],
 [3.6, "35%", "Explorers", "< 8 个用例", c.blue],
 [6.4, "5%", "Fluent", "≥ 8 用例/周", c.primary]].forEach(d => {
  s2.addShape(pres.shapes.RECTANGLE, {
    x: d[0], y: 1.6, w: 2.4, h: 2.2, fill: { color: c.cardBg }, shadow: sh()
  });
  if (d[0] > 0.9) s2.addShape(pres.shapes.RECTANGLE, {
    x: d[0], y: 1.6, w: 0.08, h: 2.2, fill: { color: d[4] }
  });
  s2.addText(d[1], {
    x: d[0], y: 1.8, w: 2.4, h: 0.6, fontSize: 52, bold: true, color: d[4], align: "center"
  });
  s2.addText(d[2], {
    x: d[0], y: 2.6, w: 2.4, h: 0.4, fontSize: 16, bold: true, color: c.textDark, align: "center"
  });
  s2.addText(d[3], {
    x: d[0], y: 3.0, w: 2.4, h: 0.3, fontSize: 12, color: c.textGray, align: "center"
  });
});

s2.addShape(pres.shapes.RECTANGLE, {
  x: 0.5, y: 4.2, w: 9, h: 0.9, fill: { color: c.cardYellow }, shadow: sh()
});
s2.addText([
  { text: "💡 关键发现：从不使用到精通存在明显的三层分化，只有 ", options: {} },
  { text: "5%", options: { bold: true, color: c.primary } },
  { text: " 的人达到了真正的流畅使用", options: {} }
], { x: 0.7, y: 4.4, w: 8.6, h: 0.5, fontSize: 14, color: c.textDark, valign: "middle" });

// Slide 3: Google - 能力差距
let s3 = pres.addSlide();
s3.background = { color: c.bg };
s3.addText("📊 Google 视角：Explorers → Fluent 能力差距", {
  x: 0.5, y: 0.4, w: 9, h: 0.5, fontSize: 32, bold: true, color: c.primary
});

[[0.8, 1.6, "每周节省时间", "2.7×", "3h → 8h"],
 [5.2, 1.6, "生产力提升", "1.7×", "53% → 91%"],
 [0.8, 3.3, "获得晋升", "4.0×", "3% → 12%"],
 [5.2, 3.3, "工作安全感提升", "3.7×", "7% → 26%"]].forEach(d => {
  s3.addShape(pres.shapes.RECTANGLE, {
    x: d[0], y: d[1], w: 4.0, h: 1.4, fill: { color: c.cardBg }, shadow: sh()
  });
  s3.addShape(pres.shapes.RECTANGLE, {
    x: d[0], y: d[1], w: 4.0, h: 0.08, fill: { color: c.accent }
  });
  s3.addText(d[2], {
    x: d[0] + 0.2, y: d[1] + 0.15, w: 3.6, h: 0.3, fontSize: 12, color: c.textGray
  });
  s3.addText(d[3], {
    x: d[0] + 0.2, y: d[1] + 0.5, w: 3.6, h: 0.5, fontSize: 44, bold: true, color: c.primary
  });
  s3.addText(d[4], {
    x: d[0] + 0.2, y: d[1] + 1.0, w: 3.6, h: 0.25, fontSize: 11, color: c.textGray
  });
});

s3.addShape(pres.shapes.RECTANGLE, {
  x: 0.5, y: 4.9, w: 9, h: 0.5, fill: { color: c.cardRed }, shadow: sh()
});
s3.addText([
  { text: "💡 关键发现：从 Explorers 升级到 Fluent 带来 ", options: {} },
  { text: "2.7-4×", options: { bold: true, color: c.primary } },
  { text: " 的显著收益提升", options: {} }
], { x: 0.7, y: 5.0, w: 8.6, h: 0.3, fontSize: 13, color: c.textDark, valign: "middle" });

// Slide 4-9省略，仅生成前3页演示
pres.writeFile({ fileName: "AI使用熟练度情况总结.pptx" });
console.log("✅ PPT 生成完成：AI使用熟练度情况总结.pptx");

const pptxgen = require("pptxgenjs");

let pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.author = "Merry";
pres.title = "AI 使用熟练度的情况总结";

const colors = {
  primary: "D32F2F",
  accent: "FF9800",
  accentLight: "FFB74D",
  background: "FFFFFF",
  cardBg: "FAFAFA",
  cardYellow: "FFF8E1",
  cardGreen: "E8F5E9",
  cardRed: "FFEBEE",
  textDark: "333333",
  textGray: "666666",
  textLight: "999999",
  blue: "1976D2",
  red: "EF5350",
  gray: "BDBDBD",
  green: "66BB6A"
};

const makeShadow = () => ({
  type: "outer",
  blur: 6,
  offset: 2,
  angle: 135,
  color: "000000",
  opacity: 0.08
});

// Slide 1: 标题页
let slide1 = pres.addSlide();
slide1.background = { color: colors.background };

slide1.addText("AI 使用熟练度的情况总结", {
  x: 0.5, y: 2.0, w: 9, h: 0.8,
  fontSize: 44, bold: true, color: colors.primary, align: "center",
  fontFace: "Arial"
});

slide1.addText("Google × Anthropic 双重视角：从采用深度到行为质量", {
  x: 0.5, y: 3.0, w: 9, h: 0.5,
  fontSize: 18, color: colors.textGray, align: "center",
  fontFace: "Arial"
});

slide1.addShape(pres.shapes.RECTANGLE, {
  x: 0, y: 5.3, w: 10, h: 0.05, fill: { color: colors.accent }
});

console.log("✅ PPT 生成完成");
pres.writeFile({ fileName: "AI使用熟练度情况总结.pptx" });

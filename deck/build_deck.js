const pptxgen = require("pptxgenjs");

const NAVY = "1B2A4A";
const BLUE = "0072B2";
const ORANGE = "E69F00";
const GREY = "666666";
const LIGHTGREY = "F4F4F4";
const WHITE = "FFFFFF";
const DARK = "1A1A1A";

let pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.3 x 7.5

function titleSlide() {
  let s = pres.addSlide();
  s.background = { color: NAVY };
  s.addText("DATA VISUALIZATION · FINAL PROJECT", {
    x: 0.7, y: 0.6, w: 8, h: 0.4, fontSize: 12, color: "9FB3D9", bold: true, charSpacing: 2,
  });
  s.addText("Decoding the Layoff Wave", {
    x: 0.7, y: 1.1, w: 11.5, h: 1.3, fontSize: 40, color: WHITE, bold: true, fontFace: "Georgia",
  });
  s.addText("Industry, Geography, and Timing in Tech's Toughest Years (2020–2024)", {
    x: 0.7, y: 2.35, w: 11, h: 0.6, fontSize: 19, color: "C7D2E8",
  });
  s.addText("Source: layoffs.fyi  ·  3,485 layoff events  ·  63 countries  ·  31 industries", {
    x: 0.7, y: 6.7, w: 10, h: 0.4, fontSize: 12, color: "8090B0",
  });
  return s;
}

function sectionHeader(title, subtitle) {
  let s = pres.addSlide();
  s.background = { color: WHITE };
  s.addText(title, { x: 0.7, y: 0.5, w: 11.8, h: 0.7, fontSize: 28, bold: true, color: DARK, fontFace: "Georgia" });
  if (subtitle) {
    s.addText(subtitle, { x: 0.7, y: 1.15, w: 11.8, h: 0.5, fontSize: 14, color: GREY });
  }
  return s;
}

function chartSlide(title, imgPath, imgW, imgH, insight, pageNum) {
  let s = pres.addSlide();
  s.background = { color: WHITE };
  s.addText(title, { x: 0.5, y: 0.35, w: 12.3, h: 0.85, fontSize: 20, bold: true, color: DARK, fontFace: "Georgia" });

  // fit image into a box, preserve aspect ratio
  const maxW = 9.9, maxH = 5.5;
  let ratio = imgW / imgH;
  let w = maxW, h = w / ratio;
  if (h > maxH) { h = maxH; w = h * ratio; }
  const x = 0.5 + (maxW - w) / 2;
  const y = 1.35 + (maxH - h) / 2;
  s.addImage({ path: imgPath, x: x, y: y, w: w, h: h });

  if (insight) {
    s.addText(insight, {
      x: 10.6, y: 1.4, w: 2.3, h: 5.3, fontSize: 12.5, color: "333333",
      valign: "top", fill: { color: LIGHTGREY }, margin: 10, lineSpacing: 17,
    });
  }
  s.addText(`${pageNum}`, { x: 12.6, y: 7.1, w: 0.5, h: 0.3, fontSize: 10, color: "AAAAAA" });
  return s;
}

// ---------- Slide 1: Title ----------
titleSlide();

// ---------- Slide 2: Overview ----------
{
  let s = sectionHeader("Project Overview", "One dataset. Eleven analytical questions. One story.");
  const cards = [
    ["Dataset", "3,485 real-world layoff events from layoffs.fyi (Mar 2020 – Feb 2024), 13 attributes: numerical, categorical, spatial & temporal."],
    ["Method", "11 multi-dimensional analytical questions — trends, comparisons, relationships, and patterns conditioned on a 3rd variable."],
    ["Deliverables", "Jupyter notebook (Plotly, CVD-safe), interactive Streamlit dashboard, and this presentation."],
  ];
  cards.forEach((c, i) => {
    const x = 0.7 + i * 4.1;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 2.0, w: 3.8, h: 3.6, fill: { color: LIGHTGREY }, line: { color: "E0E0E0" }, rectRadius: 0.08 });
    s.addText(c[0], { x: x + 0.25, y: 2.25, w: 3.3, h: 0.5, fontSize: 16, bold: true, color: BLUE });
    s.addText(c[1], { x: x + 0.25, y: 2.85, w: 3.3, h: 2.5, fontSize: 12.5, color: "333333", lineSpacing: 18 });
  });
  s.addText("Story arc: WHEN did layoffs hit hardest → WHO (industries/countries) was hit hardest → WHY (funding stage & capital shaped depth of cuts)", {
    x: 0.7, y: 6.0, w: 11.9, h: 0.8, fontSize: 13, italic: true, color: GREY, align: "center",
  });
}

// ---------- Chart slides ----------
chartSlide(
  "Two distinct waves: the 2020 COVID shock, then a much larger 2022-23 correction",
  "assets/q1_monthly_trend.png", 2200, 1100,
  "The March–May 2020 shock was sharp but short. The 2022-23 correction was both larger in total headcount and far more prolonged, driven by post-pandemic over-hiring unwinding.",
  3
);

chartSlide(
  "Consumer, Retail & Transportation absorbed the deepest headcount losses",
  "assets/q2_industry_totals.png", 2200, 1200,
  "Ranking industries by total employees cut (not event count) surfaces a different story than headlines suggest — consumer-facing sectors, not just 'Big Tech', bore the brunt.",
  4
);

chartSlide(
  "Early-stage startups cut a far deeper share of staff than late-stage companies",
  "assets/q3_stage_severity.png", 2200, 1100,
  "Seed–Series B companies show wider and higher percentage cuts. Post-IPO and Private Equity-backed firms have more capital cushion and cut proportionally less, even in big headline events.",
  5
);

chartSlide(
  "More capital raised links weakly to bigger absolute layoffs",
  "assets/q4_funds_vs_layoffs.png", 2200, 1200,
  "Well-funded, later-stage companies tend to also employ more people — so their layoffs are larger in raw numbers, even if proportionally smaller (see previous slide).",
  6
);

chartSlide(
  "The US dominates every year, but India & Germany's share grew from 2022",
  "assets/q5_country_year.png", 2200, 1200,
  "Global tech layoffs are not just a US story. Offshore hubs and major European tech centers increasingly shared in the correction as multinational firms cut worldwide.",
  7
);

chartSlide(
  "The 15 largest single layoff events span very different industries",
  "assets/q6_top_companies.png", 2200, 1200,
  "This confirms the 2022-23 downturn was a broad-based correction across the tech economy — not a crisis confined to one sector like crypto or social media.",
  8
);

chartSlide(
  "January is consistently the heaviest layoff month, every year",
  "assets/q7_seasonality.png", 2000, 1100,
  "Companies disproportionately reset headcount at the start of the fiscal year. This seasonal pattern held true across the COVID wave, the correction, and into 2024.",
  9
);

chartSlide(
  "Consumer & Retail dominated COVID-era cuts; Hardware surged in 2022-23",
  "assets/q8_era_shift.png", 2200, 1200,
  "The composition of who is cutting jobs shifted meaningfully between eras — not just the scale. Hardware and Transportation emerged as bigger contributors in the second wave.",
  10
);

chartSlide(
  "Outside the US, layoffs cut a deeper share of the workforce in most years",
  "assets/q9_region_severity.png", 2000, 1000,
  "Despite the US having the largest absolute headcount losses, the median percentage of staff cut was consistently higher in the rest of the world through 2023.",
  11
);

chartSlide(
  "Consumer & Retail cuts are US-concentrated; Hardware & Finance are global",
  "assets/q10_industry_country_heatmap.png", 2200, 1200,
  "Cross-referencing industry with country reveals which sectors' downturns were geographically concentrated versus genuinely worldwide.",
  12
);

chartSlide(
  "Big headline layoffs were rarely the most severe proportionally",
  "assets/q11_severity_vs_absolute.png", 2200, 1200,
  "Most companies — even those with large absolute headcount cuts — reduced staff by well under 30%. The most severe percentage cuts (>50%) mostly came from smaller, less-covered companies.",
  13
);

// ---------- Key takeaways ----------
{
  let s = sectionHeader("Key Takeaways");
  const points = [
    "Two distinct waves, not one continuous crisis — COVID shock (2020) then a larger 2022-23 correction",
    "Consumer, Retail & Transportation lost the most jobs; Hardware surged in the second wave",
    "Early-stage startups cut proportionally deeper than late-stage, well-capitalized firms",
    "January is the seasonal peak for layoffs across every year in the dataset",
    "The US leads in absolute terms, but the Rest of World cut a deeper % of workforce in most years",
    "The biggest headline layoffs are rarely the most severe proportionally",
  ];
  points.forEach((p, i) => {
    const y = 1.9 + i * 0.78;
    s.addShape(pres.shapes.OVAL, { x: 0.7, y: y + 0.05, w: 0.28, h: 0.28, fill: { color: BLUE } });
    s.addText(`${i + 1}`, { x: 0.7, y: y + 0.05, w: 0.28, h: 0.28, fontSize: 12, color: WHITE, bold: true, align: "center", valign: "middle" });
    s.addText(p, { x: 1.2, y: y, w: 11.3, h: 0.6, fontSize: 15, color: "222222", valign: "middle" });
  });
}

// ---------- Dashboard slide ----------
{
  let s = sectionHeader("Interactive Streamlit Dashboard", "A curated, filterable subset of the analysis — deployed live");
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.7, y: 2.0, w: 11.9, h: 4.4, fill: { color: LIGHTGREY }, line: { color: "DDDDDD" }, rectRadius: 0.06 });
  s.addText("🔗  Live dashboard:", { x: 1.1, y: 2.4, w: 3, h: 0.4, fontSize: 14, bold: true, color: DARK });
  s.addText("[ Streamlit Community Cloud URL — add after deployment ]", { x: 1.1, y: 2.85, w: 10, h: 0.4, fontSize: 13, color: BLUE, italic: true });
  s.addText("📦  Source repo:", { x: 1.1, y: 3.5, w: 3, h: 0.4, fontSize: 14, bold: true, color: DARK });
  s.addText("[ Public GitHub repository URL — add after push ]", { x: 1.1, y: 3.95, w: 10, h: 0.4, fontSize: 13, color: BLUE, italic: true });
  s.addText("Three tabs: Trends over time  ·  Industry & Country  ·  Funding & Severity — with sidebar filters for year range, industry, country, and funding stage.", {
    x: 1.1, y: 4.7, w: 10.8, h: 1.3, fontSize: 13, color: "333333", lineSpacing: 18,
  });
}

// ---------- Closing ----------
{
  let s = pres.addSlide();
  s.background = { color: NAVY };
  s.addText("One dataset. Ten-plus questions. One story.", {
    x: 0.7, y: 3.2, w: 11.9, h: 1, fontSize: 30, color: WHITE, bold: true, fontFace: "Georgia", align: "center",
  });
  s.addText("Thank you", { x: 0.7, y: 4.2, w: 11.9, h: 0.6, fontSize: 16, color: "9FB3D9", align: "center" });
}

pres.writeFile({ fileName: "Tech_Layoffs_2020-2024_Presentation.pptx" }).then(() => {
  console.log("Deck written.");
});

import type { JanmaCalculationResult } from "@/lib/nakshatra-engine";
import type { AstroLang } from "@/lib/nakshatra-data";

export function downloadNakshatraCardPng(params: {
  name: string;
  dateStr: string;
  timeStr: string;
  unknownTime: boolean;
  placeLabel: string;
  report: JanmaCalculationResult;
  lang: AstroLang;
}) {
  const { name, dateStr, timeStr, unknownTime, placeLabel, report } = params;
  const canvas = document.createElement("canvas");
  const W = 1200;
  const H = 820;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Warm parchment background
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, "#FAF1DC");
  grad.addColorStop(1, "#EADAB9");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Ornamental border
  ctx.strokeStyle = "#A8241C";
  ctx.lineWidth = 10;
  ctx.strokeRect(28, 28, W - 56, H - 56);
  ctx.strokeStyle = "#B08438";
  ctx.lineWidth = 2.5;
  ctx.strokeRect(46, 46, W - 92, H - 92);

  // Header
  ctx.textAlign = "center";
  ctx.fillStyle = "#B08438";
  ctx.font = "bold 42px Georgia, serif";
  ctx.fillText("ॐ", W / 2, 112);

  ctx.fillStyle = "#A8241C";
  ctx.font = "bold 18px Segoe UI, sans-serif";
  ctx.fillText("SANATANA — JANMA RASHI & NAKSHATRA REPORT", W / 2, 152);

  ctx.fillStyle = "#2B1D14";
  ctx.font = "bold 44px Georgia, serif";
  ctx.fillText(name.trim() || "Sacred Birth Summary", W / 2, 212);

  ctx.fillStyle = "#6B5344";
  ctx.font = "19px Segoe UI, sans-serif";
  const birthLine = `${dateStr}  ·  ${unknownTime ? "12:00 PM (approx)" : timeStr}  ·  ${placeLabel}  (${report.offsetLabel})`;
  ctx.fillText(birthLine, W / 2, 250);

  // 3 Primary Boxes
  const boxes = [
    { label: "JANMA RASHI", value: `${report.rashi.icon} ${report.rashi.name} (${report.rashi.english})`, sub: report.degreeInRashi },
    { label: "JANMA NAKSHATRA", value: report.nakshatra.name, sub: `${report.nakshatra.telugu} · ${report.degreeInNakshatra}` },
    { label: "PADA & AKSHARA", value: `Pada ${report.pada} · "${report.birthAkshara}"`, sub: `Syllables: ${report.nakshatra.aksharas.join(", ")}` },
  ];
  const bxStart = 80;
  const bw = 326;
  const gap = 31;
  boxes.forEach((b, i) => {
    const x = bxStart + i * (bw + gap);
    ctx.fillStyle = "#FFF8EB";
    ctx.strokeStyle = "#D4BC94";
    ctx.lineWidth = 2;
    ctx.fillRect(x, 290, bw, 130);
    ctx.strokeRect(x, 290, bw, 130);

    ctx.fillStyle = "#A8241C";
    ctx.font = "bold 14px Segoe UI, sans-serif";
    ctx.fillText(b.label, x + bw / 2, 324);

    ctx.fillStyle = "#2B1D14";
    ctx.font = "bold 24px Georgia, serif";
    ctx.fillText(b.value, x + bw / 2, 366);

    ctx.fillStyle = "#6B5344";
    ctx.font = "15px Segoe UI, sans-serif";
    ctx.fillText(b.sub, x + bw / 2, 398);
  });

  // Attributes Table
  const attrs = [
    ["Ruling Planet (Lord)", report.nakshatra.rulingPlanet],
    ["Ishta Daivam", report.nakshatra.deity],
    ["Gana", report.nakshatra.gana],
    ["Yoni", report.nakshatra.yoni],
    ["Nadi", report.nakshatra.nadi],
    ["Varna", report.rashi.varna],
    ["Tatva (Element)", report.rashi.tatva],
    ["Lucky Stone", report.nakshatra.luckyStone],
    ["Lucky Color", report.nakshatra.luckyColor],
    ["Lucky Day", report.nakshatra.luckyDay],
  ];

  ctx.textAlign = "left";
  const startY = 472;
  attrs.forEach((pair, i) => {
    const col = i < 5 ? 0 : 1;
    const row = i % 5;
    const x = col === 0 ? 110 : 625;
    const y = startY + row * 48;
    ctx.fillStyle = "#6B5344";
    ctx.font = "bold 17px Segoe UI, sans-serif";
    ctx.fillText(`${pair[0]}:`, x, y);
    ctx.fillStyle = "#2B1D14";
    ctx.font = "18px Georgia, serif";
    ctx.fillText(pair[1], x + 195, y);
  });

  // Footer
  ctx.textAlign = "center";
  ctx.fillStyle = "#A8241C";
  ctx.font = "italic 20px Georgia, serif";
  ctx.fillText(`Personal Mantra: ${report.nakshatra.mantra}`, W / 2, 725);

  ctx.fillStyle = "#6B5344";
  ctx.font = "15px Segoe UI, sans-serif";
  ctx.fillText(`Ayanamsha: ${report.ayanamsa.toUpperCase()} (${report.ayanamsaDeg.toFixed(2)}°)  ·  Generated at SANATANA Hindu Heritage`, W / 2, 760);

  const safeName = (name.trim() || report.nakshatra.name).toLowerCase().replace(/\s+/g, "-");
  const link = document.createElement("a");
  link.download = `janma-nakshatra-${safeName}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

export function buildWhatsAppShareUrl(params: {
  name: string;
  dateStr: string;
  placeLabel: string;
  report: JanmaCalculationResult;
}): string {
  const { name, dateStr, placeLabel, report } = params;
  const header = name.trim() ? `🕉️ *${name.trim()}'s Janma Nakshatra Report*` : `🕉️ *My Janma Nakshatra Report*`;
  const lines = [
    header,
    `📅 ${dateStr} · 📍 ${placeLabel}`,
    `• *Janma Rashi:* ${report.rashi.icon} ${report.rashi.name} (${report.rashi.english} / ${report.rashi.telugu})`,
    `• *Janma Nakshatra:* ${report.nakshatra.name} (${report.nakshatra.telugu}) — *Pada ${report.pada}*`,
    `• *Birth Akshara:* "${report.birthAkshara}" (${report.nakshatra.aksharas.join(", ")})`,
    `• *Lord:* ${report.nakshatra.rulingPlanet} | *Gana:* ${report.nakshatra.gana} | *Nadi:* ${report.nakshatra.nadi}`,
    `• *Ishta Daivam:* ${report.nakshatra.deity}`,
    `• *Lucky Color:* ${report.nakshatra.luckyColor} | *Lucky Day:* ${report.nakshatra.luckyDay}`,
    `• *Mantra:* ${report.nakshatra.mantra}`,
  ];
  return `https://wa.me/?text=${encodeURIComponent(lines.join("\n"))}`;
}

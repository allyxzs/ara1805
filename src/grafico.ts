// grafico.ts — deterministic SVG chart from the demo splits.
import { chartBars } from "./core.ts";

export function graficoSvg(): string {
  const bars = chartBars();
  const w = 760, h = 380;
  const maxv = Math.max(1, ...bars.map((b) => b.value));
  const bw = (w - 80) / bars.length;
  const parts: string[] = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">`,
    `<rect width="${w}" height="${h}" rx="18" fill="#061410"/>`,
    `<text x="40" y="42" fill="#f4f6fb" font-family="sans-serif" font-size="19" font-weight="700">Cumulative distance by quarter split (demo ride)</text>`,
  ];
  bars.forEach((b, i) => {
    const bh = Math.max(4, b.value / maxv * 240);
    const x = 40 + i * bw + 8, y = 320 - bh;
    const color = i % 2 === 0 ? "#34d399" : "#a3e635";
    parts.push(`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(bw - 16).toFixed(1)}" height="${bh.toFixed(1)}" rx="8" fill="${color}"/>`);
    parts.push(`<text x="${(x + (bw - 16) / 2).toFixed(1)}" y="${(y - 8).toFixed(1)}" fill="#34d399" font-family="sans-serif" font-size="14" font-weight="700" text-anchor="middle">${b.display}</text>`);
    parts.push(`<text x="${(x + (bw - 16) / 2).toFixed(1)}" y="344" fill="#a7b0c2" font-family="sans-serif" font-size="13" text-anchor="middle">${b.label}</text>`);
  });
  parts.push("</svg>");
  return parts.join("\n") + "\n";
}

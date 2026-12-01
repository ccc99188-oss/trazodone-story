// 產生「劑量—受體佔據率」曲線的 SVG 片段
// 用法：node src/gen-curve.js > src/curve.svg.part
// 模型：occupancy = D / (D + D50)，橫軸取對數
// D50 為示意值，依各受體相對親和力與臨床劑量反應設定，非實測 PET 數據

const W = 940, H = 430;
const L = 78, R = 790, T = 46, B = 330;          // 繪圖區
const DMIN = 20, DMAX = 700;

const x = d => L + (Math.log(d) - Math.log(DMIN)) / (Math.log(DMAX) - Math.log(DMIN)) * (R - L);
const y = o => B - o * (B - T);
const occ = (d, d50) => d / (d + d50);

// labelO：標籤在縱軸上的位置（曲線末端太靠近會疊在一起，所以拉開並用引線連回去）
const CURVES = [
  { key: '5-HT2A', d50: 12,  color: 'var(--c1)', label: '5-HT₂A 拮抗', note: '最早被佔滿',     labelO: 1.00 },
  { key: 'a1',     d50: 30,  color: 'var(--c2)', label: 'α₁ 拮抗',     note: '',               labelO: 0.885 },
  { key: 'H1',     d50: 45,  color: 'var(--c3)', label: 'H₁ 拮抗',     note: '',               labelO: 0.775 },
  { key: 'SERT',   d50: 220, color: 'var(--c4)', label: 'SERT 抑制',   note: '要高劑量才上來', labelO: 0.615 },
];

const path = d50 => {
  const pts = [];
  for (let i = 0; i <= 120; i++) {
    const d = DMIN * Math.pow(DMAX / DMIN, i / 120);
    pts.push(`${x(d).toFixed(1)},${y(occ(d, d50)).toFixed(1)}`);
  }
  return 'M' + pts.join(' L');
};

const TICKS = [25, 50, 100, 150, 300, 600];
const out = [];
const p = s => out.push(s);

// 兩個劑量區間的底色
p(`<rect x="${x(25).toFixed(1)}" y="${T}" width="${(x(100) - x(25)).toFixed(1)}" height="${B - T}" fill="var(--c3)" fill-opacity="0.07"/>`);
p(`<rect x="${x(150).toFixed(1)}" y="${T}" width="${(x(600) - x(150)).toFixed(1)}" height="${B - T}" fill="var(--c4)" fill-opacity="0.07"/>`);
p(`<text x="${((x(25) + x(100)) / 2).toFixed(1)}" y="${T - 22}" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--c3)">低劑量　25–100 mg</text>`);
p(`<text x="${((x(25) + x(100)) / 2).toFixed(1)}" y="${T - 7}" text-anchor="middle" font-size="11" fill="var(--muted)">助眠為主</text>`);
p(`<text x="${((x(150) + x(600)) / 2).toFixed(1)}" y="${T - 22}" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--c4)">高劑量　150–600 mg</text>`);
p(`<text x="${((x(150) + x(600)) / 2).toFixed(1)}" y="${T - 7}" text-anchor="middle" font-size="11" fill="var(--muted)">抗憂鬱劑量</text>`);

// 格線與 Y 軸
p(`<g stroke="var(--line)" stroke-width="1">`);
for (const o of [0, 0.25, 0.5, 0.75, 1]) {
  p(`  <line x1="${L}" y1="${y(o).toFixed(1)}" x2="${R}" y2="${y(o).toFixed(1)}" stroke-opacity="${o === 0 ? 1 : 0.45}"/>`);
}
p(`</g>`);
p(`<g font-family="var(--mono)" font-size="10.5" fill="var(--muted)" text-anchor="end">`);
for (const o of [0, 0.25, 0.5, 0.75, 1]) {
  p(`  <text x="${L - 9}" y="${(y(o) + 3.5).toFixed(1)}">${(o * 100).toFixed(0)}%</text>`);
}
p(`</g>`);
p(`<text x="${L - 9}" y="${T - 20}" text-anchor="end" font-size="11" fill="var(--muted)">受體被佔住的比例</text>`);

// X 軸刻度
p(`<g stroke="var(--line)" stroke-width="1.1">`);
for (const d of TICKS) p(`  <line x1="${x(d).toFixed(1)}" y1="${B}" x2="${x(d).toFixed(1)}" y2="${B + 6}"/>`);
p(`</g>`);
p(`<g font-family="var(--mono)" font-size="11" fill="var(--muted)" text-anchor="middle">`);
for (const d of TICKS) p(`  <text x="${x(d).toFixed(1)}" y="${B + 21}">${d}</text>`);
p(`</g>`);
p(`<text x="${((L + R) / 2).toFixed(1)}" y="${B + 42}" text-anchor="middle" font-size="11.5" fill="var(--muted)">一天的劑量（mg，對數刻度）</text>`);

// 半顆 25 mg 的標記
p(`<line x1="${x(25).toFixed(1)}" y1="${T - 2}" x2="${x(25).toFixed(1)}" y2="${B}" stroke="var(--ink)" stroke-width="1.2" stroke-dasharray="4 4" stroke-opacity="0.5"/>`);

// 曲線
for (const c of CURVES) {
  p(`<path d="${path(c.d50)}" fill="none" stroke="${c.color}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`);
}

// 25 mg 處的點與數值
for (const c of CURVES) {
  const o = occ(25, c.d50);
  p(`<circle cx="${x(25).toFixed(1)}" cy="${y(o).toFixed(1)}" r="4.5" fill="var(--surface)" stroke="${c.color}" stroke-width="2.2"/>`);
}

// 右側標籤，加引線連回曲線末端
for (const c of CURVES) {
  const oEnd = occ(DMAX, c.d50), yEnd = y(oEnd), yLab = y(c.labelO);
  p(`<path d="M${R} ${yEnd.toFixed(1)} C${(R + 10).toFixed(1)} ${yEnd.toFixed(1)} ${(R + 10).toFixed(1)} ${yLab.toFixed(1)} ${(R + 20).toFixed(1)} ${yLab.toFixed(1)}" fill="none" stroke="${c.color}" stroke-width="1" stroke-opacity="0.5" stroke-dasharray="3 3"/>`);
  p(`<text x="${R + 25}" y="${(yLab + 4).toFixed(1)}" font-size="12.5" font-weight="700" fill="${c.color}">${c.label}</text>`);
  if (c.note) p(`<text x="${R + 25}" y="${(yLab + 19).toFixed(1)}" font-size="10.5" fill="var(--muted)">${c.note}</text>`);
}

console.log(out.join('\n'));

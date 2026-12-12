// Tiny dependency-free SVG line chart. series: [{name,color,points:[[x,y],...],dash}]
export function lineChart({ series, xLabel = '', yFormat = (v) => v, xFormat = (v) => v, width = 640, height = 300, title = '' }) {
  const pad = { l: 64, r: 14, t: 12, b: 38 };
  const all = series.flatMap((s) => s.points);
  if (!all.length) return '';
  const xs = all.map((p) => p[0]), ys = all.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs);
  let y0 = Math.min(0, ...ys), y1 = Math.max(...ys);
  if (y1 === y0) y1 = y0 + 1;
  const niceStep = (range) => { const raw = range / 4; const mag = 10 ** Math.floor(Math.log10(raw)); const n = raw / mag; return (n < 1.5 ? 1 : n < 3 ? 2 : n < 7 ? 5 : 10) * mag; };
  const step = niceStep(y1 - y0); y1 = Math.ceil(y1 / step) * step; y0 = Math.floor(y0 / step) * step;
  const W = width - pad.l - pad.r, H = height - pad.t - pad.b;
  const sx = (x) => pad.l + (x1 === x0 ? 0 : (x - x0) / (x1 - x0) * W);
  const sy = (y) => pad.t + H - (y - y0) / (y1 - y0) * H;
  let g = '';
  for (let y = y0; y <= y1 + 1e-9; y += step) {
    g += `<line x1="${pad.l}" x2="${width - pad.r}" y1="${sy(y)}" y2="${sy(y)}" stroke="#e6e3da" stroke-width="1"/>`;
    g += `<text x="${pad.l - 8}" y="${sy(y) + 4}" text-anchor="end" font-size="11" fill="#6a727c">${yFormat(y)}</text>`;
  }
  const xticks = Math.min(8, x1 - x0); const xstep = Math.max(1, Math.ceil((x1 - x0) / (xticks || 1)));
  for (let x = x0; x <= x1; x += xstep) g += `<text x="${sx(x)}" y="${height - pad.b + 18}" text-anchor="middle" font-size="11" fill="#6a727c">${xFormat(x)}</text>`;
  if (xLabel) g += `<text x="${pad.l + W / 2}" y="${height - 4}" text-anchor="middle" font-size="11" fill="#3d4550">${xLabel}</text>`;
  const lines = series.map((s) => {
    const d = s.points.map((p, i) => `${i ? 'L' : 'M'}${sx(p[0]).toFixed(1)},${sy(p[1]).toFixed(1)}`).join('');
    return `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"${s.dash ? ' stroke-dasharray="6 5"' : ''}/>`;
  }).join('');
  const legend = series.map((s) => `<span><i style="background:${s.color}"></i>${s.name}</span>`).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${title}">${g}${lines}</svg><div class="legend-row">${legend}</div>`;
}

// Generates a clock-face illustration for a timer page.
// Usage: node scripts/timer-art.js 900 [1200 ...]  → public/assets/img/timers/15-minute-timer.svg
import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
export const timerSlug = (s) => (s < 60 ? `${s}-second-timer` : s < 3600 || s % 3600 ? `${s / 60}-minute-timer` : `${s / 3600}-hour-timer`);
const label = (s) => (s < 60 ? `${s} sec` : s < 3600 || s % 3600 ? `${s / 60} min` : `${s / 3600} hr`);

export function timerSvg(seconds) {
  // One full turn of the dial = 60 minutes (or 60 seconds for second timers, 12 hours for hour timers).
  const unit = seconds < 60 ? 60 : seconds <= 3600 ? 3600 : 43200;
  const frac = Math.min(1, seconds / unit);
  const cx = 200, cy = 200, r = 150;
  const a = frac * 2 * Math.PI - Math.PI / 2;
  const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
  const wedge = frac >= 1 ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#0f5c4d" opacity=".18"/>`
    : `<path d="M${cx} ${cy} L${cx} ${cy - r} A${r} ${r} 0 ${frac > 0.5 ? 1 : 0} 1 ${x.toFixed(1)} ${y.toFixed(1)} Z" fill="#0f5c4d" opacity=".18"/>`;
  const ticks = Array.from({ length: 60 }, (_, i) => {
    const t = (i / 60) * 2 * Math.PI, long = i % 5 === 0, r1 = long ? 158 : 164;
    return `<line x1="${(cx + r1 * Math.sin(t)).toFixed(1)}" y1="${(cy - r1 * Math.cos(t)).toFixed(1)}" x2="${(cx + 172 * Math.sin(t)).toFixed(1)}" y2="${(cy - 172 * Math.cos(t)).toFixed(1)}" stroke="#16191d" stroke-width="${long ? 3 : 1.2}" stroke-linecap="round"/>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
<rect width="400" height="400" rx="28" fill="#f7f6f1"/>
<circle cx="${cx}" cy="${cy}" r="180" fill="#fff" stroke="#d2cec1" stroke-width="3"/>
${wedge}${ticks}
<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#0f5c4d" stroke-width="6" stroke-linecap="round"/>
<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - r}" stroke="#b4761c" stroke-width="4" stroke-linecap="round"/>
<circle cx="${cx}" cy="${cy}" r="9" fill="#0f5c4d"/>
<text x="${cx}" y="262" text-anchor="middle" font-family="system-ui,Arial,sans-serif" font-size="40" font-weight="700" fill="#16191d">${label(seconds)}</text>
</svg>
`;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const dir = join(root, 'public/assets/img/timers');
  mkdirSync(dir, { recursive: true });
  for (const arg of process.argv.slice(2)) {
    const s = Number(arg);
    if (!(s > 0)) throw new Error(`bad seconds: ${arg}`);
    writeFileSync(join(dir, `${timerSlug(s)}.svg`), timerSvg(s));
    console.log('wrote', `${timerSlug(s)}.svg`);
  }
}

// Fails the build when timer pages read too much alike (doorway / scaled-content safeguard).
// Compares the main article text of every page under dist/timers/ using 5-word phrases, with numbers masked
// so "15 minute" and "25 minute" count as the same words. Limits: any two pages share at most 15% of phrases
// (Jaccard), and no page has more than 35% of its phrases somewhere else among the timers.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const DIR = 'dist/timers', PAIR_MAX = 0.15, SHARED_MAX = 0.35, K = 5;
if (!existsSync(DIR)) { console.log('similarity: no dist/timers, skipped'); process.exit(0); }
const words = (html) => {
  const m = html.match(/<article class="content">([\s\S]*?)<\/article>/);
  return (m ? m[1] : html).replace(/<[^>]+>/g, ' ').toLowerCase().replace(/\d+/g, ' N ').match(/[a-z']+|N/g) || [];
};
const shingles = (w) => { const s = new Set(); for (let i = 0; i + K <= w.length; i++) s.add(w.slice(i, i + K).join(' ')); return s; };
const pages = readdirSync(DIR).filter((f) => f.endsWith('.html')).map((f) => [f.replace(/\.html$/, ''), shingles(words(readFileSync(join(DIR, f), 'utf8')))]);
const errors = [];
for (let i = 0; i < pages.length; i++) for (let j = i + 1; j < pages.length; j++) {
  const [a, A] = pages[i], [b, B] = pages[j];
  let inter = 0; for (const x of A) if (B.has(x)) inter++;
  const jac = inter / (A.size + B.size - inter || 1);
  if (jac > PAIR_MAX) errors.push(`${a} and ${b} share ${(jac * 100).toFixed(1)}% of their wording (max ${PAIR_MAX * 100}%)`);
}
for (const [n, S] of pages) {
  const other = new Set(); for (const [m, T] of pages) if (m !== n) for (const x of T) other.add(x);
  let shared = 0; for (const x of S) if (other.has(x)) shared++;
  const r = shared / (S.size || 1);
  if (r > SHARED_MAX) errors.push(`${n}: ${(r * 100).toFixed(0)}% of its wording also appears on other timer pages (max ${SHARED_MAX * 100}%)`);
}
if (errors.length) { console.error('Timer similarity check FAILED (rewrite these pages in original words):\n- ' + errors.join('\n- ')); process.exit(1); }
console.log(`similarity: ${pages.length} timer pages OK (pair ≤ ${PAIR_MAX * 100}%, shared ≤ ${SHARED_MAX * 100}%)`);

// Fails the build when pages in a template family read too much alike (doorway / scaled-content safeguard).
// Compares the main article text using 5-word phrases. Numbers are masked (so "15 minute" = "25 minute") and,
// for state pages, state names are masked (so "Texas has no income tax" = "Florida has no income tax").
//   timers:          any two pages ≤ 15% shared phrases (Jaccard); no page > 35% of its phrases elsewhere in the family
//   state paycheck:  any two pages ≤ 20%;                           no page > 35%
// If this fails, rewrite the NEW page in original words with its own facts. Never loosen the limits.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const STATES = ['district of columbia','new hampshire','new jersey','new mexico','new york','north carolina','north dakota',
  'rhode island','south carolina','south dakota','west virginia','alabama','alaska','arizona','arkansas','california',
  'colorado','connecticut','delaware','florida','georgia','hawaii','idaho','illinois','indiana','iowa','kansas','kentucky',
  'louisiana','maine','maryland','massachusetts','michigan','minnesota','mississippi','missouri','montana','nebraska',
  'nevada','ohio','oklahoma','oregon','pennsylvania','tennessee','texas','utah','vermont','virginia','washington',
  'wisconsin','wyoming'];
const FAMILIES = [
  { name: 'timer', dir: 'dist/timers', pairMax: 0.15, sharedMax: 0.35, maskStates: false },
  { name: 'state paycheck', dir: 'dist/paycheck-calculator', pairMax: 0.20, sharedMax: 0.35, maskStates: true },
];
const K = 5;
function words(html, maskStates) {
  const m = html.match(/<article class="content">([\s\S]*?)<\/article>/);
  let t = (m ? m[1] : html).replace(/<[^>]+>/g, ' ').toLowerCase().replace(/\d[\d,.]*/g, ' N ');
  if (maskStates) for (const s of STATES) t = t.split(s).join(' STATE ');
  return t.match(/[a-z']+|N|STATE/g) || [];
}
const shingles = (w) => { const s = new Set(); for (let i = 0; i + K <= w.length; i++) s.add(w.slice(i, i + K).join(' ')); return s; };
const errors = []; const ok = [];
for (const f of FAMILIES) {
  if (!existsSync(f.dir)) continue;
  const pages = readdirSync(f.dir).filter((x) => x.endsWith('.html'))
    .map((x) => [x.replace(/\.html$/, ''), shingles(words(readFileSync(join(f.dir, x), 'utf8'), f.maskStates))]);
  let worst = 0;
  for (let i = 0; i < pages.length; i++) for (let j = i + 1; j < pages.length; j++) {
    const [a, A] = pages[i], [b, B] = pages[j];
    let inter = 0; for (const x of A) if (B.has(x)) inter++;
    const jac = inter / (A.size + B.size - inter || 1); worst = Math.max(worst, jac);
    if (jac > f.pairMax) errors.push(`${f.name}: ${a} and ${b} share ${(jac * 100).toFixed(1)}% of their wording (max ${f.pairMax * 100}%)`);
  }
  for (const [n, S] of pages) {
    const other = new Set(); for (const [m, T] of pages) if (m !== n) for (const x of T) other.add(x);
    let shared = 0; for (const x of S) if (other.has(x)) shared++;
    const r = shared / (S.size || 1);
    if (r > f.sharedMax) errors.push(`${f.name}: ${n} has ${(r * 100).toFixed(0)}% of its wording on other ${f.name} pages (max ${f.sharedMax * 100}%)`);
  }
  ok.push(`${pages.length} ${f.name} pages (most similar pair ${(worst * 100).toFixed(1)}%)`);
}
if (errors.length) { console.error('Similarity check FAILED (rewrite these pages in original words with their own facts):\n- ' + errors.join('\n- ')); process.exit(1); }
console.log('similarity OK: ' + ok.join('; '));

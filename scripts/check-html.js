// Quality gate on the built HTML (runs after the build; a failure stops the deploy).
// Encodes the Semrush audit fixes of 2026-12-18 so new pages can't reintroduce them.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist', import.meta.url).pathname;
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const errors = [];
for (const file of walk(dist).filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(file, 'utf8');
  const page = file.slice(dist.length);
  if (/name="robots" content="noindex/.test(html)) continue;
  const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || '');
  if (!title) errors.push(`${page}: missing <title>`);
  if (title.length > 60) errors.push(`${page}: title is ${title.length} characters (max 60): "${title}"`);
  const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
  if (levels.filter((l) => l === 1).length !== 1) errors.push(`${page}: needs exactly one <h1> (found ${levels.filter((l) => l === 1).length})`);
  let prev = 0;
  for (const l of levels) { if (l > prev + 1) { errors.push(`${page}: heading jumps from h${prev} to h${l}`); break; } prev = l; }
  for (const block of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const json = JSON.stringify(JSON.parse(block[1]));
      if (/"@type":"(WebApplication|SoftwareApplication)"/.test(json) && !/"(aggregateRating|review)"/.test(json))
        errors.push(`${page}: app-type structured data needs genuine ratings or reviews; use WebPage instead`);
    } catch { errors.push(`${page}: invalid JSON-LD`); }
  }
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  if (!desc) errors.push(`${page}: missing meta description`);
}
if (errors.length) { console.error(`HTML check failed (${errors.length}):\n` + errors.map((e) => '  ERROR ' + e).join('\n')); process.exit(1); }
console.log('HTML check: titles ≤ 60, one H1, heading order, structured data: all pages OK');

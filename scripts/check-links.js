// Fails the build if any internal link on any page points to a URL that does not exist.
// A link is valid when it resolves to a built page (clean URLs: /x → dist/x.html or dist/x/index.html),
// a file in dist (assets, data, sitemap), or a redirect source in vercel.json.
// Also checks in-page #anchors that point to an id on the same page.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist';
const redirects = new Set((JSON.parse(readFileSync('vercel.json', 'utf8')).redirects || []).map((r) => r.source.replace(/\/$/, '')));

function walk(dir, out = []) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}

function exists(path) {
  const clean = path.replace(/\/$/, '') || '/';
  if (clean === '/') return existsSync(join(DIST, 'index.html'));
  if (redirects.has(clean)) return true;
  const rel = clean.slice(1);
  if (existsSync(join(DIST, rel)) && statSync(join(DIST, rel)).isFile()) return true;
  if (existsSync(join(DIST, rel + '.html'))) return true;
  if (existsSync(join(DIST, rel, 'index.html'))) return true;
  return false;
}

const errors = [];
let checked = 0;
for (const file of walk(DIST).filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(file, 'utf8');
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  const page = '/' + relative(DIST, file).replace(/\.html$/, '').replace(/(^|\/)index$/, '');
  for (const m of html.matchAll(/<a\b[^>]*\shref="([^"]*)"/g)) {
    let href = m[1].replace(/&amp;/g, '&');
    if (/^https?:\/\/(www\.)?tallyandtick\.com/i.test(href)) href = href.replace(/^https?:\/\/(www\.)?tallyandtick\.com/i, '') || '/';
    if (/^(https?:|mailto:|tel:|javascript:)/i.test(href)) continue;
    checked++;
    if (href === '') { errors.push(`${page}: empty href`); continue; }
    if (href.startsWith('#')) {
      if (href.length > 1 && !ids.has(decodeURIComponent(href.slice(1)))) errors.push(`${page}: anchor ${href} has no matching id`);
      continue;
    }
    if (!href.startsWith('/')) { errors.push(`${page}: relative link "${href}" (use a root path like /page)`); continue; }
    const path = href.split('#')[0].split('?')[0];
    if (!exists(path)) errors.push(`${page}: broken link ${href}`);
  }
}

if (errors.length) {
  console.error(`ERROR broken links (${errors.length}):\n  ` + errors.join('\n  '));
  process.exit(1);
}
console.log(`links OK: ${checked} internal links checked, 0 broken`);

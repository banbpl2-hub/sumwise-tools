// Static site generator. Zero dependencies: `node scripts/build.js` → ./dist
import { readdirSync, mkdirSync, writeFileSync, readFileSync, cpSync, rmSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';
import config from '../site.config.js';
import { page, esc, abs, adSlot, faqSchema, assetVersions } from '../src/layout.js';
import { categories } from '../src/categories/index.js';
import { pages } from '../src/pages/index.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const errors = [], warnings = [];

// 1. Load tools
const toolDir = join(root, 'src/tools');
const tools = [];
for (const f of readdirSync(toolDir).filter((f) => f.endsWith('.js')).sort()) {
  tools.push((await import(pathToFileURL(join(toolDir, f)))).default);
}
const toolBySlug = Object.fromEntries(tools.map((t) => [t.slug, t]));

// 1b. KEYWORD REGISTER — every keyword belongs to exactly one page (prevents cannibalization).
const register = {};
for (const t of tools) {
  for (const raw of [t.primaryKeyword, ...(t.secondaryKeywords || [])]) {
    const k = String(raw).toLowerCase().replace(/\s+/g, ' ').trim();
    if (register[k] && register[k] !== t.slug) errors.push(`keyword "${k}" is claimed by both /${register[k]} and /${t.slug} (cannibalization)`);
    register[k] = t.slug;
  }
  if (!t.primaryKeyword) errors.push(`${t.slug}: missing primaryKeyword`);
}

// 1c. RATE TABLE REVIEW DATES — regulated data must be re-checked on schedule.
const today = new Date().toISOString().slice(0, 10);
{
  const rates = await import(pathToFileURL(join(root, 'public/assets/js/calc/rates/2027.js')));
  const metas = [['federal', rates.FEDERAL.meta], ['fica', rates.FICA.meta], ...Object.entries(rates.STATES).map(([k, v]) => [k, v.meta])];
  for (const [k, m] of metas) {
    if (!m || !m.verified || !m.reviewBy || !(m.url || m.urls)) errors.push(`rate table ${k}: missing source, verified or reviewBy`);
    else if (m.reviewBy < today) warnings.push(`rate table ${k} passed its review date (${m.reviewBy}): re-verify against ${m.url || m.urls[0]}`);
  }
}
const AUTHOR = config.author;
const ORG_ID = config.url + '/#organization';
const PERSON_ID = `${config.url}/${AUTHOR.slug}#person`;
const catBySlug = Object.fromEntries(categories.map((c) => [c.slug, c]));

// 2. Copy static assets + content hashes for cache busting
rmSync(dist, { recursive: true, force: true });
cpSync(join(root, 'public'), dist, { recursive: true });
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
for (const file of walk(join(dist, 'assets'))) {
  assetVersions[file.slice(dist.length).replace(/\\/g, '/')] = createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 10);
}
// ES module imports inside JS are relative (./format.js); bump them with the same hashes.
for (const file of walk(join(dist, 'assets/js'))) {
  const src = readFileSync(file, 'utf8').replace(/from '(\.{1,2}\/[^']+\.js)'/g, (m, rel) => {
    const absPath = new URL(rel, 'file://' + file.slice(dist.length).replace(/\\/g, '/')).pathname;
    return `from '${rel}?v=${assetVersions[absPath] || '1'}'`;
  });
  writeFileSync(file, src);
}

const out = (path, html) => {
  const file = path === '/' ? join(dist, 'index.html') : join(dist, path.slice(1) + '.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
};
const text = (html) => html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim();
const words = (html) => text(html).split(' ').filter((w) => /[a-z0-9]/i.test(w)).length;
const fmtDate = (d) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
const faqHtml = (faqs) => !faqs?.length ? '' : `<section class="faq" aria-labelledby="faq-h"><h2 id="faq-h">Frequently asked questions</h2>${
  faqs.map((f) => `<details><summary>${esc(f.q)}</summary><div><p>${f.a}</p></div></details>`).join('')}</section>`;
const CAT_ICON = { 'retirement-calculators': '🏖️', 'payroll-calculators': '🧾', 'education-calculators': '🎓', 'mortgage-calculators': '🏠', 'tax-calculators': '💰', timers: '⏱️' };
const card = (t, kicker) => `<a class="card" data-cat="${t.category}" href="/${t.slug}"><span class="card-ico" aria-hidden="true">${CAT_ICON[t.category] || '🧮'}</span><span class="card-k">${esc(kicker)}</span><h3>${esc(t.name)}</h3><p>${esc(t.blurb || t.description)}</p></a>`;
const registry = [];

// 3. Tool pages
for (const t of tools) {
  const cat = catBySlug[t.category];
  if (!cat) { errors.push(`${t.slug}: unknown category ${t.category}`); continue; }
  for (const r of t.related) if (!toolBySlug[r]) errors.push(`${t.slug}: related tool "${r}" does not exist`);
  const path = `/${t.slug}`;
  const crumbs = [{ name: 'Home', path: '/' }, { name: cat.name, path: `/${cat.slug}` }];
  if (t.parent && toolBySlug[t.parent]) crumbs.push({ name: toolBySlug[t.parent].name, path: `/${t.parent}` });
  else if (t.parent) errors.push(`${t.slug}: parent "${t.parent}" does not exist`);
  crumbs.push({ name: t.name, path });
  const related = t.related.filter((r) => toolBySlug[r]).map((r) => card(toolBySlug[r], catBySlug[toolBySlug[r].category].navLabel)).join('');
  const sources = t.sources?.length ? `<h2>Sources</h2><ul class="sources">${t.sources.map((s) => `<li><a href="${s.url}" rel="noopener" target="_blank">${esc(s.name)}</a></li>`).join('')}</ul>` : '';
  const body = `<div class="wrap" data-cat="${t.category}">
<header class="tool-head">
  <h1>${esc(t.h1)}</h1>
  <p class="lede">${esc(t.lede)}</p>
  <p class="meta-line"><span>By <a href="/${AUTHOR.slug}" rel="author">${esc(AUTHOR.name)}</a></span><span>Last updated <time datetime="${t.updated}">${fmtDate(t.updated)}</time></span><span>${t.country === 'US' ? 'United States' : 'Works in ' + esc(t.country)}</span><span><a href="/editorial-policy">How we check our calculators</a></span></p>
</header>
<div class="calc${t.layout === 'wide' ? ' tc-wide' : ''}">${t.calculator}</div>
${t.stateFacts ? `<section class="facts" aria-labelledby="facts-h"><h2 id="facts-h">${esc(t.factsTitle || 'At a glance')}</h2><ul>${t.stateFacts.map((f) => `<li>${f}</li>`).join('')}</ul></section>` : ''}
${adSlot('below-tool')}
<article class="content">
${t.content}
${faqHtml(t.faqs)}
${sources}
<div class="note-box small">${cat.note || 'Results are estimates for education and planning, not financial, tax or legal advice. See our <a href="/disclaimer">disclaimer</a>.'}</div>
</article>
<section aria-labelledby="rel-h"><h2 id="rel-h">${esc(cat.relatedTitle || 'Related calculators')}</h2><div class="cards">${related}</div>
<p><a href="/${cat.slug}">${esc(cat.browseLabel || `Browse all ${cat.navLabel} calculators`)}</a></p></section>
</div>`;
  // WebPage, not WebApplication/SoftwareApplication: Google only accepts software-app markup with genuine
  // ratings or reviews, and we never invent those. WebPage still carries the author, publisher and dates.
  const schema = [{
    '@context': 'https://schema.org', '@type': 'WebPage', name: t.name, url: abs(path), description: t.description,
    isAccessibleForFree: true, inLanguage: 'en', datePublished: t.published, dateModified: t.updated,
    author: { '@type': 'Person', '@id': PERSON_ID, name: AUTHOR.name, url: abs('/' + AUTHOR.slug) },
    publisher: { '@type': 'Organization', '@id': ORG_ID, name: config.name, url: config.url + '/' },
  }];
  if (t.faqs?.length) schema.push(faqSchema(t.faqs));
  out(path, page({ title: t.title, description: t.description, path, crumbs, body, schema, scripts: [t.script], noindex: !!t.noindex }));
  const wc = words(t.content) + words(faqHtml(t.faqs));
  if (wc < 500) errors.push(`${t.slug}: only ${wc} words of content (min 500)`);
  { // KEYWORD STUFFING GUARD (Semrush audit 2026-12-18): the head term of the primary keyword, e.g. "15 minute" in
    // "15 minute timer", should read naturally. Warn above 3% of the words in the content and FAQs.
    const body = (text(t.content) + ' ' + text(faqHtml(t.faqs))).toLowerCase();
    const head = t.primaryKeyword.toLowerCase().split(' ').slice(0, -1).join(' ') || t.primaryKeyword.toLowerCase();
    const hits = head.length > 3 ? body.split(head).length - 1 : 0;
    const density = hits * head.split(' ').length / Math.max(wc, 1) * 100;
    if (t.category === 'timers' && density > 3) warnings.push(`${t.slug}: "${head}" makes up ${density.toFixed(1)}% of the words (aim for 3% or less; vary the wording)`);
  }
  if (t.kind === 'state-page') {
    // THIN-PAGE GUARD: a state page only publishes with real state-specific substance.
    if (wc < 700) errors.push(`${t.slug}: state page has ${wc} words (min 700)`);
    if ((t.stateFacts || []).length < 3) errors.push(`${t.slug}: needs at least 3 stateFacts`);
    if ((t.sources || []).length < 2) errors.push(`${t.slug}: needs at least 2 official sources`);
    if ((t.faqs || []).length < 4) errors.push(`${t.slug}: needs at least 4 FAQs`);
  }
  registry.push({ type: 'tool', name: t.name, url: t.noindex ? null : path, noindexUrl: t.noindex ? path : undefined, category: cat.name, primaryKeyword: t.primaryKeyword, secondaryKeywords: t.secondaryKeywords.join('; '),
    country: t.country, status: 'built – awaiting deploy', published: t.published, updated: t.updated, review: t.reviewCycle, words: wc, title: t.title, description: t.description });
}

// 4. Category pages
for (const c of categories) {
  const path = `/${c.slug}`;
  const list = tools.filter((t) => t.category === c.slug);
  const crumbs = [{ name: 'Home', path: '/' }, { name: c.name, path }];
  const body = `<div class="wrap" data-cat="${c.slug}">
<header class="tool-head"><h1>${esc(c.name)}</h1><p class="lede">${esc(c.intro)}</p></header>
<section aria-labelledby="tools-h"><h2 id="tools-h">${c.slug === 'timers' ? 'Choose a timer' : `Choose a calculator (${list.length})`}</h2><div class="cards">${list.map((t) => card(t, `${t.country === 'US' ? 'US' : 'US · UK · CA · AU'}`)).join('')}</div></section>
<article class="content">${c.content}${faqHtml(c.faqs)}</article>
</div>`;
  const schema = [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: c.name, url: abs(path), description: c.description,
    hasPart: list.map((t) => ({ '@type': 'WebPage', name: t.name, url: abs('/' + t.slug) })) }];
  if (c.faqs?.length) schema.push(faqSchema(c.faqs));
  out(path, page({ title: c.title, description: c.description, path, crumbs, body, schema }));
  const wc = words(c.content) + words(faqHtml(c.faqs)) + words(c.intro);
  if (wc < 1000) errors.push(`category ${c.slug}: only ${wc} words (min 1000)`);
  if (!list.length) warnings.push(`category ${c.slug} has no tools`);
  registry.push({ type: 'category', name: c.name, url: path, category: c.name, primaryKeyword: c.slug.replace(/-/g, ' '), country: '', status: 'built – awaiting deploy', words: wc, title: c.title, description: c.description });
}

// 5. Static pages
for (const p of pages) {
  const path = `/${p.slug}`;
  out(path, page({ title: p.title, description: p.description, path, crumbs: [{ name: 'Home', path: '/' }, { name: p.h1, path }], schema: p.schema || [],
    body: `<div class="wrap narrow"><h1>${esc(p.h1)}</h1><article class="content">${p.body}</article></div>` }));
  registry.push({ type: 'page', name: p.title, url: path, status: 'built – awaiting deploy', words: words(p.body), title: p.title, description: p.description });
}

// 6. Home
{
  const groups = categories.map((c) => {
    const list = tools.filter((t) => t.category === c.slug);
    return list.length ? `<h2 style="margin-top:1.6rem"><a href="/${c.slug}" style="color:inherit;text-decoration:none">${esc(c.name)}</a></h2><div class="cards">${list.map((t) => card(t, c.navLabel)).join('')}</div>` : '';
  }).join('');
  const body = `<section class="hero"><div class="wrap">
<h1>Free online calculators that show their work</h1>
<p class="lede">Free, fast tools for retirement, payroll, taxes, test scores and everyday timing. Every result comes with the formula, the assumptions and the sources behind it, so you can trust the number or challenge it.</p>
<div class="pill-row"><span class="pill">No sign-up</span><span class="pill">Formulas on every page</span><span class="pill">Runs in your browser</span><span class="pill">US · UK · Canada · Australia</span></div>
</div></section>
<div class="wrap">
<section class="section" aria-label="Calculators">${groups}</section>
<section class="section"><h2>Built to be checked, not just trusted</h2>
<div class="principles">
<div><h3>Transparent math</h3><p class="muted">Each calculator prints its formula and a worked example, so you can follow every step from input to result.</p></div>
<div><h3>Real sources</h3><p class="muted">Rules come from the Department of Labor, College Board, the SEC and similar official sources, linked on every page.</p></div>
<div><h3>Honest estimates</h3><p class="muted">Where official data does not exist, we say so. We never fill gaps with made-up rates or conversion tables.</p></div>
</div></section>
<section class="section" aria-label="Featured on" style="text-align:center"><p class="small muted" style="margin-bottom:8px">Featured on</p>
<a href="https://fazier.com/launches/www.tallyandtick.com" target="_blank" rel="noopener"><img src="https://fazier.com/api/v1//public/badges/launch_badges.svg?badge_type=featured&amp;theme=light" width="250" alt="Fazier badge" loading="lazy"></a>
</section>
</div>`;
  const schema = [
    { '@context': 'https://schema.org', '@type': 'WebSite', '@id': config.url + '/#website', name: config.name, url: config.url + '/',
      description: config.tagline, inLanguage: 'en', publisher: { '@id': ORG_ID } },
    { '@context': 'https://schema.org', '@type': 'Organization', '@id': ORG_ID, name: config.name, url: config.url + '/', logo: abs('/favicon.svg'), email: config.contactEmail,
      ...(config.linkedinPage ? { sameAs: [config.linkedinPage] } : {}),
      founder: { '@type': 'Person', '@id': PERSON_ID, name: AUTHOR.name, url: abs('/' + AUTHOR.slug) } },
  ];
  out('/', page({ title: `Free Online Calculators & Timers | ${config.name}`, description: 'Free calculators that show their formulas: paycheck by state, Coast FIRE, mortgage, construction, GPA and SAT tools, plus online timers for any length of time.', path: '/', body, schema }));
  registry.unshift({ type: 'home', name: 'Homepage', url: '/', status: 'built – awaiting deploy' });
}

// 7. 404 (noindex, not in sitemap)
writeFileSync(join(dist, '404.html'), page({ title: 'Page not found', description: 'The page you were looking for could not be found.', path: '/404', noindex: true,
  body: `<div class="wrap narrow"><h1>We couldn’t find that page</h1><p>It may have moved, or the link may be wrong. Try one of these:</p><ul>${categories.map((c) => `<li><a href="/${c.slug}">${esc(c.name)}</a></li>`).join('')}</ul><p><a class="btn" href="/">Go to the homepage</a></p></div>` }));

// 8. Sitemap, robots, ads.txt, favicon, registry
const indexable = registry.filter((r) => r.url);
const lastmod = (r) => r.updated || tools.map((t) => t.updated).sort().at(-1);
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${
  indexable.map((r) => `  <url><loc>${abs(r.url)}</loc><lastmod>${lastmod(r)}</lastmod></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${config.url}/sitemap.xml\n`);
// llms.txt: a plain-text map of the site for AI assistants (llmstxt.org format)
{
  const line = (t) => `- [${t.name}](${abs('/' + t.slug)}): ${t.description}`;
  const sections = categories.map((c) => {
    const items = tools.filter((t) => t.category === c.slug && !t.noindex);
    return items.length ? `## ${c.name}\n\n${items.map(line).join('\n')}` : '';
  }).filter(Boolean);
  writeFileSync(join(dist, 'llms.txt'), `# ${config.name}\n\n> Free calculators and online timers for the US, UK, Canada and Australia. Every calculator shows its formula, assumptions and official sources. Results are estimates, not financial, tax or legal advice.\n\n${sections.join('\n\n')}\n\n## Data and studies\n\n- [Take-home pay by state, 2027](${abs('/take-home-pay-by-state-2027')}): 2027 take-home pay after federal, FICA and state withholding for the states we cover, with a CSV download.\n`);
}
if (config.adsenseClient) writeFileSync(join(dist, 'ads.txt'), `google.com, ${config.adsenseClient.replace('ca-', '')}, DIRECT, f08c47fec0942fa0\n`);
writeFileSync(join(dist, 'favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff3d77"/><stop offset=".5" stop-color="#a855f7"/><stop offset="1" stop-color="#22d3ee"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="url(#g)"/><path d="M17 33l10 10 20-22" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`);
writeFileSync(join(root, 'registry.json'), JSON.stringify(registry, null, 2));
writeFileSync(join(root, 'keyword-register.json'), JSON.stringify(Object.fromEntries(Object.entries(register).sort()), null, 2));

// 9. Uniqueness checks
const dup = (key) => { const seen = {}; for (const r of indexable) if (r[key]) { if (seen[r[key]]) errors.push(`duplicate ${key}: "${r[key]}" (${seen[r[key]]} & ${r.url})`); seen[r[key]] = r.url; } };
dup('title'); dup('description');
for (const r of indexable) if (r.description && (r.description.length < 70 || r.description.length > 170)) warnings.push(`${r.url}: meta description ${r.description.length} chars`);

console.log(`Built ${indexable.length} pages → dist/`);
for (const r of registry.filter((r) => r.words)) console.log(`  ${(r.url || r.noindexUrl + " (noindex)").padEnd(28)} ${String(r.words).padStart(5)} words`);
warnings.forEach((w) => console.warn('WARN', w));
if (errors.length) { errors.forEach((e) => console.error('ERROR', e)); process.exit(1); }

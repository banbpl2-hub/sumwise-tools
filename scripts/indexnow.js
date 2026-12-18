// Tell Bing, Yandex, Seznam, Naver and other IndexNow search engines about new or changed pages.
// Runs after the build on Vercel production deploys only. It never fails the build.
import { readFileSync } from 'node:fs';
import config from '../site.config.js';

const KEY = '7c9b14f2e88d4f677313783cddab8e77';
const host = new URL(config.url).host;
const parse = (xml) => new Map([...xml.matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>/g)].map((m) => [m[1], m[2]]));

async function main() {
  if (process.env.VERCEL_ENV !== 'production') return console.log('IndexNow: skipped (not a production deploy)');
  const next = parse(readFileSync(new URL('../dist/sitemap.xml', import.meta.url), 'utf8'));
  let urls;
  try {
    // First run (key not live yet): submit every page. Afterwards: only pages that are new or whose lastmod changed.
    const keyLive = (await fetch(`${config.url}/${KEY}.txt`, { signal: AbortSignal.timeout(8000) })).ok;
    const prev = keyLive ? parse(await (await fetch(`${config.url}/sitemap.xml`, { signal: AbortSignal.timeout(8000) })).text()) : new Map();
    urls = [...next].filter(([u, d]) => prev.get(u) !== d).map(([u]) => u);
  } catch (e) {
    const cutoff = new Date(Date.now() - 2 * 864e5).toISOString().slice(0, 10);
    urls = [...next].filter(([, d]) => d >= cutoff).map(([u]) => u);
  }
  if (!urls.length) return console.log('IndexNow: no new or changed pages');
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key: KEY, keyLocation: `${config.url}/${KEY}.txt`, urlList: urls.slice(0, 10000) }),
    signal: AbortSignal.timeout(15000),
  });
  console.log(`IndexNow: submitted ${urls.length} URL(s), HTTP ${res.status}`);
}
main().catch((e) => console.log('IndexNow: skipped,', e.message));

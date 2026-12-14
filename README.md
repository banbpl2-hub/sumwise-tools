# Tally & Tick — calculators and online timers (domain planned: tallyandtick.com)

Static site, zero dependencies. Node 18+ only.

- `npm run build` → generates `dist/` (HTML pages, sitemap.xml, robots.txt, 404.html, registry.json)
- `npm run dev` → build + preview at http://localhost:3000
- `npm test` → calculation unit tests (must pass before publishing)

## Before launch
1. Edit `site.config.js`: brand name, real domain (`url`), contact email.
2. Deploy: push this folder to a GitHub repo → import in Vercel (framework: Other; build `npm run build`; output `dist`). `vercel.json` already sets this.
3. Add Search Console verification code, GA4 ID and AdSense client ID in `site.config.js` when you have them. Nothing loads while they are blank.
4. Submit `https://YOURDOMAIN/sitemap.xml` in Search Console.

## Adding a tool (daily workflow)
1. Pure math in `public/assets/js/calc/<tool>.js` + tests in `test/`.
2. UI script in `public/assets/js/ui/<tool>.js`.
3. Page definition in `src/tools/<slug>.js` (copy an existing one). Set `category`, `related`, `sources`, `updated`.
4. `npm test && npm run build`. The build fails on: <500 words per tool, <1000 per category, duplicate titles/descriptions, broken related links.

## Removing / moving a page
Never delete without a redirect. Add to `redirects` in `vercel.json`:
`{ "source": "/old-slug", "destination": "/new-slug", "permanent": true }`
Only let a URL 404 when no relevant replacement exists.

## Logs
Vercel dashboard → Project → Logs (filter by status code 404/500, user agent "Googlebot"). For long-term retention add a Log Drain (Pro plan). Cross-check with Search Console → Settings → Crawl stats.

## Adding a timer page
Follow `docs/timer-plan.md` (keyword clusters, build queue, checklist).
1. `node scripts/timer-art.js <seconds>` → illustration in `public/assets/img/timers/`.
2. Copy `src/tools/timer-15-minute.js` to `src/tools/timer-<n>-<unit>.js`; change slug, keywords, copy and sources. Write new content; never reuse paragraphs from another timer page.
3. `npm test && npm run build`, then mark the row `built YYYY-MM-DD` in `docs/timer-plan.md`.

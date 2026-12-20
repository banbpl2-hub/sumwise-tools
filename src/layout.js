import config from '../site.config.js';
import { categories } from './categories/index.js';

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const abs = (path) => config.url + (path === '/' ? '' : path);

// Asset version map is filled by the build (content hashes) for cache busting.
export const assetVersions = {};
export const asset = (p) => `${p}?v=${assetVersions[p] || '1'}`;

export function breadcrumbSchema(crumbs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path),
    })),
  };
}

export function faqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question', name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') },
    })),
  };
}

export function adSlot(name) {
  // Reserved height prevents layout shift (CLS) when an ad fills in.
  if (!config.adsenseClient && !config.showAdPlaceholders) return '';
  if (!config.adsenseClient) return `<div class="ad-slot" data-slot="${name}" aria-hidden="true">Ad space</div>`;
  return `<div class="ad-slot" data-slot="${name}"><ins class="adsbygoogle" style="display:block" data-ad-client="${config.adsenseClient}" data-ad-format="auto" data-full-width-responsive="true"></ins><script>(adsbygoogle=window.adsbygoogle||[]).push({});</script></div>`;
}

function header(activePath) {
  const links = categories.map((c) =>
    `<li><a data-cat="${c.slug}" href="/${c.slug}"${activePath.startsWith('/' + c.slug) ? ' aria-current="page"' : ''}>${esc(c.navLabel)}</a></li>`).join('');
  return `<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="/" aria-label="${esc(config.name)} home"><span class="brand-mark" aria-hidden="true">✓</span>${esc(config.name)}</a>
    <nav aria-label="Main"><ul class="nav">${links}</ul></nav>
  </div>
</header>`;
}

function footer() {
  const year = new Date().getFullYear();
  const cats = categories.map((c) => `<li><a href="/${c.slug}">${esc(c.navLabel)}</a></li>`).join('');
  return `<footer class="site-footer">
  <div class="wrap footer-grid">
    <div>
      <p class="brand brand-footer"><span class="brand-mark" aria-hidden="true">✓</span>${esc(config.name)}</p>
      <p class="muted small">${esc(config.tagline)}. Every calculator shows its formula and assumptions, and every timer runs free in your browser. Results are estimates for education and planning, not financial, tax or legal advice.</p>
    </div>
    <div><p class="footer-h">Calculators &amp; timers</p><ul class="footer-links">${cats}</ul></div>
    <div><p class="footer-h">Company</p><ul class="footer-links">
      <li><a href="/about">About us</a></li><li><a href="/editorial-policy">Editorial policy</a></li><li><a href="/contact">Contact</a></li>${config.linkedinPage ? `<li><a href="${config.linkedinPage}" rel="noopener" target="_blank">LinkedIn</a></li>` : ''}</ul></div>
    <div><p class="footer-h">Legal</p><ul class="footer-links">
      <li><a href="/privacy-policy">Privacy policy</a></li><li><a href="/terms">Terms and conditions</a></li><li><a href="/disclaimer">Disclaimer</a></li></ul></div>
  </div>
  <div class="wrap"><p class="small muted copyright">© ${year} ${esc(config.name)}</p></div>
</footer>`;
}

function crumbsHtml(crumbs) {
  if (!crumbs || crumbs.length < 2) return '';
  const items = crumbs.map((c, i) => i === crumbs.length - 1
    ? `<li aria-current="page">${esc(c.name)}</li>`
    : `<li><a href="${c.path}">${esc(c.name)}</a></li>`).join('');
  return `<nav class="crumbs wrap" aria-label="Breadcrumb"><ol>${items}</ol></nav>`;
}

export function page({ title, description, path, crumbs = [], body, schema = [], scripts = [], ogType = 'website', noindex = false }) {
  const branded = `${title} | ${config.name}`;
  const fullTitle = path === '/' || branded.length > 60 ? title : branded; // keep the full title under 60 characters (owner's SEO rule)
  const allSchema = [...schema];
  if (crumbs.length > 1) allSchema.push(breadcrumbSchema(crumbs));
  // EEA, UK and Switzerland: analytics and ad storage stay denied until a consent message grants them.
  const CONSENT_REGIONS = ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH'];
  const ga = config.ga4MeasurementId
    ? `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',region:${JSON.stringify(CONSENT_REGIONS)}});gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});gtag('js',new Date());gtag('config','${config.ga4MeasurementId}');</script><script async src="https://www.googletagmanager.com/gtag/js?id=${config.ga4MeasurementId}"></script>`
    : '';
  const ads = config.adsenseClient
    ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${config.adsenseClient}" crossorigin="anonymous"></script>`
    : '';
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${abs(path)}">
${noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
${config.googleSiteVerification ? `<meta name="google-site-verification" content="${esc(config.googleSiteVerification)}">` : ''}
${path === '/' && config.businessProfileVerification ? `<meta name="business-profile-verification" content="${esc(config.businessProfileVerification)}">` : ''}
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${esc(config.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${abs(path)}">
<meta property="og:locale" content="${config.locale}">
<meta name="twitter:card" content="summary">
<meta name="theme-color" content="#0f5c4d">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${asset('/assets/css/site.css')}">
${allSchema.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n')}
${ga}${ads}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${header(path)}
${crumbsHtml(crumbs)}
<main id="main">
${body}
</main>
${footer()}
${scripts.map((s) => `<script type="module" src="${asset(s)}"></script>`).join('\n')}
</body>
</html>`;
}

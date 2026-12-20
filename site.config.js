// ─────────────────────────────────────────────────────────────
// Site-wide settings. Change values here; never hard-code them
// in page files.
// ─────────────────────────────────────────────────────────────
export default {
  // Brand chosen 2026-12-14. Domain tallyandtick.com bought 2026-12-16 (Vercel, auto-renew on).
  name: 'Tally & Tick',
  tagline: 'Free, transparent calculators and online timers',
  // Production URL, no trailing slash. tallyandtick.com (apex) 308-redirects here.
  // Used for canonical tags,
  // sitemap and Open Graph. Must match the live domain exactly.
  url: 'https://www.tallyandtick.com',
  locale: 'en_US',
  linkedinPage: 'https://www.linkedin.com/company/tallyandtick/', // Organization sameAs + footer link, added 2026-12-20
  contactEmail: 'hello@tallyandtick.com', // forwarded to the owner's Gmail via ImprovMX

  // Named author shown on every tool page and in schema (E-E-A-T).
  // Add real profile links (LinkedIn etc.) to sameAs when available.
  author: {
    name: 'Ibtesam Riaz',
    slug: 'author/ibtesam-riaz',
    jobTitle: 'Founder and editor',
    linkedin: 'https://www.linkedin.com/in/ibtesamriaz',
    sameAs: ['https://www.linkedin.com/in/ibtesamriaz'],
  },

  // Leave empty until you have the IDs. Nothing loads while blank.
  googleSiteVerification: '',      // Search Console HTML-tag value
  businessProfileVerification: 'o_s6rWSYFspWxRJQHT4Kie7jsJJVzsPpy9Z07R7X2Vg', // ChatGPT business verification (homepage only), added 2026-12-19
  ga4MeasurementId: 'G-0C2YCZXL6M', // Google Analytics 4, added 2026-12-20 (consent mode: denied by default in EEA/UK/CH)
  adsenseClient: '',               // e.g. ca-pub-1234567890123456
  consentMessage: false,           // set true once Google's EEA/UK consent message (AdSense > Privacy & messaging) is published
  showAdPlaceholders: false,       // true = show grey boxes where ads will go (for layout review)

  // Default review cadence (days) for pages whose rules change.
  reviewCycleDays: { regulated: 90, stable: 365 },
};

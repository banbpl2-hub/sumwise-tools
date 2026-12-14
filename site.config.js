// ─────────────────────────────────────────────────────────────
// Site-wide settings. Change values here; never hard-code them
// in page files.
// ─────────────────────────────────────────────────────────────
export default {
  // Brand chosen 2026-12-14. Domain planned: tallyandtick.com (not bought yet).
  name: 'Tally & Tick',
  tagline: 'Free, transparent calculators and online timers',
  // Production URL, no trailing slash. Change to https://www.tallyandtick.com once the domain is connected.
  // Used for canonical tags,
  // sitemap and Open Graph. Must match the live domain exactly.
  url: 'https://www.example.com',
  locale: 'en_US',
  contactEmail: 'hello@example.com',

  // Leave empty until you have the IDs. Nothing loads while blank.
  googleSiteVerification: '',      // Search Console HTML-tag value
  ga4MeasurementId: '',            // e.g. G-XXXXXXX
  adsenseClient: '',               // e.g. ca-pub-1234567890123456
  showAdPlaceholders: false,       // true = show grey boxes where ads will go (for layout review)

  // Default review cadence (days) for pages whose rules change.
  reviewCycleDays: { regulated: 90, stable: 365 },
};

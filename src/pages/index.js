import config from '../../site.config.js';
import { studyPage } from './take-home-study.js';
const N = config.name;
const AUTHOR_NAME = config.author.name;
const E = `<a href="mailto:${config.contactEmail}">${config.contactEmail}</a>`;
const UPDATED = 'December 12, 2026';

export const pages = [
  {
    slug: 'about', title: `About ${N}`, h1: `About ${N}`,
    description: `${N} builds free, transparent calculators and online timers for people in the US, UK, Canada and Australia. Learn who we are and how we work.`,
    body: `
<p>${N} is a free library of money calculators and online timers. The name says what we do: we <em>tally</em> the numbers and <em>tick</em> the clock. We started it because many money calculators online are cluttered, hide their assumptions or quietly use outdated figures. We wanted tools that show their working.</p>
<h2>What we believe</h2>
<ul>
<li><strong>Show the formula.</strong> Every calculator explains its inputs, the math it uses and its limits, so you can check the result instead of taking it on trust.</li>
<li><strong>Never invent numbers.</strong> Tax rates, regulations and scoring rules come from official or reputable published sources, which we link to. Where reliable data does not exist, we say so and let you enter your own figure.</li>
<li><strong>Label estimates clearly.</strong> A calculator estimate is not a quote, a tax bill or an official score, and we tell you which is which.</li>
<li><strong>Respect your privacy.</strong> Calculations run in your browser. We do not ask you to sign up, and we do not collect the numbers you enter.</li>
</ul>
<h2>Who uses ${N}</h2>
<p>Our calculators are used by people planning for retirement, small-business owners running payroll, students preparing for tests and homeowners budgeting for property tax. We focus on the United States, the United Kingdom, Canada and Australia, and we note clearly when a tool applies to only one country.</p>
<h2>Who runs ${N}</h2>
<p>${N} was founded and is run by <a href="/${config.author.slug}">${config.author.name}</a>, who chooses which tools we build, sets our sourcing rules and handles corrections. Read more on the <a href="/${config.author.slug}">author page</a>.</p>
<h2>How we make money</h2>
<p>${N} is free to use and is supported by advertising. Advertisers never influence our calculations or content. Ads are placed so they do not interrupt the calculators. See our <a href="/editorial-policy">editorial policy</a> for how we keep content independent.</p>
<h2>Get in touch</h2>
<p>Found an error, or have an idea for a calculator? Email ${E}. We read every message and fix confirmed errors quickly.</p>`,
  },
  {
    slug: 'contact', title: 'Contact Us', h1: 'Contact us',
    description: `Contact the ${N} team to report a calculation error, suggest a new calculator or ask a question.`,
    body: `
<p>We’d like to hear from you. Email is the fastest way to reach us: ${E}.</p>
<h2>Reporting an error</h2>
<p>Accuracy is our top priority. If you think a calculator gives a wrong result or a page is out of date, please include:</p>
<ul><li>the page address (URL),</li><li>the numbers you entered,</li><li>the result you expected and why, ideally with a link to your source.</li></ul>
<p>We aim to reply within three business days. Confirmed errors are fixed, and the page’s “last updated” date is refreshed.</p>
<h2>Suggesting a calculator</h2>
<p>Tell us what you are trying to work out and which country you are in. If a rule or rate comes from an official source, such as a tax agency or test publisher, a link to it helps us build the calculator faster and check it against the source.</p>
<h2>Timer problems</h2>
<p>If a timer does not start, does not sound the alarm or shows the wrong time, tell us which timer page you used, your device and browser (for example “iPhone, Safari” or “Windows, Chrome”), and whether the tab was in the background. Most alarm problems come from a muted tab or a phone in silent mode, but we would rather check than guess.</p>
<h2>Press and data requests</h2>
<p>Journalists and researchers are welcome to use the figures in our <a href="/take-home-pay-by-state-2027">take-home pay by state study</a> with a credit and a link. Email us if you need a different salary, filing status or state, and we can run it through the same calculators.</p>
<h2>What we can’t help with</h2>
<p>We can’t give personal financial, tax, legal or investment advice, or review your individual situation. For that, please speak with a qualified professional.</p>`,
  },
  {
    slug: 'editorial-policy', title: 'Editorial Policy', h1: 'Editorial policy',
    description: `How ${N} researches, builds, tests, reviews and corrects its financial calculators and guides.`,
    body: `
<p class="muted small">Last updated ${UPDATED}</p>
<p>Financial calculators can influence real decisions, so we hold them to a clear standard. This policy explains how we build and maintain every page on ${N}.</p>
<h2>1. Sources</h2>
<p>We base rules, rates and scoring methods on primary sources wherever possible. These include government agencies such as the IRS, HMRC, CRA, ATO and the U.S. Department of Labor, official test publishers such as College Board, regulators such as the SEC, and peer-reviewed or widely cited research. Sources are listed at the bottom of each page. We do not use unverified figures. If we can’t find a reliable source, we ask you to enter the value yourself instead of guessing.</p>
<h2>2. Building and testing calculators</h2>
<ul>
<li>Formulas use standard, documented methods and are published on each page.</li>
<li>Before publishing, every calculator is checked against worked examples and edge cases, including zero values, very large inputs and invalid entries. Its calculation logic is covered by automated tests.</li>
<li>Estimates and simplifications are labelled where they appear, not hidden in fine print.</li>
</ul>
<h2>3. Review schedule</h2>
<p>Pages whose rules change, such as tax, payroll and test scoring, are reviewed at least every ${config.reviewCycleDays.regulated} days and whenever an official source announces a change. Pages based on stable math are reviewed at least once a year. Each page shows the date it was last updated.</p>
<h2>4. Corrections</h2>
<p>If we find or are told about an error, we correct it promptly and update the page date. Significant corrections that could have changed a result are noted on the page.</p>
<h2>5. Independence from advertising</h2>
<p>${N} is supported by ads. Advertisers have no influence over our calculators, rankings or wording, and we do not accept payment to change results. Any future affiliate links will be clearly disclosed.</p>
<h2>6. Use of automation</h2>
<p>We may use software tools, including AI, to help draft and check content and code. Every published formula, figure and claim is verified against the cited sources and tested before publishing. People are responsible for everything we publish.</p>
<h2>7. Not advice</h2>
<p>Our content is educational. It is not personal financial, tax, legal or investment advice. See our <a href="/disclaimer">disclaimer</a>.</p>`,
  },
  {
    slug: 'disclaimer', title: 'Disclaimer', h1: 'Disclaimer',
    description: `Important information about the limits of ${N} calculators and content. Results are estimates, not professional advice.`,
    body: `
<p class="muted small">Last updated ${UPDATED}</p>
<p>The calculators, guides and other content on ${N} are provided for general information and education only.</p>
<h2>Not professional advice</h2>
<p>Nothing on this website is financial, investment, tax, legal, accounting, insurance or payroll advice, and using the site does not create any professional or advisory relationship. You should consult a suitably qualified professional before making decisions based on any result.</p>
<h2>Estimates only</h2>
<p>Results are estimates based on the information you enter and on stated assumptions. Real outcomes depend on many factors these tools do not model, such as market performance, fees, taxes, changes in law and individual circumstances. A calculator result is not a quote, an offer, a tax bill, an official score or a guarantee.</p>
<h2>Accuracy</h2>
<p>We work hard to keep our content accurate and current, and we cite sources. However, rules and rates change, and we cannot guarantee that every page is complete, error-free or up to date at all times. Always confirm important figures with the official source.</p>
<h2>Third-party links and ads</h2>
<p>We link to external websites for reference and display third-party advertising. We are not responsible for the content, products or practices of other sites or advertisers.</p>
<h2>Trademarks</h2>
<p>Product and organization names, such as SAT and College Board, belong to their owners. ${N} is not affiliated with or endorsed by them.</p>
<h2>Limitation of liability</h2>
<p>To the fullest extent permitted by law, ${N} is not liable for any loss or damage arising from the use of, or reliance on, this website or its tools. See our <a href="/terms">terms and conditions</a>.</p>`,
  },
  {
    slug: 'privacy-policy', title: 'Privacy Policy', h1: 'Privacy policy',
    description: `How ${N} handles personal data, cookies, analytics and advertising, and the privacy choices available to you.`,
    // Written to match what the site actually does. Sections switch automatically when AdSense
    // (config.adsenseClient) or a consent message (config.consentMessage) is turned on.
    body: `
<p class="muted small">Last updated December 20, 2026</p>
<h2>Summary</h2>
<p>${N} is a free website of calculators and online timers, run by ${AUTHOR_NAME}. The calculators and timers run entirely in your web browser: the numbers you type are not sent to us or stored on our servers. We do not ask you to create an account, and the site has no sign-up or payment forms.</p>
<h2>Who is responsible for your data</h2>
<p>${N} is operated by ${AUTHOR_NAME}, who decides how the limited personal data described below is used. You can contact us about privacy at ${E}.</p>
<h2>Information we collect</h2>
<ul>
<li><strong>Emails you send us.</strong> If you email us, we receive your email address and message. Mail to our address is forwarded by our email-forwarding provider (ImprovMX) to a Google Gmail inbox. We use your message only to reply, to fix errors you report and to improve the site, and we do not add you to any mailing list.</li>
<li><strong>Server logs.</strong> Our hosting provider, Vercel, processes technical data needed to deliver the website and keep it secure, such as your IP address, browser type, the page requested and the time of the request. We do not use this data to identify you.</li>
<li><strong>Settings saved in your browser.</strong> Our timer pages remember your alarm sound, mute, repeat and start-sound choices using your browser’s local storage, so they are still set next time. This information stays on your device, is never sent to us, and you can clear it at any time through your browser settings.</li>
</ul>
<h2>Cookies</h2>
${config.adsenseClient
  ? '<p>We do not set cookies ourselves. Our advertising partner, Google, uses cookies and similar technologies as described in the Advertising section below.</p>'
  : config.ga4MeasurementId
    ? '<p>We do not set advertising cookies. Google Analytics sets cookies to count visits, as described in the Analytics section below. In the European Economic Area, the United Kingdom and Switzerland, these cookies are not set unless you give consent.</p>'
    : '<p>We do not currently set any cookies, and we do not use analytics or advertising tools. If that changes, we will update this policy before the change takes effect.</p>'}
${config.ga4MeasurementId ? `<h2>Analytics</h2>
<p>We use Google Analytics 4 to understand how many people visit the site, which pages they use and how they found us, so we can improve our calculators and timers. Google Analytics collects information such as the pages you view, your approximate location (country or city, from your IP address), your device and browser, and the website that referred you. We do not send Google the numbers you type into our calculators. Google processes this data as described in <a href="https://policies.google.com/technologies/partner-sites" rel="nofollow">how Google uses information from sites that use its services</a>. In the European Economic Area, the United Kingdom and Switzerland, Google Analytics runs in a consent mode that does not set analytics cookies unless you give consent. You can also block Google Analytics with the <a href="https://tools.google.com/dlpage/gaoptout" rel="nofollow">Google Analytics opt-out browser add-on</a>.</p>` : ''}
<h2>Advertising</h2>
${config.adsenseClient
  ? `<p>We use Google AdSense to show ads. Third-party vendors, including Google, use cookies to serve ads based on a user’s prior visits to this website or other websites. Google’s use of advertising cookies enables it and its partners to serve ads to users based on their visits to this and/or other sites on the internet. You can opt out of personalized advertising by visiting <a href="https://www.google.com/settings/ads" rel="nofollow">Google Ads Settings</a> or <a href="https://www.aboutads.info/choices/" rel="nofollow">www.aboutads.info</a>. Learn more about <a href="https://policies.google.com/technologies/partner-sites" rel="nofollow">how Google uses information from sites that use its services</a>.</p>
${config.consentMessage ? '<p>Visitors in the European Economic Area, the United Kingdom and Switzerland are asked for consent before personalized ads and related cookies are used, through a consent message provided by Google. You can change your choice at any time using the privacy settings link at the bottom of the page.</p>' : ''}`
  : `<p>The site does not show ads at present. We plan to use Google AdSense in future. Before ads appear, we will update this policy to explain how Google and its partners use cookies to serve and measure ads, and how you can opt out of personalized advertising through <a href="https://www.google.com/settings/ads" rel="nofollow">Google Ads Settings</a>.</p>`}
<h2>Third-party links</h2>
<p>Our pages link to official sources such as government agencies, and to other websites. Their own privacy policies apply when you visit them.</p>
<h2>How long we keep data</h2>
<p>We keep emails only as long as needed to deal with your message and any follow-up. Server logs are kept by our hosting provider for a limited period under its own retention rules.</p>
<h2>Where data is processed</h2>
<p>Our hosting, email-forwarding, email and analytics providers may process data in the United States and other countries, which may have data protection laws different from those where you live.</p>
<h2>Your choices and rights</h2>
<p>Depending on where you live, you may have rights to access, correct or delete personal data we hold about you, or to object to or restrict how it is used. To make a request, email ${E}. We do not sell personal data.</p>
<h2>Children</h2>
<p>This site is not directed at children under 13, and we do not knowingly collect their personal information. If you believe a child has emailed us personal information, contact us and we will delete it.</p>
<h2>Changes</h2>
<p>We will update this page when our practices change, for example when ads are added, and revise the date above.</p>
<h2>Contact</h2>
<p>Questions about privacy: ${E}.</p>`,
  },
  {
    slug: 'terms', title: 'Terms and Conditions', h1: 'Terms and conditions',
    description: `The terms and conditions that apply when you use ${N} and its free online financial calculators.`,
    body: `
<p class="muted small">Last updated ${UPDATED}</p>
<p>By using ${N} (the “site”), you agree to these terms. If you do not agree, please do not use the site.</p>
<h2>Use of the site</h2>
<p>You may use our calculators and content for personal, non-commercial purposes, and for internal business purposes such as recording employee hours. You may not copy, republish or scrape substantial parts of the site, interfere with its operation, or use it for unlawful purposes.</p>
<h2>No advice; estimates only</h2>
<p>Content and results are for general information. They are not professional advice and may not reflect your circumstances. See the <a href="/disclaimer">disclaimer</a>, which forms part of these terms.</p>
<h2>Intellectual property</h2>
<p>The site’s design, text, code and graphics are owned by ${N} or its licensors and are protected by law. Linking to our pages is welcome.</p>
<h2>Availability</h2>
<p>We may change, suspend or discontinue any part of the site at any time. We aim to keep tools available but do not guarantee uninterrupted access.</p>
<h2>Disclaimer of warranties and limitation of liability</h2>
<p>The site is provided “as is” and “as available”, without warranties of any kind. To the fullest extent permitted by law, ${N} will not be liable for any indirect, incidental or consequential damages, or for any loss arising from reliance on the site. Nothing in these terms limits liability that cannot be limited by law.</p>
<h2>Changes to these terms</h2>
<p>We may update these terms. Continued use of the site after changes means you accept the new terms.</p>
<h2>Contact</h2>
<p>${E}</p>`,
  },
  {
    slug: config.author.slug, title: `${config.author.name}, Founder and Editor`, h1: config.author.name,
    description: `${config.author.name} is the founder and editor of ${N}. Learn how each calculator and timer is sourced, tested and corrected, and how to get in touch.`,
    schema: [{
      '@context': 'https://schema.org', '@type': 'ProfilePage',
      mainEntity: {
        '@type': 'Person', '@id': `${config.url}/${config.author.slug}#person`, name: config.author.name,
        jobTitle: config.author.jobTitle, url: `${config.url}/${config.author.slug}`,
        worksFor: { '@id': `${config.url}/#organization` },
        ...(config.author.sameAs.length ? { sameAs: config.author.sameAs } : {}),
      },
    }],
    body: `
<p class="lede">Founder and editor of ${N}</p>
<p>${config.author.name} started ${N} to build money calculators and online timers that are simple to use and honest about how they work. ${config.author.name} decides which tools the site builds, sets the rules every page must follow and is responsible for everything published here.</p>
<h2>What ${config.author.name} does on ${N}</h2>
<ul>
<li><strong>Chooses the tools.</strong> New calculators are picked from questions people actually search for, such as take-home pay by state, Coast FIRE numbers and test scores.</li>
<li><strong>Sets the sourcing rules.</strong> Tax rates, scoring rules and other changing figures must come from official or reputable published sources, which are linked at the bottom of each page.</li>
<li><strong>Signs off on testing.</strong> Each calculator is checked against worked examples and automated tests before it goes live, as described in our <a href="/editorial-policy">editorial policy</a>.</li>
<li><strong>Handles corrections.</strong> Reports of errors go straight to ${config.author.name}, and confirmed errors are fixed with the page date updated.</li>
</ul>
<h2>How the tools are built</h2>
<p>${N} uses software tools, including AI, to help draft content and write code. Every formula, rate and claim is checked against the cited sources and tested before publishing. That process, and its limits, are set out in the <a href="/editorial-policy">editorial policy</a>.</p>
<h2>Not personal advice</h2>
<p>${config.author.name} is not acting as your financial, tax or legal adviser. The calculators give estimates for education and planning. See the <a href="/disclaimer">disclaimer</a>.</p>
<h2>Contact</h2>
<p>Spotted a mistake or want a new calculator? Email ${E}. You can also find ${config.author.name} on <a href="${config.author.linkedin}" rel="me noopener" target="_blank">LinkedIn</a>.</p>`,
  },
  studyPage(config),
];

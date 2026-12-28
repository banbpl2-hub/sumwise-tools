export default {
  // 2026-12-28: hidden from Google (noindex, out of sitemap) during the indexing recovery; page stays live.
  noindex: true,
  slug: 'sobriety-calculator',
  name: 'Sobriety Calculator',
  category: 'health-calculators',
  primaryKeyword: 'sobriety calculator',
  secondaryKeywords: ['sober calculator', 'how long have i been sober', 'sobriety counter', 'sober days calculator', 'sobriety date calculator'],
  country: 'US · UK · CA · AU',
  reviewCycle: 'stable',
  published: '2026-12-19',
  updated: '2026-12-19',
  blurb: 'Count your sober time in days, weeks, months and years, see your next milestone, and add up the money you have not spent.',
  title: 'Sobriety Calculator: How Long Have I Been Sober?',
  description: 'Free sobriety calculator. Count your sober time in days, weeks, months and years, see your next milestone date, and add up the money you have saved.',
  h1: 'Sobriety Calculator',
  lede: 'Enter your sobriety date to see exactly how long you have been sober, in days, weeks, months and years, along with your next milestone. Nothing you enter leaves your device.',
  script: '/assets/js/ui/sobriety.js',
  related: ['water-intake-calculator', 'implantation-calculator', 'ffmi-calculator'],
  calculator: `
<form class="panel" id="sb-form" novalidate aria-labelledby="sb-h">
  <h2 id="sb-h">Your sobriety date</h2>
  <div class="field"><label for="sb-date">Sober since</label><input id="sb-date" type="date"><span class="hint">The first full day without alcohol or the substance you stopped</span></div>
  <div class="field" style="max-width:300px"><label for="sb-spend">What you used to spend per day <span class="muted">(optional)</span></label><div class="affix"><span class="pre">$</span><input id="sb-spend" type="number" inputmode="decimal" min="0" step="0.01" placeholder="0"></div></div>
  <p class="error" id="sb-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="sb-res">
  <h2 id="sb-res">Your sober time</h2>
  <p class="big-label">Days sober</p>
  <p class="big" id="sb-out">—</p>
  <dl class="kv" id="sb-kv"></dl>
</section>`,
  content: `
<div class="note-box"><p><strong>Need support right now?</strong> SAMHSA’s National Helpline, <a href="tel:18006624357">1-800-662-HELP (4357)</a>, is free, confidential and open 24 hours a day, every day of the year, in English and Spanish. It offers referrals to treatment, support groups and community services in the US. If you are in crisis or thinking about harming yourself, call or text <a href="tel:988">988</a>. Outside the US, your doctor or local health service can point you to support near you.</p></div>

<h2>How the sobriety calculator counts</h2>
<p>Your sober time is the number of full calendar days from your sobriety date to today. The calculator also breaks that number down the way people usually say it, in years, months and days, and in weeks. Everything runs in your browser, so your date is never sent anywhere or stored by us.</p>
<div class="formula">Days sober  = today − sobriety date
Weeks       = days ÷ 7 (with the days left over)
Hours       = days × 24
Money saved = days × what you used to spend per day</div>
<p>Example: someone sober since January 1, 2026 has, on December 19, 2026, been sober for <strong>352 days</strong>, which is 11 months and 18 days, or 50 weeks and 2 days. Their one-year milestone is 13 days away, on January 1, 2027. If they used to spend $15 a day, that is $5,280 not spent.</p>

<h2>Sobriety milestones</h2>
<p>Many people mark their time at the same points that recovery groups often use: 24 hours, one week, 30, 60 and 90 days, six months, one year, and every year after that. The calculator shows the next one and the date it falls on. Marking milestones is a personal choice. Some people find them motivating, and others prefer to focus on one day at a time. Both are fine.</p>
<div class="table-scroll"><table><thead><tr><th>Milestone</th><th class="num">Days</th></tr></thead><tbody>
<tr><td>24 hours</td><td class="num">1</td></tr>
<tr><td>One week</td><td class="num">7</td></tr>
<tr><td>30 days</td><td class="num">30</td></tr>
<tr><td>60 days</td><td class="num">60</td></tr>
<tr><td>90 days</td><td class="num">90</td></tr>
<tr><td>Six months</td><td class="num">180</td></tr>
<tr><td>One year</td><td class="num">365</td></tr>
<tr><td>Two, three, five and ten years</td><td class="num">730, 1,095, 1,825, 3,650</td></tr>
</tbody></table></div>
<p>The day counts above use whole days, so a “six months” milestone is 180 days rather than a calendar half-year. The years-months-days line in the results follows the calendar.</p>

<h2>Choosing your sobriety date</h2>
<p>Most people use the first full day without drinking or using. If you have had a slip, you might restart the count, keep your original date, or track both. There is no single right way, and many people decide with their sponsor, counselor or support group. Some find it helps to count the days since they started treatment or joined a group as well; you can use the calculator for any date that means something to you.</p>

<h2>The money side</h2>
<p>If you enter roughly what you used to spend on a typical day, the calculator multiplies it by your sober days. For many people this number is a surprise and a useful reminder. It is only an estimate: the real figure also includes things like fewer missed workdays or lower costs elsewhere, and spending often varied from day to day.</p>

<h2>Finding support</h2>
<p>Counting days can be one part of recovery, but it works best alongside support. Options include talking to your doctor, peer support groups, counseling and treatment programs. In the US, the SAMHSA National Helpline (1-800-662-4357) and FindTreatment.gov can help you find services near you, including free or low-cost options. If you are worried about withdrawal, talk to a doctor before stopping, because withdrawal from alcohol and some other substances can be dangerous without medical support.</p>

<h2>Limitations</h2>
<ul>
<li>This is a counter. It does not assess anyone’s health, risk or recovery.</li>
<li>The count uses your device’s date, so it changes at your local midnight.</li>
</ul>`,
  faqs: [
    { q: 'How do I calculate how long I have been sober?', a: 'Count the full days from your sobriety date to today. The calculator does this for you and shows the result in days, weeks, months and years.' },
    { q: 'What are the common sobriety milestones?', a: '24 hours, one week, 30, 60 and 90 days, six months, one year, and each year after that. The calculator shows your next one and its date.' },
    { q: 'Is my sobriety date saved anywhere?', a: 'No. The calculation runs in your browser, and nothing you enter is sent to us or stored.' },
    { q: 'Where can I get help with alcohol or drug use?', a: 'In the US, SAMHSA’s National Helpline at 1-800-662-4357 is free, confidential and open 24/7. If you are in crisis, call or text 988.' },
  ],
  sources: [
    { name: 'SAMHSA: National Helpline', url: 'https://www.samhsa.gov/find-help/helplines/national-helpline' },
    { name: 'SAMHSA: Helplines (988 Suicide & Crisis Lifeline and others)', url: 'https://www.samhsa.gov/find-help/helplines' },
    { name: 'FindTreatment.gov (SAMHSA treatment locator)', url: 'https://findtreatment.gov/' },
  ],
};

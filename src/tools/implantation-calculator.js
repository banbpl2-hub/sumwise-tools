export default {
  // 2026-12-28: hidden from Google (noindex, out of sitemap) during the indexing recovery; page stays live.
  noindex: true,
  slug: 'implantation-calculator',
  name: 'Implantation Calculator',
  category: 'health-calculators',
  primaryKeyword: 'implantation calculator',
  secondaryKeywords: ['calculate my implantation', 'implantation date calculator', 'when does implantation occur', 'days past ovulation implantation', 'implantation window'],
  country: 'US · UK · CA · AU',
  reviewCycle: 'stable',
  published: '2026-12-19',
  updated: '2026-12-19',
  blurb: 'Estimate your implantation window from your last period or ovulation date, based on the NIH-led study of when implantation happens.',
  title: 'Implantation Calculator: When Does Implantation Happen?',
  description: 'Free implantation calculator. Estimate your implantation window 6–12 days after ovulation, the most likely days, and when a home pregnancy test is most reliable.',
  h1: 'Implantation Calculator',
  lede: 'Calculate your likely implantation dates from the first day of your last period or a known ovulation date. The window comes from a study by the US National Institute of Environmental Health Sciences that measured when implantation happens. It is an estimate for information, not a diagnosis.',
  script: '/assets/js/ui/implantation.js',
  related: ['water-intake-calculator', 'dog-pregnancy-calculator', 'sobriety-calculator'],
  calculator: `
<form class="panel" id="im-form" novalidate aria-labelledby="im-h">
  <h2 id="im-h">Your cycle</h2>
  <fieldset class="field" style="border:0;padding:0;margin:0 0 14px"><legend class="legend">I know</legend>
    <div class="seg"><label><input type="radio" name="im-mode" value="lmp" checked><span>My last period</span></label><label><input type="radio" name="im-mode" value="ovulation"><span>My ovulation date</span></label></div></fieldset>
  <div class="row2" data-mode="lmp">
    <div class="field"><label for="im-lmp">First day of last period</label><input id="im-lmp" type="date"></div>
    <div class="field"><label for="im-cycle">Usual cycle length</label><div class="affix post"><input id="im-cycle" type="number" inputmode="numeric" min="21" max="45" step="1" value="28"><span class="suf">days</span></div><span class="hint">From the first day of one period to the next</span></div>
  </div>
  <div class="field" data-mode="ovulation" hidden><label for="im-ov">Ovulation date</label><input id="im-ov" type="date"><span class="hint">From an ovulation test, temperature charting or your clinic</span></div>
  <p class="error" id="im-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="im-res">
  <h2 id="im-res">Result</h2>
  <p class="big-label">Most likely implantation days</p>
  <p class="big" id="im-out">—</p>
  <dl class="kv" id="im-kv"></dl>
  <p class="small muted" style="margin-top:10px">An estimate for information only. It cannot tell you whether you are pregnant.</p>
</section>`,
  content: `
<h2>When does implantation occur?</h2>
<p>Implantation is the moment a fertilized egg, by then a tiny ball of cells, attaches to the lining of the uterus. It is the step that starts the production of hCG, the hormone that pregnancy tests look for.</p>
<p>The best measurements of its timing come from the Early Pregnancy Study, run by the National Institute of Environmental Health Sciences (part of the US National Institutes of Health). Researchers followed 221 women who were trying to conceive, collected a urine sample every day, worked out the day of ovulation from hormone levels, and recorded the first day hCG appeared. Their 1999 paper in the <em>New England Journal of Medicine</em> found that implantation happened between <strong>6 and 12 days after ovulation</strong>, and that in most successful pregnancies it happened <strong>8 to 10 days after ovulation</strong>. That is the window this calculator shows.</p>

<h2>How the implantation calculator works</h2>
<p>If you know your ovulation date, the calculator adds 6 to 12 days to it. If you only know your last period, it first estimates ovulation. The second half of the cycle, from ovulation to the next period, is fairly steady at about 14 days for most people, so ovulation is estimated as 14 days before your next expected period:</p>
<div class="formula">Estimated ovulation   = first day of last period + (cycle length − 14 days)
Possible implantation = ovulation + 6 to 12 days
Most likely           = ovulation + 8 to 10 days
Expected period       = first day of last period + cycle length</div>
<p>Cycles vary. A normal cycle can be anywhere from about 21 to 35 days, and ovulation can move from month to month, so a date worked out from your last period is less exact than one based on an ovulation test or a fertility clinic’s monitoring.</p>

<h2>Example: a 28-day cycle</h2>
<p>Your last period started on January 1, 2027, and your cycles are usually 28 days long. Ovulation is estimated at January 15. Implantation could happen from January 21 to January 27, most likely January 23 to 25. Your next period would be due around January 29.</p>
<p>With a 32-day cycle and the same start date, ovulation moves to about January 19, the likely implantation days to January 27 to 29, and the expected period to February 2. Longer cycles push everything later, which is why entering your own cycle length matters.</p>

<h2>Calculate when to take a pregnancy test</h2>
<p>Once an embryo implants, hCG starts to rise, but it takes a few days to reach a level a home test can detect. The US Office on Women’s Health says some sensitive tests can be used before a missed period, but results are more accurate if you wait until after the first day of your missed period, because hCG keeps increasing over time. The calculator therefore shows your expected period as the date from which a home test is most reliable. If a test is negative and your period still has not come, testing again a few days later, or talking to a doctor, is sensible.</p>

<h2>What implantation can and cannot tell you</h2>
<ul>
<li><strong>It does not confirm pregnancy.</strong> The dates show when implantation would be likely if conception happened. Only a pregnancy test, and then a health professional, can confirm a pregnancy.</li>
<li><strong>Signs are unreliable.</strong> Some people notice light spotting or cramping around these dates, but both are common at other times too, so they cannot be used to tell whether implantation has happened.</li>
<li><strong>Timing varies.</strong> In the same study, later implantation was linked with a higher chance of very early pregnancy loss, often before a person knows they are pregnant. That is a pattern across many pregnancies, not something to read into your own dates.</li>
</ul>

<h2>Limitations</h2>
<ul>
<li>The calculator assumes a typical second half of the cycle of about 14 days. If your cycles are irregular, or you have a condition such as polycystic ovary syndrome, estimates from your last period may be well off.</li>
<li>For IVF and other fertility treatments, your clinic’s transfer date and its own testing schedule are what count.</li>
<li>If you have pain, heavy bleeding or other symptoms that worry you, contact a doctor or midwife.</li>
</ul>`,
  faqs: [
    { q: 'How many days after ovulation does implantation happen?', a: 'Between 6 and 12 days after ovulation, and most often 8 to 10 days, according to the NIH Early Pregnancy Study published in the New England Journal of Medicine in 1999.' },
    { q: 'How do I calculate my implantation date?', a: 'Estimate ovulation as your next expected period minus 14 days, then add 8 to 10 days for the most likely implantation days, or 6 to 12 days for the full possible window.' },
    { q: 'When can I take a pregnancy test after implantation?', a: 'hCG needs a few days to build up after implantation. Results are most reliable from the first day of a missed period, though some sensitive tests work a little earlier.' },
    { q: 'Can I feel implantation?', a: 'Some people notice light spotting or mild cramps, but these are common at other times as well, so they are not a reliable sign. A pregnancy test is the way to find out.' },
  ],
  sources: [
    { name: 'Wilcox AJ, Baird DD, Weinberg CR. Time of implantation of the conceptus and loss of pregnancy. N Engl J Med. 1999;340(23):1796–1799', url: 'https://pubmed.ncbi.nlm.nih.gov/10362823/' },
    { name: 'NIEHS / UNC news release on the implantation study (EurekAlert)', url: 'https://www.eurekalert.org/news-releases/1020502' },
    { name: 'US Office on Women’s Health: Pregnancy tests', url: 'https://www.womenshealth.gov/a-z-topics/pregnancy-tests' },
    { name: 'NICHD (NIH): 6 Things to Know About Ovulation', url: 'https://www.nichd.nih.gov/sites/default/files/news/resources/links/infographics/Documents/NICHD_InfoGraphic_Ovulation.pdf' },
    { name: 'Cleveland Clinic: Ovulation', url: 'https://my.clevelandclinic.org/health/articles/23439-ovulation' },
  ],
};

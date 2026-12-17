export default {
  slug: 'act-score-calculator',
  name: 'ACT Score Calculator',
  category: 'education-calculators',
  primaryKeyword: 'act score calculator',
  secondaryKeywords: ['act calculator', 'act composite score calculator', 'how is act composite calculated', 'act superscore calculator', 'act stem score'],
  country: 'US',
  reviewCycle: 'stable',
  published: '2026-12-16',
  updated: '2026-12-16',
  blurb: 'ACT Composite from your English, math and reading scores under the current rules, plus STEM score if you took science.',
  title: 'ACT Score Calculator: Composite Score (2025 Rules)',
  description: 'Free ACT score calculator. Get your ACT Composite from English, math and reading scores under the rules used since September 2025, plus your STEM score.',
  h1: 'ACT Score Calculator',
  lede: 'Enter your English, math and reading section scores (1–36) to get your ACT Composite under the current rules. If you took the optional science section, you also get your STEM score and, for comparison, the old four-section composite.',
  script: '/assets/js/ui/act.js',
  related: ['sat-score-calculator', 'gpa-calculator-high-school', 'ffmi-calculator'],
  calculator: `
<form class="panel" id="ac-form" novalidate aria-labelledby="ac-h">
  <h2 id="ac-h">Your section scores</h2>
  <div class="row3">
    <div class="field"><label for="ac-e">English</label><input id="ac-e" type="number" inputmode="numeric" min="1" max="36" step="1" value="25"></div>
    <div class="field"><label for="ac-m">Math</label><input id="ac-m" type="number" inputmode="numeric" min="1" max="36" step="1" value="26"></div>
    <div class="field"><label for="ac-r">Reading</label><input id="ac-r" type="number" inputmode="numeric" min="1" max="36" step="1" value="24"></div>
  </div>
  <div class="field" style="max-width:220px"><label for="ac-s">Science <span class="muted">(optional)</span></label><input id="ac-s" type="number" inputmode="numeric" min="1" max="36" step="1" value="27"></div>
  <p class="error" id="ac-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="ac-res">
  <h2 id="ac-res">Result</h2>
  <p class="big-label">ACT Composite</p>
  <p class="big" id="ac-out">—</p>
  <dl class="kv" id="ac-kv"></dl>
</section>`,
  content: `
<h2>How the ACT Composite is calculated</h2>
<p>Each ACT section is scored from 1 to 36. Since the ACT's 2025 changes, the <strong>Composite score is the average of your English, math and reading scores</strong>, rounded to the nearest whole number. Science is now optional. If you take it, ACT reports a separate science score and a <strong>STEM score</strong>, the average of math and science, but science is no longer part of the Composite. ACT applied the new calculation to online national tests from April 2025 and to all ACT tests from September 2025.</p>
<div class="formula">Composite = (English + math + reading) ÷ 3, rounded to the nearest whole number
STEM      = (math + science) ÷ 2, rounded
Halves round up: an average of 25.5 becomes 26.</div>

<h2>Examples</h2>
<ul>
<li>English 25, math 26, reading 24: (25 + 26 + 24) ÷ 3 = 25.0, so the Composite is <strong>25</strong>.</li>
<li>English 30, math 31, reading 31: 92 ÷ 3 = 30.67, which rounds to <strong>31</strong>.</li>
<li>With science 27 as well, the STEM score is (26 + 27) ÷ 2 = 26.5, which rounds to <strong>27</strong>. Under the old four-section rule the Composite would have been 25.5, rounded to 26.</li>
</ul>

<h2>Section scores, not raw scores</h2>
<p>This calculator starts from <strong>scaled section scores</strong>, the 1–36 numbers on your score report. ACT converts the number of questions you answer correctly in each section (your raw score) into a scaled score using a conversion that differs from one test form to another. ACT does not publish a single conversion table for all tests, so any calculator that turns a raw score into a scaled score is only an estimate based on a particular practice test. If you are working from a practice test, use the conversion table printed with that test, then enter the section scores here.</p>

<h2>Superscoring</h2>
<p>If you take the ACT more than once, ACT can calculate a <strong>superscore</strong>: the average of your highest English, math and reading scores across all your test dates. You can work it out with this calculator by entering your best score in each section. Many colleges accept superscores, but policies differ, so check each college's rules.</p>

<h2>Old scores still count</h2>
<p>Composite scores from tests taken before the change are not recalculated. ACT says its research found consistent score distributions between the old four-section Composite and the new three-section Composite, so colleges can compare them.</p>

<h2>ACT or SAT?</h2>
<p>Most US colleges accept either test, and many are test-optional. If you are deciding between them, our <a href="/sat-score-calculator">SAT score calculator</a> explains how SAT scoring works. A practice test of each is the best way to see which suits you.</p>

<h2>Limitations</h2>
<ul>
<li>This calculator does not estimate scaled scores from raw scores.</li>
<li>The writing test is scored separately and does not affect the Composite.</li>
</ul>`,
  faqs: [
    { q: 'How is the ACT Composite score calculated?', a: 'It is the average of your English, math and reading scores, rounded to the nearest whole number. This has applied to all ACT tests since September 2025.' },
    { q: 'Does science count in the ACT Composite?', a: 'Not any more. Science is optional, and if you take it you receive a separate science score and a STEM score (the average of math and science).' },
    { q: 'How does ACT round the Composite?', a: 'To the nearest whole number, with halves rounded up. An average of 25.5 becomes 26.' },
    { q: 'What is an ACT superscore?', a: 'The average of your highest English, math and reading scores across all the times you have taken the ACT.' },
  ],
  sources: [
    { name: 'ACT: Multiple ACT Scores (Composite and Superscore)', url: 'https://www.act.org/content/act/en/products-and-services/the-act-postsecondary-professionals/scores/multi-scores.html' },
    { name: 'ACT: Test Enhancements for Higher Education', url: 'https://act.org/content/act/en/products-and-services/the-act/test-changes/enhancements/higher-ed.html' },
  ],
};

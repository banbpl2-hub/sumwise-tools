export default {
  slug: 'gpa-calculator-high-school',
  name: 'High School GPA Calculator',
  category: 'education-calculators',
  primaryKeyword: 'gpa calculator high school',
  secondaryKeywords: ['high school gpa calculator', 'weighted gpa calculator', 'unweighted gpa calculator', 'how to calculate high school gpa', 'cumulative gpa calculator high school'],
  country: 'US',
  reviewCycle: 'stable',
  published: '2026-12-16',
  updated: '2026-12-16',
  blurb: 'Weighted and unweighted high school GPA from your classes, with honors and AP/IB weighting and a cumulative GPA.',
  title: 'High School GPA Calculator: Weighted and Unweighted',
  description: 'Free high school GPA calculator. Add classes, grades and credits to get unweighted and weighted GPA with honors and AP/IB bonuses, plus cumulative GPA.',
  h1: 'High School GPA Calculator',
  lede: 'Add each class with its letter grade, type and credits to see your unweighted GPA on the 4.0 scale and your weighted GPA with honors and AP or IB bonuses. Add your earlier GPA and credits to see your new cumulative GPA.',
  script: '/assets/js/ui/gpa.js',
  related: ['sat-score-calculator', 'ffmi-calculator', 'time-card-calculator'],
  layout: 'wide',
  calculator: `
<form class="panel" id="g-form" novalidate aria-labelledby="g-in">
  <h2 id="g-in">Your classes</h2>
  <div class="table-scroll"><table class="tc-table g-table">
    <thead><tr><th>Class</th><th>Grade</th><th>Type</th><th>Credits</th><th><span class="sr">Remove</span></th></tr></thead>
    <tbody id="g-rows"></tbody></table></div>
  <div class="btn-row"><button type="button" class="btn ghost small" id="g-add">+ Add a class</button></div>
  <details class="more" style="margin-top:14px"><summary>Weighting and earlier grades</summary>
    <div class="row2" style="margin-top:10px">
      <div class="field"><label for="g-hb">Honors bonus</label><input id="g-hb" type="number" inputmode="decimal" min="0" max="1" step="0.1" value="0.5"><span class="hint">Points added to an honors grade</span></div>
      <div class="field"><label for="g-ab">AP / IB bonus</label><input id="g-ab" type="number" inputmode="decimal" min="0" max="2" step="0.1" value="1"><span class="hint">Points added to an AP or IB grade</span></div>
    </div>
    <div class="row2">
      <div class="field"><label for="g-pgpa">Earlier unweighted GPA <span class="muted">(optional)</span></label><input id="g-pgpa" type="number" inputmode="decimal" min="0" max="5" step="0.01" placeholder="e.g. 3.45"></div>
      <div class="field"><label for="g-pcr">Earlier credits <span class="muted">(optional)</span></label><input id="g-pcr" type="number" inputmode="decimal" min="0" step="0.5" placeholder="e.g. 12"></div>
    </div></details>
  <p class="error" id="g-err" role="alert"></p>
</form>
<section class="panel" aria-live="polite" aria-labelledby="g-res" style="margin-top:18px">
  <h2 id="g-res">Your GPA</h2>
  <div class="row2"><div><p class="big-label">Unweighted (4.0 scale)</p><p class="big" id="g-out">—</p></div>
  <div><p class="big-label">Weighted</p><p class="big" id="g-wout">—</p></div></div>
  <dl class="kv" id="g-kv"></dl>
</section>`,
  content: `
<h2>How high school GPA is calculated</h2>
<p>Your grade point average turns letter grades into numbers and averages them, usually weighting each class by its credits. Most US high schools and colleges use a <strong>4.0 scale</strong>, where an A is worth 4 points. The College Board publishes the common conversion used here:</p>
<div class="table-scroll"><table><thead><tr><th>Letter</th><th class="num">Points</th><th>Letter</th><th class="num">Points</th></tr></thead><tbody>
<tr><td>A+ / A</td><td class="num">4.0</td><td>C+</td><td class="num">2.3</td></tr>
<tr><td>A−</td><td class="num">3.7</td><td>C</td><td class="num">2.0</td></tr>
<tr><td>B+</td><td class="num">3.3</td><td>C−</td><td class="num">1.7</td></tr>
<tr><td>B</td><td class="num">3.0</td><td>D+</td><td class="num">1.3</td></tr>
<tr><td>B−</td><td class="num">2.7</td><td>D</td><td class="num">1.0</td></tr>
<tr><td></td><td></td><td>D− / F</td><td class="num">0.7 / 0</td></tr>
</tbody></table></div>
<div class="formula">Unweighted GPA = Σ (grade points × credits) ÷ Σ credits
Weighted GPA   = Σ ((grade points + bonus) × credits) ÷ Σ credits
Bonus: honors +0.5, AP or IB +1.0 (common defaults; set your school's values)</div>

<h2>Weighted vs unweighted GPA</h2>
<p>An <strong>unweighted</strong> GPA treats every class the same, so the maximum is 4.0. A <strong>weighted</strong> GPA adds a bonus for harder classes, so an A in an AP class can count as 5.0. Many schools add 0.5 for honors and 1.0 for AP, IB or dual-enrollment classes, but practice varies: some schools weight only certain grades or years, some cap weighted GPA, and some do not weight at all. Change the bonus values under <em>Weighting and earlier grades</em> to match your school. The calculator does not add a bonus to an F.</p>

<h2>Worked example</h2>
<p>A student takes seven one-credit classes: Honors English (A−), AP World History (B+), Chemistry (A), AP English Language (A), AP US History (B), Honors Precalculus (B+) and PE (A). The unweighted points are 3.7 + 3.3 + 4.0 + 4.0 + 3.0 + 3.3 + 4.0 = 25.3, so the unweighted GPA is 25.3 ÷ 7 = <strong>3.61</strong>. The bonuses add 0.5 + 1 + 1 + 1 + 0.5 = 4.0 points, so the weighted GPA is 29.3 ÷ 7 = <strong>4.19</strong>.</p>

<h2>Cumulative GPA</h2>
<p>To combine this term with earlier ones, enter your earlier unweighted GPA and the credits it covers. The calculator weights each by its credits: <code>(earlier GPA × earlier credits + this term's GPA × this term's credits) ÷ total credits</code>. A strong semester moves a cumulative GPA less as your credits build up, which is why early grades matter.</p>

<h2>How colleges look at GPA</h2>
<p>Colleges know that schools grade and weight differently. Many recalculate applicants' GPAs on their own scale, for example by counting only core academic classes or by applying their own weighting, and they look at the rigor of your schedule alongside your grades. Your school's official transcript GPA is the one that counts. Use this calculator to plan and to check your understanding, and ask your counselor how your school calculates GPA. For test scores, see our <a href="/sat-score-calculator">SAT score calculator</a>.</p>

<h2>Limitations</h2>
<ul>
<li>Grading scales differ. Some schools use different percentage cutoffs, an A+ worth 4.3, or a 5.0 or 100-point scale.</li>
<li>Pass/fail classes and some electives may not count toward GPA. Set their credits to 0 to leave them out.</li>
</ul>`,
  faqs: [
    { q: 'How do I calculate my high school GPA?', a: 'Convert each letter grade to points (A = 4.0, B = 3.0 and so on), multiply by the class credits, add them up and divide by total credits.' },
    { q: 'What is the difference between weighted and unweighted GPA?', a: 'Unweighted GPA treats every class the same on a 4.0 scale. Weighted GPA adds a bonus, often 0.5 for honors and 1.0 for AP or IB, so it can go above 4.0.' },
    { q: 'Is an A+ worth 4.0 or 4.3?', a: 'On the common College Board conversion an A+ is 4.0. Some schools give 4.3; check your school’s scale.' },
    { q: 'Do colleges use weighted or unweighted GPA?', a: 'Both appear on applications, and many colleges recalculate GPA using their own method, often counting core academic classes and considering course rigor.' },
  ],
  sources: [
    { name: 'College Board BigFuture: How to Convert Your GPA to a 4.0 Scale', url: 'https://bigfuture.collegeboard.org/plan-for-college/college-basics/how-to-convert-gpa-4.0-scale' },
    { name: 'College Board BigFuture: How do you calculate your GPA in high school?', url: 'https://bigfuture.collegeboard.org/help-center/how-do-you-calculate-your-gpa-high-school' },
  ],
};

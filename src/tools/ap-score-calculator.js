export default {
  slug: 'ap-score-calculator',
  name: 'AP Score Calculator',
  category: 'education-calculators',
  primaryKeyword: 'ap score calculator',
  secondaryKeywords: ['ap exam score calculator', 'ap test score calculator', 'ap composite score', 'how are ap scores calculated', 'ap score estimator'],
  country: 'United States',
  reviewCycle: 'regulated',
  published: '2026-12-19',
  updated: '2026-12-19',
  blurb: 'Estimate an AP score from 1 to 5 from practice-test results, with section weights and cut points you can set.',
  title: 'AP Score Calculator: Estimate Your 1–5 AP Exam Score',
  description: 'Free AP score calculator. Turn practice-test multiple-choice and free-response results into a weighted composite and an estimated AP score from 1 to 5.',
  h1: 'AP Score Calculator',
  lede: 'Estimate your AP Exam score from a practice test. Enter your multiple-choice and free-response results and the section weights for your exam; the calculator builds a weighted composite and compares it with cut points you can adjust. College Board does not publish current conversion tables, so treat the result as an estimate.',
  script: '/assets/js/ui/ap-score.js',
  related: ['sat-score-calculator', 'act-score-calculator', 'gpa-calculator-high-school'],
  calculator: `
<form class="panel" id="ap-form" novalidate aria-labelledby="ap-h">
  <h2 id="ap-h">Practice test results</h2>
  <div class="row2">
    <div class="field"><label for="ap-mc">Multiple-choice correct</label><input id="ap-mc" type="number" inputmode="numeric" min="0" step="1" value="40"></div>
    <div class="field"><label for="ap-mct">Multiple-choice questions</label><input id="ap-mct" type="number" inputmode="numeric" min="1" step="1" value="55"></div>
  </div>
  <div class="row2">
    <div class="field"><label for="ap-fr">Free-response points earned</label><input id="ap-fr" type="number" inputmode="decimal" min="0" step="0.5" value="20"></div>
    <div class="field"><label for="ap-frt">Free-response points possible</label><input id="ap-frt" type="number" inputmode="decimal" min="1" step="0.5" value="36"></div>
  </div>
  <div class="field" style="max-width:280px"><label for="ap-w">Multiple-choice share of the score</label><div class="affix post"><input id="ap-w" type="number" inputmode="decimal" min="0" max="100" step="1" value="50"><span class="suf">%</span></div><span class="hint">From your course’s exam description; free response gets the rest</span></div>
  <details class="data-table" style="margin:4px 0 12px"><summary>Cut points (estimates, editable)</summary>
    <div style="padding-top:10px" class="row2">
      <div class="field"><label for="ap-c5">Composite for a 5</label><div class="affix post"><input id="ap-c5" type="number" min="0" max="100" step="1" value="70"><span class="suf">%</span></div></div>
      <div class="field"><label for="ap-c4">Composite for a 4</label><div class="affix post"><input id="ap-c4" type="number" min="0" max="100" step="1" value="55"><span class="suf">%</span></div></div>
      <div class="field"><label for="ap-c3">Composite for a 3</label><div class="affix post"><input id="ap-c3" type="number" min="0" max="100" step="1" value="40"><span class="suf">%</span></div></div>
      <div class="field"><label for="ap-c2">Composite for a 2</label><div class="affix post"><input id="ap-c2" type="number" min="0" max="100" step="1" value="25"><span class="suf">%</span></div></div>
    </div></details>
  <p class="error" id="ap-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="ap-res">
  <h2 id="ap-res">Estimated AP score</h2>
  <p class="big-label">Estimated score (1–5)</p>
  <p class="big" id="ap-out">—</p>
  <p class="muted small" id="ap-sub"></p>
  <dl class="kv" id="ap-kv"></dl>
</section>`,
  content: `
<h2>How AP scores are calculated</h2>
<p>College Board explains the process in three steps. For most exams, your multiple-choice score is simply the number of questions you got right; there is no penalty for wrong answers. Your free-response answers are scored by college professors and experienced AP teachers at the AP Reading in June. The two section scores are then weighted and combined into a <strong>composite score</strong>, which is converted to the 1–5 scale.</p>
<p>The conversion uses <strong>cut points</strong>: the composite scores at which a 2, 3, 4 and 5 begin. College Board sets them through studies that compare AP students with college students taking the equivalent course, and uses statistical methods so that a 3 one year reflects the same level of achievement as a 3 the year before. Because the cut points are set this way for each exam and each year, College Board does not publish a fixed raw-to-scaled table for current exams.</p>

<h2>How this AP score calculator works</h2>
<p>The calculator turns each section into a percentage, weights the two sections, and compares the result with the cut points in the settings:</p>
<div class="formula">Multiple choice %  = correct ÷ questions × 100
Free response %    = points earned ÷ points possible × 100
Composite %        = MC % × MC weight + FR % × (1 − MC weight)
Estimated score    = highest cut point the composite reaches</div>
<p><strong>Section weights</strong> are published for each course in its Course and Exam Description on AP Central, and they differ between exams. Set the multiple-choice share to match your course. Some courses, including AP Seminar, AP Research, AP Computer Science Principles, the AP Art and Design courses and AP African American Studies, use performance tasks or portfolios as well as, or instead of, a timed exam. This calculator is not designed for those.</p>
<p><strong>Cut points</strong> default to 70%, 55%, 40% and 25% of the composite for a 5, 4, 3 and 2. These are rough working values, not official numbers. If your teacher, a released practice exam or a review book gives cut points for your exam, enter those instead; they will make the estimate more realistic.</p>

<h2>Example</h2>
<p>On a practice test you answer 40 of 55 multiple-choice questions correctly (72.7%) and earn 20 of 36 free-response points (55.6%). With the two sections weighted equally, your composite is 0.5 × 72.7 + 0.5 × 55.6 = <strong>64.1%</strong>. With the default cut points that is an estimated <strong>4</strong>, about 6 percentage points short of a 5. Raising your free-response score is usually the faster route here, because each free-response point is worth more of the composite than each multiple-choice question in this example.</p>

<h2>What the AP score scale means</h2>
<div class="table-scroll"><table><thead><tr><th>AP score</th><th>College Board recommendation</th><th>College course grade equivalent</th></tr></thead><tbody>
<tr><td>5</td><td>Extremely well qualified</td><td>A+ or A</td></tr>
<tr><td>4</td><td>Very well qualified</td><td>A−, B+ or B</td></tr>
<tr><td>3</td><td>Qualified</td><td>B−, C+ or C</td></tr>
<tr><td>2</td><td>Possibly qualified</td><td>—</td></tr>
<tr><td>1</td><td>No recommendation</td><td>—</td></tr>
</tbody></table></div>
<p>Many US colleges give credit, placement or both for scores of 3 or higher, but each college sets its own policy, and some require a 4 or 5 for particular subjects. Check the college’s own credit policy.</p>

<h2>Getting the most from a practice score</h2>
<ul>
<li>Use a full, timed practice exam. Scores from untimed or partial practice tend to run high.</li>
<li>Score free responses strictly against the official scoring guidelines, ideally with a teacher’s help. Generous self-scoring is the most common reason estimates come out too high.</li>
<li>Track the composite over several practice tests rather than relying on one estimate.</li>
</ul>

<h2>Limitations</h2>
<ul>
<li>The result is an estimate. Your real score depends on the actual exam, its cut points and how readers score your responses.</li>
<li>Some exams have more than two sections or weight individual free-response questions differently. Combine those into one free-response total that reflects the official weighting.</li>
</ul>`,
  faqs: [
    { q: 'How is an AP score calculated?', a: 'Multiple-choice and free-response scores are weighted and added into a composite score, and College Board converts the composite to the 1–5 scale using cut points set for each exam.' },
    { q: 'What percentage do you need for a 5 on an AP exam?', a: 'It depends on the exam and the year, and College Board does not publish current cut points. Use cut points from your teacher or a released practice exam if you have them; otherwise the calculator’s defaults give a rough estimate.' },
    { q: 'Is there a penalty for wrong answers on AP multiple choice?', a: 'No. The multiple-choice score is the number of questions answered correctly, so it is worth answering every question.' },
    { q: 'Is a 3 a passing AP score?', a: 'College Board describes a 3 as qualified, roughly equivalent to a B−, C+ or C in the college course. Many colleges give credit for a 3, but some require a 4 or 5.' },
  ],
  sources: [
    { name: 'College Board AP Students: About AP Scores', url: 'https://apstudents.collegeboard.org/about-ap-scores' },
    { name: 'College Board AP Students: How are AP Exams scored?', url: 'https://apstudents.collegeboard.org/faqs/how-are-ap-exams-scored' },
    { name: 'College Board AP Central: Score Setting and Scoring', url: 'https://apcentral.collegeboard.org/courses/how-ap-develops-courses-and-exams/score-setting-and-scoring' },
  ],
};

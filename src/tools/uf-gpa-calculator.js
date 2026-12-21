export default {
  slug: 'uf-gpa-calculator',
  name: 'UF GPA Calculator',
  category: 'education-calculators',
  primaryKeyword: 'uf gpa calculator',
  secondaryKeywords: ['university of florida gpa calculator', 'uf weighted gpa calculator', 'uf recalculated gpa', 'uf core gpa', 'uf gpa scale'],
  country: 'US',
  reviewCycle: 'annual',
  published: '2026-12-21',
  updated: '2026-12-21',
  blurb: 'Estimate the core weighted GPA UF Admissions recalculates for freshman applicants, or work out a University of Florida college GPA on UF’s plus/minus scale.',
  title: 'UF GPA Calculator: Recalculated Core GPA and UF Scale',
  description: 'Free UF GPA calculator. Estimate the core weighted GPA UF Admissions uses for applicants, or calculate a University of Florida GPA on its plus/minus grade scale.',
  h1: 'UF GPA Calculator',
  lede: 'Two calculators in one. Applying to the University of Florida? Estimate the core, weighted GPA that UF Admissions recalculates from your high school classes. Already a Gator? Work out your term or cumulative GPA on UF’s official plus/minus grade-point scale. Each mode follows the rules UF publishes and labels anything UF does not spell out.',
  script: '/assets/js/ui/uf-gpa.js',
  related: ['gpa-calculator-high-school', 'sat-score-calculator', 'act-score-calculator'],
  calculator: `
<form class="panel" id="uf-form" novalidate aria-labelledby="uf-h">
  <h2 id="uf-h">Which GPA?</h2>
  <fieldset class="field" style="border:0;padding:0;margin:0 0 14px"><legend class="sr">GPA type</legend>
    <div class="seg"><label><input type="radio" name="uf-mode" value="adm" checked><span>Admissions (high school)</span></label><label><input type="radio" name="uf-mode" value="col"><span>UF student (college)</span></label></div></fieldset>
  <div data-mode="adm">
    <div class="table-scroll"><table class="tc-table g-table">
      <thead><tr><th>Class</th><th>Grade</th><th>Type</th><th>Core subject?</th><th>Credits</th><th><span class="sr">Remove</span></th></tr></thead>
      <tbody id="uf-arows"></tbody></table></div>
    <div class="btn-row"><button type="button" class="btn ghost small" id="uf-aadd">+ Add a class</button></div>
    <p class="hint">Core = English, math, science, history/social studies and foreign language. Count grades 9–11 (UF asks for 9th–11th grade results plus 12th-grade courses in progress).</p>
  </div>
  <div data-mode="col" hidden>
    <div class="table-scroll"><table class="tc-table g-table">
      <thead><tr><th>Course</th><th>Grade</th><th>Credits</th><th><span class="sr">Remove</span></th></tr></thead>
      <tbody id="uf-crows"></tbody></table></div>
    <div class="btn-row"><button type="button" class="btn ghost small" id="uf-cadd">+ Add a course</button></div>
    <div class="row2">
      <div class="field"><label for="uf-pg">Current UF GPA <span class="muted">(optional)</span></label><input id="uf-pg" type="number" inputmode="decimal" min="0" max="4" step="0.01" placeholder="e.g. 3.42"></div>
      <div class="field"><label for="uf-pc">UF credits in that GPA <span class="muted">(optional)</span></label><input id="uf-pc" type="number" inputmode="decimal" min="0" step="1" placeholder="e.g. 45"></div>
    </div>
  </div>
  <p class="error" id="uf-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="uf-res">
  <h2 id="uf-res">Your GPA</h2>
  <p class="big-label" id="uf-lab">Estimated UF recalculated GPA</p>
  <p class="big" id="uf-out">—</p>
  <p class="muted small" id="uf-sub"></p>
  <dl class="kv" id="uf-kv"></dl>
</section>`,
  content: `
<h2>How UF recalculates a high school GPA</h2>
<p>UF Admissions does not use the GPA printed on your transcript. According to its “Our Decision Process” page and its <em>Prepare for College</em> guide, UF works out its own <strong>core, weighted GPA on a 4.0 scale</strong>:</p>
<ul>
<li><strong>Only core classes count:</strong> science, math, English, history and foreign language.</li>
<li><strong>Electives count only if they carry an AP, IB or AICE designation.</strong> An AP Psychology or AP Art History elective is included; a regular or honors elective is not.</li>
<li><strong>AP, IB, AICE and dual-enrollment classes get an extra 1.0</strong>, so an A counts as 5.0. Dual enrollment is weighted in the core areas.</li>
<li><strong>Honors, pre-AP, pre-IB and pre-AICE classes get an extra 0.5</strong>, so an A counts as 4.5.</li>
<li>Applicants self-report grades from 9th to 11th grade, plus 12th-grade courses in progress.</li>
</ul>
<div class="formula">Class value       = grade points (A 4, B 3, C 2, D 1, F 0) + weight (0, 0.5 or 1.0)
UF recalculated GPA = Σ(class value × credits) ÷ Σ(credits counted)</div>
<p><strong>What UF does not publish.</strong> UF’s admissions pages do not state the value of plus and minus grades, whether a failing grade receives the weight, or how semester and year-long credits are combined. This calculator therefore uses whole letter grades (a B+ counts as a B), adds the weight only to passing grades, and weights each class by its credits (1 for a year, 0.5 for a semester). Treat the result as a careful estimate, not the number UF will compute.</p>

<h2>Example: a recalculated GPA</h2>
<div class="table-scroll"><table><thead><tr><th>Class</th><th>Grade</th><th>Type</th><th class="num">Counts as</th></tr></thead><tbody>
<tr><td>English 3 Honors</td><td>A</td><td>Honors, core</td><td class="num">4.5</td></tr>
<tr><td>Algebra 2</td><td>B</td><td>Regular, core</td><td class="num">3.0</td></tr>
<tr><td>AP Biology</td><td>A</td><td>AP, core</td><td class="num">5.0</td></tr>
<tr><td>AP U.S. History</td><td>B</td><td>AP, core</td><td class="num">4.0</td></tr>
<tr><td>Spanish 2</td><td>A</td><td>Regular, core</td><td class="num">4.0</td></tr>
<tr><td>AP Art History</td><td>A</td><td>AP, elective</td><td class="num">5.0</td></tr>
<tr><td>Honors Journalism</td><td>A</td><td>Honors, elective</td><td class="num">not counted</td></tr>
<tr><td>Physical Education</td><td>A</td><td>Regular, elective</td><td class="num">not counted</td></tr>
</tbody></table></div>
<p>Six classes count, worth 25.5 points in total, so the estimated UF GPA is 25.5 ÷ 6 = <strong>4.25</strong>. The student’s transcript GPA, which includes the electives, would be different.</p>
<p>For comparison, UF reports a middle-50% recalculated GPA of 4.5–4.7 for its most recently admitted freshman class. UF stresses that these ranges are not minimums and do not guarantee admission, and that it reviews the whole application. For a transcript-style weighted and unweighted GPA, use our <a href="/gpa-calculator-high-school">high school GPA calculator</a>.</p>

<h2>The UF grade scale for current students</h2>
<p>For grades earned at UF from Summer A 2009 onward, the UF undergraduate catalog assigns these grade points per credit:</p>
<div class="table-scroll"><table><thead><tr><th>Grade</th><th class="num">Points</th><th>Grade</th><th class="num">Points</th></tr></thead><tbody>
<tr><td>A</td><td class="num">4.0</td><td>C</td><td class="num">2.0</td></tr>
<tr><td>A−</td><td class="num">3.67</td><td>C−</td><td class="num">1.67</td></tr>
<tr><td>B+</td><td class="num">3.33</td><td>D+</td><td class="num">1.33</td></tr>
<tr><td>B</td><td class="num">3.0</td><td>D</td><td class="num">1.0</td></tr>
<tr><td>B−</td><td class="num">2.67</td><td>D−</td><td class="num">0.67</td></tr>
<tr><td>C+</td><td class="num">2.33</td><td>E, WF, I, NG</td><td class="num">0 (counted)</td></tr>
</tbody></table></div>
<p>Grades of S and U under the S/U option carry no grade points and are left out of the UF GPA, as are non-punitive grades such as W. Grades earned at other institutions are not averaged into the UF GPA. Your college may also require a minimum grade in particular courses.</p>
<h3>Example: one semester</h3>
<p>A (3 credits), B+ (4 credits), A− (3 credits) and C+ (3 credits), plus a 1-credit S: grade points = 12 + 13.32 + 11.01 + 6.99 = 43.32 over 13 graded credits, a term GPA of <strong>3.33</strong>. The S credit counts toward your hours but not your GPA. Enter your current UF GPA and credits to see the new cumulative figure.</p>

<h2>Things that can change your official GPA</h2>
<ul>
<li><strong>Repeated courses</strong> follow UF’s repeat rules in the catalog, which can change which grades are averaged.</li>
<li><strong>Incomplete grades.</strong> The catalog counts an I as zero grade points in the GPA, and an H grade becomes punitive (counted as failing) after a set time.</li>
<li>Your official GPA is always the one shown in ONE.UF. Use this calculator to plan, then check against your record.</li>
</ul>
<p class="small muted">We are independent and not affiliated with or endorsed by the University of Florida.</p>`,
  faqs: [
    { q: 'How does UF calculate GPA for admissions?', a: 'UF recalculates a core, weighted GPA on a 4.0 scale from English, math, science, history and foreign language classes. AP, IB, AICE and dual-enrollment classes get an extra 1.0, honors and pre-AP/IB/AICE classes an extra 0.5, and electives count only if they are AP, IB or AICE.' },
    { q: 'What GPA do you need for UF?', a: 'UF publishes no minimum. Its most recent admitted freshman profile shows a middle-50% recalculated GPA of 4.5–4.7, but UF reviews the whole application and says these ranges are not minimum criteria.' },
    { q: 'What is an A- worth at UF?', a: '3.67 grade points per credit. A B+ is 3.33, a B− is 2.67 and a C+ is 2.33, on the scale in effect since Summer A 2009.' },
    { q: 'Do S/U grades affect my UF GPA?', a: 'No. Grades earned under the S/U option carry no grade points and are not computed in the UF GPA.' },
  ],
  sources: [
    { name: 'UF Admissions: Our Decision Process (core weighted GPA and admitted student profile)', url: 'https://admissions.ufl.edu/apply/freshman/our-decision-process' },
    { name: 'UF Admissions: Prepare for College guide (GPA recalculation and self-reported grades)', url: 'https://admissions.ufl.edu/pdf/Prepare_for_College_Booklet_for_web.pdf' },
    { name: 'UF Undergraduate Catalog: Grades and Grading Policies', url: 'https://catalog.ufl.edu/UGRD/academic-regulations/grades-grading-policies/grades-grading-policies.pdf' },
  ],
};

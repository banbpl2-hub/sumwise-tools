export default {
  slug: 'sat-score-calculator',
  name: 'SAT Score Calculator',
  category: 'education-calculators',
  primaryKeyword: 'sat score calculator',
  secondaryKeywords: ['sat calculator', 'digital sat score calculator', 'sat score calculator raw score', 'how is the sat scored', 'sat score range'],
  country: 'US',
  blurb: 'Add your section scores, check College Board benchmarks, or estimate a score from practice answers.',
  reviewCycle: 'regulated',
  published: '2026-12-12',
  updated: '2026-12-12',
  title: 'SAT Score Calculator (Digital SAT): Total Score and Estimate',
  description: 'Add your Reading and Writing and Math scores for your total SAT score, check College Board benchmarks, or estimate from practice-test answers.',
  h1: 'SAT Score Calculator',
  lede: 'Add your two section scores to get your official-format total, and check them against College Board’s readiness benchmarks. Or get a rough estimate from the number of questions you got right on a practice test.',
  script: '/assets/js/ui/sat.js',
  related: ['coast-fire-calculator', 'annuity-calculator', 'time-card-calculator'],
  calculator: `
<form class="panel" id="sat-form" novalidate aria-labelledby="sat-in">
  <h2 id="sat-in">Your scores</h2>
  <fieldset class="field" style="border:0;padding:0;margin:0 0 14px"><legend class="legend">I know my…</legend>
    <div class="seg">
      <label><input type="radio" name="sat-mode" value="scaled" checked><span>Section scores</span></label>
      <label><input type="radio" name="sat-mode" value="raw"><span>Correct answers (estimate)</span></label>
    </div></fieldset>
  <div data-show="scaled">
    <div class="row2">
      <div class="field"><label for="sat-rw">Reading and Writing</label><input id="sat-rw" type="number" inputmode="numeric" min="200" max="800" step="10" value="620"><span class="hint">200–800, steps of 10</span></div>
      <div class="field"><label for="sat-m">Math</label><input id="sat-m" type="number" inputmode="numeric" min="200" max="800" step="10" value="650"><span class="hint">200–800, steps of 10</span></div>
    </div>
  </div>
  <div data-show="raw" hidden>
    <div class="row2">
      <div class="field"><label for="sat-rw-raw">Reading and Writing correct</label><input id="sat-rw-raw" type="number" inputmode="numeric" min="0" max="54" value="40"><span class="hint">Out of 54 questions</span></div>
      <div class="field"><label for="sat-m-raw">Math correct</label><input id="sat-m-raw" type="number" inputmode="numeric" min="0" max="44" value="32"><span class="hint">Out of 44 questions</span></div>
    </div>
    <div class="callout"><strong>Unofficial estimate.</strong> The digital SAT is adaptive and scored with Item Response Theory. College Board does not publish a raw-to-scaled conversion table for it, and two students with the same number right can get different scores. This estimate maps your share of correct answers onto the 200–800 scale and shows a ±50 band. For a real score, take an official practice test in the Bluebook app.</div>
  </div>
  <p class="error" id="sat-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="sat-out">
  <h2 id="sat-out">Your SAT result</h2>
  <p class="big-label" id="sat-big-l">Total SAT score</p>
  <p class="big" id="sat-total">—</p>
  <p class="muted small" id="sat-range"></p>
  <dl class="kv" id="sat-kv"></dl>
  <div class="chart-wrap" id="sat-bars"></div>
</section>`,
  content: `
<h2>How SAT scoring works</h2>
<p>The SAT has two sections: <strong>Reading and Writing</strong> and <strong>Math</strong>. Each is reported on a scale of 200 to 800 in 10-point steps, and the two add up to a <strong>total score between 400 and 1600</strong>. Since the move to digital testing, the SAT is taken in College Board’s Bluebook app and lasts about 2 hours and 14 minutes. College Board states that a score on the digital SAT carries the same meaning as the same score on the older paper test.</p>
<p>Each section is split into two modules. Each module has a set of scored questions plus two unscored pretest questions that you can’t identify. Reading and Writing has 54 questions in total and Math has 44. The test is <strong>multistage adaptive</strong>. How you do in the first module decides whether the second module is easier or harder. A range of scores is possible on either route.</p>

<h2>Why there is no exact raw-score chart</h2>
<p>On the old paper SAT, each practice test came with a table that turned your number of correct answers into a section score. The digital SAT does not work that way. College Board uses <strong>Item Response Theory (IRT)</strong>, which weighs the difficulty of the questions you got right and wrong. Two students with the same number correct can receive different section scores. College Board has not published a universal raw-to-scaled table for the digital test, so any website that claims an exact conversion is guessing.</p>
<p>That is why this calculator has two modes:</p>
<ul>
<li><strong>Section scores (exact):</strong> if you have official or Bluebook practice section scores, the total is simply their sum. This is exact.</li>
<li><strong>Correct answers (estimate):</strong> if you only know how many questions you got right, the calculator gives a rough, unofficial range. It is useful for tracking practice progress, not for predicting your official score.</li>
</ul>

<h2>How the estimate is calculated</h2>
<div class="formula">Estimated section score = 200 + 600 × (correct ÷ total questions), rounded to 10
Displayed range         = estimate ± 50, kept within 200–800
Total                   = Reading and Writing + Math</div>
<p>This linear mapping is our own simplification, not College Board’s method. In reality the scale is not linear. Getting routed to the easier second module tends to limit how high you can score, and a few wrong answers near the top of the scale can cost more points than in the middle. Treat the range as a rough guide.</p>

<h2>College and career readiness benchmarks</h2>
<p>College Board publishes benchmark section scores that indicate a student is likely ready for first-year college courses: <strong>480 in Reading and Writing</strong> and <strong>530 in Math</strong>. The calculator shows whether each of your section scores meets its benchmark. Benchmarks are not admissions cut-offs. Colleges set their own expectations, and many publish the middle 50% score range of admitted students.</p>

<h2>Example</h2>
<p>A student scores 620 in Reading and Writing and 650 in Math. Their total is 620 + 650 = <strong>1270</strong>, and both sections are above the readiness benchmarks. In estimate mode, 40 of 54 correct in Reading and Writing works out to about 640 (range 590–690), and 32 of 44 in Math to about 640 (range 590–690). That gives an estimated total of around 1280, with a combined band of 1180–1380.</p>

<h2>Getting the most from practice tests</h2>
<ul>
<li>Take full-length official practice tests in Bluebook. They are adaptive like the real test and give you a scaled score.</li>
<li>Track section scores over time instead of raw counts, since raw counts vary with which second module you get.</li>
<li>Don’t leave answers blank. College Board advises that it is better to guess, especially after ruling out one or two choices.</li>
<li>Check each college’s published score ranges and testing policy. Some are test-optional and some require scores.</li>
</ul>
<p class="small muted">This calculator is independent and is not affiliated with or endorsed by College Board. SAT and Bluebook are trademarks of College Board.</p>`,
  faqs: [
    { q: 'How is the total SAT score calculated?', a: 'Add your Reading and Writing section score (200–800) to your Math section score (200–800). The total ranges from 400 to 1600.' },
    { q: 'Can I convert raw SAT answers into an exact score?', a: 'Not for the digital SAT. It is adaptive and scored with Item Response Theory, and College Board does not publish a universal raw-to-scaled table. Our raw mode is a rough, unofficial estimate.' },
    { q: 'How many questions are on the digital SAT?', a: 'Reading and Writing has 54 questions across two modules and Math has 44. Each module includes two unscored pretest questions.' },
    { q: 'What SAT score is considered college-ready?', a: 'College Board’s benchmarks are 480 in Reading and Writing and 530 in Math. Admission expectations vary widely by college.' },
    { q: 'Is there a penalty for wrong answers?', a: 'No. There is no penalty for guessing, and College Board recommends answering every question.' },
    { q: 'Is a digital SAT score the same as a paper SAT score?', a: 'College Board says yes: its concordance studies support scores carrying the same meaning, so a 1050 on either test means the same thing.' },
  ],
  sources: [
    { name: 'College Board: How SAT scores are calculated', url: 'https://satsuite.collegeboard.org/sat/scores/understanding-scores/how-scores-are-calculated' },
    { name: 'College Board: Understanding SAT Scores (PDF)', url: 'https://satsuite.collegeboard.org/media/pdf/sat-understanding-scores.pdf' },
  ],
};

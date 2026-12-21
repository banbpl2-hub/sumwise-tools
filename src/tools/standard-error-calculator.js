export default {
  slug: 'standard-error-calculator',
  name: 'Standard Error Calculator',
  category: 'education-calculators',
  primaryKeyword: 'standard error calculator',
  secondaryKeywords: ['standard error of the mean calculator', 'sem calculator', 'standard error formula', 'standard error of proportion calculator', 'how to calculate standard error'],
  country: 'US · UK · CA · AU',
  reviewCycle: 'stable',
  published: '2026-12-21',
  updated: '2026-12-21',
  blurb: 'Standard error of the mean from raw data or from a standard deviation and sample size, and the standard error of a proportion, with formulas and a confidence interval.',
  title: 'Standard Error Calculator: Mean and Proportion',
  description: 'Free standard error calculator. Find the standard error of the mean from raw data or from SD and n, or of a proportion, with formulas and a confidence interval.',
  h1: 'Standard Error Calculator',
  lede: 'Find how precisely a sample estimates the population. Paste your data, or enter a standard deviation and sample size, to get the standard error of the mean; or enter successes and sample size for the standard error of a proportion. Every result shows the formula and the numbers that went into it, plus a confidence interval.',
  script: '/assets/js/ui/standard-error.js',
  related: ['radical-calculator', 'nps-calculator', 'sat-score-calculator'],
  calculator: `
<form class="panel" id="se-form" novalidate aria-labelledby="se-h">
  <h2 id="se-h">What do you have?</h2>
  <fieldset class="field" style="border:0;padding:0;margin:0 0 14px"><legend class="sr">Calculation</legend>
    <div class="seg"><label><input type="radio" name="se-mode" value="data" checked><span>Raw data</span></label><label><input type="radio" name="se-mode" value="sd"><span>SD and n</span></label><label><input type="radio" name="se-mode" value="prop"><span>Proportion</span></label></div></fieldset>
  <div data-mode="data">
    <div class="field"><label for="se-data">Data values</label><textarea id="se-data" rows="4" spellcheck="false">4, 8, 6, 5, 3, 7, 9, 6</textarea><span class="hint">Separate with commas, spaces or new lines. The sample standard deviation (n − 1) is used.</span></div>
  </div>
  <div data-mode="sd" hidden>
    <div class="row2">
      <div class="field"><label for="se-sd">Standard deviation</label><input id="se-sd" type="number" inputmode="decimal" min="0" step="any" value="15"></div>
      <div class="field"><label for="se-n">Sample size (n)</label><input id="se-n" type="number" inputmode="numeric" min="2" step="1" value="25"></div>
    </div>
  </div>
  <div data-mode="prop" hidden>
    <div class="row2">
      <div class="field"><label for="se-x">Number of successes</label><input id="se-x" type="number" inputmode="numeric" min="0" step="1" value="120"><span class="hint">Or leave blank and enter the proportion</span></div>
      <div class="field"><label for="se-pn">Sample size (n)</label><input id="se-pn" type="number" inputmode="numeric" min="1" step="1" value="400"></div>
    </div>
    <div class="row2"><div class="field"><label for="se-p">Sample proportion <span class="muted">(optional)</span></label><input id="se-p" type="number" inputmode="decimal" min="0" max="1" step="any" placeholder="e.g. 0.3"></div></div>
  </div>
  <div class="row2"><div class="field"><label for="se-conf">Confidence level</label><select id="se-conf"><option value="0.9">90%</option><option value="0.95" selected>95%</option><option value="0.99">99%</option></select></div></div>
  <p class="error" id="se-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="se-res">
  <h2 id="se-res">Standard error</h2>
  <p class="big-label" id="se-lab">Standard error of the mean</p>
  <p class="big" id="se-out">—</p>
  <p class="muted small" id="se-sub"></p>
  <dl class="kv" id="se-kv"></dl>
  <div class="formula" id="se-f"></div>
</section>`,
  content: `
<h2>What the standard error tells you</h2>
<p>Take many random samples of the same size from a population and the sample means will vary from one sample to the next. The <strong>standard error of the mean</strong> is the standard deviation of that spread of sample means. OpenStax’s <em>Introductory Statistics</em> describes it as how far, on average, a sample mean will be from the population mean in repeated random samples of size <em>n</em>. A small standard error means your sample mean is a precise estimate; a large one means it could easily be off.</p>
<p>The standard deviation and the standard error answer different questions. The standard deviation describes how spread out <em>individual values</em> are. The standard error describes how uncertain the <em>mean</em> (or proportion) is. Collecting more data does not make the standard deviation shrink, but it does make the standard error shrink.</p>

<h2>Standard error formulas</h2>
<div class="formula">Standard error of the mean:        SE = s ÷ √n
Sample standard deviation:         s = √( Σ(x − x̄)² ÷ (n − 1) )
Standard error of a proportion:    SE = √( p̂ (1 − p̂) ÷ n )
Confidence interval (mean):        x̄ ± t* × SE     (t with n − 1 degrees of freedom)
Confidence interval (proportion):  p̂ ± z* × SE</div>
<p>When the population standard deviation σ is known, it takes the place of <em>s</em>. Because the standard error divides by √n, quadrupling the sample size only halves it.</p>

<h2>Worked examples</h2>
<h3>From raw data</h3>
<p>The values 4, 8, 6, 5, 3, 7, 9 and 6 have <em>n</em> = 8 and a mean of 6. The squared deviations from the mean add to 28, so the sample variance is 28 ÷ 7 = 4 and the sample standard deviation is 2.</p>
<ul>
<li>Standard error = 2 ÷ √8 = <strong>0.7071</strong>.</li>
<li>With 7 degrees of freedom the 95% t value is 2.365, so the margin of error is 1.672 and the 95% confidence interval for the mean is about <strong>4.33 to 7.67</strong>.</li>
</ul>
<h3>From a standard deviation and sample size</h3>
<p>OpenStax’s central limit theorem example uses a standard deviation of 15 and samples of 25: the standard error is 15 ÷ √25 = <strong>3</strong>.</p>
<h3>For a proportion</h3>
<p>In a survey of 400 people, 120 say yes, so p̂ = 0.30. The standard error is √(0.30 × 0.70 ÷ 400) = <strong>0.0229</strong>, or 2.29 percentage points. The 95% margin of error is 1.96 × 0.0229 ≈ 4.5 points, giving an interval of about 25.5% to 34.5%.</p>

<h2>How sample size changes the standard error</h2>
<div class="table-scroll"><table><thead><tr><th>Sample size (n)</th><th class="num">SE when s = 10</th><th class="num">SE of p̂ = 0.5</th></tr></thead><tbody>
<tr><td>25</td><td class="num">2.00</td><td class="num">0.100</td></tr>
<tr><td>100</td><td class="num">1.00</td><td class="num">0.050</td></tr>
<tr><td>400</td><td class="num">0.50</td><td class="num">0.025</td></tr>
<tr><td>1,000</td><td class="num">0.32</td><td class="num">0.016</td></tr>
<tr><td>2,500</td><td class="num">0.20</td><td class="num">0.010</td></tr>
</tbody></table></div>

<h2>When the formulas apply</h2>
<ul>
<li><strong>Random, independent samples.</strong> Standard errors measure random sampling error only. They say nothing about bias from a poorly chosen sample or misleading questions.</li>
<li><strong>Means.</strong> The t interval assumes the data are roughly normal or the sample is reasonably large, so that the central limit theorem applies.</li>
<li><strong>Proportions.</strong> The normal approximation used for the interval works when there are more than five successes and more than five failures (n·p̂ &gt; 5 and n·(1 − p̂) &gt; 5), the condition used in OpenStax and Penn State’s STAT 500. The calculator warns you when your data fail it.</li>
<li><strong>Small populations.</strong> If the sample is a large share of a finite population (over about 5%), a finite population correction would make the true standard error smaller. This calculator does not apply it.</li>
</ul>
<p>Error bars on charts are sometimes standard errors and sometimes standard deviations or confidence intervals. Always check which one a figure shows before comparing groups.</p>`,
  faqs: [
    { q: 'What is the formula for standard error?', a: 'For a mean, SE = s ÷ √n, the sample standard deviation divided by the square root of the sample size. For a proportion, SE = √(p̂(1 − p̂) ÷ n).' },
    { q: 'What is the difference between standard deviation and standard error?', a: 'Standard deviation measures how spread out individual values are. Standard error measures how precisely the sample mean or proportion estimates the population value, and it gets smaller as the sample grows.' },
    { q: 'Does this calculator use n or n − 1?', a: 'It uses the sample standard deviation with n − 1 in the denominator for raw data, which is the usual choice when your data are a sample.' },
    { q: 'How do I get a 95% confidence interval from the standard error?', a: 'For a mean, add and subtract t × SE, using the t value for n − 1 degrees of freedom (close to 1.96 for large samples). For a proportion, add and subtract 1.96 × SE.' },
  ],
  sources: [
    { name: 'OpenStax Introductory Statistics 2e, 7.1 The Central Limit Theorem for Sample Means', url: 'https://openstax.org/books/introductory-statistics-2e/pages/7-1-the-central-limit-theorem-for-sample-means-averages' },
    { name: 'OpenStax Introductory Statistics, 8.3 A Population Proportion', url: 'https://openstax.org/books/introductory-statistics/pages/8-3-a-population-proportion' },
    { name: 'Penn State STAT 500: Inference for the Population Proportion', url: 'https://online.stat.psu.edu/stat500/book/export/html/515' },
  ],
};

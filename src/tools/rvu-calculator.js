export default {
  slug: 'rvu-calculator',
  name: 'RVU Calculator',
  category: 'payroll-calculators',
  primaryKeyword: 'rvu calculator',
  secondaryKeywords: ['medicare rvu calculator', 'wrvu calculator', 'relative value unit calculator', 'rvu compensation calculator', 'medicare conversion factor 2026'],
  country: 'US',
  reviewCycle: 'regulated',
  published: '2026-12-16',
  updated: '2026-12-16',
  blurb: 'Medicare physician fee schedule payment from work, practice expense and malpractice RVUs, GPCIs and the 2026 conversion factor, plus wRVU pay.',
  title: 'RVU Calculator: Medicare Payment and wRVU Compensation',
  description: 'Free RVU calculator. Turn work, practice expense and malpractice RVUs into a Medicare payment with GPCIs and the 2026 conversion factor, plus wRVU pay.',
  h1: 'RVU Calculator',
  lede: 'Convert relative value units into a Medicare physician fee schedule payment. Enter the three RVU components for a service, your locality’s geographic adjustments (GPCIs) and the conversion factor; you can also estimate wRVU-based compensation.',
  script: '/assets/js/ui/rvu.js',
  related: ['paycheck-calculator', 'time-card-calculator', 'blended-rate-calculator'],
  calculator: `
<form class="panel" id="rv-form" novalidate aria-labelledby="rv-h">
  <h2 id="rv-h">RVUs for the service</h2>
  <div class="row3">
    <div class="field"><label for="rv-w">Work RVU</label><input id="rv-w" type="number" inputmode="decimal" min="0" step="0.01" value="1.92"></div>
    <div class="field"><label for="rv-pe">Practice expense RVU</label><input id="rv-pe" type="number" inputmode="decimal" min="0" step="0.01" value="1.85"></div>
    <div class="field"><label for="rv-mp">Malpractice RVU</label><input id="rv-mp" type="number" inputmode="decimal" min="0" step="0.01" value="0.13"></div>
  </div>
  <p class="hint" style="margin-top:-6px">Example values only. Look up the RVUs for your CPT/HCPCS code in the CMS Physician Fee Schedule.</p>
  <h3>Geographic adjustment (GPCI)</h3>
  <div class="row3">
    <div class="field"><label for="rv-gw">Work GPCI</label><input id="rv-gw" type="number" inputmode="decimal" min="0" step="0.001" value="1"></div>
    <div class="field"><label for="rv-gpe">PE GPCI</label><input id="rv-gpe" type="number" inputmode="decimal" min="0" step="0.001" value="1"></div>
    <div class="field"><label for="rv-gmp">MP GPCI</label><input id="rv-gmp" type="number" inputmode="decimal" min="0" step="0.001" value="1"></div>
  </div>
  <div class="row2">
    <div class="field"><label for="rv-cf">Conversion factor (CY 2026)</label><select id="rv-cf"><option value="nonqp" selected>$33.4009: most clinicians (non-qualifying APM)</option><option value="qp">$33.5675: qualifying APM participants</option></select></div>
    <div class="field"><label for="rv-units">Units</label><input id="rv-units" type="number" inputmode="numeric" min="1" step="1" value="1"></div>
  </div>
  <details class="more"><summary>wRVU compensation (optional)</summary>
    <div class="row2" style="margin-top:10px">
      <div class="field"><label for="rv-wn">Annual work RVUs</label><input id="rv-wn" type="number" inputmode="decimal" min="0" step="100" placeholder="e.g. 5000"></div>
      <div class="field"><label for="rv-rate">Pay per wRVU</label><div class="affix"><span class="pre">$</span><input id="rv-rate" type="number" inputmode="decimal" min="0" step="0.5" placeholder="from your contract"></div></div>
    </div></details>
  <p class="error" id="rv-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="rv-res">
  <h2 id="rv-res">Result</h2>
  <p class="big-label">Medicare allowed amount</p>
  <p class="big" id="rv-out">—</p>
  <dl class="kv" id="rv-kv"></dl>
</section>`,
  content: `
<h2>What RVUs are</h2>
<p>Medicare pays physicians and other clinicians under the <strong>Physician Fee Schedule</strong>, which values each service in <strong>relative value units (RVUs)</strong>. Every CPT or HCPCS code has three RVU components:</p>
<ul>
<li><strong>Work RVU (wRVU):</strong> the clinician's time, skill and effort.</li>
<li><strong>Practice expense RVU (PE):</strong> staff, equipment, supplies and overhead. It differs between facility and non-facility settings.</li>
<li><strong>Malpractice RVU (MP):</strong> professional liability insurance cost.</li>
</ul>
<p>Each component is adjusted for local costs by a <strong>geographic practice cost index (GPCI)</strong>, then multiplied by a dollar <strong>conversion factor</strong> to give the payment.</p>

<h2>The Medicare payment formula</h2>
<div class="formula">Payment = [(work RVU × work GPCI) + (PE RVU × PE GPCI) + (MP RVU × MP GPCI)] × conversion factor</div>
<p>For calendar year 2026, CMS set two conversion factors for the first time: <strong>$33.5675</strong> for qualifying alternative payment model participants (QPs) and <strong>$33.4009</strong> for everyone else. The 2026 figures include the one-time 2.5% increase in the One Big Beautiful Bill Act. CMS publishes a new conversion factor each year in the Physician Fee Schedule final rule, usually around November.</p>

<h2>Example</h2>
<p>A service with a work RVU of 1.92, a practice expense RVU of 1.85 and a malpractice RVU of 0.13 has 3.90 total RVUs. In a locality where all three GPCIs are 1.000, the payment at the non-QP conversion factor is 3.90 × $33.4009 = <strong>$130.26</strong>. These RVU values are an illustration. Look up the real values for your code, setting and locality in CMS's Physician Fee Schedule look-up tool.</p>
<p>The result is the Medicare <em>allowed amount</em>. Medicare usually pays 80% after the deductible and the patient or a supplemental plan pays the rest. Non-participating clinicians, other payers and many adjustments (modifiers, multiple procedures, sequestration) change the actual payment.</p>

<h2>wRVU-based compensation</h2>
<p>Many employed physicians are paid partly on productivity measured in work RVUs: annual wRVUs times a dollar rate per wRVU set in the employment contract. Open <em>wRVU compensation</em> above to estimate it. Because only the work component counts, the same service can be worth very different amounts to the practice (total RVUs) and to the physician's productivity pay (wRVUs). Contract terms such as base salary, thresholds and quality bonuses also matter, so read the whole compensation plan.</p>

<h2>Where to find the inputs</h2>
<ul>
<li><strong>RVUs and GPCIs:</strong> the CMS Physician Fee Schedule look-up tool and the annual RVU files.</li>
<li><strong>Conversion factor:</strong> the CMS Physician Fee Schedule final rule for the year.</li>
<li><strong>Your wRVU rate:</strong> your employment contract.</li>
</ul>

<h2>Limitations</h2>
<ul>
<li>This calculates the standard fee schedule formula. It does not apply modifiers, budget-neutrality adjustments within codes, or payer-specific rules.</li>
<li>Commercial payers often pay as a percentage of Medicare rates, but contracts vary.</li>
</ul>`,
  faqs: [
    { q: 'How do you calculate Medicare payment from RVUs?', a: 'Multiply each RVU component by its GPCI, add them up, and multiply by the conversion factor: [(wRVU × wGPCI) + (PE RVU × PE GPCI) + (MP RVU × MP GPCI)] × CF.' },
    { q: 'What is the 2026 Medicare conversion factor?', a: '$33.4009 for most clinicians and $33.5675 for qualifying alternative payment model participants, under the CY 2026 Physician Fee Schedule final rule.' },
    { q: 'What is a wRVU?', a: 'A work relative value unit: the part of a service’s RVUs that reflects the clinician’s time, skill and effort. Many physician compensation plans pay a dollar amount per wRVU.' },
    { q: 'Where do I find the RVUs for a CPT code?', a: 'In the CMS Physician Fee Schedule look-up tool or the annual RVU files on cms.gov.' },
  ],
  sources: [
    { name: 'CMS: CY 2026 Physician Fee Schedule Final Rule, Small Entity Compliance Guide (CMS-1832-F)', url: 'https://www.cms.gov/files/document/cms-1832-f.pdf' },
    { name: 'CMS: Physician Fee Schedule Look-Up Tool', url: 'https://www.cms.gov/medicare/physician-fee-schedule/search/overview' },
    { name: 'CMS: Fact Sheet, CY 2026 Medicare Physician Fee Schedule Final Rule', url: 'https://www.cms.gov/newsroom/fact-sheets/calendar-year-cy-2026-medicare-physician-fee-schedule-final-rule-cms-1832-f' },
  ],
};

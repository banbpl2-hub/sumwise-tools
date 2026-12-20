export default {
  slug: 'va-back-pay-calculator',
  name: 'VA Back Pay Calculator',
  category: 'tax-calculators',
  primaryKeyword: 'va back pay calculator',
  secondaryKeywords: ['va disability back pay calculator', 'va retro pay calculator', 'how much va back pay will i get', 'va back pay estimate', 'va disability retro pay'],
  country: 'United States',
  reviewCycle: 'regulated',
  published: '2026-12-20',
  updated: '2026-12-20',
  blurb: 'Estimate VA disability back pay from your effective date to your decision, using VA’s official monthly rates for each year since December 2022.',
  title: 'VA Back Pay Calculator: Estimate Disability Retro Pay',
  description: 'Free VA back pay calculator. Estimate disability compensation owed from your effective date to your decision using VA’s official rates for each year.',
  h1: 'VA Back Pay Calculator',
  lede: 'Estimate the lump sum VA owes when a disability claim is granted after a wait. Enter your effective date, the date of the decision and your combined rating; the calculator applies VA’s published monthly rate for each month, switching to the new rate every December 1. VA makes the final calculation, so treat the result as an estimate to check your award letter against.',
  script: '/assets/js/ui/va-back-pay.js',
  related: ['no-tax-on-overtime-calculator', 'paycheck-calculator', 'property-tax-calculator'],
  calculator: `
<form class="panel" id="va-form" novalidate aria-labelledby="va-h">
  <h2 id="va-h">Your claim</h2>
  <div class="row2">
    <div class="field"><label for="va-eff">Effective date</label><input id="va-eff" type="date" value="2025-03-15" min="2022-11-01"><span class="hint">From your decision letter: usually the date VA received your claim or intent to file</span></div>
    <div class="field"><label for="va-dec">Decision date</label><input id="va-dec" type="date" value="2026-10-10"></div>
  </div>
  <div class="row2">
    <div class="field"><label for="va-rating">Combined disability rating</label><select id="va-rating">
      <option value="10">10%</option><option value="20">20%</option><option value="30">30%</option><option value="40">40%</option><option value="50">50%</option><option value="60">60%</option><option value="70" selected>70%</option><option value="80">80%</option><option value="90">90%</option><option value="100">100%</option></select></div>
    <div class="field"><label for="va-dep">Added for dependents, per month</label><div class="affix"><span class="pre">$</span><input id="va-dep" type="number" inputmode="decimal" min="0" step="0.01" value="0"></div><span class="hint">30%+ only: your rate with dependents minus the “Veteran alone” rate in VA’s table</span></div>
  </div>
  <div class="field"><label for="va-paid">Already paid for the same months</label><div class="affix"><span class="pre">$</span><input id="va-paid" type="number" inputmode="decimal" min="0" step="0.01" value="0"></div><span class="hint">For an increase: what you already received at your old rating for these months</span></div>
  <p class="error" id="va-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="va-res">
  <h2 id="va-res">Estimated back pay</h2>
  <p class="big-label">Total before any deductions</p>
  <p class="big" id="va-out">—</p>
  <p class="muted small" id="va-sub"></p>
  <dl class="kv" id="va-kv"></dl>
</section>`,
  content: `
<h2>How VA back pay is worked out</h2>
<p>When VA grants a claim, compensation is owed from the <strong>effective date</strong> the decision assigns, not from the day the decision is made. Payment does not start on the effective date itself, though. Under 38 U.S.C. § 5111 and 38 CFR § 3.31, payment begins on the first day of the calendar month after the month in which the award became effective. The back pay is the sum of the monthly rates from that point until regular monthly payments begin.</p>
<div class="formula">First paid month = month after the month of the effective date
Back pay         = Σ monthly rate for each month up to the month before the decision
Monthly rate     = VA rate in force that month (changes every December 1) + dependents</div>
<p>VA compensation rates rise every December 1 by the same percentage as Social Security’s cost-of-living adjustment, so a claim that spans more than one year is paid at different rates for different months. This calculator does that switch automatically.</p>

<h2>Example: 70% rating, effective March 2025</h2>
<p>A veteran’s claim is granted at 70% with an effective date of March 15, 2025, and the decision is dated October 10, 2026. Payment starts April 1, 2025, and the calculator counts April 2025 through September 2026, 18 months, treating October as the first regular payment:</p>
<div class="table-scroll"><table><thead><tr><th>Months</th><th class="num">Monthly rate (veteran alone)</th><th class="num">Subtotal</th></tr></thead><tbody>
<tr><td>April–November 2025 (8 months, rates from Dec. 1, 2024)</td><td class="num">$1,759.19</td><td class="num">$14,073.52</td></tr>
<tr><td>December 2025–September 2026 (10 months, rates from Dec. 1, 2025)</td><td class="num">$1,808.45</td><td class="num">$18,084.50</td></tr>
<tr><th>Estimated back pay</th><th></th><th class="num">$32,158.02</th></tr></tbody></table></div>
<p>If the same veteran has dependents adding, say, $100 a month, the estimate rises by $1,800 to $33,958.02.</p>

<h2>VA rates used (veteran alone, per month)</h2>
<div class="table-scroll"><table><thead><tr><th>Rating</th><th class="num">From Dec. 1, 2022</th><th class="num">From Dec. 1, 2023</th><th class="num">From Dec. 1, 2024</th><th class="num">From Dec. 1, 2025</th><th class="num">From Dec. 1, 2026</th></tr></thead><tbody>
<tr><td>10%</td><td class="num">$165.92</td><td class="num">$171.23</td><td class="num">$175.51</td><td class="num">$180.42</td><td class="num">$186.92</td></tr>
<tr><td>20%</td><td class="num">$327.99</td><td class="num">$338.49</td><td class="num">$346.95</td><td class="num">$356.66</td><td class="num">$369.50</td></tr>
<tr><td>30%</td><td class="num">$508.05</td><td class="num">$524.31</td><td class="num">$537.42</td><td class="num">$552.47</td><td class="num">$572.36</td></tr>
<tr><td>40%</td><td class="num">$731.86</td><td class="num">$755.28</td><td class="num">$774.16</td><td class="num">$795.84</td><td class="num">$824.49</td></tr>
<tr><td>50%</td><td class="num">$1,041.82</td><td class="num">$1,075.16</td><td class="num">$1,102.04</td><td class="num">$1,132.90</td><td class="num">$1,173.68</td></tr>
<tr><td>60%</td><td class="num">$1,319.65</td><td class="num">$1,361.88</td><td class="num">$1,395.93</td><td class="num">$1,435.02</td><td class="num">$1,486.68</td></tr>
<tr><td>70%</td><td class="num">$1,663.06</td><td class="num">$1,716.28</td><td class="num">$1,759.19</td><td class="num">$1,808.45</td><td class="num">$1,873.55</td></tr>
<tr><td>80%</td><td class="num">$1,933.15</td><td class="num">$1,995.01</td><td class="num">$2,044.89</td><td class="num">$2,102.15</td><td class="num">$2,177.83</td></tr>
<tr><td>90%</td><td class="num">$2,172.39</td><td class="num">$2,241.91</td><td class="num">$2,297.96</td><td class="num">$2,362.30</td><td class="num">$2,447.34</td></tr>
<tr><td>100%</td><td class="num">$3,621.95</td><td class="num">$3,737.85</td><td class="num">$3,831.30</td><td class="num">$3,938.58</td><td class="num">$4,080.37</td></tr>
</tbody></table></div>
<p class="small muted">Sources: VA’s current and past rate tables and VA’s cost-of-living notices in the Federal Register (links below).</p>

<h2>Adding dependents</h2>
<p>At a combined rating of 30% or more, VA pays more for a spouse, children and dependent parents. VA publishes a separate amount for every combination of dependents at every rating, so the simplest accurate method is to look up your row in VA’s table, subtract the “Veteran alone” amount for the same rating, and enter the difference. The difference changes slightly each December; if your back pay spans several years, the year-one figure gives a close estimate. At 10% and 20%, VA does not pay extra for dependents.</p>

<h2>When back pay is less than this estimate</h2>
<ul>
<li><strong>Military retirement pay or separation pay:</strong> VA compensation may be offset against these, depending on the rules that apply to you.</li>
<li><strong>Increases:</strong> for a claim that raised an existing rating, you are owed only the difference between the new and old rates; enter what you were already paid for those months.</li>
<li><strong>Debts and withholding:</strong> VA can withhold for overpayments, and attorneys or accredited agents may be paid directly from past-due benefits under their fee agreements.</li>
<li><strong>Staged ratings:</strong> if the decision assigns different ratings for different periods, run the calculator once for each period and add the results.</li>
</ul>

<h2>Limitations</h2>
<ul>
<li>The calculator covers months from December 2022 onward, the period for which it holds VA’s official tables. For earlier months, use VA’s past-rates pages.</li>
<li>Special monthly compensation, individual unemployability and temporary 100% ratings are not modeled.</li>
<li>This is an estimate. VA’s award letter and payment are the final word; if the amounts differ, ask VA or an accredited representative to explain the calculation.</li>
</ul>`,
  faqs: [
    { q: 'When does VA back pay start?', a: 'Compensation is paid from the first day of the month after the month of your effective date (38 U.S.C. § 5111 and 38 CFR § 3.31). An effective date of March 15 means pay starts April 1.' },
    { q: 'How much is VA back pay for 70%?', a: 'It depends on how many months are owed. With an effective date of March 15, 2025 and a decision on October 10, 2026, 18 months at VA’s veteran-alone rates come to about $32,158.' },
    { q: 'Does VA back pay include the yearly cost-of-living increase?', a: 'Yes. Rates change every December 1, and each month is paid at the rate in force at the time.' },
    { q: 'Is VA disability back pay taxable?', a: 'VA disability compensation is generally not taxable income for federal purposes, but check with the IRS or a tax professional for your situation.' },
  ],
  sources: [
    { name: 'VA: Current Veterans disability compensation rates (effective December 1, 2026)', url: 'https://www.va.gov/disability/compensation-rates/veteran-rates/' },
    { name: 'VA: 2025 compensation rates (effective December 1, 2024)', url: 'https://www.va.gov/disability/compensation-rates/veteran-rates/past-rates-2025/' },
    { name: 'VA: 2023 compensation rates (effective December 1, 2022)', url: 'https://www.va.gov/disability/compensation-rates/veteran-rates/past-rates-2023/' },
    { name: 'Federal Register: Cost-of-living adjustments for service-connected benefits effective December 1, 2025', url: 'https://www.govinfo.gov/content/pkg/FR-2026-02-17/pdf/2026-02997.pdf' },
    { name: 'Federal Register: Cost-of-living adjustments effective December 1, 2023', url: 'https://www.govinfo.gov/content/pkg/FR-2024-01-08/html/2024-00160.htm' },
    { name: '38 CFR § 3.31: Commencement of the period of payment', url: 'https://www.ecfr.gov/current/title-38/chapter-I/part-3/subpart-A/subject-group-ECFRf5fe31f49d4f511/section-3.31' },
  ],
};

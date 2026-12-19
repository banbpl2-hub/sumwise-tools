import { paycheckForm } from '../paycheck/form.js';

export default {
  slug: 'paycheck-calculator/alabama',
  parent: 'paycheck-calculator',
  kind: 'state-page',
  name: 'Alabama Paycheck Calculator',
  category: 'payroll-calculators',
  primaryKeyword: 'alabama paycheck calculator',
  secondaryKeywords: ['al paycheck calculator', 'alabama salary calculator', 'alabama take home pay calculator', 'alabama hourly paycheck calculator'],
  country: 'US',
  reviewCycle: 'regulated',
  published: '2026-12-12',
  updated: '2026-12-19',
  blurb: 'Alabama take-home pay after federal tax, FICA, Alabama’s 2%–5% income tax and city occupational taxes.',
  title: 'Alabama Paycheck Calculator 2027: Take-Home Pay After Tax',
  description: 'Free Alabama paycheck calculator. Estimate take-home pay after federal tax, Social Security, Medicare, Alabama income tax and city occupational taxes like Birmingham’s.',
  h1: 'Alabama Paycheck Calculator',
  lede: 'Estimate your Alabama take-home pay. The calculator uses the 2027 IRS withholding method and the Alabama Department of Revenue’s official formula, including Alabama’s deduction for federal income tax and optional city occupational tax.',
  script: '/assets/js/ui/paycheck.js',
  related: ['paycheck-calculator', 'paycheck-calculator/georgia', 'time-card-calculator'],
  calculator: paycheckForm('alabama'),
  factsTitle: 'Alabama payroll tax at a glance',
  stateFacts: [
    '<strong>Rates:</strong> 2%, 4% and 5%. For single filers the 5% rate starts above $3,000 of taxable income; for married filers above $6,000.',
    '<strong>Federal tax is deductible:</strong> Alabama subtracts your federal income tax withholding before working out state tax, which few states do.',
    '<strong>Standard deduction shrinks with income:</strong> from $3,000 to $2,500 for single filers and from $8,500 to $5,000 for married filers as wages rise from $26,000 to $35,500.',
    '<strong>Exemptions on Form A-4:</strong> $1,500 single or married filing separately, $3,000 married or head of family, plus $1,000, $500 or $300 per dependent depending on income.',
    '<strong>City occupational taxes:</strong> about two dozen cities tax wages, at rates up to 2%. Birmingham’s is 1%.',
  ],
  content: `
<h2>How Alabama withholding works</h2>
<p>Alabama has three income tax brackets: 2%, 4% and 5%. Its withholding formula is more involved than most states' because it allows a deduction that only a few states offer: <strong>the federal income tax withheld from your pay</strong>. The Department of Revenue's annualized formula, from its January 2026 employer booklet, works like this:</p>
<div class="formula">1. Annual wages (GI)  = gross pay per period × pay periods
2. Deductions         = standard deduction (depends on GI and Form A-4 status)
                      + annual federal income tax withholding
                      + personal exemption ($1,500 S/MS · $3,000 M/H · $0 for "0")
                      + dependents × $1,000 (GI ≤ $50,000) · $500 (≤ $100,000) · $300 (above)
3. Taxable amount     = GI − deductions
4. Annual tax         single, MS, H, 0: 2% of first $500 + 4% of next $2,500 + 5% above $3,000
                      married (M):      2% of first $1,000 + 4% of next $5,000 + 5% above $6,000
5. Per paycheck       = annual tax ÷ pay periods</div>

<h2>Alabama's sliding standard deduction</h2>
<p>The standard deduction is larger for lower earners and shrinks step by step as income rises:</p>
<div class="table-scroll"><table><thead><tr><th>Form A-4 status</th><th class="num">Wages up to $25,999</th><th>Shrinks by</th><th class="num">Wages $35,500+</th></tr></thead><tbody>
<tr><td>S (single) or 0</td><td class="num">$3,000</td><td>$25 per $500 above $25,999</td><td class="num">$2,500</td></tr>
<tr><td>M (married)</td><td class="num">$8,500</td><td>$175 per $500 above $25,999</td><td class="num">$5,000</td></tr>
<tr><td>H (head of family)</td><td class="num">$5,200</td><td>$135 per $500 above $25,999</td><td class="num">$2,500</td></tr>
<tr><td>MS (married filing separately)</td><td class="num">$4,250 (up to $12,999)</td><td>$88 per $250 above $12,999</td><td class="num">$2,500 (from $17,750)</td></tr>
</tbody></table></div>

<h2>Example: $60,000 salary in Alabama</h2>
<p>A single employee (status S, no dependents) earning $60,000, paid every two weeks:</p>
<div class="table-scroll"><table><tbody>
<tr><td>Gross pay</td><td class="num">$2,307.69</td></tr>
<tr><td>Federal income tax</td><td class="num">−$190.46</td></tr>
<tr><td>Social Security</td><td class="num">−$143.08</td></tr>
<tr><td>Medicare</td><td class="num">−$33.46</td></tr>
<tr><td>Alabama income tax</td><td class="num">−$96.63</td></tr>
<tr><th>Take-home pay</th><th class="num">$1,844.06</th></tr></tbody></table></div>
<p>Alabama's share: $60,000 − $2,500 standard deduction − $4,952 federal withholding − $1,500 personal exemption = $51,048 taxable. The tax is $110 + 5% × $48,048 = $2,512.40 a year, or $96.63 per paycheck. If the job is in Birmingham, the 1% occupational tax takes another $23.08, leaving about $1,820.98.</p>
<p>A married employee (status M) with two dependents earning $21.63 an hour for 80 hours every two weeks, about $45,000 a year, pays roughly $61.94 in Alabama tax per paycheck and takes home about <strong>$1,490.74</strong>.</p>

<p>Across the state line the same $60,000 goes further. Our <a href="/take-home-pay-by-state-2027">2027 take-home pay by state study</a> puts it at $1,854.32 per paycheck with the <a href="/paycheck-calculator/georgia">Georgia paycheck calculator</a>, $10.26 more than in Alabama, and at $1,940.69 in <a href="/paycheck-calculator/florida">Florida, which does not tax wages</a>.</p>

<h2>City occupational taxes</h2>
<p>About two dozen Alabama cities charge an occupational tax: a flat percentage of wages that employers withhold on top of state tax. Rates run up to 2%. Birmingham charges 1%, Gadsden 2%, and Opelika lowered its rate from 1.5% to 1% in 2025. Rates and the rules on who owes them are set by each city's ordinance, so ask your employer or the city which rate applies to you, then enter it in the calculator.</p>

<h2>Form A-4 and the federal W-4</h2>
<p>Alabama uses its own exemption certificate, Form A-4. Your federal W-4 does not set your Alabama withholding. On the A-4 you choose a status (0, S, M, MS or H) and list your dependents. Because Alabama deducts federal withholding, changing your federal W-4 also changes your Alabama withholding slightly. More federal tax withheld means a little less Alabama tax, and the reverse.</p>

<h2>Limitations</h2>
<ul>
<li>This estimates withholding. Your final Alabama tax is settled on Form 40 or 40A, where the deduction is your actual federal tax liability rather than the amount withheld.</li>
<li>The ALDOR booklet is usually republished each January. Check the date at the top of this page.</li>
<li>County occupational taxes and voluntary deductions are included only if you enter them.</li>
</ul>`,
  faqs: [
    { q: 'What is the Alabama income tax rate?', a: 'Alabama has three rates: 2%, 4% and 5%. For single filers the 5% rate applies to taxable income above $3,000, and for married filers above $6,000, so most workers pay 5% on most of their income.' },
    { q: 'Does Alabama let you deduct federal income tax?', a: 'Yes. Alabama’s withholding formula subtracts your annual federal income tax withholding before applying state rates, and the state return allows a deduction for federal income tax.' },
    { q: 'How much is $60,000 a year after taxes in Alabama?', a: 'For a single filer (status S) with no dependents, about $47,946 a year, or $1,844.06 every two weeks. Working in a city with a 1% occupational tax, such as Birmingham, lowers that to about $1,820.98.' },
    { q: 'Which Alabama cities have an occupational tax?', a: 'About two dozen, including Birmingham (1%), Bessemer (1%), Auburn (1%) and Gadsden (2%). Rates can change, so confirm the current rate with the city or your employer.' },
    { q: 'Can I use my federal W-4 for Alabama?', a: 'No. Alabama withholding is based on Form A-4, where you choose an exemption status and list dependents.' },
  ],
  sources: [
    { name: 'Alabama Department of Revenue: Withholding Tax Tables and Instructions for Employers (revised January 2026)', url: 'https://www.revenue.alabama.gov/wp-content/uploads/2026/01/whbooklet_0126.pdf' },
    { name: 'Alabama League of Municipalities: municipal tax rates (survey data)', url: 'https://alalm.sophicity.com/TaxRates.aspx' },
    { name: 'IRS Publication 15-T (2027)', url: 'https://www.irs.gov/pub/irs-prior/p15t--2027.pdf' },
  ],
};

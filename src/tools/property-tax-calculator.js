const cur = '<span class="pre">$</span>';
export default {
  slug: 'property-tax-calculator',
  name: 'Property Tax Calculator',
  category: 'tax-calculators',
  primaryKeyword: 'property tax calculator',
  secondaryKeywords: ['property tax estimator', 'how to calculate property tax', 'mill rate calculator', 'assessed value calculator', 'monthly property tax'],
  country: 'US',
  blurb: 'Estimate annual and monthly property tax from your home value, exemptions and local rate.',
  reviewCycle: 'regulated',
  published: '2026-12-12',
  updated: '2026-12-19',
  title: 'Property Tax Calculator: Estimate Annual and Monthly Tax',
  description: 'Estimate annual and monthly property tax from home value, assessment ratio, exemptions and your local rate (% or mills). Compare with the US average.',
  h1: 'Property Tax Calculator',
  lede: 'Estimate your yearly and monthly property tax from your home’s value and your local tax rate. You can include assessment ratios, homestead exemptions and mill rates. We don’t guess your rate: you enter the one on your tax bill or your county’s website.',
  script: '/assets/js/ui/property-tax.js',
  related: ['annuity-calculator', 'coast-fire-calculator', 'time-card-calculator'],
  calculator: `
<form class="panel" id="pt-form" novalidate aria-labelledby="pt-in">
  <h2 id="pt-in">Property details</h2>
  <div class="field"><label for="pt-value">Home market value</label>
    <div class="affix">${cur}<input id="pt-value" type="number" inputmode="decimal" min="1" step="1000" value="350000"></div>
    <span class="hint">Recent appraisal, purchase price or the market value on your assessment notice.</span></div>
  <div class="row2">
    <div class="field"><label for="pt-ratio">Assessment ratio</label>
      <div class="affix post"><input id="pt-ratio" type="number" inputmode="decimal" min="0" max="100" step="0.1" value="100"><span class="suf">%</span></div>
      <span class="hint">Share of value that is taxed. 100% if unsure.</span></div>
    <div class="field"><label for="pt-ex">Exemptions</label>
      <div class="affix">${cur}<input id="pt-ex" type="number" inputmode="decimal" min="0" step="1000" value="0"></div>
      <span class="hint">e.g. homestead, senior or veteran</span></div>
  </div>
  <fieldset class="field" style="border:0;padding:0;margin:0 0 10px"><legend class="legend">Tax rate is shown as</legend>
    <div class="seg"><label><input type="radio" name="pt-type" value="percent" checked><span>Percent (%)</span></label><label><input type="radio" name="pt-type" value="mills"><span>Mills (per $1,000)</span></label></div></fieldset>
  <div class="field"><label for="pt-rate">Combined local tax rate</label>
    <div class="affix post"><input id="pt-rate" type="number" inputmode="decimal" min="0" max="1000" step="0.001" value="1.1"><span class="suf" id="pt-rate-suf">%</span></div>
    <span class="hint">Add up county, city, school district and special district rates. Your tax bill or assessor’s website lists them.</span></div>
  <div class="field"><label for="pt-other">Flat fees or special assessments (per year)</label>
    <div class="affix">${cur}<input id="pt-other" type="number" inputmode="decimal" min="0" step="50" value="0"></div></div>
  <p class="error" id="pt-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="pt-out">
  <h2 id="pt-out">Estimated property tax</h2>
  <p class="big-label">Annual property tax</p>
  <p class="big" id="pt-annual">—</p>
  <p class="muted small" id="pt-monthly"></p>
  <dl class="kv">
    <dt>Assessed value</dt><dd id="pt-assessed">—</dd>
    <dt>Taxable value after exemptions</dt><dd id="pt-taxable">—</dd>
    <dt>Monthly amount (for escrow budgeting)</dt><dd id="pt-mo">—</dd>
    <dt>Your effective tax rate</dt><dd id="pt-eff">—</dd>
    <dt>US average effective rate (2025)</dt><dd>0.89%</dd>
  </dl>
  <div class="status" id="pt-compare"></div>
  <h3 style="margin-top:6px">Tax rate comparison</h3>
  <div class="table-scroll" id="pt-sens"></div>
  <p class="small muted">Estimate only. Your actual bill depends on your local assessor’s valuation, exemptions you qualify for and rates set each year.</p>
</section>`,
  content: `
<h2>How property tax is calculated</h2>
<p>In the United States, property tax is set locally. Counties, cities, school districts and special districts each levy their own rate, and your bill is the sum. The basic calculation is the same almost everywhere:</p>
<div class="formula">Assessed value = market value × assessment ratio
Taxable value  = assessed value − exemptions
Annual tax     = taxable value × tax rate  (+ any flat fees)
Monthly        = annual tax ÷ 12
Effective rate = annual tax ÷ market value</div>
<p>If your rate is given in <strong>mills</strong>, one mill is $1 of tax per $1,000 of taxable value, or 0.1%. A rate of 25 mills equals 2.5%. Switch the rate type above and the calculator converts it for you.</p>

<h2>Assessed value vs. market value</h2>
<p><strong>Market value</strong> is what your home would likely sell for. <strong>Assessed value</strong> is the figure your local assessor uses for tax, and it is often different. Some states tax 100% of market value. Others apply an assessment ratio, so only a percentage of value is taxed. Some cap how fast assessed values can rise each year, so long-time owners may have an assessed value far below today’s market price. Your annual assessment notice shows both figures. If you think the assessment is too high, most jurisdictions have a formal appeal window, often only a few weeks after notices go out.</p>

<h2>Exemptions that lower your bill</h2>
<p>Many states and localities offer <strong>homestead exemptions</strong> for a primary residence, and some add relief for seniors, veterans, people with disabilities or agricultural land. Exemptions usually reduce taxable value by a fixed dollar amount or a percentage. Most must be applied for and are not automatic. Enter the dollar value of any exemptions you receive to see their effect.</p>

<h2>Worked examples</h2>
<h3>Percentage rate</h3>
<p>A $350,000 home is assessed at 100% with a $50,000 homestead exemption and a combined rate of 1.10%. The taxable value is $300,000, so the annual tax is $300,000 × 1.10% = <strong>$3,300</strong>, or $275 a month. The effective rate is $3,300 ÷ $350,000 ≈ 0.94%, slightly above the national average of about 0.89%.</p>
<h3>Mill rate with an assessment ratio</h3>
<p>The same $350,000 home in a place that assesses at 35% has an assessed value of $122,500. At 30 mills (3.0%), the tax is $122,500 × 0.030 = <strong>$3,675 a year</strong>, about $306 a month. The headline rate looks high, but the effective rate is only 1.05% because just 35% of value is taxed. This is why effective rates are the fair way to compare places.</p>

<h2>How you compare</h2>
<p>For context, the calculator compares your effective rate with the U.S. average. The National Association of Home Builders’ analysis of the 2025 American Community Survey puts the average at about <strong>$8.90 per $1,000 of home value (≈0.89%)</strong>. In that analysis Illinois and New Jersey had the highest effective rates, around 1.77% and 1.60%, and Hawaii the lowest, about 0.30%. Rates within a single state can vary a great deal by county and city, so always use your local rate for an estimate.</p>

<h2>Where to find your exact rate</h2>
<ul>
<li>Your most recent property tax bill, which lists each taxing district and its rate.</li>
<li>Your county assessor’s or treasurer’s website. Many offer a parcel search by address.</li>
<li>Your mortgage escrow statement, which shows what your lender collects for taxes each month.</li>
<li>If you are buying, the listing’s tax history or the seller’s disclosure. Remember that a sale can trigger reassessment in some states, so the seller’s bill may understate yours.</li>
</ul>

<p>Property tax is often paid through a mortgage escrow account. If you put a lump sum toward the loan, the <a href="/mortgage-recast-calculator">mortgage recast calculator</a> shows the new principal and interest payment; the escrow part for taxes and insurance does not shrink with a recast. Renting instead, and moving in or out partway through a month? The <a href="/prorated-rent-calculator">prorated rent calculator</a> works out the partial month.</p>

<h2>Limitations</h2>
<p>This is a planning estimate. It does not know your parcel’s official assessment, future rate changes, phase-ins, caps, credits or penalties. Payment schedules, whether annual, semi-annual or quarterly, vary by county. For a binding figure, contact your local assessor or tax collector. This page is not tax or legal advice.</p>`,
  faqs: [
    { q: 'How do I calculate property tax?', a: 'Multiply your home’s market value by the assessment ratio to get assessed value, subtract exemptions, then multiply by your combined tax rate. Divide by 12 for a monthly figure.' },
    { q: 'What is a mill rate?', a: 'One mill is $1 of tax per $1,000 of taxable value, or 0.1%. To convert mills to a percentage, divide by 10. For example, 25 mills = 2.5%.' },
    { q: 'What is the difference between assessed value and market value?', a: 'Market value is the likely sale price. Assessed value is the value your local government uses for tax, often a set percentage of market value or a capped figure.' },
    { q: 'Why doesn’t the calculator look up my state’s rate?', a: 'Property tax rates are set by counties, cities and school districts, and they change every year. A single state average can be far from your real bill, so we ask for your local rate instead of guessing.' },
    { q: 'What is the average property tax rate in the US?', a: 'About 0.89% of home value (roughly $8.90 per $1,000) in 2025, according to NAHB’s analysis of American Community Survey data. Individual states range from about 0.3% to nearly 1.8%.' },
    { q: 'How do I lower my property tax?', a: 'Check that you have every exemption you qualify for, such as homestead, senior or veteran, review your assessment notice for errors, and file an appeal within the deadline if the assessed value looks too high.' },
  ],
  sources: [
    { name: 'NAHB Eye on Housing: Property Taxes by State, 2025 (analysis of 2025 American Community Survey)', url: 'https://eyeonhousing.org/2026/12/property-taxes-by-state-2025/' },
    { name: 'U.S. Census Bureau: American Community Survey', url: 'https://www.census.gov/programs-surveys/acs' },
  ],
};

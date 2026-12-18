export default {
  slug: 'prorated-rent-calculator',
  name: 'Prorated Rent Calculator',
  category: 'home-calculators',
  primaryKeyword: 'prorated rent calculator',
  secondaryKeywords: ['prorate rent calculator', 'how to calculate prorated rent', 'partial month rent calculator', 'prorated rent formula'],
  country: 'US',
  reviewCycle: 'stable',
  published: '2026-12-16',
  updated: '2026-12-16',
  blurb: 'Rent for a partial month by three common methods: days in the month, the yearly method and the 30-day month.',
  title: 'Prorated Rent Calculator: Rent for a Partial Month',
  description: 'Free prorated rent calculator. Work out rent for a partial month when you move in or out, by the days-in-month, yearly or 30-day method.',
  h1: 'Prorated Rent Calculator',
  lede: 'Work out what you owe for a partial month when you move in or out mid-month. Enter the monthly rent and the days you are there; the calculator shows the amount by the three common methods, so you can check your landlord’s figure against your lease.',
  script: '/assets/js/ui/prorated-rent.js',
  related: ['property-tax-calculator', 'blended-rate-calculator', 'paycheck-calculator'],
  calculator: `
<form class="panel" id="pr-form" novalidate aria-labelledby="pr-h">
  <h2 id="pr-h">Rent and dates</h2>
  <div class="field"><label for="pr-rent">Monthly rent</label><div class="affix"><span class="pre">$</span><input id="pr-rent" type="number" inputmode="decimal" min="0" step="1" value="1500"></div></div>
  <div class="row2">
    <div class="field"><label for="pr-month">Month</label><select id="pr-month">
      <option value="0">January</option><option value="1">February</option><option value="2">March</option><option value="3">April</option><option value="4">May</option><option value="5">June</option>
      <option value="6">July</option><option value="7">August</option><option value="8">September</option><option value="9">October</option><option value="10">November</option><option value="11">December</option></select></div>
    <div class="field"><label for="pr-year">Year</label><input id="pr-year" type="number" inputmode="numeric" min="1900" max="2200" step="1" value="2027"></div>
  </div>
  <div class="row2">
    <div class="field"><label for="pr-from">First day you pay for</label><input id="pr-from" type="number" inputmode="numeric" min="1" max="31" step="1" value="15"><span class="hint">Move-in day</span></div>
    <div class="field"><label for="pr-to">Last day you pay for <span class="muted">(optional)</span></label><input id="pr-to" type="number" inputmode="numeric" min="1" max="31" step="1" placeholder="End of month"><span class="hint">Move-out day; blank = end of month</span></div>
  </div>
  <fieldset class="field" style="border:0;padding:0;margin:0"><legend class="legend">Method in your lease</legend>
    <div class="seg"><label><input type="radio" name="pr-method" value="actual" checked><span>Days in month</span></label><label><input type="radio" name="pr-method" value="year"><span>Yearly</span></label><label><input type="radio" name="pr-method" value="banker"><span>30-day month</span></label></div></fieldset>
  <p class="error" id="pr-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="pr-res">
  <h2 id="pr-res">Result</h2>
  <p class="big-label">Prorated rent</p>
  <p class="big" id="pr-out">—</p>
  <dl class="kv" id="pr-kv"></dl>
</section>`,
  content: `
<h2>What prorated rent means</h2>
<p>Rent is usually charged by the calendar month. When a tenancy starts or ends part way through a month, the landlord charges only for the days you have the unit: that is prorated rent. The idea is simple, but there are three common ways to work out a daily rate, and they give slightly different answers. Your lease, or local law, decides which one applies.</p>

<h2>The three methods</h2>
<div class="formula">Days in the month:  daily rate = monthly rent ÷ days in that month
Yearly method:      daily rate = monthly rent × 12 ÷ 365 (366 in a leap year)
30-day month:       daily rate = monthly rent ÷ 30

Prorated rent = daily rate × days you occupy the unit (counting the first and last day)</div>
<ul>
<li><strong>Days in the month</strong> is the most common. Its daily rate changes from month to month: rent for one day in February is higher than one day in July.</li>
<li><strong>The yearly method</strong> spreads a year's rent evenly across every day, so each day costs the same all year.</li>
<li><strong>The 30-day ("banker's") month</strong> treats every month as 30 days, which is simple to calculate in your head.</li>
</ul>

<h2>Worked example</h2>
<p>Rent is $1,500 a month and you move in on February 15, 2027, so you pay for February 15 to 28: 14 days.</p>
<div class="table-scroll"><table><thead><tr><th>Method</th><th class="num">Daily rate</th><th class="num">Prorated rent</th></tr></thead><tbody>
<tr><td>Days in month (28)</td><td class="num">$53.57</td><td class="num">$750.00</td></tr>
<tr><td>Yearly (× 12 ÷ 365)</td><td class="num">$49.32</td><td class="num">$690.41</td></tr>
<tr><td>30-day month</td><td class="num">$50.00</td><td class="num">$700.00</td></tr>
</tbody></table></div>
<p>The difference is $59.59 on the same move-in date, which is why it is worth checking which method your lease uses. In a 31-day month the order changes: the days-in-month method is the cheapest.</p>

<h2>Moving in vs moving out</h2>
<p>When you <strong>move in</strong>, count from your move-in day to the last day of the month. Many landlords collect the prorated amount with the first full month's rent and the security deposit. When you <strong>move out</strong>, count from the first of the month to your last day, but check your lease first. Many leases require notice of 30 days or more, and some charge the full month regardless of when you leave. Prorating on move-out is a lease term, not an automatic right, in many places.</p>

<h2>Tips for tenants and landlords</h2>
<ul>
<li>Agree on the method in writing before move-in, and put the prorated amount on the receipt.</li>
<li>Count the days carefully: move-in day usually counts as a day of occupancy.</li>
<li>Rent rules differ by state and city. Check local landlord-tenant law or a tenant-rights organization if you disagree with a charge.</li>
</ul>

<h2>Limitations</h2>
<ul>
<li>Fees, utilities and parking may be prorated differently or not at all.</li>
<li>This is arithmetic, not legal advice. Your lease and local law decide what is owed.</li>
</ul>`,
  faqs: [
    { q: 'How do you calculate prorated rent?', a: 'Divide the monthly rent by the number of days in the month to get a daily rate, then multiply by the days you occupy the unit. Some leases use rent × 12 ÷ 365, or a 30-day month, instead.' },
    { q: 'What is prorated rent for half of February?', a: 'At $1,500 a month, 14 days in a 28-day February costs $750 by the days-in-month method, $690.41 by the yearly method and $700 by the 30-day method.' },
    { q: 'Do I count the move-in day?', a: 'Usually yes. Rent is normally charged for each day you have possession, including the first day.' },
    { q: 'Do landlords have to prorate rent when I move out?', a: 'Not always. It depends on your lease and local law. Many leases require a notice period and charge rent through the end of it.' },
  ],
  sources: [
    { name: 'Consumer Financial Protection Bureau: Help for renters', url: 'https://www.consumerfinance.gov/renters/' },
    { name: 'Federal Trade Commission (consumer.gov): Renting an Apartment or House', url: 'https://www.bulkorder.ftc.gov/system/files/publications/pdf-1024_renting-an-apartment-house.pdf' },
  ],
};

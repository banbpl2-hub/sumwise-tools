import { paycheck } from '../../public/assets/js/calc/paycheck.js';

// Every figure on this page is computed at build time from the same engine as the calculators.
export const STUDY_STATES = [
  ['texas', 'Texas', {}], ['florida', 'Florida', {}], ['ohio', 'Ohio', { ohExemptions: 1 }],
  ['pennsylvania', 'Pennsylvania', {}], ['georgia', 'Georgia', { gaStatus: 'single', allowances: 0 }],
  ['michigan', 'Michigan', { miExemptions: 1 }], ['alabama', 'Alabama', { alStatus: 'S', dependents: 0 }],
  ['virginia', 'Virginia', { exemptions: 1, ageBlind: 0 }], ['utah', 'Utah', {}],
  ['illinois', 'Illinois', { ilBasic: 1 }], ['massachusetts', 'Massachusetts', { maExemptions: 1 }],
  ['newjersey', 'New Jersey', { njAllowances: 1 }], ['washington', 'Washington', {}],
];
export const STUDY_SALARIES = [40000, 60000, 80000, 100000, 150000];

export function studyRows() {
  const rows = [];
  for (const [key, name, opts] of STUDY_STATES) for (const salary of STUDY_SALARIES) {
    const p = paycheck({ gross: salary / 26, periods: 26, status: 'single', state: key, stateOpts: opts }).per;
    const y = (v) => Math.round((v || 0) * 26 * 100) / 100; // per-paycheck amounts × 26, so every row adds up
    rows.push({ key, name, salary, federal: y(p.federal), fica: y(p.socialSecurity ?? p.ss) + y(p.medicare), state: y(p.state) + y(p.stateOther), incomeTax: y(p.state), net: y(p.net), perPaycheck: p.net });
  }
  return rows;
}

export function studyCsv() {
  const r2 = (v) => v.toFixed(2);
  return 'state,salary,federal_income_tax,social_security_and_medicare,state_tax_and_employee_contributions,annual_take_home,take_home_per_biweekly_paycheck\n'
    + studyRows().map((r) => [r.name, r.salary, r2(r.federal), r2(r.fica), r2(r.state), r2(r.net), r2(r.perPaycheck)].join(',')).join('\n') + '\n';
}

const $ = (v, d = 0) => '$' + v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const LINK = { texas: 'texas', florida: 'florida', ohio: 'ohio', pennsylvania: 'pennsylvania', georgia: 'georgia', michigan: 'michigan', alabama: 'alabama', virginia: 'virginia', utah: 'utah', illinois: 'illinois', massachusetts: 'massachusetts', newjersey: 'new-jersey', washington: 'washington' };

export function studyPage(config) {
  const rows = studyRows();
  const at = (s) => rows.filter((r) => r.salary === s).sort((a, b) => b.net - a.net);
  const r60 = at(60000);
  const top = r60[0], low = r60.at(-1);
  const gap = top.net - low.net;
  const noTax = r60.filter((r) => r.state === 0).map((r) => r.name).join(' and ');
  const taxed = r60.filter((r) => r.incomeTax > 0);
  const n = STUDY_STATES.length;
  const wa = r60.find((r) => r.key === 'washington');
  const lowTax = [...taxed].sort((a, b) => a.incomeTax - b.incomeTax)[0];
  const r150 = at(150000);
  const lowest150 = r150.at(-1);
  const pa = r60.find((r) => r.key === 'pennsylvania');
  const table60 = `<div class="table-scroll"><table><thead><tr><th>Rank</th><th>State</th><th class="num">State tax + contributions</th><th class="num">Take-home per year</th><th class="num">Per paycheck</th></tr></thead><tbody>
${r60.map((r, i) => `<tr><td>${i + 1}</td><td><a href="/paycheck-calculator/${LINK[r.key]}">${r.name}</a></td><td class="num">${$(r.state)}</td><td class="num">${$(r.net)}</td><td class="num">${$(r.perPaycheck, 2)}</td></tr>`).join('\n')}
</tbody></table></div>`;
  const grid = `<div class="table-scroll"><table><thead><tr><th>State</th>${STUDY_SALARIES.map((s) => `<th class="num">${$(s)}</th>`).join('')}</tr></thead><tbody>
${STUDY_STATES.map(([key, name]) => `<tr><td>${name}</td>${STUDY_SALARIES.map((s) => `<td class="num">${$(rows.find((r) => r.key === key && r.salary === s).net)}</td>`).join('')}</tr>`).join('\n')}
</tbody></table></div>`;
  const body = `
<p class="muted small">By <a href="/${config.author.slug}" rel="author">${config.author.name}</a> · Published December 18, 2026 · Figures for 2027 paychecks</p>
<p class="lede">How much of a $60,000 salary actually reaches your bank account depends on where you work. We ran the same salary through our paycheck calculators for ${n} states, using 2027 federal withholding and each state's current withholding rules. ${noTax}, which have no state income tax, come out on top; ${low.name} comes last, ${$(gap)} a year (${$(gap / 26, 2)} per paycheck) behind.</p>

<h2>Key findings</h2>
<ul>
<li><strong>${noTax} keep the most:</strong> ${$(top.net)} a year on a $60,000 salary, because neither state taxes wages.</li>
<li><strong>${low.name} keeps the least</strong> of the states we cover: ${$(low.net)}, after the 5% state income tax and the employee Paid Family and Medical Leave contribution.</li>
<li><strong>The spread is ${$(gap)} a year</strong>, about ${(gap / 60000 * 100).toFixed(1)}% of the salary, for exactly the same job and pay.</li>
<li><strong>${lowTax.name} has the lowest state income tax withholding</strong> of the states with an income tax, at ${$(lowTax.incomeTax)} a year${lowTax.key === 'ohio' ? ', before any city or school district tax' : ''}.</li>
<li><strong>No income tax is not the same as no deductions:</strong> Washington has no state income tax, but its Paid Family and Medical Leave and WA Cares contributions take ${$(wa.state)} a year, so it ranks below Texas and Florida.</li>
<li><strong>At $150,000 the gap grows:</strong> ${r150[0].name} workers take home ${$(r150[0].net)}, versus ${$(lowest150.net)} in ${lowest150.name}.</li>
</ul>

<h2>Take-home pay on a $60,000 salary, by state (2027)</h2>
<p>Single filer, paid every two weeks, standard W-4, one state exemption or allowance where the state uses them, no retirement or health deductions. “State tax + contributions” includes required employee contributions withheld by the state: Pennsylvania unemployment insurance (0.07%), Massachusetts Paid Family and Medical Leave (0.46%), New Jersey unemployment, disability and family leave insurance (0.905% in total), and Washington Paid Family and Medical Leave (0.848%) and WA Cares (0.58%).</p>
${table60}
<p>Every state pays the same federal income tax (${$(top.federal)}) and Social Security and Medicare (${$(top.fica)}) at this salary, so the whole difference comes from state withholding.</p>

<h2>Annual take-home pay at five salary levels</h2>
${grid}
<p><a href="/data/take-home-pay-by-state-2027.csv" download>Download the full data (CSV)</a>, including federal, FICA and state amounts for every row.</p>

<h2>Local taxes can change the ranking</h2>
<p>This comparison covers federal and state withholding only. In three of these states, many workers also pay a local income tax, which can move a state down the list:</p>
<ul>
<li><strong>Pennsylvania:</strong> almost every municipality levies an earned income tax, usually 1% or more, and Philadelphia charges 3.735% for residents. With a 1% local tax, the Pennsylvania figure above drops by about $600, to roughly ${$(pa.net - 600)}.</li>
<li><strong>Ohio:</strong> most cities tax wages, commonly 1% to 2.5%, and some school districts add their own tax.</li>
<li><strong>Michigan:</strong> Detroit and about two dozen other cities tax wages, from 1% up to 2.4% for Detroit residents.</li>
</ul>
<p>Alabama has occupational taxes in some cities, such as Birmingham at 1%. Each state calculator lets you add your local rate.</p>

<h2>Withholding is not your final tax bill</h2>
<p>These figures are what employers withhold from paychecks, which is what you live on month to month. Your final state tax is settled on your annual return and can differ. Ohio is the clearest example: its 2026 return taxes only income above $26,050, at a flat 2.75%, so most Ohio workers get part of their withholding back. Illinois and Massachusetts had not yet published their 2027 withholding tables when we ran these numbers, so we used their current 2026 amounts.</p>

<h2>Methodology</h2>
<ul>
<li><strong>Federal:</strong> IRS Publication 15-T (2027) percentage method for automated payroll, 2020 or later Form W-4, single, no adjustments.</li>
<li><strong>Social Security and Medicare:</strong> 6.2% up to the 2027 wage base of $192,300, and 1.45%.</li>
<li><strong>States:</strong> each state's official employer withholding formula, as described and sourced on its calculator page, with one exemption or allowance for the employee where the state uses them.</li>
<li><strong>Pay:</strong> salary divided into 26 biweekly paychecks; annual figures are per-paycheck amounts times 26, so they may differ by a few cents from a full-year calculation.</li>
<li><strong>Coverage:</strong> the ${n} states that have a Tally &amp; Tick paycheck calculator. We will add states as we publish their calculators.</li>
</ul>
<p>You can reproduce any figure with the <a href="/paycheck-calculator">paycheck calculator</a>: choose the state, enter the salary, and leave the other fields at their defaults.</p>

<h2>Using this data</h2>
<p>Journalists, bloggers and researchers are welcome to use these figures and charts. Please credit <strong>${config.name}</strong> and link to this page. For questions or a custom cut of the data, email <a href="mailto:${config.contactEmail}">${config.contactEmail}</a>.</p>

<h2>Sources</h2>
<ul class="sources">
<li><a href="https://www.irs.gov/pub/irs-prior/p15t--2027.pdf" rel="noopener" target="_blank">IRS Publication 15-T (2027), Federal Income Tax Withholding Methods</a></li>
<li><a href="https://www.ssa.gov/oact/cola/cbb.html" rel="noopener" target="_blank">Social Security Administration: Contribution and benefit base</a></li>
<li>State withholding formulas: see the sources listed on each <a href="/paycheck-calculator">state paycheck calculator</a>.</li>
</ul>
<div class="note-box small">Estimates for education and planning, not tax advice. See our <a href="/disclaimer">disclaimer</a>.</div>`;
  return {
    slug: 'take-home-pay-by-state-2027',
    title: 'Take-Home Pay by State 2027: $60,000 Salary Compared',
    h1: 'Take-Home Pay by State in 2027: How Far $60,000 Goes',
    description: `Take-home pay by state for 2027: a $60,000 salary nets ${$(top.net)} in ${top.name} but ${$(low.net)} in ${low.name}. Data for ${n} states at five salaries.`,
    schema: [{ '@context': 'https://schema.org', '@type': 'Article', headline: 'Take-Home Pay by State in 2027: How Far $60,000 Goes',
      datePublished: '2026-12-18', dateModified: '2026-12-19', author: { '@type': 'Person', name: config.author.name, url: config.url + '/' + config.author.slug },
      publisher: { '@type': 'Organization', name: config.name, url: config.url + '/' } },
    { '@context': 'https://schema.org', '@type': 'Dataset', name: 'Take-home pay by state, 2027', description: 'Annual take-home pay after 2027 federal withholding, Social Security, Medicare and state withholding, for ' + n + ' US states at five salary levels.',
      url: config.url + '/take-home-pay-by-state-2027', creator: { '@type': 'Organization', name: config.name },
      distribution: [{ '@type': 'DataDownload', encodingFormat: 'text/csv', contentUrl: config.url + '/data/take-home-pay-by-state-2027.csv' }] }],
    body,
  };
}

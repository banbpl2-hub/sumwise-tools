export default {
  slug: 'no-tax-on-overtime-calculator',
  name: 'No Tax on Overtime Calculator',
  category: 'payroll-calculators',
  primaryKeyword: 'no tax on overtime calculator',
  secondaryKeywords: ['overtime tax refund calculator', 'how to calculate overtime for taxes', 'overtime deduction calculator', 'qualified overtime compensation calculator'],
  country: 'US',
  reviewCycle: 'regulated',
  published: '2026-12-18',
  updated: '2026-12-18',
  blurb: 'Estimate the federal overtime deduction (up to $12,500, or $25,000 joint) and the tax it could save.',
  title: 'No Tax on Overtime Calculator: Estimate Your Deduction',
  description: 'Free no tax on overtime calculator. Estimate your qualified overtime, the federal deduction after the cap and income phase-out, and the tax it could save.',
  h1: 'No Tax on Overtime Calculator',
  lede: 'The “no tax on overtime” rule is a federal income tax deduction, claimed when you file your return, for the extra half of time-and-a-half overtime pay. Enter the amount from your Form W-2 or estimate it from your hours, add your filing status and income, and see the deduction and the federal tax it could save.',
  script: '/assets/js/ui/no-tax-on-overtime.js',
  related: ['time-card-calculator', 'paycheck-calculator', 'tax-equivalent-yield-calculator'],
  calculator: `
<form class="panel" id="ot-form" novalidate aria-labelledby="ot-in">
  <h2 id="ot-in">Your overtime</h2>
  <fieldset class="field" style="border:0;padding:0;margin:0 0 14px"><legend class="legend">Qualified overtime amount</legend>
    <div class="seg"><label><input type="radio" name="ot-src" value="hours" checked><span>Estimate from hours</span></label><label><input type="radio" name="ot-src" value="w2"><span>From my W-2</span></label></div></fieldset>
  <div class="row3" data-ot="hours">
    <div class="field"><label for="ot-rate">Regular hourly rate</label><div class="affix"><span class="pre">$</span><input id="ot-rate" type="number" inputmode="decimal" min="0" step="0.01" value="25"></div></div>
    <div class="field"><label for="ot-hrs">Overtime hours per week</label><input id="ot-hrs" type="number" inputmode="decimal" min="0" max="80" step="0.5" value="6"><span class="hint">Hours over 40 in the week</span></div>
    <div class="field"><label for="ot-wks">Weeks with overtime</label><input id="ot-wks" type="number" inputmode="numeric" min="0" max="53" step="1" value="50"></div>
  </div>
  <div class="field" data-ot="w2" hidden style="max-width:340px"><label for="ot-qoc">Qualified overtime (W-2 box 12, code TT)</label><div class="affix"><span class="pre">$</span><input id="ot-qoc" type="number" inputmode="decimal" min="0" step="1" value="3750"></div>
    <span class="hint">From 2026, use the amount your employer reports here</span></div>
  <div class="row3">
    <div class="field"><label for="ot-status">Filing status</label><select id="ot-status">
      <option value="single">Single</option><option value="hoh">Head of household</option><option value="mfj">Married filing jointly</option><option value="mfs">Married filing separately</option></select></div>
    <div class="field"><label for="ot-magi">Modified AGI</label><div class="affix"><span class="pre">$</span><input id="ot-magi" type="number" inputmode="decimal" min="0" step="100" value="70000"></div><span class="hint">Roughly your adjusted gross income</span></div>
    <div class="field"><label for="ot-mr">Federal tax bracket</label><select id="ot-mr">
      <option value="0.10">10%</option><option value="0.12">12%</option><option value="0.22" selected>22%</option><option value="0.24">24%</option><option value="0.32">32%</option><option value="0.35">35%</option><option value="0.37">37%</option></select></div>
  </div>
  <p class="error" id="ot-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="ot-res">
  <h2 id="ot-res">Your estimate</h2>
  <p class="big-label">Overtime deduction</p>
  <p class="big" id="ot-out">—</p>
  <p class="muted small" id="ot-sub"></p>
  <dl class="kv" id="ot-kv"></dl>
</section>`,
  content: `
<h2>What “no tax on overtime” really means</h2>
<p>The One, Big, Beautiful Bill Act added a federal deduction for <strong>qualified overtime compensation</strong> for tax years 2025 through 2028. Despite the name, overtime is not tax-free. Three separate things happen to overtime pay, and mixing them up is the most common mistake:</p>
<div class="table-scroll"><table><thead><tr><th>Stage</th><th>What happens to overtime</th></tr></thead><tbody>
<tr><td><strong>1. Gross pay</strong></td><td>You earn overtime at time-and-a-half (or more), as usual.</td></tr>
<tr><td><strong>2. Each paycheck</strong></td><td>Federal income tax, Social Security and Medicare are still withheld from all of it. Employers may withhold less only if you give them a new Form W-4 that reflects the deduction.</td></tr>
<tr><td><strong>3. Your tax return</strong></td><td>You deduct the qualified part on Schedule 1-A, which lowers your taxable income and usually your tax bill or raises your refund.</td></tr>
</tbody></table></div>
<p>The deduction applies to federal income tax only. Social Security and Medicare taxes still apply in full, and most states still tax overtime.</p>

<h2>How to calculate overtime for taxes</h2>
<p>Only the <strong>premium</strong> part of overtime counts, not the whole overtime paycheck, and only overtime the federal Fair Labor Standards Act (FLSA) requires: hours over 40 in a workweek for non-exempt employees. For time-and-a-half, that is the extra half of your regular rate.</p>
<div class="formula">Qualified overtime  = overtime hours over 40 × ½ × regular rate
Deduction limit     = $12,500 ($25,000 married filing jointly)
                      − $100 for each $1,000 of modified AGI over $150,000 ($300,000 joint)
Deduction           = the smaller of qualified overtime and the limit
Tax saved (approx.) = deduction × your federal tax bracket</div>
<p>Overtime that is not required by the FLSA does not count, even if you are paid it. That includes the extra half of double time, daily overtime required only by a state, and overtime paid under a union contract or company policy beyond the federal minimum. Employees exempt from FLSA overtime, such as most salaried managers, do not qualify.</p>

<h2>Worked examples</h2>
<ul>
<li><strong>Hourly worker, single:</strong> $25 an hour, 6 overtime hours a week for 50 weeks. Overtime pay is 300 hours × $37.50 = $11,250, but only the premium counts: 300 × $12.50 = <strong>$3,750</strong>. With modified AGI of $70,000 there is no phase-out, so the deduction is $3,750. In the 22% bracket that saves about <strong>$825</strong> of federal income tax.</li>
<li><strong>Married couple, high overtime:</strong> qualified overtime of $30,000 and modified AGI of $320,000. The joint cap is $25,000, reduced by $100 × 20 = $2,000 because their income is $20,000 over the threshold. Deduction: <strong>$23,000</strong>; at 24%, about $5,520 saved.</li>
<li><strong>Single, phase-out:</strong> qualified overtime of $14,000 and modified AGI of $180,000. The $12,500 cap falls by $3,000 to <strong>$9,500</strong>. The deduction disappears entirely at $275,000 of modified AGI for single filers and $550,000 for joint filers.</li>
</ul>

<h2>Where the number comes from, starting in 2026</h2>
<p>For the 2025 tax year, many workers had to estimate their qualified overtime. From the 2026 tax year, employers must report it on Form W-2 in <strong>box 12 with code TT</strong>, and the IRS says employees may deduct only the amount reported there. If your W-2 understates it, ask your employer for a corrected Form W-2c; you cannot use your own records or a substitute form instead. Use the <em>From my W-2</em> option above once you have your form; until then, the hours estimate shows roughly what to expect.</p>

<h2>Getting the benefit in your paycheck instead</h2>
<p>Because withholding does not change automatically, most people see the benefit as a smaller tax bill or a larger refund. If you would rather have more in each paycheck, the IRS says you can estimate the deduction on Form W-4, step 4(b), or use its Tax Withholding Estimator, and give the new form to your employer. Our <a href="/paycheck-calculator">paycheck calculator</a> shows how a step 4(b) amount changes your take-home pay, and the <a href="/time-card-calculator">time card calculator</a> separates regular and overtime hours for a week.</p>

<h2>Who can claim it</h2>
<ul>
<li>Non-exempt employees paid FLSA-required overtime. You can claim it whether you itemize or take the standard deduction.</li>
<li>Married people must file a joint return; married filing separately does not qualify.</li>
<li>You need a Social Security number valid for employment on the return (both spouses, if both have overtime).</li>
<li>The deduction is claimed on Schedule 1-A and entered on Form 1040 line 13b, after adjusted gross income, so it lowers taxable income rather than AGI.</li>
<li><strong>Michigan:</strong> the state passed its own deduction from Michigan income tax for the overtime premium (the extra pay for hours over 40 in a workweek) for tax years 2026 through 2028. Most other states have not.</li>
</ul>

<h2>Limitations</h2>
<ul>
<li>This is an estimate. Your actual deduction comes from Schedule 1-A, using your W-2 and the exact modified AGI rules in the instructions.</li>
<li>The tax saving uses a single bracket rate. A large deduction can span two brackets, and credits or other deductions change the result.</li>
<li>The phase-out is applied in whole $1,000 steps above the threshold. The Schedule 1-A instructions set the exact method.</li>
</ul>`,
  faqs: [
    { q: 'Is overtime tax-free now?', a: 'No. For tax years 2025–2028 you can deduct the qualified premium part of overtime on your federal return, up to $12,500 ($25,000 joint). Social Security, Medicare and most state taxes still apply.' },
    { q: 'How much of my overtime is deductible?', a: 'Only the FLSA-required premium: for time-and-a-half, the extra half of your regular rate for hours over 40 in a week. At $20 an hour, that is $10 for each overtime hour.' },
    { q: 'Will my paycheck go up?', a: 'Not automatically. Withholding continues on all overtime unless you give your employer a new Form W-4 that reflects the expected deduction in step 4(b).' },
    { q: 'What is the income limit for the overtime deduction?', a: 'The $12,500 cap ($25,000 joint) falls by $100 for each $1,000 of modified AGI over $150,000 ($300,000 joint), reaching zero at $275,000 ($550,000 joint).' },
    { q: 'Where do I find my qualified overtime?', a: 'From the 2026 tax year, on your Form W-2 in box 12 with code TT. Employees may deduct only the amount reported there.' },
  ],
  sources: [
    { name: 'IRS Fact Sheet FS-2026-13: Questions and answers about the deduction for qualified overtime compensation', url: 'https://www.irs.gov/pub/taxpros/fs-2026-13.pdf' },
    { name: 'IRS: What to know about the No Tax on Overtime deduction', url: 'https://www.irs.gov/node/157211' },
    { name: 'IRS: Schedule 1-A, Additional Deductions, what to know about the new form', url: 'https://www.irs.gov/node/157821' },
    { name: '26 U.S. Code § 225, Qualified overtime compensation (Cornell LII)', url: 'https://www.law.cornell.edu/uscode/text/26/225' },
    { name: 'Honigman: Michigan temporary tax relief for tipped and hourly workers (H.B. 4961)', url: 'https://www.honigman.com/alert-3122' },
  ],
};

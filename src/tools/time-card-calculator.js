export default {
  slug: 'time-card-calculator',
  name: 'Time Card Calculator',
  category: 'payroll-calculators',
  primaryKeyword: 'time card calculator',
  secondaryKeywords: ['timesheet calculator', 'time card calculator with lunch', 'weekly time card calculator', 'time card calculator overtime', 'hours calculator', 'calculate your work hours online', 'free biweekly time card calculator', 'timesheet biweekly calculator'],
  country: 'US',
  blurb: 'Total a week of shifts with breaks and overnight work, and get overtime, decimal hours and gross pay.',
  reviewCycle: 'regulated',
  published: '2026-12-12',
  updated: '2026-12-19',
  layout: 'wide',
  title: 'Time Card Calculator with Overtime, Breaks and Pay',
  description: 'Free weekly time card calculator with breaks, overnight shifts and overtime. Get regular hours, decimal hours and gross pay. Print or export to CSV.',
  h1: 'Time Card Calculator',
  lede: 'Add up a week of shifts, including split shifts, unpaid breaks and overnight work, and see regular hours, overtime and estimated gross pay. It uses the federal 40-hour overtime rule by default, and you can add daily overtime rules.',
  script: '/assets/js/ui/timecard.js',
  related: ['paycheck-calculator', 'annuity-calculator', 'property-tax-calculator'],
  calculator: `
<div class="panel" id="tc-app">
  <div class="row3">
    <div class="field"><label for="tc-name">Employee name</label><input id="tc-name" type="text" autocomplete="off" placeholder="Optional"></div>
    <div class="field"><label for="tc-week">Week starting</label><input id="tc-week" type="date"></div>
    <div class="field"><label for="tc-rate">Hourly wage</label><div class="affix"><span class="pre">$</span><input id="tc-rate" type="number" inputmode="decimal" min="0" step="0.25" placeholder="0.00"></div></div>
  </div>
  <div class="row3">
    <div class="field"><label for="tc-wot">Weekly overtime after</label><div class="affix post"><input id="tc-wot" type="number" min="0" max="168" step="0.5" value="40"><span class="suf">h</span></div><span class="hint">FLSA default: 40 hours</span></div>
    <div class="field"><label for="tc-dot">Daily overtime after</label><div class="affix post"><input id="tc-dot" type="number" min="0" max="24" step="0.5" placeholder="Off"><span class="suf">h</span></div><span class="hint">e.g. 8 in California. Blank = off</span></div>
    <div class="field"><label for="tc-ddt">Daily double time after</label><div class="affix post"><input id="tc-ddt" type="number" min="0" max="24" step="0.5" placeholder="Off"><span class="suf">h</span></div><span class="hint">e.g. 12 in California. Blank = off</span></div>
  </div>
  <div class="row3">
    <div class="field"><label for="tc-otm">Overtime rate multiplier</label><input id="tc-otm" type="number" min="1" max="3" step="0.1" value="1.5"></div>
    <div class="field"><label for="tc-dtm">Double-time multiplier</label><input id="tc-dtm" type="number" min="1" max="4" step="0.1" value="2"></div>
    <fieldset class="field" style="border:0;padding:0;margin:0"><legend class="legend">Time format in export</legend>
      <div class="seg"><label><input type="radio" name="tc-fmt" value="12" checked><span>12-hour</span></label><label><input type="radio" name="tc-fmt" value="24"><span>24-hour</span></label></div></fieldset>
  </div>
  <div class="table-scroll">
  <table class="tc-table" aria-describedby="tc-help">
    <thead><tr><th scope="col">Day</th><th scope="col">Clock in</th><th scope="col">Clock out</th><th scope="col">Unpaid break (min)</th><th scope="col" class="num">Hours</th><th scope="col"><span class="sr">Actions</span></th></tr></thead>
    <tbody id="tc-body"></tbody>
  </table></div>
  <p id="tc-help" class="hint small muted">If clock-out is earlier than clock-in, the shift is treated as overnight (ending the next day). Use <strong>+</strong> to add a second shift on the same day.</p>
  <div class="btn-row no-print">
    <button type="button" class="btn ghost small" id="tc-fill">Fill Mon–Fri 9:00–5:00</button>
    <button type="button" class="btn ghost small" id="tc-clear">Clear all</button>
    <button type="button" class="btn small" id="tc-print">Print time card</button>
    <button type="button" class="btn ghost small" id="tc-csv">Export CSV</button>
  </div>
</div>
<section class="panel" aria-live="polite" aria-labelledby="tc-out" style="margin-top:18px">
  <h2 id="tc-out">Weekly totals <span class="muted small" id="tc-who"></span></h2>
  <div class="row3">
    <div><p class="big-label">Total payable hours</p><p class="big" id="tc-total">0:00</p><p class="muted small" id="tc-total-dec">0.00 decimal hours</p></div>
    <div><p class="big-label">Estimated gross pay</p><p class="big" id="tc-pay">—</p><p class="muted small">Before taxes and deductions</p></div>
  </div>
  <dl class="kv">
    <dt>Regular hours</dt><dd id="tc-reg">0:00 (0.00)</dd>
    <dt>Overtime hours</dt><dd id="tc-ot">0:00 (0.00)</dd>
    <dt>Double-time hours</dt><dd id="tc-dt">0:00 (0.00)</dd>
    <dt>Regular pay</dt><dd id="tc-regpay">—</dd>
    <dt>Overtime pay</dt><dd id="tc-otpay">—</dd>
    <dt>Double-time pay</dt><dd id="tc-dtpay">—</dd>
  </dl>
</section>`,
  content: `
<h2>How to calculate your work hours online</h2>
<p>This calculator runs in your browser, so you can total your work hours online without signing up or installing anything, and nothing you enter is sent to us.</p>
<ol>
<li>Optionally enter the employee’s name, the first day of the work week and the hourly wage.</li>
<li>For each day worked, enter the clock-in and clock-out times and any <strong>unpaid</strong> break in minutes. Leave days off blank.</li>
<li>For a split shift, for example 7:00–11:00 and then 16:00–20:00, press <strong>+</strong> to add a second row for the same day.</li>
<li>Check the overtime settings. The default follows the federal rule: overtime after 40 hours in the work week at 1.5× pay. Add a daily threshold only if your state or contract requires one.</li>
<li>Read the totals, then print the time card or export a CSV for your payroll software or spreadsheet.</li>
</ol>
<p>Your entries stay in your browser. Nothing is uploaded or saved to a server.</p>

<h2>How hours are calculated</h2>
<p>For each shift the calculator takes clock-out minus clock-in, then subtracts the unpaid break. If the clock-out time is earlier than the clock-in time, the shift crossed midnight, so 24 hours are added before subtracting. A shift from 10:00 PM to 6:30 AM with a 30-minute break therefore counts as 8 hours. All math is done in whole minutes to avoid rounding errors, and decimal hours are rounded to two places only for display.</p>
<div class="formula">Shift minutes   = (clock out − clock in [+ 24 h if overnight]) − unpaid break
Decimal hours   = minutes ÷ 60           e.g. 7 h 45 min = 7.75 h
Weekly overtime = max(0, regular hours − 40)
Gross pay       = regular × wage + overtime × wage × 1.5 + double time × wage × 2</div>

<h2>Overtime rules this calculator follows</h2>
<p>Under the federal Fair Labor Standards Act (FLSA), covered non-exempt employees must be paid at least one and one-half times their regular rate for hours worked over 40 in a workweek. The workweek is a fixed, recurring 168-hour period. It does not have to run Monday to Sunday. The FLSA does not require extra pay for weekends, holidays or night work unless those hours push the week over 40.</p>
<p>Some states add <strong>daily</strong> overtime. California is the best-known example. If you enter a daily threshold, hours above it each day count as overtime first. The weekly 40-hour test is then applied to the remaining regular hours, so no hour is counted twice. The optional double-time threshold works the same way. Rules such as California’s seventh-consecutive-day provisions, alternative workweek schedules and union contract terms are not modelled. Check your state labor department if they apply to you.</p>

<h2>Biweekly time cards: one workweek at a time</h2>
<p>If you are paid every two weeks, fill in this free time card once for each week and add the two results. Don't add 80 hours together and look for overtime above 80: under federal rules each workweek stands on its own, and hours can't be averaged across two weeks. An employee who works 45 hours in week one and 35 in week two has 80 hours in total but is owed <strong>5 hours of overtime</strong>, all from week one. At $18.00 an hour that is 75 × $18 + 5 × $27 = $1,485.00 for the two weeks, not the $1,440.00 that 80 straight-time hours would pay.</p>

<h2>Example week</h2>
<table><thead><tr><th>Day</th><th>In</th><th>Out</th><th>Break</th><th class="num">Hours</th></tr></thead><tbody>
<tr><td>Mon</td><td>8:00 AM</td><td>4:30 PM</td><td>30 min</td><td class="num">8.00</td></tr>
<tr><td>Tue</td><td>8:00 AM</td><td>5:00 PM</td><td>30 min</td><td class="num">8.50</td></tr>
<tr><td>Wed</td><td>8:00 AM</td><td>4:30 PM</td><td>30 min</td><td class="num">8.00</td></tr>
<tr><td>Thu</td><td>8:00 AM</td><td>6:00 PM</td><td>30 min</td><td class="num">9.50</td></tr>
<tr><td>Fri</td><td>10:00 PM</td><td>7:00 AM</td><td>60 min</td><td class="num">8.00</td></tr></tbody></table>
<p>The week totals 42 hours: 40 regular and 2 overtime. At $18.00 an hour, gross pay is 40 × $18 + 2 × $27 = <strong>$774.00</strong>. Friday is an overnight shift, and the calculator handles it automatically.</p>

<h2>Converting minutes to decimal hours</h2>
<p>Payroll systems usually want decimal hours. Divide the minutes by 60: 15 min = 0.25, 30 min = 0.50, 45 min = 0.75, 20 min ≈ 0.33 and 10 min ≈ 0.17. This calculator shows both formats, so you can copy whichever your payroll provider asks for.</p>

<h2>Tips for small businesses</h2>
<ul>
<li><strong>Keep records.</strong> The FLSA requires employers to keep accurate records of hours worked for non-exempt employees. A printed or exported weekly card is an easy backup.</li>
<li><strong>Short breaks are usually paid.</strong> Under federal rules, rest breaks of about 5–20 minutes generally count as hours worked. Only bona fide meal periods, typically 30 minutes or more with the employee fully relieved of duty, are normally unpaid. Enter only unpaid time in the break column.</li>
<li><strong>Check your state.</strong> Many states have their own minimum wage, break and overtime rules that can be stricter than federal law.</li>
</ul>

<h2>From gross pay to take-home pay</h2>
<p>Once you know your hours and gross pay, the next question is usually what lands in the bank. Our <a href="/paycheck-calculator">paycheck calculator</a> takes the gross figure and subtracts 2027 federal income tax, Social Security, Medicare and state tax, with dedicated state pages such as <a href="/paycheck-calculator/georgia">Georgia</a> and <a href="/paycheck-calculator/virginia">Virginia</a>.</p>

<h2>Limitations</h2>
<p>This calculator estimates <em>gross</em> pay only. It does not withhold federal or state income tax, Social Security, Medicare or benefits. It assumes one hourly rate. If an employee earns different rates or non-discretionary bonuses, the FLSA “regular rate” used for overtime may be higher than the base wage. It is a record-keeping and estimating aid, not legal or payroll advice.</p>`,
  faqs: [
    { q: 'How do I calculate hours worked on a time card?', a: 'Subtract the clock-in time from the clock-out time, subtract any unpaid break, and add up the days. For example, 8:15 AM to 4:45 PM with a 30-minute lunch is 8 hours.' },
    { q: 'How does the calculator handle overnight shifts?', a: 'If the clock-out time is earlier than the clock-in time, it assumes the shift ended the next day and adds 24 hours. 11:00 PM to 7:00 AM is therefore 8 hours.' },
    { q: 'When does overtime start?', a: 'Under the federal FLSA, after 40 hours in a workweek, at no less than 1.5 times the regular rate. Some states, such as California, also require daily overtime, which you can turn on in the settings.' },
    { q: 'How do I convert minutes to decimal hours?', a: 'Divide by 60. 45 minutes is 0.75 hours, so 7 hours 45 minutes is 7.75 decimal hours.' },
    { q: 'Should breaks be deducted?', a: 'Deduct only unpaid meal periods. Under federal rules, short rest breaks of about 5 to 20 minutes are generally counted as paid working time.' },
    { q: 'Is my data saved?', a: 'No. Everything is calculated in your browser and nothing is sent to our servers. Use Print or Export CSV to keep a copy.' },
  ],
  sources: [
    { name: 'U.S. Department of Labor, Fact Sheet #23: Overtime Pay Requirements of the FLSA', url: 'https://www.dol.gov/agencies/whd/fact-sheets/23-flsa-overtime-pay' },
    { name: 'U.S. Department of Labor, Overtime Pay', url: 'https://www.dol.gov/agencies/whd/overtime' },
    { name: 'U.S. Department of Labor, Fact Sheet #22: Hours Worked Under the FLSA', url: 'https://www.dol.gov/agencies/whd/fact-sheets/22-flsa-hours-worked' },
  ],
};

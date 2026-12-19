// Shared paycheck calculator markup. `state` = 'virginia' | 'utah' | null (national page with selector).
const money = (id, label, value = '', hint = '') => `<div class="field"><label for="${id}">${label}</label>
  <div class="affix"><span class="pre">$</span><input id="${id}" type="number" inputmode="decimal" min="0" step="0.01" value="${value}" placeholder="0"></div>${hint ? `<span class="hint">${hint}</span>` : ''}</div>`;

export function paycheckForm(state = null) {
  const stateField = state
    ? `<input type="hidden" id="pc-state" value="${state}">`
    : `<div class="field"><label for="pc-state">State</label><select id="pc-state">
        <option value="">Federal only (no state income tax)</option>
        <option value="alabama">Alabama</option><option value="florida">Florida (no state income tax)</option><option value="georgia">Georgia</option><option value="illinois">Illinois</option><option value="massachusetts">Massachusetts</option><option value="michigan">Michigan</option><option value="newjersey">New Jersey</option><option value="ohio">Ohio</option><option value="pennsylvania">Pennsylvania</option><option value="texas">Texas (no state income tax)</option><option value="utah">Utah</option><option value="virginia">Virginia</option><option value="washington">Washington (no state income tax)</option></select>
        <span class="hint">Choose "Federal only" for states without a wage income tax, such as Nevada or South Dakota.</span></div>`;
  const vaFields = `<div class="row2" data-state-only="virginia"${state === 'virginia' ? '' : ' hidden'}>
      <div class="field"><label for="pc-va-ex">Virginia exemptions (Form VA-4)</label><input id="pc-va-ex" type="number" min="0" max="20" step="1" value="1"><span class="hint">You, spouse, dependents</span></div>
      <div class="field"><label for="pc-va-ab">Age 65+ / blind exemptions</label><input id="pc-va-ab" type="number" min="0" max="4" step="1" value="0"></div></div>`;
  const show = (k) => (state === k ? '' : ' hidden');
  const gaFields = `<div class="row2" data-state-only="georgia"${show('georgia')}>
      <div class="field"><label for="pc-ga-status">Georgia filing status (Form G-4)</label><select id="pc-ga-status">
        <option value="single">Single or head of household</option><option value="mfs">Married, both spouses working, or filing separately</option><option value="mfj1">Married filing jointly, one spouse working</option></select></div>
      <div class="field"><label for="pc-ga-allow">Dependents + additional allowances (G-4)</label><input id="pc-ga-allow" type="number" min="0" max="30" step="1" value="0"><span class="hint">$5,000 each</span></div></div>`;
  const alFields = `<div data-state-only="alabama"${show('alabama')}>
    <div class="row2">
      <div class="field"><label for="pc-al-status">Alabama exemption (Form A-4)</label><select id="pc-al-status">
        <option value="S">S: single</option><option value="M">M: married</option><option value="MS">MS: married filing separately</option><option value="H">H: head of family</option><option value="0">0: no personal exemption</option></select></div>
      <div class="field"><label for="pc-al-deps">Dependents (A-4)</label><input id="pc-al-deps" type="number" min="0" max="20" step="1" value="0"></div></div>
    <div class="field"><label for="pc-local">City occupational tax</label><div class="affix post"><input id="pc-local" type="number" inputmode="decimal" min="0" max="5" step="0.05" value="0"><span class="suf">%</span></div>
      <span class="hint">About two dozen Alabama cities tax wages, e.g. Birmingham 1%. Check your city's current rate.</span></div></div>`;
  const miFields = `<div class="row2" data-state-only="michigan"${show('michigan')}>
      <div class="field"><label for="pc-mi-ex">Michigan exemptions (Form MI-W4)</label><input id="pc-mi-ex" type="number" min="0" max="20" step="1" value="1"><span class="hint">You, spouse, dependents: $5,900 each</span></div>
      <div class="field"><label for="pc-mi-city">City income tax</label><div class="affix post"><input id="pc-mi-city" type="number" inputmode="decimal" min="0" max="5" step="0.05" value="0"><span class="suf">%</span></div>
        <span class="hint">Detroit 2.4% (residents), most other taxing cities 1%</span></div></div>`;
  const pct = (id, label, value, hint, max = 5) => `<div class="field"><label for="${id}">${label}</label><div class="affix post"><input id="${id}" type="number" inputmode="decimal" min="0" max="${max}" step="0.005" value="${value}"><span class="suf">%</span></div>${hint ? `<span class="hint">${hint}</span>` : ''}</div>`;
  const num = (id, label, value, hint, max = 20) => `<div class="field"><label for="${id}">${label}</label><input id="${id}" type="number" min="0" max="${max}" step="1" value="${value}">${hint ? `<span class="hint">${hint}</span>` : ''}</div>`;
  const paFields = `<div class="row2" data-state-only="pennsylvania"${show('pennsylvania')}>
      ${pct('pc-pa-eit', 'Local earned income tax (EIT)', '1', 'Most places 1%–2%; Philadelphia 3.735% residents, 3.425% nonresidents')}
      ${money('pc-pa-lst', 'Local Services Tax (yearly)', '0', 'Up to $52 a year, where your workplace charges it')}</div>`;
  const ilFields = `<div class="row2" data-state-only="illinois"${show('illinois')}>
      ${num('pc-il-l1', 'Basic allowances (IL-W-4 Line 1)', '1', 'You, spouse, dependents: $2,925 each')}
      ${num('pc-il-l2', 'Additional allowances (IL-W-4 Line 2)', '0', 'Age 65+ or blind: $1,000 each', 4)}</div>`;
  const ohFields = `<div data-state-only="ohio"${show('ohio')}>
      <div class="row3">
      ${num('pc-oh-ex', 'Ohio exemptions (Form IT 4)', '1', '$650 each')}
      ${pct('pc-oh-city', 'City (municipal) income tax', '0', 'Most Ohio cities charge 1%–2.5%')}
      ${pct('pc-oh-sd', 'School district income tax', '0', 'Only if your district has one')}</div></div>`;
  const maFields = `<div class="row3" data-state-only="massachusetts"${show('massachusetts')}>
      ${num('pc-ma-ex', 'Exemptions (Form M-4)', '1', 'A spouse you claim counts as 4')}
      ${num('pc-ma-blind', 'Blind (you and/or spouse)', '0', '', 2)}
      <div class="field"><label><input type="checkbox" id="pc-ma-hoh"> Head of household (M-4)</label></div></div>`;
  const njFields = `<div class="row2" data-state-only="newjersey"${show('newjersey')}>
      ${num('pc-nj-allow', 'NJ-W4 allowances', '1', '$1,000 a year each: you, spouse, dependents')}
      <div class="field"><label for="pc-nj-table">Rate table (NJ-W4 Line 3)</label><select id="pc-nj-table">
        <option value="">From filing status (A or B)</option><option value="A">A</option><option value="B">B</option><option value="C">C</option><option value="D">D</option><option value="E">E</option></select><span class="hint">Only if you chose a letter from the NJ-W4 wage chart</span></div></div>`;
  const waFields = `<div data-state-only="washington"${show('washington')}>
      <div class="field"><label><input type="checkbox" id="pc-wa-exempt"> I have an approved WA Cares exemption</label></div></div>`;
  return `
<form class="panel" id="pc-form" novalidate aria-labelledby="pc-in">
  <h2 id="pc-in">Your pay</h2>
  ${stateField}
  <fieldset class="field" style="border:0;padding:0;margin:0 0 14px"><legend class="legend">I'm paid</legend>
    <div class="seg"><label><input type="radio" name="pc-mode" value="salary" checked><span>A salary</span></label><label><input type="radio" name="pc-mode" value="hourly"><span>By the hour</span></label></div></fieldset>
  <div data-mode="salary">${money('pc-salary', 'Annual salary', '60000')}</div>
  <div data-mode="hourly" hidden>
    <div class="row3">
      <div class="field"><label for="pc-rate">Hourly rate</label><div class="affix"><span class="pre">$</span><input id="pc-rate" type="number" inputmode="decimal" min="0" step="0.01" value="22"></div></div>
      <div class="field"><label for="pc-hours">Regular hours per paycheck</label><input id="pc-hours" type="number" min="0" max="400" step="0.25" value="80"></div>
      <div class="field"><label for="pc-ot">Overtime hours per paycheck</label><input id="pc-ot" type="number" min="0" max="200" step="0.25" value="0"><span class="hint">Paid at 1.5×</span></div>
    </div>
  </div>
  <div class="row2">
    <div class="field"><label for="pc-freq">Pay frequency</label><select id="pc-freq">
      <option value="26">Every two weeks (26)</option><option value="52">Weekly (52)</option><option value="24">Twice a month (24)</option><option value="12">Monthly (12)</option></select></div>
    <div class="field"><label for="pc-status">Federal filing status (Form W-4)</label><select id="pc-status">
      <option value="single">Single or married filing separately</option><option value="mfj">Married filing jointly</option><option value="hoh">Head of household</option></select></div>
  </div>
  ${vaFields}
  ${gaFields}
  ${alFields}${miFields}${paFields}${ilFields}${ohFields}${maFields}${njFields}${waFields}
  <details class="data-table" style="margin:4px 0 12px"><summary>Deductions and W-4 details (optional)</summary>
    <div style="padding-top:10px">
      <div class="row2">${money('pc-401k', '401(k) / 403(b) per paycheck', '', 'Traditional (pre-tax) only')}${money('pc-health', 'Health, dental, FSA, HSA per paycheck', '', 'Pre-tax (section 125) benefits')}</div>
      <div class="row2">${money('pc-post', 'After-tax deductions per paycheck', '', 'Roth 401(k), union dues, etc.')}${money('pc-extra', 'Extra federal withholding per paycheck', '', 'W-4 Step 4(c)')}</div>
      <div class="row2">${money('pc-credits', 'Dependent credits (yearly)', '', 'W-4 Step 3 amount')}${money('pc-deduct', 'Extra deductions (yearly)', '', 'W-4 Step 4(b)')}</div>
      <div class="row2">${money('pc-other', 'Other income (yearly)', '', 'W-4 Step 4(a)')}
        <div class="field"><label><input type="checkbox" id="pc-step2"> W-4 Step 2 box checked</label><span class="hint">Two jobs, or both spouses work</span></div></div>
    </div></details>
  <p class="error" id="pc-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="pc-out">
  <h2 id="pc-out">Your take-home pay</h2>
  <p class="big-label" id="pc-big-l">Take-home pay per paycheck</p>
  <p class="big" id="pc-net">—</p>
  <p class="muted small" id="pc-sub"></p>
  <div class="breakdown-bar" id="pc-bar" role="img" aria-label="Breakdown of gross pay"></div>
  <div class="legend-row" id="pc-legend" style="margin-bottom:8px"></div>
  <dl class="kv" id="pc-kv"></dl>
  <p class="small muted" id="pc-note" style="margin-top:10px"></p>
</section>`;
}

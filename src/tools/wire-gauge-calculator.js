export default {
  slug: 'wire-gauge-calculator',
  name: 'Wire Gauge Calculator',
  category: 'construction-calculators',
  primaryKeyword: 'wire gauge calculator',
  secondaryKeywords: ['size electrical wire calculator', 'wire size calculator', 'voltage drop calculator', 'awg wire size calculator', 'what size wire do i need'],
  country: 'US',
  reviewCycle: 'stable',
  published: '2026-12-18',
  updated: '2026-12-18',
  blurb: 'Smallest AWG or kcmil wire that keeps voltage drop under your limit, for copper or aluminum, with every size compared.',
  title: 'Wire Gauge Calculator: Wire Size by Amps and Distance',
  description: 'Free wire gauge calculator. Find the smallest copper or aluminum AWG size that keeps voltage drop under 3% for your amps, distance and voltage, with every size compared.',
  h1: 'Wire Gauge Calculator',
  lede: 'Enter the load current, the one-way distance and the circuit voltage. The calculator finds the smallest copper or aluminum wire size, from 14 AWG to 750 kcmil, that keeps voltage drop within your limit, and lists the drop for every size. It sizes for voltage drop only: your wire must also meet the ampacity rules in the electrical code.',
  script: '/assets/js/ui/wire-gauge.js',
  related: ['parallel-resistor-calculator', 'linear-feet-calculator', 'concrete-slab-cost-calculator'],
  calculator: `
<form class="panel" id="wg-form" novalidate aria-labelledby="wg-in">
  <h2 id="wg-in">Circuit</h2>
  <div class="row3">
    <div class="field"><label for="wg-a">Load current</label><div class="affix post"><input id="wg-a" type="number" inputmode="decimal" min="0" step="0.5" value="20"><span class="suf">A</span></div></div>
    <div class="field"><label for="wg-l">One-way distance</label><div class="affix post"><input id="wg-l" type="number" inputmode="decimal" min="0" step="1" value="100"><span class="suf">ft</span></div></div>
    <div class="field"><label for="wg-v">Voltage</label><div class="affix post"><input id="wg-v" type="number" inputmode="decimal" min="1" step="1" value="120" list="wg-vl"><span class="suf">V</span></div>
      <datalist id="wg-vl"><option value="12"><option value="24"><option value="48"><option value="120"><option value="208"><option value="240"><option value="277"><option value="480"></datalist></div>
  </div>
  <div class="row3">
    <div class="field"><label for="wg-ph">System</label><select id="wg-ph"><option value="single">Single-phase AC or DC</option><option value="three">Three-phase AC</option></select></div>
    <div class="field"><label for="wg-m">Conductor</label><select id="wg-m"><option value="copper">Copper</option><option value="aluminum">Aluminum</option></select></div>
    <div class="field"><label for="wg-p">Maximum voltage drop</label><div class="affix post"><input id="wg-p" type="number" inputmode="decimal" min="0.1" max="20" step="0.5" value="3"><span class="suf">%</span></div></div>
  </div>
  <div class="field" style="max-width:320px"><label for="wg-t">Conductor temperature</label><select id="wg-t"><option value="75">75 °C (loaded wire, conservative)</option><option value="20">20 °C (cool wire)</option></select></div>
  <p class="error" id="wg-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="wg-res">
  <h2 id="wg-res">Wire size for voltage drop</h2>
  <p class="big-label">Smallest size within your limit</p>
  <p class="big" id="wg-out">—</p>
  <p class="muted small" id="wg-sub"></p>
  <dl class="kv" id="wg-kv"></dl>
</section>
<section class="panel" aria-labelledby="wg-all" style="margin-top:18px">
  <h2 id="wg-all">Voltage drop by wire size</h2>
  <div class="table-scroll"><table><thead><tr><th>Size</th><th class="num">Diameter</th><th class="num">Area</th><th class="num">Ω per 1,000 ft</th><th class="num">Voltage drop</th></tr></thead><tbody id="wg-rows"></tbody></table></div>
</section>`,
  content: `
<h2>Two tests every wire size must pass</h2>
<p>Choosing a wire size involves two separate checks. First, <strong>ampacity</strong>: the wire must carry the current without overheating. That limit depends on the insulation type, the temperature rating of the terminals, how many conductors share a conduit and the surrounding temperature, and in the US it is set by the National Electrical Code (NEC) tables, mainly Table 310.16, together with the rules on overcurrent protection. Second, <strong>voltage drop</strong>: on a long run, the wire's own resistance wastes voltage, so equipment at the far end gets less than the supply. This calculator handles the second check using the physics of the wire. It does not reproduce the code's ampacity tables, so always confirm the size against them, and the larger of the two answers wins.</p>

<h2>How voltage drop is calculated</h2>
<div class="formula">Single-phase or DC:  voltage drop = 2 × length × current × R
Three-phase:         voltage drop = 1.732 × length × current × R
R (ohms per foot)    = resistivity × (1 + α × (T − 20 °C)) ÷ area in circular mils
Copper:   10.371 Ω·cmil/ft at 20 °C, α = 0.00393
Aluminum: 17.002 Ω·cmil/ft at 20 °C, α = 0.00403</div>
<p>The length is the <strong>one-way</strong> distance from the panel to the load; the factor of 2 accounts for current flowing out and back. Copper values come from the National Bureau of Standards' <em>Copper Wire Tables</em> (Handbook 100) and aluminum values from its <em>Aluminum Wire Tables</em> (Handbook 109, EC-H19 grade). Resistance rises as wire warms up, so the calculator works at 75 °C by default, a conservative operating temperature for loaded building wire.</p>

<h2>How AWG sizes work</h2>
<p>American Wire Gauge sizes follow a fixed geometric rule: size 0000 (4/0) is 0.4600 inch in diameter and size 36 is 0.0050 inch, with each size in between 1.1229 times the next smaller one. Two handy consequences: every <strong>3 gauge numbers</strong> roughly doubles the cross-sectional area and halves the resistance, and every 6 gauge numbers roughly doubles the diameter. Above 4/0, sizes are given in kcmil (thousands of circular mils). The table under the calculator shows the diameter and area of each size, so you can also use it as a wire gauge chart.</p>

<h2>What voltage drop to aim for</h2>
<p>An informational note in the NEC recommends sizing branch-circuit conductors so that voltage drop does not exceed <strong>3%</strong> at the farthest outlet, and so that the combined drop on the feeder and branch circuit does not exceed <strong>5%</strong>, for reasonable efficiency. The note is advice rather than an enforceable rule, but it is the usual design target, and the calculator defaults to 3%. Sensitive equipment, motors that start under load and low-voltage DC systems such as 12 V solar or RV wiring often need a tighter limit.</p>

<h2>Worked example</h2>
<p>A 20 A load at 120 V, 100 feet from the panel, single-phase, copper, at 75 °C, with a 3% limit (3.6 V):</p>
<ul>
<li><strong>12 AWG</strong> (6,530 cmil): about 1.93 Ω per 1,000 ft, so the drop is 2 × 100 × 20 × 0.00193 = 7.7 V, or <strong>6.4%</strong>. Too much.</li>
<li><strong>10 AWG</strong> (10,380 cmil): 4.9 V, or <strong>4.0%</strong>. Still over 3%.</li>
<li><strong>8 AWG</strong> (16,510 cmil): 3.1 V, or <strong>2.5%</strong>. The smallest size within the limit.</li>
</ul>
<p>So although 12 AWG copper is commonly used on 20 A circuits, a 100-foot run at full load needs a larger wire to keep the drop within 3%. Then check that the chosen size also satisfies the ampacity and termination rules for your installation.</p>

<h2>Safety</h2>
<ul>
<li>Electrical work is regulated. Many jurisdictions require a licensed electrician, a permit and an inspection.</li>
<li>Aluminum wire needs connectors and devices rated for aluminum, and proper torque, to avoid loose, overheating joints.</li>
<li>Breaker size, insulation type, conduit fill, bundling and ambient temperature can all require a larger wire than voltage drop alone.</li>
</ul>`,
  faqs: [
    { q: 'What size wire do I need for 20 amps at 100 feet?', a: 'For a 120 V single-phase circuit with a 3% voltage-drop limit, 8 AWG copper keeps the drop to about 2.5%. Also check the code ampacity tables for your installation.' },
    { q: 'How do you calculate voltage drop?', a: 'For single-phase or DC: 2 × one-way length × current × resistance per foot. For three-phase, use 1.732 instead of 2.' },
    { q: 'What is the recommended maximum voltage drop?', a: 'An NEC informational note recommends no more than 3% on a branch circuit and 5% combined for the feeder and branch circuit.' },
    { q: 'What is the diameter of 12 gauge wire?', a: 'About 0.0808 inch (2.05 mm), with a cross-section of about 6,530 circular mils.' },
    { q: 'Does this calculator check ampacity?', a: 'No. It sizes wire for voltage drop only. Confirm the size against NEC Table 310.16 or your local code, and use whichever size is larger.' },
  ],
  sources: [
    { name: 'National Bureau of Standards Handbook 100: Copper Wire Tables', url: 'https://nvlpubs.nist.gov/nistpubs/Legacy/hb/nbshandbook100.pdf' },
    { name: 'National Bureau of Standards Handbook 109: Aluminum Wire Tables', url: 'https://nvlpubs.nist.gov/nistpubs/Legacy/hb/nbshandbook109.pdf' },
    { name: 'EC&M: Code Q&A, sizing branch-circuit conductors (NEC 210.19 voltage-drop note)', url: 'https://www.ecmweb.com/national-electrical-code/qa/article/20901783/code-qa-sizing-branchcircuit-conductors' },
  ],
};

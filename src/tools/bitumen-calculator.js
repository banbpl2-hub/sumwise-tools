export default {
  slug: 'bitumen-calculator',
  name: 'Bitumen Calculator',
  category: 'construction-calculators',
  primaryKeyword: 'bitumen calculator',
  secondaryKeywords: ['bitumen quantity calculation', 'bitumen content calculation', 'tack coat calculation', 'prime coat calculation'],
  country: 'Global',
  reviewCycle: 'stable',
  published: '2026-12-16',
  updated: '2026-12-16',
  blurb: 'Bitumen needed for an asphalt mix from its binder content, or for a sprayed tack or prime coat from its spray rate.',
  title: 'Bitumen Calculator: Binder in Asphalt and Spray Coats',
  description: 'Free bitumen calculator. Work out the bitumen in an asphalt mix from area, thickness and binder content, or the litres for a tack or prime coat from area and spray rate.',
  h1: 'Bitumen Calculator',
  lede: 'Estimate bitumen quantities in metric units, two ways: the binder in an asphalt mix, from paving area, thickness and binder content, or the litres needed for a sprayed tack or prime coat, from area and spray rate.',
  script: '/assets/js/ui/bitumen.js',
  related: ['asphalt-calculator', 'cubic-yard-calculator', 'dirt-calculator'],
  calculator: `
<form class="panel" id="bt-form" novalidate aria-labelledby="bt-in">
  <h2 id="bt-in">What are you estimating?</h2>
  <fieldset class="field" style="border:0;padding:0;margin:0 0 14px"><legend class="sr">Calculation</legend>
    <div class="seg"><label><input type="radio" name="bt-mode" value="mix" checked><span>Bitumen in asphalt mix</span></label><label><input type="radio" name="bt-mode" value="spray"><span>Tack or prime coat</span></label></div></fieldset>
  <div data-mode="mix">
    <div class="row2">
      <div class="field"><label for="bt-area">Paving area</label><div class="affix post"><input id="bt-area" type="number" inputmode="decimal" min="0" step="1" value="500"><span class="suf">m²</span></div></div>
      <div class="field"><label for="bt-thick">Compacted thickness</label><div class="affix post"><input id="bt-thick" type="number" inputmode="decimal" min="0" step="5" value="40"><span class="suf">mm</span></div></div>
    </div>
    <div class="row2">
      <div class="field"><label for="bt-dens">Mix density</label><div class="affix post"><input id="bt-dens" type="number" inputmode="decimal" min="1.5" max="3" step="0.005" value="2.325"><span class="suf">t/m³</span></div><span class="hint">2.325 is an FHWA estimating value</span></div>
      <div class="field"><label for="bt-pct">Binder content</label><div class="affix post"><input id="bt-pct" type="number" inputmode="decimal" min="0" max="20" step="0.1" value="5.5"><span class="suf">% by mass</span></div><span class="hint">From your mix design</span></div>
    </div>
  </div>
  <div data-mode="spray" hidden>
    <div class="row3">
      <div class="field"><label for="bt-sarea">Area</label><div class="affix post"><input id="bt-sarea" type="number" inputmode="decimal" min="0" step="1" value="500"><span class="suf">m²</span></div></div>
      <div class="field"><label for="bt-rate">Spray rate</label><div class="affix post"><input id="bt-rate" type="number" inputmode="decimal" min="0" max="5" step="0.01" value="0.27"><span class="suf">L/m²</span></div><span class="hint">From your specification</span></div>
      <div class="field"><label for="bt-sdens">Density</label><div class="affix post"><input id="bt-sdens" type="number" inputmode="decimal" min="0.8" max="1.2" step="0.01" value="1.0"><span class="suf">kg/L</span></div></div>
    </div>
  </div>
  <p class="error" id="bt-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="bt-res">
  <h2 id="bt-res">Result</h2>
  <p class="big-label">Bitumen needed</p>
  <p class="big" id="bt-out">—</p>
  <dl class="kv" id="bt-kv"></dl>
</section>`,
  content: `
<h2>Bitumen in an asphalt mix</h2>
<p>Asphalt concrete is aggregate (stone, sand and filler) held together by bitumen, called asphalt binder in the United States. The amount of binder is set by the <strong>mix design</strong> and stated as a percentage of the total mix by mass. To estimate how much bitumen a paving job uses, first work out the tonnes of mix, then apply the binder percentage.</p>
<div class="formula">Mix volume (m³)  = area (m²) × thickness (mm) ÷ 1,000
Mix (tonnes)     = volume × mix density (t/m³)
Bitumen (tonnes) = mix tonnes × binder content (%) ÷ 100</div>
<p><strong>Example:</strong> 500 m² paved 40 mm thick is 20 m³ of compacted mix. At 2.325 t/m³ that is 46.5 tonnes of asphalt. With a binder content of 5.5%, the mix contains 46.5 × 0.055 = <strong>2.56 tonnes of bitumen</strong> (about 2,558 kg). The remaining 43.9 tonnes is aggregate and filler.</p>
<p>The FHWA's estimating table for federal lands projects uses a hot mix density of 2,325 kg/m³ and a binder content of 6.0% by weight of mix for estimating. Real mixes differ: dense-graded surface courses, base courses and stone-mastic mixes all have different binder contents. Always use the figure from your approved mix design.</p>

<h2>Tack coats and prime coats</h2>
<p>Bitumen is also sprayed on its own:</p>
<ul>
<li>A <strong>tack coat</strong> is a thin spray of bitumen or bitumen emulsion on an existing surface, so a new asphalt layer bonds to it. Without a good bond, layers can slip and crack.</li>
<li>A <strong>prime coat</strong> is sprayed onto an unbound granular base before paving, to seal it and help the asphalt adhere.</li>
</ul>
<div class="formula">Litres = area (m²) × spray rate (L/m²)
Mass (kg) = litres × density (kg/L)</div>
<p>Spray rates come from the specification for your job. For example, one Australian council specification calls for a rapid-breaking emulsion tack coat at 0.27 L/m² unless otherwise specified, which is the default here. Prime coats are applied at much higher rates. Rates may be given for the emulsion as sprayed or for the residual bitumen left after the water evaporates, so check which your specification means.</p>

<h2>Emulsion vs residual bitumen</h2>
<p>A bitumen emulsion is bitumen dispersed in water. After spraying, the water evaporates and leaves the residual bitumen. If your specification gives a residual rate and you are buying emulsion, divide the residual quantity by the emulsion's bitumen content. For example, if an emulsion is 60% bitumen, 0.15 L/m² of residual bitumen needs about 0.25 L/m² of emulsion.</p>

<h2>Ordering</h2>
<p>Bitumen and emulsions are commonly supplied in bulk tankers or in drums. The calculator shows the number of 200-litre drums for a sprayed coat. For a paving job, your asphalt plant buys the binder; you order the mix by the tonne, so the <a href="/asphalt-calculator">asphalt calculator</a> is the one to use for ordering.</p>

<h2>Limitations</h2>
<ul>
<li>Binder content, mix density and spray rates must come from your mix design and specification. Defaults are examples only.</li>
<li>This is a quantity estimate, not an engineering design.</li>
</ul>`,
  faqs: [
    { q: 'How do you calculate the quantity of bitumen in asphalt?', a: 'Work out tonnes of mix (area × thickness × density), then multiply by the binder content. For 46.5 tonnes of mix at 5.5% binder, that is 2.56 tonnes of bitumen.' },
    { q: 'What is a typical bitumen content?', a: 'It depends on the mix design. For estimating, the FHWA’s federal lands table uses 6.0% by weight of mix, but your approved mix design is the figure to use.' },
    { q: 'How much tack coat do I need?', a: 'Multiply the area by the spray rate in your specification. At 0.27 L/m², 500 m² needs 135 litres.' },
    { q: 'What is the difference between a tack coat and a prime coat?', a: 'A tack coat bonds a new asphalt layer to an existing paved surface. A prime coat is sprayed on an unbound granular base before the first asphalt layer.' },
  ],
  sources: [
    { name: 'FHWA Central Federal Lands: Application Rates and Weights for Estimating Purposes', url: 'https://highways.dot.gov/sites/fhwa.dot.gov/files/docs/federal-lands/design/tools-cfl/27706/estimatingtable.pdf' },
    { name: 'FHWA: Tack Coat Best Practices (Technical Brief)', url: 'https://www.fhwa.dot.gov/pavement/asphalt/pubs/hif16017.pdf' },
    { name: 'Mornington Peninsula Shire: Asphalt Surfacing Specification (Section M)', url: 'https://www.mornpen.vic.gov.au/files/assets/public2/v/2/building-amp-planning/engineering/docs/pm_specs_sectionm_asphalt_surfacing.pdf' },
  ],
};

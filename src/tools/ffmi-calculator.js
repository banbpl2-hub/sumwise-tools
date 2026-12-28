export default {
  // 2026-12-28: hidden from Google (noindex, out of sitemap) during the indexing recovery; page stays live.
  noindex: true,
  slug: 'ffmi-calculator',
  name: 'FFMI Calculator',
  category: 'health-calculators',
  primaryKeyword: 'ffmi calculator',
  secondaryKeywords: ['fat free mass index calculator', 'ffmi formula', 'normalized ffmi', 'fat-free mass index'],
  country: 'US · UK · CA · AU',
  reviewCycle: 'stable',
  published: '2026-12-16',
  updated: '2026-12-19',
  blurb: 'Fat-free mass index from height, weight and body fat, with the height-normalized score used in research.',
  title: 'FFMI Calculator: Fat-Free Mass Index (Normalized)',
  description: 'Free FFMI calculator. Work out your fat-free mass index and height-normalized FFMI from height, weight and body fat, in US or metric units.',
  h1: 'FFMI Calculator',
  lede: 'Fat-free mass index (FFMI) measures how much lean mass you carry for your height. Enter your height, weight and body fat percentage to get your FFMI and the height-normalized score from the original 1995 research.',
  script: '/assets/js/ui/ffmi.js',
  related: ['water-intake-calculator', 'gpa-calculator-high-school', 'sat-score-calculator'],
  calculator: `
<form class="panel" id="ff-form" novalidate aria-labelledby="ff-h">
  <h2 id="ff-h">Your measurements</h2>
  <fieldset class="field" style="border:0;padding:0;margin:0 0 14px"><legend class="sr">Units</legend>
    <div class="seg"><label><input type="radio" name="ff-units" value="us" checked><span>lb, ft, in</span></label><label><input type="radio" name="ff-units" value="metric"><span>kg, cm</span></label></div></fieldset>
  <div class="row3" data-units="us">
    <div class="field"><label for="ff-lb">Weight</label><div class="affix post"><input id="ff-lb" type="number" inputmode="decimal" min="1" step="0.1" value="180"><span class="suf">lb</span></div></div>
    <div class="field"><label for="ff-ft">Height</label><div class="affix post"><input id="ff-ft" type="number" inputmode="numeric" min="3" max="8" step="1" value="5"><span class="suf">ft</span></div></div>
    <div class="field"><label for="ff-in"><span class="sr">Height, </span>inches</label><div class="affix post"><input id="ff-in" type="number" inputmode="decimal" min="0" max="11.99" step="0.5" value="10"><span class="suf">in</span></div></div>
  </div>
  <div class="row2" data-units="metric" hidden>
    <div class="field"><label for="ff-kg">Weight</label><div class="affix post"><input id="ff-kg" type="number" inputmode="decimal" min="1" step="0.1" value="80"><span class="suf">kg</span></div></div>
    <div class="field"><label for="ff-cm">Height</label><div class="affix post"><input id="ff-cm" type="number" inputmode="decimal" min="100" max="250" step="0.5" value="178"><span class="suf">cm</span></div></div>
  </div>
  <div class="field" style="max-width:260px"><label for="ff-bf">Body fat</label><div class="affix post"><input id="ff-bf" type="number" inputmode="decimal" min="2" max="60" step="0.5" value="12"><span class="suf">%</span></div><span class="hint">From calipers, a smart scale, DEXA or a similar method</span></div>
  <p class="error" id="ff-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="ff-res">
  <h2 id="ff-res">Result</h2>
  <p class="big-label">Normalized FFMI</p>
  <p class="big" id="ff-out">—</p>
  <p class="muted small" id="ff-band"></p>
  <dl class="kv" id="ff-kv"></dl>
</section>`,
  content: `
<h2>What FFMI measures</h2>
<p>Body mass index (BMI) divides weight by height squared, so it cannot tell muscle from fat: a muscular athlete and an overweight person can share the same BMI. <strong>Fat-free mass index</strong> fixes that by using only your fat-free mass, which is everything except fat: muscle, bone, organs and water. Researchers use FFMI to describe muscularity, and the measure is best known from a 1995 study of male athletes by Kouri, Pope and colleagues, published in the <em>Clinical Journal of Sport Medicine</em>.</p>

<h2>The FFMI formula</h2>
<div class="formula">Fat-free mass (kg) = weight (kg) × (1 − body fat % ÷ 100)
FFMI               = fat-free mass (kg) ÷ height (m)²
Normalized FFMI    = FFMI + 6.3 × (1.8 − height in m)</div>
<p>Taller people naturally carry a little more lean mass per unit of height squared, so the study added a small correction that adjusts every score to the height of a 1.8 m (about 5 ft 11 in) man. The paper's abstract gives the correction as 6.3 × (1.80 − height). Many online calculators use 6.1 instead; at typical heights the two differ by less than 0.1 point.</p>

<h2>Example</h2>
<p>A man who weighs 180 lb (81.6 kg), is 5 ft 10 in (1.778 m) tall and has 12% body fat has 71.8 kg of fat-free mass. His FFMI is 71.8 ÷ 1.778² = 22.7, and his normalized FFMI is 22.7 + 6.3 × (1.8 − 1.778) = <strong>22.9</strong>.</p>

<h2>How to read your score</h2>
<p>The 1995 study measured 157 male athletes, 83 of whom had used anabolic-androgenic steroids. The normalized FFMI of the athletes who had not used steroids extended up to about 25.0, while many users scored above it. That finding is why 25 is widely quoted as a rough natural ceiling for men. It is a research observation, not a rule: the sample was small and specific, and a few lean, naturally strong people do exceed it. The labels in the calculator are general guides for men:</p>
<div class="table-scroll"><table><thead><tr><th>Normalized FFMI</th><th>Rough description (men)</th></tr></thead><tbody>
<tr><td>Under 18</td><td>Below average</td></tr>
<tr><td>18–20</td><td>Average</td></tr>
<tr><td>20–22</td><td>Above average</td></tr>
<tr><td>22–23</td><td>Excellent</td></tr>
<tr><td>23–26</td><td>Very high; near the top of the 1995 non-user range</td></tr>
<tr><td>Over 26</td><td>Beyond the levels seen in non-users in that study</td></tr>
</tbody></table></div>
<p>Women carry less lean mass on average, so typical female FFMI values are several points lower. The bands above should not be applied to women.</p>

<h2>Your body fat estimate matters most</h2>
<p>FFMI is only as accurate as your body fat percentage. Bathroom scales, calipers and tape-measure formulas can each be several percentage points off, and a 5-point error in body fat shifts FFMI by more than a full point. For comparisons over time, use the same method, at the same time of day and under similar conditions. DEXA scans are more consistent but still have error.</p>

<p>Hard training also raises how much you need to drink. The <a href="/water-intake-calculator">daily water intake calculator</a> starts from the National Academies’ Adequate Intakes and adds an allowance for exercise.</p>

<h2>Limitations</h2>
<ul>
<li>FFMI describes body composition. It is not a health assessment and is not a test for drug use.</li>
<li>Fat-free mass includes bone, organs and water as well as muscle, so hydration can move the number.</li>
<li>If you have concerns about your weight, body composition or eating, talk to a doctor or registered dietitian.</li>
</ul>`,
  faqs: [
    { q: 'How do you calculate FFMI?', a: 'Multiply weight in kg by (1 − body fat ÷ 100) to get fat-free mass, then divide by height in meters squared. The normalized FFMI adds 6.3 × (1.8 − height in m).' },
    { q: 'What is a good FFMI for men?', a: 'Around 20 to 22 is above average for men, and 22 to 23 is excellent. In the 1995 study, athletes who had not used steroids reached up to about 25.' },
    { q: 'Is an FFMI of 25 the natural limit?', a: 'It is the upper end observed among non-users in a 1995 study of 157 athletes. It is a useful rough guide, not a hard limit, and it is not a test for steroid use.' },
    { q: 'What is the difference between FFMI and BMI?', a: 'BMI uses total weight, so it cannot separate muscle from fat. FFMI uses only fat-free mass, so it reflects muscularity.' },
  ],
  sources: [
    { name: 'Kouri EM, Pope HG Jr, et al. Fat-free mass index in users and nonusers of anabolic-androgenic steroids. Clin J Sport Med. 1995;5(4):223–228', url: 'https://doi.org/10.1097/00042752-199510000-00003' },
    { name: 'Pope HG Jr, et al. Body Image Perception Among Men in Three Countries. Am J Psychiatry. 2000', url: 'https://ajp.psychiatryonline.org/doi/10.1176/appi.ajp.157.8.1297' },
  ],
};

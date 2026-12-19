export default {
  slug: 'water-intake-calculator',
  name: 'Water Intake Calculator',
  category: 'health-calculators',
  primaryKeyword: 'how much water to drink a day calculator',
  secondaryKeywords: ['water intake calculator', 'daily water intake calculator', 'how much water should i drink a day', 'hydration calculator', 'ounces of water per day'],
  country: 'US · UK · CA · AU',
  reviewCycle: 'stable',
  published: '2026-12-16',
  updated: '2026-12-19',
  blurb: 'How much to drink a day, based on the National Academies’ Adequate Intakes, plus an allowance for exercise.',
  title: 'How Much Water to Drink a Day Calculator',
  description: 'How much water should you drink a day? Based on the National Academies’ Adequate Intakes by age and sex, minus water from food, plus exercise.',
  h1: 'How Much Water to Drink a Day Calculator',
  lede: 'Get a daily drinking target based on the official Adequate Intakes for water set by the U.S. National Academies, adjusted for the water you get from food and for exercise. Results are in liters, fluid ounces and cups.',
  script: '/assets/js/ui/water.js',
  related: ['ffmi-calculator', 'time-card-calculator', 'gpa-calculator-high-school'],
  calculator: `
<form class="panel" id="wt-form" novalidate aria-labelledby="wt-in">
  <h2 id="wt-in">About you</h2>
  <div class="field"><label for="wt-group">Age and sex</label><select id="wt-group">
    <option value="f-19+">Woman, 19 or older</option><option value="m-19+">Man, 19 or older</option>
    <option value="pregnant">Pregnant</option><option value="lactating">Breastfeeding</option>
    <option value="f-14-18">Girl, 14–18</option><option value="m-14-18">Boy, 14–18</option>
    <option value="f-9-13">Girl, 9–13</option><option value="m-9-13">Boy, 9–13</option></select></div>
  <div class="row2">
    <div class="field"><label for="wt-min">Exercise today</label><div class="affix post"><input id="wt-min" type="number" inputmode="numeric" min="0" max="600" step="5" value="0"><span class="suf">min</span></div></div>
    <div class="field"><label for="wt-rate">How much you sweat</label><select id="wt-rate">
      <option value="0.5">Light (about 0.5 L per hour)</option><option value="1" selected>Moderate (about 1 L per hour)</option><option value="1.5">Heavy or hot weather (about 1.5 L per hour)</option></select>
      <span class="hint">Sweat rates vary a lot from person to person</span></div>
  </div>
  <p class="error" id="wt-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="wt-res">
  <h2 id="wt-res">Result</h2>
  <p class="big-label">Drink about</p>
  <p class="big" id="wt-out">—</p>
  <p class="muted small" id="wt-sub"></p>
  <dl class="kv" id="wt-kv"></dl>
</section>`,
  content: `
<h2>Where these numbers come from</h2>
<p>In 2004 the Food and Nutrition Board of the Institute of Medicine, now the National Academy of Medicine, set <strong>Adequate Intakes (AIs)</strong> for water. They are based on how much water healthy, well-hydrated people in the United States actually consume, from survey data. For adults aged 19 and over, the AI for <em>total</em> water is <strong>3.7 liters a day for men and 2.7 liters for women</strong>. Total water means everything: plain water, other drinks and the water in food.</p>
<div class="table-scroll"><table><thead><tr><th>Group</th><th class="num">Total water (L/day)</th><th class="num">From drinks, about 80%</th></tr></thead><tbody>
<tr><td>Men, 19+</td><td class="num">3.7</td><td class="num">3.0 L (≈ 13 cups)</td></tr>
<tr><td>Women, 19+</td><td class="num">2.7</td><td class="num">2.2 L (≈ 9 cups)</td></tr>
<tr><td>Pregnant</td><td class="num">3.0</td><td class="num">2.4 L</td></tr>
<tr><td>Breastfeeding</td><td class="num">3.8</td><td class="num">3.0 L</td></tr>
<tr><td>Boys, 14–18</td><td class="num">3.3</td><td class="num">2.6 L</td></tr>
<tr><td>Girls, 14–18</td><td class="num">2.3</td><td class="num">1.8 L</td></tr>
<tr><td>Boys, 9–13</td><td class="num">2.4</td><td class="num">1.9 L</td></tr>
<tr><td>Girls, 9–13</td><td class="num">2.1</td><td class="num">1.7 L</td></tr>
</tbody></table></div>

<h2>How the calculator works</h2>
<div class="formula">Drinks (L) = Adequate Intake for your group × 0.8
           + exercise hours × your sweat rate (L per hour)</div>
<p>The report found that about 80% of total water comes from drinks, including caffeinated drinks, and about 20% from food. So the calculator takes 80% of your group's AI as a rest-day drinking target. A woman aged 19 or older gets 2.7 × 0.8 = <strong>2.2 liters</strong>, about 73 fluid ounces or 9 cups.</p>
<p><strong>In ounces of water per day:</strong> the drinks targets work out to about 100 fl oz for men and 73 fl oz for women aged 19 and over, before exercise. The total-water figures, which include water from food, are about 125 fl oz for men and 91 fl oz for women. One US fluid ounce is 29.57 mL.</p>
<p>Exercise adds water lost through sweat. Sweat rates differ widely between people, and with intensity, clothing, temperature and humidity, so the calculator offers three rough levels. If you want a personal figure, weigh yourself before and after an hour of exercise without drinking: each kilogram lost is about a liter of sweat.</p>

<h2>Thirst is a good guide for most people</h2>
<p>The same report concluded that most healthy people meet their daily hydration needs by letting thirst guide them and drinking with meals. The AIs are not strict targets: you do not need to force down a set number of glasses, and needs vary from day to day. Pale yellow urine is a simple sign that you are drinking enough. You may need more in hot weather, at altitude, during illness with fever, vomiting or diarrhea, or during long, intense exercise.</p>

<h2>What about "8 glasses a day" or "half your body weight"?</h2>
<p>"Eight 8-ounce glasses" (64 oz, about 1.9 L) is a popular rule of thumb, as is drinking half your body weight in pounds as ounces of water. Neither is an official recommendation. The AI-based figures above come from the National Academies and account for differences by age, sex, pregnancy and breastfeeding.</p>

<p>If you are training for size or strength, the <a href="/ffmi-calculator">FFMI calculator</a> turns height, weight and body fat into a fat-free mass index, a measure of lean mass relative to height.</p>

<h2>When to ask a doctor</h2>
<p>Some people need to <strong>limit</strong> fluids, including people with heart failure or certain kidney or liver conditions, and some medicines affect fluid balance. If your doctor has given you a fluid target, follow it instead of this calculator. Drinking very large amounts quickly, especially during long endurance events, can dilute blood sodium to dangerous levels (hyponatremia). More water is not always better.</p>`,
  faqs: [
    { q: 'How much water should I drink a day?', a: 'For healthy adults, the National Academies set an Adequate Intake of total water (drinks plus food) of 3.7 L for men and 2.7 L for women. About 80% usually comes from drinks: roughly 3.0 L (13 cups) for men and 2.2 L (9 cups) for women.' },
    { q: 'Do coffee and tea count toward water intake?', a: 'Yes. The National Academies’ report counts all beverages, including caffeinated ones, toward total water intake.' },
    { q: 'How much more water should I drink when I exercise?', a: 'Enough to replace what you sweat out, which varies widely. Weighing yourself before and after exercise is the simplest way to estimate it: each kilogram lost is about a liter.' },
    { q: 'Can you drink too much water?', a: 'Yes. Drinking very large amounts in a short time can cause hyponatremia, dangerously low blood sodium. People with some heart, kidney or liver conditions may need to limit fluids on medical advice.' },
  ],
  sources: [
    { name: 'National Academies: Report Sets Dietary Intake Levels for Water, Salt, and Potassium (2004)', url: 'https://www.nationalacademies.org/news/report-sets-dietary-intake-levels-for-water-salt-and-potassium-to-maintain-health-and-reduce-chronic-disease-risk' },
    { name: 'Institute of Medicine: Dietary Reference Intakes, Chapter 4: Water', url: 'https://www.nationalacademies.org/read/10925/chapter/6' },
    { name: 'Harvard T.H. Chan School of Public Health: The Nutrition Source, Water', url: 'https://nutritionsource.hsph.harvard.edu/food-features/water/' },
  ],
};

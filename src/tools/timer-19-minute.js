import { timerWidget } from '../timer/widget.js';

export default {
  // 2026-12-28: hidden from Google (noindex, out of sitemap) during the indexing recovery; page stays live.
  noindex: true,
  slug: 'timers/19-minute-timer',
  name: '19 Minute Timer',
  category: 'timers',
  appCategory: 'UtilitiesApplication',
  primaryKeyword: '19 minute timer',
  // Keyword cluster: every wording of the same search intent belongs to this one page.
  secondaryKeywords: ['19 minutes timer', 'nineteen minute timer', 'nineteen minutes timer', 'timer 19 minutes', 'timer 19 minute',
    'timer for 19 minutes', 'set a timer for 19 minutes', '19 min timer', '19 minute countdown'],
  country: 'every country',
  blurb: 'A nineteen minute countdown with alarm for sauna sessions, sub-20 5K pace practice and 20 minute talk slots.',
  reviewCycle: 'stable',
  published: '2026-12-20',
  updated: '2026-12-20',
  layout: 'wide',
  title: '19 Minute Timer: Free Countdown for Sauna and 5K Pace',
  description: 'Free 19 minute timer with alarm. Time a sauna session, practise sub-20 5K pace or keep a talk inside a 20 minute slot. Full screen, works on any device.',
  h1: '19 Minute Timer',
  lede: 'Press Start and this page counts down nineteen minutes, then sounds an alarm. It is the session length used as the top band in a well-known Finnish sauna study, and the finishing time many runners chase for a sub-20 5K.',
  script: '/assets/js/ui/timer.js',
  related: ['timers/15-minute-timer', 'timers/25-minute-timer', 'water-intake-calculator'],
  calculator: timerWidget({ seconds: 1140, name: '19 Minute Timer' }),
  content: `
<h2>Running the 19 minute timer</h2>
<ol>
<li>Press <strong>Start</strong> or the space bar. The display begins at 19:00 and counts down to zero.</li>
<li><strong>Pause</strong> freezes the clock; press it again to carry on from the same second.</li>
<li>At 0:00 an alarm plays and the screen flashes. Press <strong>Stop alarm</strong>, then <strong>Reset</strong> (or the R key) to load 19:00 again.</li>
</ol>
<p>A label such as “Sauna” or “Tempo run” typed in Settings appears above the digits and in the tab title.</p>

<figure class="art"><img src="/assets/img/timers/19-minute-timer.svg" alt="19 minute timer clock face with nineteen minutes of the dial shaded" width="400" height="400" loading="lazy"><figcaption>Nineteen minutes covers the dial from 12 to a little short of the 4.</figcaption></figure>

<h2>Timer for 19 minutes in the sauna</h2>
<p>One of the most cited pieces of sauna research comes from the Kuopio Ischemic Heart Disease Risk Factor Study in Eastern Finland. Published in <em>JAMA Internal Medicine</em> in 2015, it followed 2,315 men aged 42 to 60 for a median of 20.7 years. Participants were grouped by how long a typical session lasted: under 11 minutes, 11 to 19 minutes, or more than 19 minutes. Compared with the shortest group, men whose sessions ran past nineteen minutes had a hazard ratio of 0.48 for sudden cardiac death, roughly half the risk after adjustment for other factors. Sessions of 11 to 19 minutes showed no clear difference (hazard ratio 0.93). Longer sessions were also linked with fewer deaths from coronary heart disease and cardiovascular disease, but not with fewer deaths from all causes.</p>
<p>Read those numbers with care. The study was observational, it included only middle-aged Finnish men, and it shows an association rather than proof that the sauna caused the difference. It is not a reason to push past what feels comfortable.</p>
<ul>
<li><strong>Use the clock as a ceiling, not a challenge.</strong> Start the countdown when you sit down and step out earlier if you feel dizzy, sick or unusually tired.</li>
<li><strong>Keep the phone outside the hot room.</strong> Heat can damage batteries; put the device on a bench by the door with the volume up, or use a cooler changing area within earshot.</li>
<li><strong>Ask first if you have a heart condition</strong>, are pregnant or take medicine that affects blood pressure. This page summarises research and is not medical advice.</li>
</ul>

<h2>Nineteen minutes and a sub-20 5K</h2>
<p>Breaking twenty minutes for 5 kilometres is a classic goal for club runners. Finishing in nineteen means holding 3:48 per kilometre, or about 6:07 per mile, which is close to 9.8 miles per hour. Running a measured loop against the countdown shows quickly whether that pace is realistic today. On a treadmill, set the belt to the speed in the table below and see how long you can hold it before the alarm.</p>

<h2>Nineteen minute countdown conversions</h2>
<div class="table-scroll"><table><thead><tr><th>Nineteen minutes equals</th><th class="num">Value</th></tr></thead><tbody>
<tr><td>Seconds</td><td class="num">1,140</td></tr>
<tr><td>Hours (decimal)</td><td class="num">0.3167</td></tr>
<tr><td>Share of an hour</td><td class="num">31.7%</td></tr>
<tr><td>Halfway point</td><td class="num">9 min 30 s</td></tr>
<tr><td>5K pace per kilometre</td><td class="num">3:48</td></tr>
<tr><td>5K pace per mile</td><td class="num">about 6:07</td></tr>
<tr><td>Treadmill speed for a 19:00 5K</td><td class="num">about 9.8 mph (15.8 km/h)</td></tr>
<tr><td>Angle on a clock dial</td><td class="num">114°</td></tr>
</tbody></table></div>

<h2>Keeping a talk inside a 20 minute slot</h2>
<p>Conference and meeting agendas are often built in 20 minute blocks. Rehearsing against a nineteen minute limit leaves one minute for the next speaker to plug in a laptop or for a single quick question. Put the page on a second screen facing you and press F for full screen; the large digits are readable from a lectern. At typical speaking speeds of 130 to 160 words a minute, nineteen minutes is roughly 2,500 to 3,000 words of script, so trim if your draft runs longer. In the kitchen, the same countdown suits recipes that say “bake 18 to 20 minutes”: the alarm rings in the middle of that range, when it is time to check.</p>

<h2>Set a timer for 19 minutes on any device</h2>
<p>The timer measures against your device clock, so it stays accurate if you switch tabs or apps. Supported browsers keep the screen awake while it runs. Some phones silence web audio in silent mode, so test the sound once or rely on the flashing screen. The <strong>Share</strong> button copies a link that opens with the same time and label, handy for a running partner or a speaker you are timing. Use <strong>+1 min</strong> to stretch to twenty without starting over.</p>
<p>Other lengths: the <a href="/timers/15-minute-timer">15 minute timer</a> for shorter blocks, the <a href="/timers/25-minute-timer">25 minute timer</a> for a Pomodoro session, or the <a href="/timers/11-minute-timer">11 minute timer</a> for a daily brisk walk. Every length is on the <a href="/timers">online timers</a> page. After a hot session or a hard run, the <a href="/water-intake-calculator">water intake calculator</a> gives a daily fluid estimate.</p>`,
  faqs: [
    { q: 'How do I set a 19 minute timer?', a: 'Open this page and press Start or the space bar. It counts down from 19:00 and plays an alarm at zero.' },
    { q: 'How many seconds are in 19 minutes?', a: '1,140 seconds. As a decimal, it is 0.3167 of an hour.' },
    { q: 'Is a sauna session longer than 19 minutes good for you?', a: 'A 2015 Finnish study of 2,315 middle-aged men found sessions of more than 19 minutes were linked with about half the risk of sudden cardiac death compared with sessions under 11 minutes. It was observational and included only men, so it does not prove cause. Leave whenever you feel unwell.' },
    { q: 'What pace do I need for a 19 minute 5K?', a: '3 minutes 48 seconds per kilometre, or about 6 minutes 7 seconds per mile, which is close to 9.8 mph on a treadmill.' },
    { q: 'What is half of 19 minutes?', a: '9 minutes 30 seconds, a useful turn-around point for an out-and-back run.' },
  ],
  sources: [
    { name: 'JAMA Internal Medicine (2015), Association between sauna bathing and fatal cardiovascular and all-cause mortality events (PubMed abstract)', url: 'https://pubmed.ncbi.nlm.nih.gov/25705824/' },
  ],
};

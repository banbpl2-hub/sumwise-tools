import { timerWidget } from '../timer/widget.js';

export default {
  slug: 'timers/2-minute-timer',
  name: '2 Minute Timer',
  category: 'timers',
  appCategory: 'UtilitiesApplication',
  primaryKeyword: '2 minute timer',
  // Keyword cluster: every wording of the same search intent belongs to this one page.
  secondaryKeywords: ['2 minutes timer', 'two minute timer', 'timer 2 minutes', 'timer for 2 minutes', 'time for 2 minutes', 'time 2 minutes',
    'timer of 2 minutes', 'set a timer for 2 minutes', 'set timer 2 minutes', '2 minute timer online', '2 minute online timer',
    'online timer 2 minutes', 'timer 2 minutes online', '2 min timer', '2 minute countdown'],
  country: 'every country',
  blurb: 'A two minute countdown with alarm, ideal for brushing teeth, quick tasks and short speeches.',
  reviewCycle: 'stable',
  published: '2026-12-13',
  updated: '2026-12-13',
  layout: 'wide',
  title: '2 Minute Timer: Free Online Countdown With Alarm',
  description: 'Free 2 minute timer with alarm. Start a two minute countdown in one click for brushing teeth, quick tasks or speeches. Full screen, no sign-up.',
  h1: '2 Minute Timer',
  lede: 'Press Start for a two minute countdown with a clear alarm at the end. Use it for brushing teeth, a short speech, a quick task or a rest between exercise sets.',
  script: '/assets/js/ui/timer.js',
  related: ['timers/15-minute-timer', 'timers/25-minute-timer', 'time-card-calculator'],
  calculator: timerWidget({ seconds: 120, name: '2 Minute Timer' }),
  content: `
<h2>How to use the 2 minute timer</h2>
<ol>
<li>Press <strong>Start</strong> or the space bar. The two minute countdown starts immediately.</li>
<li>The ring around the time empties as the seconds pass. Halfway, at 1:00, the ring is half full.</li>
<li>When the 2 minutes are up, you will hear the alarm and see the display flash. Press <strong>Restart</strong> to run another two minutes, which is handy for sets and repeated tasks.</li>
</ol>
<p>Use <strong>+1 min</strong> to turn it into a three minute timer on the fly, or type any time in Settings, such as 90s or 2:30.</p>

<figure class="art"><img src="/assets/img/timers/2-minute-timer.svg" alt="2 minute timer clock face with a small slice of the dial shaded" width="400" height="400" loading="lazy"><figcaption>Two minutes is a small slice of the hour, but it is enough for many everyday routines.</figcaption></figure>

<h2>Timer for 2 minutes: common uses</h2>
<h3>Brushing teeth for two minutes</h3>
<p>The American Dental Association recommends brushing your teeth twice a day for two minutes with a fluoride toothpaste. Most people stop well short of two minutes without a timer. A simple routine is to spend about 30 seconds on each quarter of the mouth: upper right, upper left, lower left and lower right. For children, full screen mode on a tablet turns brushing into a game of beating the clock.</p>
<h3>Short speeches and pitches</h3>
<p>Many people speak at roughly 130 to 160 words a minute, so a two minute talk is usually around 260 to 320 words. That is a common limit for elevator pitches, self-introductions, debate rebuttals and classroom presentations. Practise with the timer until you finish just before the alarm.</p>
<h3>The two-minute rule for small tasks</h3>
<p>A popular productivity habit says that if a task takes less than two minutes, such as replying to a quick message or putting away the dishes, do it now instead of adding it to a list. A visible two minute timer keeps those small tasks honest.</p>
<h3>Exercise and rest</h3>
<p>Two minutes is a common rest period between heavy strength sets and a useful length for wall sits, stretching holds and skipping intervals. Use the beep sound, which is easier to hear over music.</p>
<h3>Kitchen and household</h3>
<p>Steeping some teas, resting a pan or timing a microwave step all fit into a two minute countdown. The repeating alarm keeps ringing until you stop it, so you will not miss it if you step away.</p>

<h2>Two minute timer facts</h2>
<div class="table-scroll"><table><thead><tr><th>2 minutes equals</th><th class="num">Value</th></tr></thead><tbody>
<tr><td>Seconds</td><td class="num">120</td></tr>
<tr><td>Hours (decimal)</td><td class="num">about 0.033</td></tr>
<tr><td>Brushing time per quarter of the mouth</td><td class="num">30 seconds</td></tr>
<tr><td>Spoken words at 130–160 words a minute</td><td class="num">about 260–320</td></tr>
</tbody></table></div>

<h2>Set a timer for 2 minutes on a phone or computer</h2>
<p>This online timer works in any modern browser. It keeps accurate time even when you switch to another tab, because it measures against the real clock. On phones, the screen is kept awake while the timer runs where the browser supports it. Some phones mute website sounds in silent mode, so use the silent flash alarm or turn the ringer on.</p>
<p>Need longer? The <a href="/timers/15-minute-timer">15 minute timer</a> suits stand-ups and short naps, and the <a href="/timers/25-minute-timer">25 minute timer</a> is the classic Pomodoro work session.</p>`,
  faqs: [
    { q: 'How do I set a 2 minute timer?', a: 'Open this page and press Start or the space bar. The countdown runs from 2:00 to 0:00, then an alarm plays and the display flashes.' },
    { q: 'How many seconds are in 2 minutes?', a: '120 seconds.' },
    { q: 'How long should I brush my teeth?', a: 'The American Dental Association recommends two minutes, twice a day, with a fluoride toothpaste. Spending about 30 seconds on each quarter of the mouth is an easy way to cover every area.' },
    { q: 'How many words is a 2 minute speech?', a: 'Usually about 260 to 320 words, based on a speaking pace of roughly 130 to 160 words per minute. Time yourself, because pace varies from person to person.' },
    { q: 'Can I repeat the 2 minute timer?', a: 'Yes. When the alarm rings, press Restart to run another two minutes straight away.' },
  ],
  sources: [
    { name: 'American Dental Association, Toothbrushes (oral health topics)', url: 'https://www.ada.org/resources/ada-library/oral-health-topics/toothbrushes' },
  ],
};

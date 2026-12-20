import { timerWidget } from '../timer/widget.js';

export default {
  slug: 'timers/35-minute-timer',
  name: '35 Minute Timer',
  category: 'timers',
  appCategory: 'UtilitiesApplication',
  primaryKeyword: '35 minute timer',
  // Keyword cluster: every wording of the same search intent belongs to this one page.
  secondaryKeywords: ['35 minutes timer', 'thirty five minute timer', 'thirty-five minute timer', 'timer 35 minutes', 'timer 35 minute',
    'timer for 35 minutes', 'set a timer for 35 minutes', '35 min timer', '35 minute countdown'],
  country: 'every country',
  blurb: 'A thirty-five minute countdown with alarm for SAT Math and ACT English practice, baking and focused work.',
  reviewCycle: 'stable',
  published: '2026-12-18',
  updated: '2026-12-21',
  layout: 'wide',
  title: '35 Minute Timer: Free Countdown for SAT and ACT Practice',
  description: 'Free 35 minute timer with alarm. Time an SAT Math module or the ACT English test, a bake or a work sprint with a thirty-five minute countdown. No sign-up.',
  h1: '35 Minute Timer',
  lede: 'Press Start and this page counts down thirty-five minutes, then rings. Thirty-five minutes is the official length of each SAT Math module and of the ACT English test, so it is a natural block for timed exam practice.',
  script: '/assets/js/ui/timer.js',
  related: ['timers/30-minute-timer', 'timers/40-minute-timer', 'sat-score-calculator'],
  calculator: timerWidget({ seconds: 2100, name: '35 Minute Timer' }),
  content: `
<h2>How to run the 35 minute timer</h2>
<ol>
<li>Press <strong>Start</strong> or tap the space bar. The clock shows 35:00 and counts down second by second.</li>
<li><strong>Pause</strong> freezes the countdown; press it again to carry on from the same point.</li>
<li>At zero the alarm plays. Press <strong>Stop alarm</strong>, then <strong>Reset</strong> (or R) to load 35:00 again.</li>
</ol>
<p>The ring around the digits empties as time passes, so a glance tells you roughly how much of the block is left without reading the numbers.</p>

<figure class="art"><img src="/assets/img/timers/35-minute-timer.svg" alt="35 minute timer clock face with thirty-five minutes of the dial shaded" width="400" height="400" loading="lazy"><figcaption>Thirty-five minutes shades the dial from 12 round to the 7, a little over half the face.</figcaption></figure>

<h2>Timer for 35 minutes: SAT and ACT practice</h2>
<p>Two of the best-known US admissions tests use exactly this length. On the digital SAT, the Math section is split into two modules, and the College Board allows thirty-five minutes for each one, 70 minutes in total, with 22 questions per module. On the ACT, the English test lasts 35 minutes and contains 50 questions, according to ACT's own description of the test sections.</p>
<p>Practising against the real limit is the simplest way to find out whether your pacing holds up. A few ways to use the countdown:</p>
<ul>
<li><strong>One SAT Math module per run.</strong> Twenty-two questions in that window works out at about 1 minute 35 seconds each. Glance at the clock after question 11: if more than half the time has gone, you are behind.</li>
<li><strong>ACT English drills.</strong> Fifty questions in the same span is 42 seconds a question, so this section rewards quick decisions. Mark the ones you skip and return to them if time remains.</li>
<li><strong>Back-to-back modules.</strong> Press Reset straight after the alarm to run the second SAT Math module with no gap, just as on test day.</li>
</ul>
<p>Once you have marked a practice paper, the <a href="/sat-score-calculator">SAT score calculator</a> and the <a href="/act-score-calculator">ACT score calculator</a> turn raw answers into an estimated score.</p>

<h2>Other good uses for thirty-five minutes</h2>
<p>Outside exam prep, thirty-five minutes is long enough to finish something substantial but short enough to start without dreading it. Typical examples include a batch of muffins or a tray of roasting vegetables, a tidy of one room, a run or bike ride before work, or a first draft of a short report. Many recipes give a range of baking times, so set the timer for the low end and check doneness when it rings, adding a minute at a time with <strong>+1 min</strong>.</p>
<p>It also suits work sprints for people who find 25 minutes too short and 45 too long. Choose one task, silence notifications, and stop when the alarm sounds. A five-minute break then brings the cycle to forty minutes, so three rounds fit into a two-hour morning.</p>

<h2>35 minutes converted</h2>
<div class="table-scroll"><table><thead><tr><th>Thirty-five minutes equals</th><th class="num">Value</th></tr></thead><tbody>
<tr><td>Seconds</td><td class="num">2,100</td></tr>
<tr><td>Hours (decimal)</td><td class="num">0.5833 (seven twelfths)</td></tr>
<tr><td>Share of an hour</td><td class="num">58.3%</td></tr>
<tr><td>Minutes short of an hour</td><td class="num">25</td></tr>
<tr><td>Time per question, SAT Math module (22 questions)</td><td class="num">about 1 min 35 s</td></tr>
<tr><td>Time per question, ACT English (50 questions)</td><td class="num">42 s</td></tr>
<tr><td>Angle on a clock dial</td><td class="num">210°</td></tr>
</tbody></table></div>

<h2>Set a timer for 35 minutes on any device</h2>
<p>For a mock test, put a laptop at the front of the room and press F for full screen; the digits are large enough to read from a desk several metres away. Choose the silent flash alarm if other people are still working. On a phone, keep the screen awake and check that silent mode is off, because some phones mute web audio. The countdown is calculated from your device clock, so switching to another tab does not slow it down. If you log study or work hours, one session is 0.58 of an hour; the <a href="/time-card-calculator">time card calculator</a> adds several sessions together.</p>
<p>For a slightly different length, try the <a href="/timers/30-minute-timer">30 minute timer</a> or the <a href="/timers/40-minute-timer">40 minute timer</a>, or browse every length on the <a href="/timers">online timers</a> page.</p>`,
  faqs: [
    { q: 'How do I set a 35 minute timer?', a: 'Press Start or the space bar on this page. The countdown begins at 35:00 and an alarm plays when it reaches zero.' },
    { q: 'How long is each SAT Math module?', a: 'The College Board gives 35 minutes for each of the two digital SAT Math modules, 70 minutes in total. Students approved for extended time get longer.' },
    { q: 'How long is the ACT English test?', a: 'ACT lists the English test as 35 minutes for 50 questions, which is 42 seconds per question on average.' },
    { q: 'How many seconds are in 35 minutes?', a: '2,100 seconds. As a decimal, that is 0.5833 of an hour, or seven twelfths.' },
    { q: 'Does the timer keep running in a background tab?', a: 'Yes. The finish time is fixed from your device clock when you press Start, so the countdown stays accurate and the alarm still sounds while the tab is open.' },
  ],
  sources: [
    { name: 'College Board SAT Suite, Math alignment: test length and time per module', url: 'https://satsuite.collegeboard.org/k12-educators/about/alignment/math' },
    { name: 'ACT, ACT Exam Sections, Structure and Timing', url: 'https://act.org/content/act/en/products-and-services/the-act/test-preparation/act-exam-sections-and-structure.html' },
  ],
};

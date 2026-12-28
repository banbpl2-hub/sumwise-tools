import { timerWidget } from '../timer/widget.js';

export default {
  // 2026-12-28: hidden from Google (noindex, out of sitemap) during the indexing recovery; page stays live.
  noindex: true,
  slug: 'timers/3-hour-timer',
  name: '3 Hour Timer',
  category: 'timers',
  appCategory: 'UtilitiesApplication',
  primaryKeyword: '3 hour timer',
  // Keyword cluster: every wording of the same search intent belongs to this one page.
  secondaryKeywords: ['3 hours timer', 'three hour timer', 'three hours timer', 'timer 3 hours', 'timer 3 hour', 'timer for 3 hours',
    'set a timer for 3 hours', '3 hr timer', '3 hour countdown', '180 minute timer', 'timer 180 minutes'],
  country: 'every country',
  blurb: 'A three hour countdown with alarm for bar exam MBE practice sessions, long study or work blocks and anything with a three-hour limit.',
  reviewCycle: 'stable',
  published: '2026-12-19',
  updated: '2026-12-19',
  layout: 'wide',
  title: '3 Hour Timer: Free Countdown for Long Exams and Tasks',
  description: 'Free 3 hour timer with alarm. Count down 180 minutes for a full MBE practice session, a long study or work block, or a three-hour limit. No sign-up.',
  h1: '3 Hour Timer',
  lede: 'Press Start and this page counts down three hours, then rings. That is the length of each half of the Multistate Bar Examination, and a sensible ceiling for one long stretch of study or work.',
  script: '/assets/js/ui/timer.js',
  related: ['timers/2-hour-timer', 'timers/60-minute-timer', 'time-card-calculator'],
  calculator: timerWidget({ seconds: 10800, name: '3 Hour Timer' }),
  content: `
<h2>Starting the 3 hour timer</h2>
<ol>
<li>Press <strong>Start</strong> or hit the space bar. The display reads 3:00:00 and counts down in hours, minutes and seconds.</li>
<li>Need to step away? <strong>Pause</strong> holds the remaining time until you press it again.</li>
<li>When the alarm sounds, press <strong>Stop alarm</strong>. <strong>Reset</strong> (or the R key) loads the full countdown again.</li>
</ol>
<p>Over a wait this long, the progress ring is more useful than the digits: when it is two-thirds empty you have one hour left, and when a single sliver remains you are into the last fifteen minutes.</p>

<figure class="art"><img src="/assets/img/timers/3-hour-timer.svg" alt="3 hour timer clock face with a quarter of a twelve hour dial shaded" width="400" height="400" loading="lazy"><figcaption>On a twelve-hour dial, three hours covers exactly one quarter of the face, from 12 round to the 3.</figcaption></figure>

<h2>Timer for 3 hours: bar exam MBE practice</h2>
<p>Law graduates preparing for the bar exam meet this length head-on. The National Conference of Bar Examiners describes the Multistate Bar Examination (MBE) as a six-hour, 200-question multiple-choice exam, split into a morning and an afternoon session of three hours each, with 100 questions per session and no scheduled breaks inside either session.</p>
<p>Sitting a full 100-question set against the real clock shows whether your pace survives fatigue, which short drills cannot tell you. Some practical points:</p>
<ul>
<li><strong>Pace.</strong> 100 questions in 180 minutes is 1 minute 48 seconds per question. A useful checkpoint is question 34 at the one-hour mark and question 67 at the two-hour mark.</li>
<li><strong>No breaks.</strong> Because the real sessions have none, do not pause the countdown during a full practice run. Use Pause only if you are interrupted for something unrelated.</li>
<li><strong>Two sessions, one day.</strong> To rehearse test day, run the clock once in the morning, take a lunch break, then press Reset and run it again in the afternoon.</li>
</ul>
<p>Check your own jurisdiction's format before you plan your study: NCBE says most jurisdictions will move from the MBE, MEE and MPT to the NextGen bar exam between July 2026 and July 2028.</p>

<h2>Other things that take three hours</h2>
<p>Three hours is roughly half a working morning or a long afternoon, so this countdown suits any task that needs a firm end point rather than a vague "later". Common examples include a long hike or bike ride where you want to know when to turn back, a half-day shift or volunteer slot, a gaming or screen-time session with an agreed stop, a stretch of deep work on one project, or a parking space with a three-hour limit. For things that set their own time on a label, such as a product's drying or curing time, follow the label and use the timer as a reminder.</p>

<h2>Splitting a three-hour block</h2>
<p>Few people concentrate well for 180 minutes straight. If you are not practising for an exam that forbids breaks, it often helps to break the block into smaller pieces and leave this clock running in the background as the overall deadline:</p>
<div class="table-scroll"><table><thead><tr><th>Split</th><th>Work</th><th>Breaks</th></tr></thead><tbody>
<tr><td>Two long sessions</td><td>2 × 85 min</td><td>One 10 min break</td></tr>
<tr><td>Three one-hour rounds</td><td>3 × 50 min</td><td>Three 10 min breaks</td></tr>
<tr><td>Four 40-minute sprints</td><td>4 × 40 min</td><td>Four 5 min breaks</td></tr>
<tr><td>Six Pomodoro cycles</td><td>6 × 25 min</td><td>Six 5 min breaks</td></tr>
</tbody></table></div>
<p>For the shorter pieces, open a second tab with the <a href="/timers/25-minute-timer">25 minute timer</a> or the <a href="/timers/60-minute-timer">60 minute timer</a> and keep this page as the master clock.</p>

<h2>3 hours converted</h2>
<div class="table-scroll"><table><thead><tr><th>3 hours equals</th><th class="num">Value</th></tr></thead><tbody>
<tr><td>Minutes</td><td class="num">180</td></tr>
<tr><td>Seconds</td><td class="num">10,800</td></tr>
<tr><td>Share of a day</td><td class="num">1/8 (12.5%)</td></tr>
<tr><td>Share of a 40-hour work week</td><td class="num">7.5%</td></tr>
<tr><td>Quarter-hours</td><td class="num">12</td></tr>
<tr><td>Time per question, 100-question MBE session</td><td class="num">1 min 48 s</td></tr>
<tr><td>Angle on a 12-hour dial</td><td class="num">90°</td></tr>
</tbody></table></div>

<h2>Set a timer for 3 hours on any device</h2>
<p>The biggest risk over a long countdown is the device going to sleep. On a laptop, plug in the charger and check that the sleep setting is longer than three hours; on a phone, the page asks the screen to stay awake where the browser allows it, but battery saver can override that request. Some phones mute web audio in silent mode, so test the alarm with <strong>Test sound</strong> in Settings first, or pick the flash-only option if you can keep the screen in view. The finish time is fixed from your device clock when you press Start, so a background tab does not make the countdown run slow. If the session counts as paid or billable time, the <a href="/time-card-calculator">time card calculator</a> totals your hours.</p>
<p>Want something shorter? Try the <a href="/timers/2-hour-timer">2 hour timer</a>, or see every length on the <a href="/timers">online timers</a> page.</p>`,
  faqs: [
    { q: 'How do I set a 3 hour timer?', a: 'Press Start or the space bar on this page. The countdown begins at 3:00:00 and an alarm plays when it reaches zero.' },
    { q: 'How many minutes and seconds are in three hours?', a: '180 minutes, or 10,800 seconds. Three hours is one eighth of a day.' },
    { q: 'How long is each MBE session?', a: 'NCBE says the MBE is split into a morning and an afternoon session of three hours each, with 100 questions per session and no scheduled breaks during either one.' },
    { q: 'How much time do I get per MBE question?', a: 'An average of 1 minute 48 seconds: 180 minutes divided by 100 questions.' },
    { q: 'Will the alarm still ring if my computer sleeps?', a: 'The countdown itself stays accurate, but a sleeping laptop or locked phone may not play sound. Keep the device awake and plugged in, or set your phone clock as a backup.' },
  ],
  sources: [
    { name: 'National Conference of Bar Examiners, Multistate Bar Examination (MBE)', url: 'https://www.ncbex.org/exams/mbe' },
  ],
};

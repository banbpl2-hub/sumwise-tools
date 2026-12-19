import { timerWidget } from '../timer/widget.js';

export default {
  slug: 'timers/12-minute-timer',
  name: '12 Minute Timer',
  category: 'timers',
  appCategory: 'UtilitiesApplication',
  primaryKeyword: '12 minute timer',
  // Keyword cluster: every wording of the same search intent belongs to this one page.
  secondaryKeywords: ['12 minutes timer', 'twelve minute timer', 'twelve minutes timer', 'timer 12 minute', 'timer 12 minutes',
    'timer for 12 minutes', 'time for 12 minutes', 'set a timer for 12 minutes', 'set timer 12 minutes', '12 min timer', '12 minute countdown'],
  country: 'every country',
  blurb: 'A twelve minute countdown with alarm for the Cooper run test, interval sets, quizzes and focused tasks.',
  reviewCycle: 'stable',
  published: '2026-12-15',
  updated: '2026-12-19',
  layout: 'wide',
  title: '12 Minute Timer: Free Countdown for Runs, Quizzes and Tasks',
  description: 'Free 12 minute timer with alarm. Run a twelve minute countdown for the Cooper run test, an interval session, a class quiz or a focused task. Full screen, no sign-up.',
  h1: '12 Minute Timer',
  lede: 'Press Start and this page counts down twelve minutes, then sounds an alarm. It is the length of the classic Cooper running test and a handy block for intervals, quizzes and short bursts of work.',
  script: '/assets/js/ui/timer.js',
  related: ['timers/11-minute-timer', 'timers/13-minute-timer', 'time-card-calculator'],
  calculator: timerWidget({ seconds: 720, name: '12 Minute Timer' }),
  content: `
<h2>Starting the 12 minute timer</h2>
<ol>
<li>Press <strong>Start</strong> or the space bar and the display runs down from 12:00.</li>
<li>Press <strong>+1 min</strong> while it is running if you need a little extra, or <strong>Pause</strong> to hold the time where it is.</li>
<li>When it reaches zero, the alarm rings and a “Time’s up” box appears. Press <strong>Stop alarm</strong>, then <strong>Reset</strong> to load 12:00 again.</li>
</ol>
<p>To use a nearby length such as 11:30 or 12m 30s, type it into Settings and press Enter.</p>

<figure class="art"><img src="/assets/img/timers/12-minute-timer.svg" alt="12 minute timer clock face with one fifth of the dial shaded" width="400" height="400" loading="lazy"><figcaption>Twelve minutes covers one fifth of the hour, from the 12 round to the 2 and a bit beyond.</figcaption></figure>

<h2>Timer for 12 minutes: the Cooper run test</h2>
<p>In January 1968, Dr Kenneth Cooper published a simple fitness test in the <em>Journal of the American Medical Association</em>: run and cover as much distance as you can in 12 minutes. The Cooper Institute explains that he designed it as a cheap, quick alternative to laboratory treadmill testing, and that it was checked against lab results from 115 US Air Force officers and airmen. Law enforcement, fire service and military groups around the world have since used 12-minute run results as one of their hiring criteria.</p>
<p>To try it, warm up first, start this timer as you set off on a track or a measured route, and keep going at the best pace you can hold until the alarm. Note the distance. Repeating the test every couple of months, on the same course and in similar weather, gives you a simple way to see whether your fitness is improving. The Cooper Institute suggests that less active people choose a walking test instead, so build up gradually if running is new to you.</p>

<h2>More ways to use twelve minutes</h2>
<h3>Interval sessions</h3>
<p>Twelve minutes divides neatly. It holds three four-minute Tabata-style rounds, twelve one-minute “every minute on the minute” sets, or six two-minute efforts. Keep this timer as the overall clock while you count rounds.</p>
<h3>Quizzes and timed questions</h3>
<p>For a short test in class or a practice section at home, twelve minutes is long enough for a handful of questions with time to check answers. Show the countdown full screen so the whole room can see it.</p>
<h3>Starting a task you are putting off</h3>
<p>Commit to just twelve minutes on the job you are avoiding, such as an email backlog or a pile of paperwork. When the alarm goes, decide whether to stop or carry on. Often the hardest part was starting.</p>

<p>Prefer a walk to a run? The <a href="/timers/11-minute-timer">11 minute timer</a> is set up for the daily brisk walk from the Cambridge physical activity study.</p>

<h2>Twelve minutes in other units</h2>
<div class="table-scroll"><table><thead><tr><th>12 minutes equals</th><th class="num">Value</th></tr></thead><tbody>
<tr><td>Seconds</td><td class="num">720</td></tr>
<tr><td>Hours (decimal)</td><td class="num">0.2 exactly</td></tr>
<tr><td>Share of an hour</td><td class="num">20%</td></tr>
<tr><td>Four-minute rounds</td><td class="num">3</td></tr>
<tr><td>Angle on a clock dial</td><td class="num">72°</td></tr>
</tbody></table></div>

<h2>Set a timer for 12 minutes on your phone or computer</h2>
<p>The timer runs from your device clock, so it remains accurate while the tab sits in the background. On a running track, keep the phone screen awake in your hand or an armband so the alarm is not muted by a locked screen, and choose the beep sound, which is easiest to hear outdoors. At a desk, the line under the digits shows the exact time the countdown will end. Because 12 minutes is exactly 0.2 hours, it is also easy to record on a timesheet; the <a href="/time-card-calculator">time card calculator</a> adds up decimal hours for you.</p>
<p>Need a bit longer? Use the <a href="/timers/15-minute-timer">15 minute timer</a>. For half the time, try the <a href="/timers/6-minute-timer">6 minute timer</a>. The <a href="/timers">online timers</a> page lists the rest.</p>`,
  faqs: [
    { q: 'How do I set a 12 minute timer?', a: 'Press Start or the space bar on this page. It counts down from 12:00 and plays an alarm at zero.' },
    { q: 'How many seconds are in 12 minutes?', a: '720 seconds. Twelve minutes is exactly 0.2 hours, or one fifth of an hour.' },
    { q: 'What is the Cooper 12-minute run test?', a: 'A fitness test published by Dr Kenneth Cooper in JAMA in 1968: you run as far as you can in 12 minutes and record the distance.' },
    { q: 'Can I add time while the timer is running?', a: 'Yes. Press +1 min to add a minute without stopping the countdown.' },
    { q: 'Does the timer keep working in another tab?', a: 'Yes. It uses the device clock, so it stays accurate in the background as long as the device is awake.' },
  ],
  sources: [
    { name: 'The Cooper Institute, 50 Years of the Cooper 12-Minute Run', url: 'https://www.cooperinstitute.org/blog/50-years-of-the-cooper-12-minute-run' },
  ],
};

import { timerWidget } from '../timer/widget.js';

export default {
  // 2026-12-28: hidden from Google (noindex, out of sitemap) during the indexing recovery; page stays live.
  noindex: true,
  slug: 'timers/6-minute-timer',
  name: '6 Minute Timer',
  category: 'timers',
  appCategory: 'UtilitiesApplication',
  primaryKeyword: '6 minute timer',
  // Keyword cluster: every wording of the same search intent belongs to this one page.
  secondaryKeywords: ['6 minutes timer', '6-minute timer', 'six minute timer', 'six minutes timer', 'timer 6 minutes', 'timer 6 minute',
    'timer for 6 minutes', 'time 6 minutes', 'time for 6 minutes', 'set a timer for 6 minutes', 'set timer 6 minutes', '6 min timer',
    '6 minute countdown'],
  country: 'every country',
  blurb: 'A six minute countdown with alarm for walk tests, billing in tenths of an hour, short presentations and kitchen jobs.',
  reviewCycle: 'stable',
  published: '2026-12-15',
  updated: '2026-12-15',
  layout: 'wide',
  title: '6 Minute Timer: Free Six Minute Countdown and Alarm',
  description: 'Free 6 minute timer with alarm. Count down six minutes, exactly one tenth of an hour, for walking practice, timed talks, billing blocks or cooking. No sign-up.',
  h1: '6 Minute Timer',
  lede: 'Press Start for a six minute countdown that rings at zero. Six minutes is exactly one tenth of an hour, which makes it a tidy unit for timesheets as well as for walks, short talks and kitchen jobs.',
  script: '/assets/js/ui/timer.js',
  related: ['timers/7-minute-timer', 'timers/2-minute-timer', 'time-card-calculator'],
  calculator: timerWidget({ seconds: 360, name: '6 Minute Timer' }),
  content: `
<h2>How to run a 6 minute countdown</h2>
<ol>
<li>Press <strong>Start</strong> or tap the space bar. The display counts down from 6:00.</li>
<li>The small line under the digits shows the clock time the countdown will end, so you can tell a group exactly when to be back.</li>
<li>When the alarm sounds, press <strong>Stop alarm</strong>. <strong>Reset</strong> (or the R key) returns the clock to 6:00 without starting it, ready for the next person.</li>
</ol>
<p>Want a different length? Open Settings and type something like 5:30 or 6m 15s, then press Enter.</p>

<figure class="art"><img src="/assets/img/timers/6-minute-timer.svg" alt="6 minute timer clock face with one tenth of the dial shaded" width="400" height="400" loading="lazy"><figcaption>Six minutes is exactly one tenth of the dial, a 36-degree slice of the hour.</figcaption></figure>

<h2>Timer for 6 minutes: where this length comes up</h2>
<h3>The six-minute walk test</h3>
<p>Doctors and physiotherapists use a standard six-minute walk test. The American Thoracic Society’s 2002 guidelines describe it as measuring the distance a patient can walk quickly on a flat, hard surface in six minutes, along a 30-metre (100-foot) course marked with turnaround cones. Its main use is tracking how people with moderate to severe heart or lung disease respond to treatment.</p>
<p>The clinical test follows a strict script, with trained staff, standard instructions and safety checks, so a home version is not a substitute. Many people still like to walk a known loop for six minutes now and then to see how far they get. If you do, keep the route and the conditions the same each time so the numbers are comparable, and stop if you feel unwell.</p>
<h3>Billing and logging time in tenths</h3>
<p>Because 6 minutes is 0.1 of an hour, many professionals who record time in tenths of an hour treat six minutes as the smallest unit on a timesheet. Running this timer for a quick call or task makes it easy to log as 0.1. To add up a week of hours, the <a href="/time-card-calculator">time card calculator</a> converts clock times into decimal hours.</p>
<h3>Short presentations</h3>
<p>A PechaKucha talk uses 20 slides shown for 20 seconds each, which comes to 6 minutes 40 seconds. Six minutes is also a common limit for class presentations and pitch practice. Run the timer while you rehearse and note where you are when it rings.</p>
<h3>Small kitchen jobs</h3>
<p>Some cooks boil eggs for around six minutes for a set white and soft yolk, and many small pastas and grains cook in a similar time. Packets and stoves differ, so go by the instructions you have and check before serving.</p>

<h2>Six minutes in other units</h2>
<div class="table-scroll"><table><thead><tr><th>6 minutes equals</th><th class="num">Value</th></tr></thead><tbody>
<tr><td>Seconds</td><td class="num">360</td></tr>
<tr><td>Hours (decimal)</td><td class="num">0.1 exactly</td></tr>
<tr><td>Share of an hour</td><td class="num">10%</td></tr>
<tr><td>Angle on a clock dial</td><td class="num">36°</td></tr>
<tr><td>Share of a day</td><td class="num">1/240</td></tr>
</tbody></table></div>

<h2>Set a timer for 6 minutes on a phone, tablet or PC</h2>
<p>The countdown uses your device’s clock rather than counting ticks, so it does not drift when the tab is hidden. For a walking loop, start it with the phone in your hand and keep the screen on so the alarm can play; some phones silence web pages once the screen locks. In a classroom, press the full-screen button so the digits fill the projector. If the sound needs to carry, choose the bell alarm in Settings.</p>
<p>For a quicker block use the <a href="/timers/2-minute-timer">2 minute timer</a>, or step up to the <a href="/timers/7-minute-timer">7 minute timer</a>. All lengths are on the <a href="/timers">online timers</a> page.</p>`,
  faqs: [
    { q: 'How do I set a 6 minute timer?', a: 'Open this page and press Start or the space bar. It counts down from 6:00 and an alarm sounds at zero.' },
    { q: 'How many seconds are in 6 minutes?', a: '360 seconds. Six minutes is exactly 0.1 hours.' },
    { q: 'What is the six-minute walk test?', a: 'A clinical test that measures how far a person can walk quickly on a flat, hard surface in six minutes, usually on a 30-metre course. Guidelines were published by the American Thoracic Society in 2002.' },
    { q: 'Why is 6 minutes used for billing?', a: 'Six minutes is one tenth of an hour, so people who record time in tenths log each six-minute block as 0.1 hours.' },
    { q: 'Can I see when the timer will finish?', a: 'Yes. While it runs, the line under the digits shows the clock time the countdown will end.' },
  ],
  sources: [
    { name: 'American Thoracic Society, ATS Statement: Guidelines for the Six-Minute Walk Test (2002)', url: 'https://thoracic.org/statements/resources/pfet/sixminute.pdf' },
  ],
};

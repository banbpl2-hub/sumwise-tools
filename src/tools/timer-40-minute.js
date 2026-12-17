import { timerWidget } from '../timer/widget.js';

export default {
  slug: 'timers/40-minute-timer',
  name: '40 Minute Timer',
  category: 'timers',
  appCategory: 'UtilitiesApplication',
  primaryKeyword: '40 minute timer',
  // Keyword cluster: every wording of the same search intent belongs to this one page.
  secondaryKeywords: ['40 minutes timer', '40-minute timer', 'forty minute timer', 'forty minutes timer', 'timer 40 minute', 'timer 40 minutes',
    'timer for 40 minute', 'timer for 40 minutes', 'timer : 40 minutes', 'set a timer for 40 minutes', '40 min timer', '40 minute countdown'],
  country: 'every country',
  blurb: 'A forty minute countdown with alarm for study blocks, lessons, practice games and anything that runs two thirds of an hour.',
  reviewCycle: 'stable',
  published: '2026-12-16',
  updated: '2026-12-16',
  layout: 'wide',
  title: '40 Minute Timer: Free Countdown for Study and Basketball',
  description: 'Free 40 minute timer with alarm. Count down forty minutes for a study block, a lesson, a practice basketball game or a slow-cooked dish. Full screen, no sign-up.',
  h1: '40 Minute Timer',
  lede: 'Press Start and this page counts down forty minutes, then rings. Forty minutes is two thirds of an hour: long enough for deep work or a full game, short enough to leave room for a break before the hour is out.',
  script: '/assets/js/ui/timer.js',
  related: ['timers/35-minute-timer', 'timers/45-minute-timer', 'time-card-calculator'],
  calculator: timerWidget({ seconds: 2400, name: '40 Minute Timer' }),
  content: `
<h2>How to run the 40 minute timer</h2>
<ol>
<li>Press <strong>Start</strong> (or tap the space bar). The display begins at 40:00 and the ring shrinks as the minutes pass.</li>
<li>Need to step away? <strong>Pause</strong> freezes the countdown; press it again to carry on from the same second.</li>
<li>At zero the alarm sounds and a “Time’s up” message appears. <strong>Stop alarm</strong> silences it and <strong>Reset</strong> puts 40:00 back on the clock.</li>
</ol>
<p>If forty is not quite right today, open Settings and type a length such as 38:00 or 42m. Add a label like “Revision” or “Scrimmage” so everyone knows what the countdown is for.</p>

<figure class="art"><img src="/assets/img/timers/40-minute-timer.svg" alt="40 minute timer dial with two thirds of the clock face shaded" width="400" height="400" loading="lazy"><figcaption>Forty minutes fills two thirds of the dial, from the 12 round to the 8.</figcaption></figure>

<h2>Timer for 40 minutes: the length of an international basketball game</h2>
<p>Forty minutes of playing time is the standard length of a basketball game outside the NBA. FIBA, the sport’s world governing body, says the game is usually played in four 10-minute quarters, with a 5-minute overtime if the score is level. The Olympic rules guide on olympics.com adds that the WNBA uses the same four 10-minute quarters, so WNBA and international games last 40 minutes, compared with 48 minutes in the NBA.</p>
<p>The clock in a real game stops for fouls, timeouts and free throws, so a 40-minute game takes much longer on the wall clock. For a pickup game, a practice scrimmage or a school PE session, a running clock is simpler: start this timer at tip-off and play until the alarm. If you want quarters, use four 10-minute runs instead, resetting the custom time to 10:00 between them.</p>

<h2>Other good jobs for a forty minute countdown</h2>
<h3>A long study or writing session</h3>
<p>Short sprints suit routine jobs, but reading a dense chapter or drafting an essay often needs more time to get going. A 40-minute block leaves enough room to settle in and still finish with a clear stopping point. Follow it with a proper break of 10 to 20 minutes, stand up and move, and you have a rhythm that fits neatly into an hour.</p>
<h3>Lessons, tutoring and music practice</h3>
<p>Plenty of one-to-one lessons are booked in 40-minute slots. Running a visible countdown helps a tutor or music teacher pace warm-ups, new material and a recap without checking a watch. Students practising at home can use it the same way: scales and technique first, the piece in the middle, something enjoyable at the end.</p>
<h3>The oven and the slow cooker</h3>
<p>Many traybakes, roast vegetables and casseroles need around 40 minutes. Follow the time in your recipe, and use a food thermometer for meat rather than relying on the clock alone.</p>
<h3>Meetings with a hard stop</h3>
<p>Booking 40 minutes instead of a full hour is a simple way to give people back time between calls. Share the timer link with the group so everyone can see how long is left.</p>

<h2>40 minutes converted</h2>
<div class="table-scroll"><table><thead><tr><th>40 minutes equals</th><th class="num">Value</th></tr></thead><tbody>
<tr><td>Seconds</td><td class="num">2,400</td></tr>
<tr><td>Hours (decimal)</td><td class="num">0.667 (two thirds)</td></tr>
<tr><td>Share of an hour</td><td class="num">66.7%</td></tr>
<tr><td>10-minute quarters</td><td class="num">4</td></tr>
<tr><td>20-minute halves</td><td class="num">2</td></tr>
<tr><td>Angle on a clock dial</td><td class="num">240°</td></tr>
</tbody></table></div>

<h2>Set a timer for 40 minutes on a phone, laptop or classroom screen</h2>
<p>For a session this long, plug in a phone or laptop so a low battery does not end the countdown early. The timer is worked out from your device clock, so it keeps correct time in a background tab while you work in other windows; just keep the device awake and the volume up. On a projector or smart board, press F for full screen so the digits are readable from the back of a room. Logging tutoring or freelance hours? Forty minutes is 0.67 of an hour, and the <a href="/time-card-calculator">time card calculator</a> converts and totals sessions like this for you.</p>
<p>Want five more minutes of focus? Try the <a href="/timers/45-minute-timer">45 minute timer</a>. For a shorter block, open the <a href="/timers/30-minute-timer">30 minute timer</a>, or see every length on the <a href="/timers">online timers</a> page.</p>`,
  faqs: [
    { q: 'How do I start a 40 minute timer?', a: 'Press Start or the space bar on this page. The countdown begins at 40:00 and an alarm rings when it reaches zero.' },
    { q: 'How many seconds are in 40 minutes?', a: '2,400 seconds. Forty minutes is two thirds of an hour, or about 0.67 hours.' },
    { q: 'How long is a basketball game under FIBA rules?', a: 'FIBA says a game is usually four 10-minute quarters, 40 minutes of playing time, with 5-minute overtime periods if tied. The NBA plays 48 minutes.' },
    { q: 'Can I pause the timer and come back to it?', a: 'Yes. Press Pause to hold the remaining time, then press it again to resume from the same point.' },
    { q: 'Will the alarm still ring if I switch tabs?', a: 'Yes. The countdown is based on your device clock, so it stays accurate in the background as long as the tab stays open and the device stays awake.' },
  ],
  sources: [
    { name: 'FIBA, Basketball (About FIBA): four 10-minute quarters and 5-minute overtime', url: 'https://about.fiba.basketball/en/our-sport/basketball' },
    { name: 'Olympics.com, Olympic Basketball 101: key terms, definitions and rules', url: 'https://www.olympics.com/ioc/news/olympic-basketball-101-terms-definitions-rules' },
  ],
};

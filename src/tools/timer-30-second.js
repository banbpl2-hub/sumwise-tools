import { timerWidget } from '../timer/widget.js';

export default {
  slug: 'timers/30-second-timer',
  name: '30 Second Timer',
  category: 'timers',
  appCategory: 'UtilitiesApplication',
  primaryKeyword: '30 second timer',
  // Keyword cluster: every wording of the same search intent belongs to this one page.
  secondaryKeywords: ['30 seconds timer', 'thirty second timer', 'thirty seconds timer', 'timer 30 seconds', 'timer for 30 seconds',
    'set a timer for 30 seconds', '30 sec timer', '30 second countdown', 'half a minute timer'],
  country: 'every country',
  blurb: 'A half-minute countdown with alarm for hand rubs, quick drills, rest gaps and fast-paced games.',
  reviewCycle: 'stable',
  published: '2026-12-16',
  updated: '2026-12-16',
  layout: 'wide',
  title: '30 Second Timer: Free Countdown for Drills and Quick Rests',
  description: 'Free 30 second timer with alarm. Count down half a minute for a hand rub, an exercise hold, a rest between sets or a party game round. One click, no sign-up.',
  h1: '30 Second Timer',
  lede: 'Press Start and this page counts down thirty seconds, then sounds an alarm. Half a minute goes quickly, so the timer is built to start in one tap and reset just as fast for the next round.',
  script: '/assets/js/ui/timer.js',
  related: ['timers/2-minute-timer', 'timers/7-minute-timer', 'time-card-calculator'],
  calculator: timerWidget({ seconds: 30, name: '30 Second Timer' }),
  content: `
<h2>Using the 30 second timer</h2>
<ol>
<li>Tap <strong>Start</strong> or press the space bar. The display drops from 0:30 one second at a time.</li>
<li>When it hits 0:00 you hear the alarm and see a “Time’s up” message. Press <strong>Restart</strong> to run another thirty seconds straight away, or <strong>Stop alarm</strong> to finish.</li>
<li>Press R at any time to jump back to 0:30 without starting.</li>
</ol>
<p>For drills that need a slightly different gap, type 20s, 45s or 1:15 into Settings and press Enter. The <strong>+1 min</strong> button turns a half-minute into a minute and a half in one press.</p>

<figure class="art"><img src="/assets/img/timers/30-second-timer.svg" alt="30 second timer dial showing half of a one-minute sweep shaded" width="400" height="400" loading="lazy"><figcaption>On a one-minute dial, thirty seconds is exactly half a turn, from the 12 down to the 6.</figcaption></figure>

<h2>Timer for 30 seconds: hand rub and hand washing</h2>
<p>Thirty seconds is the upper end of the time the World Health Organization gives for cleaning hands with an alcohol-based rub. The WHO brochure <em>Hand Hygiene: Why, How and When?</em> lists the duration of the entire hand rub procedure as 20 to 30 seconds, covering every surface of both hands. Scotland’s National Infection Prevention and Control Manual gives the same 20 to 30 seconds.</p>
<p>Washing with soap and water takes longer. The same WHO brochure puts the whole hand wash at 40 to 60 seconds, so for soap and water run this timer twice, or set a one-minute countdown instead. Teaching children? Put the timer on a tablet near the sink and let them try to keep rubbing until the alarm.</p>

<h2>Quick uses for a thirty second countdown</h2>
<h3>Exercise holds and short rests</h3>
<p>A wall sit, a plank or a balance hold on one leg are common 30-second exercises, and half a minute is also a typical rest gap in circuit training. Leave the beep sound selected; it cuts through music better than the chime.</p>
<h3>Speaking and pitching practice</h3>
<p>Can you explain your job, your project or your idea in thirty seconds? Start the timer, talk, and stop when it rings. Doing this a few times is a fast way to find the sentence that matters most.</p>
<h3>Party games and classroom rounds</h3>
<p>Word-guessing, drawing and “name as many as you can” games often use thirty-second turns. Put the timer full screen so the whole group sees the last seconds tick away, and press Restart between players.</p>
<h3>Small kitchen jobs</h3>
<p>Microwave a mug of milk in short bursts and stir between them, or time the last moments of toasting spices so they do not burn.</p>

<h2>Half a minute in other units</h2>
<div class="table-scroll"><table><thead><tr><th>30 seconds equals</th><th class="num">Value</th></tr></thead><tbody>
<tr><td>Minutes</td><td class="num">0.5</td></tr>
<tr><td>Hours (decimal)</td><td class="num">0.00833</td></tr>
<tr><td>Rounds in one minute</td><td class="num">2</td></tr>
<tr><td>Rounds in one hour</td><td class="num">120</td></tr>
<tr><td>Milliseconds</td><td class="num">30,000</td></tr>
<tr><td>Angle on a one-minute dial</td><td class="num">180°</td></tr>
</tbody></table></div>

<h2>Set a timer for 30 seconds on your phone or computer</h2>
<p>With a timer this short, the first second counts. Load the page before you need it, then tap Start, or press the space bar on a keyboard. On phones, check that silent mode is off, because many handsets mute web sounds when it is on; the screen still flashes when time is up. The timer reads the device clock instead of counting ticks, so rapid restarts do not build up drift. For a group, the Share button sends a link that opens straight to this thirty-second countdown.</p>
<p>For longer blocks, open the <a href="/timers/2-minute-timer">2 minute timer</a> or the <a href="/timers/7-minute-timer">7 minute timer</a>, which suits quick circuit workouts. The <a href="/timers">online timers</a> page lists every length on the site, and the <a href="/time-card-calculator">time card calculator</a> adds up time worked once the drills are over.</p>`,
  faqs: [
    { q: 'How do I set a 30 second timer?', a: 'Press Start or the space bar on this page. It counts down from 0:30 and an alarm rings at zero.' },
    { q: 'How long should I rub my hands with hand sanitiser?', a: 'The WHO hand hygiene brochure gives 20 to 30 seconds for the whole hand rub. Washing with soap and water takes 40 to 60 seconds.' },
    { q: 'Can I repeat the 30 seconds quickly?', a: 'Yes. When the alarm rings, press Restart to begin another thirty seconds at once, or press R to reset without starting.' },
    { q: 'How do I make it 45 or 60 seconds instead?', a: 'Open Settings, type 45s or 1:00 and press Enter. You can also press +1 min while it runs.' },
    { q: 'What fraction of an hour is 30 seconds?', a: 'About 0.00833 hours, or one 120th of an hour. There are 120 thirty-second rounds in an hour.' },
  ],
  sources: [
    { name: 'World Health Organization, Hand Hygiene: Why, How and When? (brochure)', url: 'https://www.afro.who.int/sites/default/files/2017-06/Hand_Hygiene_Why_How_and_When_Brochure.pdf' },
    { name: 'National Infection Prevention and Control Manual (NHS Scotland), Appendix 2: How to Hand Rub', url: 'https://www.nipcm.hps.scot.nhs.uk/appendices/appendix-2-how-to-hand-rub/' },
  ],
};

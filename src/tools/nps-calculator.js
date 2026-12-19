export default {
  slug: 'nps-calculator',
  name: 'NPS Calculator',
  category: 'marketing-calculators',
  primaryKeyword: 'nps calculator',
  secondaryKeywords: ['net promoter score calculator', 'how to calculate nps', 'nps formula', 'net promoter score formula'],
  country: 'US · UK · CA · AU',
  reviewCycle: 'stable',
  published: '2026-12-16',
  updated: '2026-12-19',
  blurb: 'Net Promoter Score from response counts or a pasted list of 0–10 ratings, with a margin of error.',
  title: 'NPS Calculator: Net Promoter Score from Survey Results',
  description: 'Free NPS calculator. Enter promoters, passives and detractors, or paste your 0–10 scores, to get your Net Promoter Score and its margin of error.',
  h1: 'NPS Calculator',
  lede: 'Work out your Net Promoter Score from survey results. Enter how many promoters, passives and detractors you have, or paste the raw 0–10 scores and let the calculator sort them. You also get a margin of error, so you can tell whether a change is real.',
  script: '/assets/js/ui/nps.js',
  related: ['ctr-calculator', 'time-card-calculator', 'blended-rate-calculator'],
  calculator: `
<form class="panel" id="np-form" novalidate aria-labelledby="np-in">
  <h2 id="np-in">Your survey results</h2>
  <fieldset class="field" style="border:0;padding:0;margin:0 0 14px"><legend class="sr">Input type</legend>
    <div class="seg"><label><input type="radio" name="np-mode" value="counts" checked><span>Enter counts</span></label><label><input type="radio" name="np-mode" value="raw"><span>Paste scores</span></label></div></fieldset>
  <div class="row3" data-mode="counts">
    <div class="field"><label for="np-p">Promoters (9–10)</label><input id="np-p" type="number" inputmode="numeric" min="0" step="1" value="140"></div>
    <div class="field"><label for="np-m">Passives (7–8)</label><input id="np-m" type="number" inputmode="numeric" min="0" step="1" value="40"></div>
    <div class="field"><label for="np-d">Detractors (0–6)</label><input id="np-d" type="number" inputmode="numeric" min="0" step="1" value="20"></div>
  </div>
  <div class="field" data-mode="raw" hidden><label for="np-raw">Scores from 0 to 10</label>
    <textarea id="np-raw" rows="4" placeholder="10, 9, 7, 8, 3, 10, 6 …">10 9 9 10 8 7 6 10 9 3 8 10</textarea>
    <span class="hint">Separate with commas, spaces or new lines. Paste a column straight from a spreadsheet.</span></div>
  <p class="error" id="np-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="np-res">
  <h2 id="np-res">Result</h2>
  <p class="big-label">Net Promoter Score</p>
  <p class="big" id="np-out">—</p>
  <div class="np-bar" id="np-bar" aria-hidden="true"></div>
  <p class="np-legend" aria-hidden="true"><span><i class="np-promoters"></i>Promoters</span><span><i class="np-passives"></i>Passives</span><span><i class="np-detractors"></i>Detractors</span></p>
  <dl class="kv" id="np-kv"></dl>
</section>`,
  content: `
<h2>What Net Promoter Score measures</h2>
<p>Net Promoter Score (NPS) is a customer loyalty measure built on one survey question: <em>"How likely is it that you would recommend [company or product] to a friend or colleague?"</em> People answer on a scale from 0 to 10. Fred Reichheld introduced the score in a 2003 <em>Harvard Business Review</em> article, developed with Bain & Company and Satmetrix. Net Promoter, NPS and Net Promoter Score are registered trademarks of Bain & Company, Fred Reichheld and Satmetrix.</p>

<h2>The NPS formula</h2>
<p>Responses fall into three groups:</p>
<ul>
<li><strong>Promoters</strong> answer 9 or 10.</li>
<li><strong>Passives</strong> answer 7 or 8.</li>
<li><strong>Detractors</strong> answer 0 to 6.</li>
</ul>
<div class="formula">NPS = % promoters − % detractors
Range: −100 (everyone a detractor) to +100 (everyone a promoter)</div>
<p>Passives count toward the total number of responses but are not added or subtracted. NPS is reported as a whole number, not a percentage: a score of 60, not 60%.</p>

<h2>Worked example</h2>
<p>A survey gets 200 responses: 140 promoters, 40 passives and 20 detractors. Promoters are 140 ÷ 200 = 70%, and detractors are 20 ÷ 200 = 10%. The NPS is 70 − 10 = <strong>+60</strong>.</p>
<p>Notice what moves the score. Turning a passive into a promoter adds half a point here (1 ÷ 200 × 100). Turning a detractor into a passive also adds half a point. Turning a detractor into a promoter adds a full point.</p>

<h2>The margin of error</h2>
<p>NPS comes from a sample, so it has sampling error. The calculator treats each response as +1 (promoter), 0 (passive) or −1 (detractor) and works out a 95% margin of error. For the example above it is about ±9 points. A move from +60 to +55 next quarter on a similar sample would therefore be within the noise. Small samples have wide margins: with only 30 responses, a margin of ±20 points or more is common. Collect more responses before acting on small changes.</p>

<h2>What is a good NPS?</h2>
<p>Any score above zero means you have more promoters than detractors. Beyond that, "good" depends heavily on your industry, country, customer type and how and when you ask, so the most useful benchmark is your own score over time. Be careful with published averages: they mix very different survey methods. If you compare with competitors, use data collected the same way.</p>

<h2>Getting useful NPS data</h2>
<ul>
<li><strong>Ask a follow-up question.</strong> "What is the main reason for your score?" turns a number into something you can act on.</li>
<li><strong>Ask at a consistent moment</strong>, such as a fixed time after purchase or support contact, so scores are comparable.</li>
<li><strong>Close the loop.</strong> Follow up with detractors to fix problems, and invite promoters to leave reviews or refer friends.</li>
<li><strong>Watch who answers.</strong> If only your happiest or angriest customers respond, the score will not represent everyone.</li>
</ul>

<p>NPS tells you how customers feel after they buy, not how many people noticed you in the first place. For that earlier step, the <a href="/ctr-calculator">click-through rate calculator</a> measures how often an ad, email or search result turns impressions into clicks.</p>

<h2>Limitations</h2>
<ul>
<li>NPS measures stated intention to recommend, not actual referrals or revenue.</li>
<li>The margin of error assumes a random sample. It cannot correct for biased sampling.</li>
</ul>`,
  faqs: [
    { q: 'How do you calculate NPS?', a: 'Subtract the percentage of detractors (scores 0–6) from the percentage of promoters (scores 9–10). With 70% promoters and 10% detractors, NPS is 60.' },
    { q: 'Do passives count in NPS?', a: 'They count toward the total number of responses, which lowers both percentages, but they are not added or subtracted directly.' },
    { q: 'What is the range of NPS?', a: 'From −100, when every respondent is a detractor, to +100, when every respondent is a promoter.' },
    { q: 'What is a good Net Promoter Score?', a: 'Above zero means more promoters than detractors. Beyond that it depends on your industry and survey method, so track your own score over time and compare only with data collected the same way.' },
  ],
  sources: [
    { name: 'Bain & Company: Measuring Your Net Promoter Score', url: 'https://nps.bain.com/about/measuring-your-net-promoter-score/' },
    { name: 'Reichheld F. The One Number You Need to Grow. Harvard Business Review, December 2003', url: 'https://hbr.org/2003/12/the-one-number-you-need-to-grow' },
  ],
};

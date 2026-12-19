export default {
  slug: 'ctr-calculator',
  name: 'CTR Calculator',
  category: 'marketing-calculators',
  primaryKeyword: 'ctr calculator',
  secondaryKeywords: ['click through rate calculator', 'click-through rate formula', 'how to calculate ctr', 'ctr formula'],
  country: 'US',
  reviewCycle: 'stable',
  published: '2026-12-16',
  updated: '2026-12-19',
  blurb: 'Click-through rate from clicks and impressions, plus CPC, CPM and the clicks you need to hit a target CTR.',
  title: 'CTR Calculator: Click-Through Rate, CPC and CPM',
  description: 'Free CTR calculator. Work out click-through rate from clicks and impressions, add ad spend for CPC and CPM, and see how many clicks you need to reach a target CTR.',
  h1: 'CTR Calculator',
  lede: 'Enter impressions and clicks to get your click-through rate. Add what you spent to see cost per click and cost per thousand impressions, or set a target CTR to see how many more clicks you need.',
  script: '/assets/js/ui/ctr.js',
  related: ['time-card-calculator', 'blended-rate-calculator', 'tax-equivalent-yield-calculator'],
  calculator: `
<form class="panel" id="ct-form" novalidate aria-labelledby="ct-in">
  <h2 id="ct-in">Your numbers</h2>
  <div class="row2">
    <div class="field"><label for="ct-imp">Impressions</label><input id="ct-imp" type="number" inputmode="numeric" min="1" step="1" value="25000"><span class="hint">Times your ad, listing or email was shown</span></div>
    <div class="field"><label for="ct-clk">Clicks</label><input id="ct-clk" type="number" inputmode="numeric" min="0" step="1" value="600"></div>
  </div>
  <div class="row2">
    <div class="field"><label for="ct-cost">Total cost <span class="muted">(optional)</span></label><div class="affix"><span class="pre">$</span><input id="ct-cost" type="number" inputmode="decimal" min="0" step="0.01" placeholder="e.g. 450"></div><span class="hint">Ad spend for the same period, for CPC and CPM</span></div>
    <div class="field"><label for="ct-target">Target CTR <span class="muted">(optional)</span></label><div class="affix post"><input id="ct-target" type="number" inputmode="decimal" min="0" max="100" step="0.01" placeholder="e.g. 3"><span class="suf">%</span></div></div>
  </div>
  <p class="error" id="ct-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="ct-res">
  <h2 id="ct-res">Result</h2>
  <p class="big-label">Click-through rate</p>
  <p class="big" id="ct-out">—</p>
  <div class="status" id="ct-target-out" hidden></div>
  <dl class="kv" id="ct-kv"></dl>
  <h3>Clicks at other click-through rates</h3>
  <div class="table-scroll" id="ct-table"></div>
</section>`,
  content: `
<h2>What click-through rate measures</h2>
<p><strong>Click-through rate (CTR)</strong> is the share of people who saw something and clicked it. It applies anywhere there is a count of views and a count of clicks: a search ad, an organic Google result, a display banner, a social post, a button in an email or a product tile in an online shop. A high CTR means the thing people saw matched what they wanted and gave them a reason to act. A low CTR means it was ignored, shown to the wrong people, or both.</p>

<h2>The CTR formula</h2>
<div class="formula">CTR = clicks ÷ impressions × 100

Cost per click (CPC)             = cost ÷ clicks
Cost per 1,000 impressions (CPM) = cost ÷ impressions × 1,000
Clicks needed for a target CTR   = impressions × target CTR, rounded up</div>
<p>Google Ads and Google Search Console both define CTR this way: clicks divided by impressions. Make sure both numbers cover the same period and the same campaign, page or query. Mixing clicks from one report with impressions from another is the most common reason a calculated CTR looks wrong.</p>

<h2>Worked examples</h2>
<ul>
<li><strong>Search ad:</strong> 600 clicks from 25,000 impressions is 600 ÷ 25,000 = <strong>2.40%</strong>. If the campaign cost $450, CPC is $450 ÷ 600 = <strong>$0.75</strong> and CPM is $450 ÷ 25,000 × 1,000 = <strong>$18.00</strong>.</li>
<li><strong>Target CTR:</strong> to reach 3% on the same 25,000 impressions you need 750 clicks, 150 more than now. At the same spend, CPC would fall to $0.60.</li>
<li><strong>Organic search:</strong> a page with 180 clicks from 12,000 impressions in Search Console has a CTR of <strong>1.50%</strong>.</li>
<li><strong>Email:</strong> 240 people clicking a link in an email delivered to 8,000 inboxes is a click rate of <strong>3.00%</strong>, using deliveries as the impressions.</li>
</ul>

<h2>How CTR, CPC and CPM fit together</h2>
<p>When you pay per impression, CPC and CTR are tied together: <code>CPC = CPM ÷ (CTR × 1,000)</code>. Doubling your CTR at the same CPM halves your cost per click. That is why advertisers care about CTR even when they are not paying per click. On platforms that charge per click, a higher CTR can also lower costs indirectly, because ad auctions reward ads that people are likely to click. The table under the result shows how many clicks the same impressions would produce at other CTRs, and what each click would cost at your spend.</p>

<h2>How to improve click-through rate</h2>
<ul>
<li><strong>Match the intent.</strong> Use the words people searched for or the problem they have. An ad or title that answers the exact question gets clicked.</li>
<li><strong>Be specific.</strong> Numbers, prices, dates and concrete benefits beat vague claims.</li>
<li><strong>Tighten targeting.</strong> Impressions shown to the wrong audience lower CTR without ever having a chance to convert.</li>
<li><strong>For organic results,</strong> write a clear title tag and meta description, and add structured data where it genuinely applies. Ranking position matters most: results near the top of the page are clicked far more often.</li>
<li><strong>Test one change at a time</strong> and compare CTR over the same period length, so seasonality does not fool you.</li>
</ul>

<h2>CTR is not the goal on its own</h2>
<p>A clickbait headline can raise CTR while bringing visitors who leave immediately. Judge CTR alongside what happens after the click: conversion rate, cost per conversion and revenue. A 1% CTR that brings buyers beats a 5% CTR that brings nobody. Use CTR to diagnose whether people are noticing and choosing you, then use later-funnel metrics to decide whether it is working.</p>

<p>Clicks measure interest, not satisfaction. To find out whether the customers you win would recommend you, survey them and score the answers with the <a href="/nps-calculator">Net Promoter Score calculator</a>.</p>

<h2>Limitations</h2>
<ul>
<li>Platforms count impressions and clicks differently. Some filter invalid clicks, and an email "impression" may be a delivery or an open, so compare like with like.</li>
<li>Small numbers are noisy. A CTR from a few hundred impressions can change a lot from week to week.</li>
</ul>`,
  faqs: [
    { q: 'How do you calculate CTR?', a: 'Divide clicks by impressions and multiply by 100. For example, 600 clicks from 25,000 impressions is 600 ÷ 25,000 × 100 = 2.4%.' },
    { q: 'What is the difference between CTR and conversion rate?', a: 'CTR measures how many people who saw something clicked it. Conversion rate measures how many people who clicked went on to buy, sign up or complete another goal.' },
    { q: 'How is CPC related to CTR?', a: 'When you pay per thousand impressions, CPC = CPM ÷ (CTR × 1,000). A higher CTR at the same CPM means a lower cost per click.' },
    { q: 'Can CTR be more than 100%?', a: 'Not with matching data. If clicks exceed impressions, the two numbers come from different periods, filters or reports.' },
    { q: 'How many clicks do I need for a target CTR?', a: 'Multiply impressions by the target CTR. To reach 3% on 25,000 impressions you need 25,000 × 0.03 = 750 clicks.' },
  ],
  sources: [
    { name: 'Google Ads Help: Clickthrough rate (CTR)', url: 'https://support.google.com/google-ads/answer/2615875' },
    { name: 'Google Search Console Help: Performance report metrics', url: 'https://support.google.com/webmasters/answer/7042828' },
  ],
};

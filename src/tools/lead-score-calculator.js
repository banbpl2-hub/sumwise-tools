const rule = (group, label, points, met) => `<div class="row2" data-rule="${group}" style="align-items:center;margin-bottom:6px">
      <label style="display:flex;gap:8px;align-items:center"><input type="checkbox"${met ? ' checked' : ''}> ${label}</label>
      <div class="affix post" style="max-width:150px"><input type="number" inputmode="numeric" step="1" value="${points}" aria-label="Points for: ${label}"><span class="suf">pts</span></div></div>`;

export default {
  // 2026-12-28: hidden from Google (noindex, out of sitemap) during the indexing recovery; page stays live.
  noindex: true,
  slug: 'lead-score-calculator',
  name: 'AI Lead Score Calculator',
  category: 'marketing-calculators',
  primaryKeyword: 'ai lead score calculator',
  secondaryKeywords: ['lead score calculator', 'lead scoring calculator', 'lead scoring model', 'how to calculate lead score', 'lead scoring template'],
  country: 'US · UK · CA · AU',
  reviewCycle: 'stable',
  published: '2026-12-19',
  updated: '2026-12-19',
  blurb: 'Score a lead out of 100 with weighted fit and engagement rules, group caps and hot, warm and cold thresholds you control.',
  title: 'AI Lead Score Calculator: Fit and Engagement Scoring',
  description: 'Free lead score calculator. Score a lead out of 100 from weighted fit and engagement rules, with negative points, group caps and hot, warm and cold grades.',
  h1: 'AI Lead Score Calculator',
  lede: 'Score a lead the way CRM lead-scoring tools do: points for how well the lead fits your ideal customer, points for what they have done, and points taken off for warning signs. Tick the rules that apply, adjust the points, and see the score out of 100 and whether the lead is hot, warm or cold.',
  script: '/assets/js/ui/lead-score.js',
  related: ['ctr-calculator', 'nps-calculator', 'fba-calculator'],
  calculator: `
<form class="panel" id="ls-form" novalidate aria-labelledby="ls-h">
  <h2 id="ls-h">Scoring rules</h2>
  <p class="legend">Fit: who the lead is</p>
  ${rule('fit', 'Decision-maker job title', 20, true)}
  ${rule('fit', 'Company size in your target range', 15, true)}
  ${rule('fit', 'In a target industry', 10, false)}
  ${rule('fit', 'In a region you serve', 5, false)}
  <p class="legend" style="margin-top:12px">Engagement: what the lead has done</p>
  ${rule('engagement', 'Requested a demo or quote', 30, true)}
  ${rule('engagement', 'Visited the pricing page', 10, true)}
  ${rule('engagement', 'Opened a marketing email recently', 5, false)}
  ${rule('engagement', 'Unsubscribed or marked as spam', -20, false)}
  <details class="data-table" style="margin:10px 0 12px"><summary>Caps and grade thresholds</summary>
    <div style="padding-top:10px" class="row2">
      <div class="field"><label for="ls-fitcap">Fit group cap</label><input id="ls-fitcap" type="number" min="1" max="100" step="1" value="50"></div>
      <div class="field"><label for="ls-engcap">Engagement group cap</label><input id="ls-engcap" type="number" min="1" max="100" step="1" value="50"></div>
      <div class="field"><label for="ls-hot">Hot at or above</label><input id="ls-hot" type="number" min="1" max="100" step="1" value="70"></div>
      <div class="field"><label for="ls-warm">Warm at or above</label><input id="ls-warm" type="number" min="0" max="99" step="1" value="40"></div>
    </div></details>
  <p class="error" id="ls-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="ls-res">
  <h2 id="ls-res">Lead score</h2>
  <p class="big-label">Score</p>
  <p class="big" id="ls-out">—</p>
  <p class="muted small" id="ls-sub"></p>
  <dl class="kv" id="ls-kv"></dl>
</section>`,
  content: `
<h2>What a lead score is</h2>
<p>A lead score is a number that ranks leads by how likely they are to become customers, so sales teams can contact the best ones first. CRM platforms build it from two kinds of rules. HubSpot’s documentation describes <strong>fit scores</strong>, which qualify a lead on who they are, using properties such as job title, company size or annual revenue, and <strong>engagement scores</strong>, which qualify a lead on their actions, such as visiting your website, subscribing to a newsletter, clicking a call to action or opening a marketing email. Rules can add or subtract points, and each group of rules can have its own limit inside an overall limit, often 100.</p>
<p>This calculator follows the same structure, so you can design and test a scoring model before setting it up in your CRM, or score a handful of leads by hand.</p>

<h2>How the lead score calculator works</h2>
<div class="formula">Fit score        = sum of points for the fit rules the lead meets (capped)
Engagement score = sum of points for the engagement rules met (capped)
Lead score       = fit + engagement, kept between 0 and 100
Grade            = Hot at or above the hot threshold, Warm at or above the warm threshold, otherwise Cold</div>
<p>Group caps stop one kind of signal from dominating. Without a cap, a lead who opens every email could look “hot” while being a poor fit for what you sell. Negative points let warning signs, such as unsubscribing or using a personal email address for a business product, pull a score down.</p>

<h2>Example</h2>
<p>With the default rules, a lead with a decision-maker title (20 points) at a company in your target size range (15 points) has a fit score of 35. They requested a demo (30 points) and visited your pricing page (10 points), for an engagement score of 40. The total is <strong>75 out of 100</strong>, which is hot at the default threshold of 70. If the same lead had also unsubscribed from your emails (−20), the score would drop to 55, a warm lead.</p>

<h2>How to choose the points</h2>
<ol>
<li><strong>Start from closed deals.</strong> List what your recent customers had in common before they bought: job titles, company size, the pages they viewed, the actions they took.</li>
<li><strong>Weight strong buying signals highest.</strong> A demo or quote request usually says more than an email open, so give it more points.</li>
<li><strong>Set thresholds with sales.</strong> Agree what “hot” means: the score at which a salesperson should call within a day.</li>
<li><strong>Review every quarter.</strong> Check whether high-scoring leads really converted more often, and adjust the points if not.</li>
</ol>

<h2>Rule-based scoring versus AI lead scoring</h2>
<p>The scoring here is rule-based: you decide the rules and the points, and you can see exactly why a lead got its score. AI or predictive lead scoring works differently. Software looks at your past leads, learns which characteristics separated those who converted from those who did not, and sets the weights itself. It needs enough history to learn from; HubSpot, for example, requires a minimum sample of 50 contacts, 25 converted and 25 not, before it can build an AI score. A transparent rule-based model is a good place to start, and a useful check on any AI score you adopt later.</p>

<h2>Limitations</h2>
<ul>
<li>A score is only as good as its rules. Untested weights can rank leads no better than chance.</li>
<li>The calculator scores one lead at a time and does not connect to your CRM; nothing you enter is stored.</li>
<li>Points for engagement should usually fade over time in a CRM, since a visit last week means more than one last year. This calculator assumes the actions you tick are recent.</li>
</ul>`,
  faqs: [
    { q: 'How do you calculate a lead score?', a: 'Add points for each fit rule the lead meets (who they are) and each engagement rule (what they have done), subtract points for warning signs, and cap the total, usually at 100.' },
    { q: 'What is a good lead score?', a: 'It depends on your model. Most teams set a threshold, such as 70 out of 100, above which sales should follow up quickly, and check it against how often those leads actually convert.' },
    { q: 'What is the difference between fit and engagement scores?', a: 'A fit score reflects who the lead is, such as job title or company size. An engagement score reflects their actions, such as demo requests, page visits or email opens.' },
    { q: 'What is AI lead scoring?', a: 'Software learns the weights from your past leads instead of you setting them. It needs enough converted and non-converted leads to learn from; HubSpot asks for at least 50 contacts, 25 of each.' },
  ],
  sources: [
    { name: 'HubSpot Knowledge Base: Understand the lead scoring tool', url: 'https://knowledge.hubspot.com/scoring/understand-the-lead-scoring-tool' },
    { name: 'HubSpot Knowledge Base: Build lead scores', url: 'https://knowledge.hubspot.com/scoring/build-lead-scores' },
  ],
};

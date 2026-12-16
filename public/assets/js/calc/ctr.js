// Click-through rate and the cost metrics built from the same counts.
// CTR = clicks ÷ impressions. CPC = cost ÷ clicks. CPM = cost ÷ impressions × 1,000.
export function ctrMetrics({ impressions, clicks, cost = null, targetCtr = null }) {
  if (!(impressions > 0)) throw new Error('Enter impressions greater than 0.');
  if (!(clicks >= 0)) throw new Error('Enter clicks of 0 or more.');
  if (clicks > impressions) throw new Error('Clicks cannot be more than impressions.');
  const ctr = clicks / impressions;
  const out = { ctr, cpc: null, cpm: null, clicksForTarget: null, extraClicks: null };
  if (cost != null && cost >= 0) {
    out.cpc = clicks > 0 ? cost / clicks : null;
    out.cpm = (cost / impressions) * 1000;
  }
  if (targetCtr != null && targetCtr > 0) {
    out.clicksForTarget = Math.ceil(impressions * targetCtr - 1e-9);
    out.extraClicks = Math.max(0, out.clicksForTarget - clicks);
  }
  return out;
}
// Clicks expected from a number of impressions at a given CTR.
export const clicksAt = (impressions, ctr) => impressions * ctr;

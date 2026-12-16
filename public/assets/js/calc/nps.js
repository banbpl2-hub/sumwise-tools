// Net Promoter Score = % promoters (9–10) − % detractors (0–6). Range −100 to +100.
export function nps({ promoters, passives, detractors }) {
  for (const v of [promoters, passives, detractors]) if (!(v >= 0) || !Number.isInteger(v)) throw new Error('Enter whole numbers of 0 or more.');
  const total = promoters + passives + detractors;
  if (!total) throw new Error('Enter at least one response.');
  const pP = promoters / total * 100, pD = detractors / total * 100;
  // Margin of error (95%) treating each response as +1, 0 or −1.
  const mean = (promoters - detractors) / total;
  const variance = (promoters + detractors) / total - mean ** 2;
  const moe = total > 1 ? 1.96 * Math.sqrt(variance / total) * 100 : null;
  return { total, pctPromoters: pP, pctPassives: passives / total * 100, pctDetractors: pD, score: pP - pD, moe };
}
// Tally raw 0–10 scores into groups.
export function tally(scores) {
  const g = { promoters: 0, passives: 0, detractors: 0 };
  for (const s of scores) {
    if (!(Number.isInteger(s) && s >= 0 && s <= 10)) throw new Error(`"${s}" is not a score from 0 to 10.`);
    if (s >= 9) g.promoters++; else if (s >= 7) g.passives++; else g.detractors++;
  }
  return g;
}

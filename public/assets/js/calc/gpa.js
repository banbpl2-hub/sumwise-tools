// High school GPA on the common 4.0 plus/minus scale, with optional honors (+0.5) and AP/IB (+1.0) weighting.
export const POINTS = { 'A+': 4.0, A: 4.0, 'A-': 3.7, 'B+': 3.3, B: 3.0, 'B-': 2.7, 'C+': 2.3, C: 2.0, 'C-': 1.7, 'D+': 1.3, D: 1.0, 'D-': 0.7, F: 0 };
export const BONUS = { regular: 0, honors: 0.5, ap: 1.0 };
export function gpa(courses, { honorsBonus = 0.5, apBonus = 1.0 } = {}) {
  let credits = 0, unw = 0, wtd = 0;
  for (const c of courses) {
    if (!(c.grade in POINTS)) throw new Error(`Unknown grade "${c.grade}".`);
    if (!(c.credits > 0)) continue;
    const p = POINTS[c.grade];
    const bonus = p > 0 ? (c.level === 'ap' ? apBonus : c.level === 'honors' ? honorsBonus : 0) : 0; // no bonus on an F
    credits += c.credits; unw += p * c.credits; wtd += (p + bonus) * c.credits;
  }
  if (!credits) throw new Error('Add at least one class with credits.');
  return { credits, unweighted: unw / credits, weighted: wtd / credits, qualityPoints: unw, weightedPoints: wtd };
}
// Combine a new term with an existing cumulative GPA.
export function cumulative({ priorGpa, priorCredits, termGpa, termCredits }) {
  const c = priorCredits + termCredits;
  if (!(c > 0)) throw new Error('Enter credits.');
  return (priorGpa * priorCredits + termGpa * termCredits) / c;
}

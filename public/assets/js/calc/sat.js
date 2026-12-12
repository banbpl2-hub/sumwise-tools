// SAT helpers. Section scores are 200–800 in steps of 10; total is 400–1600.
// College Board does not publish a raw-to-scaled table for the digital SAT (scores use IRT),
// so estimateFromRaw is a deliberately rough, clearly-labelled approximation.
export const BENCHMARK = { rw: 480, math: 530 }; // College Board readiness benchmarks
export const QUESTIONS = { rw: 54, math: 44 };   // includes 4 unscored pretest questions per section

export function validSection(v) { return Number.isFinite(v) && v >= 200 && v <= 800 && v % 10 === 0; }
export function totalFromSections(rw, math) {
  if (!validSection(rw) || !validSection(math)) throw new Error('Section scores must be 200–800 in steps of 10.');
  return rw + math;
}
export function estimateFromRaw(correct, total, spread = 50) {
  if (!(total > 0) || correct < 0 || correct > total) throw new Error('Correct answers must be between 0 and the number of questions.');
  const mid = Math.round((200 + 600 * (correct / total)) / 10) * 10;
  return { mid, low: Math.max(200, mid - spread), high: Math.min(800, mid + spread) };
}

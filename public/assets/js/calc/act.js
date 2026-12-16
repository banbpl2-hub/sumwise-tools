// ACT Composite (from September 2025): average of English, math and reading, rounded to the nearest whole number
// (halves round up). Science and STEM are reported separately. Scores are 1–36.
export function actComposite({ english, math, reading, science = null }) {
  for (const [k, v] of Object.entries({ english, math, reading })) if (!(Number.isInteger(v) && v >= 1 && v <= 36)) throw new Error(`Enter a ${k} score from 1 to 36.`);
  if (science != null && !(Number.isInteger(science) && science >= 1 && science <= 36)) throw new Error('Enter a science score from 1 to 36, or leave it blank.');
  const avg = (english + math + reading) / 3;
  const composite = Math.floor(avg + 0.5);
  const stem = science != null ? Math.floor((math + science) / 2 + 0.5) : null;
  const legacy = science != null ? Math.floor((english + math + reading + science) / 4 + 0.5) : null;
  return { avg, composite, stem, legacy };
}
// Superscore: best English, math and reading across sittings, averaged the same way.
export function actSuperscore(sittings) {
  if (!sittings.length) throw new Error('Add at least one test date.');
  const best = (k) => Math.max(...sittings.map((s) => s[k]).filter((v) => Number.isFinite(v)));
  return actComposite({ english: best('english'), math: best('math'), reading: best('reading') });
}

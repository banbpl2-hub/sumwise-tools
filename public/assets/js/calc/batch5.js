// Batch 5 calculators: recessed lighting, radicals, standard error, UF GPA.

// ---------- Recessed lighting ----------
// Footcandle ranges for homes (1 fc = 1 lumen per square foot), as listed by Penn State's
// EGEE 102 lighting unit with reference to IES guidance.
export const ROOM_FC = {
  living: { name: 'Living room or bedroom', lo: 10, hi: 20 },
  kitchen: { name: 'Kitchen (general)', lo: 30, hi: 40 },
  kitchenTask: { name: 'Kitchen task area (stove, sink)', lo: 50, hi: 100 },
  bathroom: { name: 'Bathroom', lo: 20, hi: 50 },
  office: { name: 'Home office or reading area', lo: 20, hi: 50 },
  dining: { name: 'Dining room', lo: 30, hi: 40 },
  hallway: { name: 'Hallway or entryway', lo: 5, hi: 20 },
  garage: { name: 'Garage (general)', lo: 30, hi: 30 },
};

export function recessedLights({ lengthFt, widthFt, ceilingFt, fc, lumensPerLight, spacingFt = null }) {
  if (!(lengthFt > 0 && widthFt > 0)) throw new Error('Enter the room length and width.');
  if (!(ceilingFt >= 6 && ceilingFt <= 30)) throw new Error('Enter a ceiling height between 6 and 30 feet.');
  if (!(fc > 0)) throw new Error('Enter a target light level.');
  if (!(lumensPerLight > 0)) throw new Error('Enter the lumens of one light.');
  const area = lengthFt * widthFt;
  const lumens = area * fc;
  const target = spacingFt > 0 ? spacingFt : ceilingFt / 2; // rule of thumb: ceiling height ÷ 2
  // Grid with half a space between the outer lights and the walls.
  const cols = Math.max(1, Math.round(lengthFt / target));
  const rows = Math.max(1, Math.round(widthFt / target));
  const gridCount = cols * rows;
  const sx = lengthFt / cols, sy = widthFt / rows;
  const lumenCount = Math.ceil(lumens / lumensPerLight - 1e-9);
  return {
    area, lumens, spacingTarget: target, cols, rows, gridCount,
    spacingX: sx, spacingY: sy, wallX: sx / 2, wallY: sy / 2,
    lumenCount, lumensNeededEach: lumens / gridCount,
    gridLumens: gridCount * lumensPerLight, gridFc: (gridCount * lumensPerLight) / area,
  };
}

// ---------- Radicals ----------
function factorize(n) {
  const f = new Map(); let m = n;
  for (const p of [2, 3]) while (m % p === 0) { f.set(p, (f.get(p) || 0) + 1); m /= p; }
  for (let p = 5; p * p <= m; p += 6) {
    for (const q of [p, p + 2]) while (m % q === 0) { f.set(q, (f.get(q) || 0) + 1); m /= q; }
  }
  if (m > 1) f.set(m, (f.get(m) || 0) + 1);
  return f;
}
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
export const MAX_RADICAND = 1e12;

// Simplifies c·ⁿ√r for an integer radicand r and index n ≥ 2.
export function simplifyRadical({ radicand, index = 2, coefficient = 1 }) {
  if (!Number.isInteger(radicand)) throw new Error('Enter a whole-number radicand (the number under the root).');
  if (Math.abs(radicand) > MAX_RADICAND) throw new Error('Enter a radicand up to 1,000,000,000,000.');
  if (!Number.isInteger(index) || index < 2 || index > 20) throw new Error('Enter an index (root) from 2 to 20.');
  if (!Number.isFinite(coefficient)) throw new Error('Enter a valid coefficient.');
  const steps = [];
  const neg = radicand < 0, imaginary = neg && index % 2 === 0;
  if (radicand === 0) return { outside: 0, inside: 1, index, imaginary: false, negative: false, steps: ['Any root of 0 is 0.'], factors: [], decimal: 0, exact: true };
  const abs = Math.abs(radicand);
  const factors = [...factorize(abs)].sort((a, b) => a[0] - b[0]);
  if (abs > 1) steps.push(`Prime factors of ${abs.toLocaleString('en-US')}: ${factors.map(([p, e]) => (e > 1 ? `${p}^${e}` : `${p}`)).join(' × ')}`);
  let out = 1, inside = 1; const pulled = [];
  for (const [p, e] of factors) {
    const k = Math.floor(e / index), r = e % index;
    if (k) { out *= p ** k; pulled.push(`${p}^${e} = (${p}^${index})${k > 1 ? `^${k}` : ''}${r ? ` × ${p}${r > 1 ? `^${r}` : ''}` : ''}, so ${p ** k} comes out${r ? ` and ${p ** r} stays inside` : ''}`); }
    inside *= p ** r;
  }
  if (pulled.length) steps.push(`Each group of ${index} equal factors comes out of the root: ${pulled.join('; ')}`);
  // Reduce the index when every remaining exponent shares a factor with it (e.g. ⁴√9 = √3).
  let n = index;
  if (inside > 1) {
    let g = n;
    for (const [p] of factors) { const r = factorize(inside).get(p) || 0; if (r) g = gcd(g, r); }
    if (g > 1) {
      let reduced = 1; for (const [p, e] of factorize(inside)) reduced *= p ** (e / g);
      steps.push(`The remaining factors share the exponent ${g} with the index, so ${index}√${inside} = ${n / g === 2 ? '√' : `${n / g}√`}${reduced}`);
      inside = reduced; n /= g;
    }
  }
  let sign = 1;
  if (neg && !imaginary) { sign = -1; steps.push(`An odd root of a negative number is negative.`); }
  if (imaginary) steps.push('An even root of a negative number is not a real number: √(−1) is written i.');
  const outside = sign * coefficient * out;
  if (coefficient !== 1) steps.push(`Multiply by the coefficient ${coefficient}: ${coefficient} × ${sign * out} = ${outside}`);
  const magnitude = Math.abs(coefficient) * out * inside ** (1 / n);
  const decimal = imaginary ? null : Math.sign(outside || 1) * magnitude;
  return { outside, inside, index: n, imaginary, negative: neg, steps, factors, decimal, imagDecimal: imaginary ? Math.sign(coefficient) * magnitude : null, exact: inside === 1 };
}
const SUP = { 2: '', 3: '∛', 4: '∜' };
export function formatRadical({ outside, inside, index, imaginary }) {
  const i = imaginary ? 'i' : '';
  if (inside === 1) return `${outside}${i}`;
  const root = index === 2 ? '√' : SUP[index] || `${index}√`;
  const c = outside === 1 ? '' : outside === -1 ? '−' : `${outside}`.replace('-', '−');
  return `${c}${i}${root}${inside}`;
}

// ---------- Standard error ----------
export function parseData(text) {
  const parts = String(text).split(/[\s,;]+/).filter(Boolean);
  const vals = parts.map(Number);
  if (vals.some((v) => !Number.isFinite(v))) throw new Error('Enter numbers separated by commas, spaces or new lines.');
  return vals;
}
export function describe(values) {
  const n = values.length;
  if (n < 2) throw new Error('Enter at least two values.');
  const mean = values.reduce((a, b) => a + b, 0) / n;
  const ss = values.reduce((a, x) => a + (x - mean) ** 2, 0);
  return { n, mean, ss, sd: Math.sqrt(ss / (n - 1)), popSd: Math.sqrt(ss / n) };
}
// Regularized incomplete beta (Numerical Recipes continued fraction).
function lnGamma(x) {
  const c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5];
  let y = x, t = x + 5.5; t -= (x + 0.5) * Math.log(t); let s = 1.000000000190015;
  for (const k of c) s += k / ++y;
  return -t + Math.log(2.5066282746310005 * s / x);
}
function betacf(a, b, x) {
  const FPMIN = 1e-300; let qab = a + b, qap = a + 1, qam = a - 1, c = 1, d = 1 - qab * x / qap;
  if (Math.abs(d) < FPMIN) d = FPMIN; d = 1 / d; let h = d;
  for (let m = 1; m <= 300; m++) {
    const m2 = 2 * m; let aa = m * (b - m) * x / ((qam + m2) * (a + m2));
    d = 1 + aa * d; if (Math.abs(d) < FPMIN) d = FPMIN; c = 1 + aa / c; if (Math.abs(c) < FPMIN) c = FPMIN; d = 1 / d; h *= d * c;
    aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2));
    d = 1 + aa * d; if (Math.abs(d) < FPMIN) d = FPMIN; c = 1 + aa / c; if (Math.abs(c) < FPMIN) c = FPMIN; d = 1 / d;
    const del = d * c; h *= del; if (Math.abs(del - 1) < 3e-14) break;
  }
  return h;
}
function ibeta(a, b, x) {
  if (x <= 0) return 0; if (x >= 1) return 1;
  const bt = Math.exp(lnGamma(a + b) - lnGamma(a) - lnGamma(b) + a * Math.log(x) + b * Math.log(1 - x));
  return x < (a + 1) / (a + b + 2) ? bt * betacf(a, b, x) / a : 1 - bt * betacf(b, a, 1 - x) / b;
}
export function tCdf(t, df) { const x = df / (df + t * t); const p = 0.5 * ibeta(df / 2, 0.5, x); return t >= 0 ? 1 - p : p; }
export function tCritical(conf, df) {
  const target = 1 - (1 - conf) / 2; let lo = 0, hi = 1000;
  for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; if (tCdf(mid, df) < target) lo = mid; else hi = mid; }
  return (lo + hi) / 2;
}
export function zCritical(conf) { // inverse normal via the t limit (df very large)
  return tCritical(conf, 1e7);
}
export function seMean({ sd, n, conf = 0.95 }) {
  if (!(sd >= 0)) throw new Error('Enter a standard deviation of 0 or more.');
  if (!(Number.isInteger(n) && n >= 2)) throw new Error('Enter a sample size of 2 or more.');
  const se = sd / Math.sqrt(n), df = n - 1, t = tCritical(conf, df);
  return { se, df, t, margin: t * se };
}
export function seProportion({ successes = null, p = null, n, conf = 0.95 }) {
  if (!(Number.isInteger(n) && n >= 1)) throw new Error('Enter a sample size of 1 or more.');
  let ph = p;
  if (successes != null) {
    if (!(Number.isInteger(successes) && successes >= 0 && successes <= n)) throw new Error('Successes must be a whole number between 0 and the sample size.');
    ph = successes / n;
  }
  if (!(ph >= 0 && ph <= 1)) throw new Error('Enter a proportion between 0 and 1.');
  const se = Math.sqrt(ph * (1 - ph) / n), z = zCritical(conf);
  return { p: ph, se, z, margin: z * se, okNormal: n * ph > 5 && n * (1 - ph) > 5 };
}

// ---------- University of Florida GPA ----------
// UF undergraduate grade points (UF catalog, grades earned Summer A 2009 or later).
export const UF_POINTS = { A: 4, 'A-': 3.67, 'B+': 3.33, B: 3, 'B-': 2.67, 'C+': 2.33, C: 2, 'C-': 1.67, 'D+': 1.33, D: 1, 'D-': 0.67, E: 0, WF: 0, I: 0, NG: 0 };
export const UF_EXCLUDED = ['S', 'U', 'W', 'H', 'N', 'I*', 'N*']; // not counted in the GPA
export function ufCollegeGpa(courses, { priorGpa = null, priorCredits = 0 } = {}) {
  let pts = 0, cr = 0, excluded = 0;
  for (const c of courses) {
    if (!(c.credits > 0)) continue;
    if (UF_EXCLUDED.includes(c.grade)) { excluded += c.credits; continue; }
    const v = UF_POINTS[c.grade];
    if (v === undefined) throw new Error(`Unknown grade “${c.grade}”.`);
    pts += v * c.credits; cr += c.credits;
  }
  if (!(cr > 0)) throw new Error('Add at least one graded course with credits.');
  const gpa = pts / cr;
  const out = { gpa, points: pts, credits: cr, excluded };
  if (priorGpa != null && priorCredits > 0) {
    out.cumulative = (priorGpa * priorCredits + pts) / (priorCredits + cr);
  }
  return out;
}
// UF Admissions recalculated core weighted GPA. Published rules: core = English, math, science,
// history (social studies) and foreign language; AP/IB/AICE/dual enrollment +1.0; honors and
// pre-AP/pre-IB/pre-AICE +0.5; electives count only with an AP, IB or AICE designation.
// Not published (our stated assumptions): A=4 … D=1, F=0 with no plus/minus; weight added only to passing grades; courses weighted by credit.
export const HS_POINTS = { A: 4, B: 3, C: 2, D: 1, F: 0 };
export const UF_WEIGHT = { regular: 0, honors: 0.5, ap: 1, de: 1 };
export function ufAdmissionsGpa(courses) {
  let pts = 0, cr = 0; const rows = [];
  for (const c of courses) {
    const base = HS_POINTS[c.grade];
    if (base === undefined) throw new Error(`Unknown grade “${c.grade}”.`);
    let counted = c.credits > 0, why = '';
    if (counted && !c.core) {
      counted = c.level === 'ap';
      why = counted ? 'Elective with AP, IB or AICE designation' : 'Elective without AP, IB or AICE designation: not counted';
    }
    const w = counted && base > 0 ? UF_WEIGHT[c.level] : 0;
    const value = base + w;
    if (counted) { pts += value * c.credits; cr += c.credits; }
    rows.push({ ...c, counted, value, why });
  }
  if (!(cr > 0)) throw new Error('Add at least one core course (or an AP, IB or AICE elective) with credits.');
  return { gpa: pts / cr, points: pts, credits: cr, rows };
}

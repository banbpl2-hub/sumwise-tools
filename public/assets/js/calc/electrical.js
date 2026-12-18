// Parallel resistors (OpenStax Physics 19.3) and wire gauge / voltage drop
// (NBS Handbook 100 copper; NBS Handbook 109 aluminum EC-H19).
export function parallel(rs, { voltage = null } = {}) {
  if (!rs.length || rs.some((r) => !(r > 0))) throw new Error('Every resistor must be above 0 ohms.');
  const g = rs.reduce((s, r) => s + 1 / r, 0), req = 1 / g;
  const out = { req, conductance: g, series: rs.reduce((s, r) => s + r, 0) };
  if (voltage != null) {
    out.current = voltage / req; out.power = voltage * voltage / req;
    out.branches = rs.map((r) => ({ r, current: voltage / r, power: voltage * voltage / r }));
  }
  return out;
}
export function missingParallel({ target, known }) { // resistor to add so the combination equals target
  const g = known.reduce((s, r) => s + 1 / r, 0), need = 1 / target - g;
  if (!(target > 0) || known.some((r) => !(r > 0))) throw new Error('Values must be above 0.');
  if (!(need > 0)) throw new Error('The target must be lower than the resistors you already have in parallel.');
  return 1 / need;
}
// AWG: 0000 = 0.46 in, 36 = 0.005 in, ratio 92^(1/39). n: 4/0 = -3, 3/0 = -2, 2/0 = -1, 1/0 = 0.
export const awgDiameterIn = (n) => 0.005 * 92 ** ((36 - n) / 39);
export const awgCmil = (n) => (awgDiameterIn(n) * 1000) ** 2;
export const awgLabel = (n) => n > 0 ? `${n} AWG` : `${1 - n}/0 AWG`;
export const SIZES = [14, 12, 10, 8, 6, 4, 3, 2, 1, 0, -1, -2, -3].map((n) => ({ n, label: awgLabel(n), cmil: awgCmil(n) }))
  .concat([250, 300, 350, 400, 500, 600, 750].map((k) => ({ n: null, label: `${k} kcmil`, cmil: k * 1000 })));
export const METAL = {
  copper:   { rho20: 10.371, alpha: 0.00393 }, // Ω·cmil/ft at 20 °C (IACS), NBS HB 100
  aluminum: { rho20: 17.002, alpha: 0.00403 }, // EC-H19, 61.0% IACS, NBS HB 109
};
export const ohmsPerFt = ({ cmil, metal = 'copper', tempC = 75 }) => {
  const m = METAL[metal]; return m.rho20 * (1 + m.alpha * (tempC - 20)) / cmil;
};
export function voltageDrop({ amps, lengthFt, volts, phase = 'single', metal = 'copper', tempC = 75, cmil }) {
  const r = ohmsPerFt({ cmil, metal, tempC });
  const vd = (phase === 'three' ? Math.sqrt(3) : 2) * lengthFt * amps * r;
  return { vd, pct: vd / volts * 100, ohmsPer1000: r * 1000 };
}
export function wireSize({ amps, lengthFt, volts, phase = 'single', metal = 'copper', tempC = 75, maxPct = 3 }) {
  if (!(amps > 0) || !(lengthFt > 0) || !(volts > 0)) throw new Error('Enter the current, one-way length and voltage.');
  const rows = SIZES.map((s) => ({ ...s, ...voltageDrop({ amps, lengthFt, volts, phase, metal, tempC, cmil: s.cmil }) }));
  const pick = rows.find((r) => r.pct <= maxPct) || null;
  return { rows, pick };
}

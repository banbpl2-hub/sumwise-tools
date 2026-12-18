// Bricks (BIA Technical Note 10), linear feet, tank volume.
export const IN3_PER_GAL = 231;               // US gallon = 231 in³ (NIST Handbook 44)
export const L_PER_IN3 = 0.016387064;          // 1 in = 2.54 cm exactly
export const FT_PER_M = 1 / 0.3048;
export const BRICKS = {                        // per sq ft of wall and mortar ft³ per 1,000 brick, 3/8 in joints, BIA TN 10
  modular:  { label: 'Modular (3⅝ × 2¼ × 7⅝ in)', perFt2: 6.75, mortarPer1000: 8.1 },
  standard: { label: 'Standard (3⅝ × 2¼ × 8 in)', perFt2: 6.55, mortarPer1000: 14.5 },
  queen:    { label: 'Queen (3 × 2¾ × 7⅝ in)', perFt2: 5.5, mortarPer1000: 12.2 },
  king:     { label: 'King (3 × 2⅝ × 9⅝ in)', perFt2: 4.55, mortarPer1000: 14.2 },
  utility:  { label: 'Utility (3⅝ × 3⅝ × 11⅝ in)', perFt2: 3.0, mortarPer1000: 12.3 },
};
export function bricks({ lengthFt, heightFt, openingsFt2 = 0, type = 'modular', custom = null, wastePct = 5, mortarExtraPct = 15, bagYieldFt3 = null, pricePerBrick = null }) {
  if (!(lengthFt > 0) || !(heightFt > 0)) throw new Error('Enter the wall length and height.');
  const gross = lengthFt * heightFt, net = gross - (openingsFt2 || 0);
  if (!(net > 0)) throw new Error('Openings are larger than the wall.');
  let perFt2, mortarPer1000 = null;
  if (custom) {
    const { lengthIn, heightIn, jointIn = 0.375 } = custom;
    if (!(lengthIn > 0) || !(heightIn > 0)) throw new Error('Enter the brick length and height.');
    perFt2 = 144 / ((lengthIn + jointIn) * (heightIn + jointIn));
  } else {
    const b = BRICKS[type]; if (!b) throw new Error('Unknown brick type.');
    perFt2 = b.perFt2; mortarPer1000 = b.mortarPer1000;
  }
  const netBricks = net * perFt2;
  const order = Math.ceil(netBricks * (1 + wastePct / 100) - 1e-9);
  const mortarFt3 = mortarPer1000 == null ? null : netBricks / 1000 * mortarPer1000;
  const mortarOrderFt3 = mortarFt3 == null ? null : mortarFt3 * (1 + mortarExtraPct / 100);
  return { gross, net, perFt2, netBricks, order, mortarFt3, mortarOrderFt3,
    bags: mortarOrderFt3 != null && bagYieldFt3 > 0 ? Math.ceil(mortarOrderFt3 / bagYieldFt3 - 1e-9) : null,
    cost: pricePerBrick != null ? order * pricePerBrick : null };
}
const TO_FT = { in: 1 / 12, ft: 1, yd: 3, cm: 1 / 30.48, m: FT_PER_M };
export function linearFeet(pieces, { pricePerFt = null } = {}) {
  let total = 0;
  for (const p of pieces) {
    const f = TO_FT[p.unit || 'ft'];
    if (!f || !(p.length > 0) || !(p.qty >= 1)) throw new Error('Each piece needs a length above 0 and a quantity of at least 1.');
    total += p.length * f * p.qty;
  }
  return { feet: total, inches: total * 12, yards: total / 3, meters: total * 0.3048, cost: pricePerFt != null ? total * pricePerFt : null };
}
export function linearFeetFromArea({ areaFt2, coverageIn, wastePct = 10, boardLengthFt = null }) {
  if (!(areaFt2 > 0) || !(coverageIn > 0)) throw new Error('Enter the area and the width each board covers.');
  const feet = areaFt2 / (coverageIn / 12), order = feet * (1 + wastePct / 100);
  return { feet, order, boards: boardLengthFt > 0 ? Math.ceil(order / boardLengthFt - 1e-9) : null };
}
// Tank volume. Inputs in one length unit; result in in³ first, then converted.
const UNIT_IN = { in: 1, ft: 12, cm: 1 / 2.54, m: 100 / 2.54 };
const segArea = (r, h) => { // area of a circular segment of depth h in a circle of radius r
  if (h <= 0) return 0; if (h >= 2 * r) return Math.PI * r * r;
  return r * r * Math.acos((r - h) / r) - (r - h) * Math.sqrt(2 * r * h - h * h);
};
export function tankVolume({ shape, unit = 'in', diameter, length, width, height, fill = null }) {
  const k = UNIT_IN[unit]; if (!k) throw new Error('Unknown unit.');
  const d = diameter * k, L = length * k, W = width * k, H = height * k;
  let total, filled = null, f = fill == null || fill === '' ? null : fill * k;
  if (shape === 'vertical') {
    if (!(d > 0) || !(H > 0)) throw new Error('Enter the diameter and height.');
    total = Math.PI * (d / 2) ** 2 * H; if (f != null) filled = Math.PI * (d / 2) ** 2 * Math.min(Math.max(f, 0), H);
  } else if (shape === 'horizontal') {
    if (!(d > 0) || !(L > 0)) throw new Error('Enter the diameter and length.');
    total = Math.PI * (d / 2) ** 2 * L; if (f != null) filled = segArea(d / 2, Math.min(Math.max(f, 0), d)) * L;
  } else if (shape === 'rect') {
    if (!(L > 0) || !(W > 0) || !(H > 0)) throw new Error('Enter the length, width and height.');
    total = L * W * H; if (f != null) filled = L * W * Math.min(Math.max(f, 0), H);
  } else if (shape === 'capsule') { // horizontal cylinder with hemispherical ends; length = straight section
    const r = d / 2; if (!(d > 0) || !(L >= 0)) throw new Error('Enter the diameter and the straight length.');
    total = Math.PI * r * r * L + 4 / 3 * Math.PI * r ** 3;
    if (f != null) { const h = Math.min(Math.max(f, 0), d); filled = segArea(r, h) * L + Math.PI * h * h * (3 * r - h) / 3; }
  } else throw new Error('Unknown tank shape.');
  const conv = (in3) => in3 == null ? null : { in3, gal: in3 / IN3_PER_GAL, l: in3 * L_PER_IN3, ft3: in3 / 1728, m3: in3 * L_PER_IN3 / 1000 };
  return { total: conv(total), filled: conv(filled), pct: filled == null ? null : filled / total };
}

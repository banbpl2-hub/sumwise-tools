// Roof pitch, stone tonnage, concrete slab cost.
export function roofPitch({ rise, run = 12, footprintFt2 = null, wastePct = 10 }) {
  if (!(rise >= 0 && run > 0)) throw new Error('Enter a rise of 0 or more and a run greater than 0.');
  const slope = rise / run;
  const angle = Math.atan(slope) * 180 / Math.PI;
  const multiplier = Math.sqrt(1 + slope * slope);
  const out = { slope, per12: slope * 12, angle, percent: slope * 100, multiplier, area: null, squares: null, orderSquares: null };
  if (footprintFt2 != null && footprintFt2 > 0) {
    out.area = footprintFt2 * multiplier; out.squares = out.area / 100; out.orderSquares = out.squares * (1 + wastePct / 100);
  }
  return out;
}
export const pitchFromAngle = (deg) => Math.tan(deg * Math.PI / 180) * 12;

// Stone / rock / gravel: volume × density (lb/ft³) → tons. Default 139 lb/ft³ = FHWA compacted aggregate base.
export function stone({ length, width, depthIn, density = 139, extraPct = 0, pricePerTon = null }) {
  if (!(length > 0 && width > 0 && depthIn > 0)) throw new Error('Enter length, width and depth greater than 0.');
  if (!(density > 0)) throw new Error('Enter a density greater than 0.');
  const ft3 = length * width * depthIn / 12 * (1 + extraPct / 100);
  const tons = ft3 * density / 2000;
  return { ft3, yd3: ft3 / 27, tons, tonnes: tons * 0.90718474, cost: pricePerTon != null ? tons * pricePerTon : null };
}

// Concrete slab: volume, ready-mix cost or bagged mix (bag yields from manufacturer data).
export const BAG_YIELD_FT3 = { 40: 0.30, 50: 0.375, 60: 0.45, 80: 0.60 };
export function concreteSlab({ length, width, thicknessIn, wastePct = 10, pricePerYd3 = null, extrasPerFt2 = 0, bagLb = 80, pricePerBag = null }) {
  if (!(length > 0 && width > 0 && thicknessIn > 0)) throw new Error('Enter length, width and thickness greater than 0.');
  const area = length * width;
  const ft3 = area * thicknessIn / 12 * (1 + wastePct / 100);
  const yd3 = ft3 / 27;
  const bags = Math.ceil(ft3 / BAG_YIELD_FT3[bagLb] - 1e-9);
  const readyMix = pricePerYd3 != null ? yd3 * pricePerYd3 : null;
  const bagged = pricePerBag != null ? bags * pricePerBag : null;
  const extras = area * (extrasPerFt2 || 0);
  return { area, ft3, yd3, bags, readyMix, bagged, extras,
    totalReadyMix: readyMix != null ? readyMix + extras : null, totalBagged: bagged != null ? bagged + extras : null };
}

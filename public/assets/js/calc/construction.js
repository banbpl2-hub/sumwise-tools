// Construction quantity maths. Pure functions, US customary units unless noted.
export const FT3_PER_YD3 = 27;
export const M3_PER_YD3 = 0.764554857984;
export const LB_PER_TON = 2000;
export const KG_PER_LB = 0.45359237;

// Volume of a slab/bed. shape: 'rect' (length, width ft) | 'circle' (diameter ft). depth in inches.
export function volume({ shape = 'rect', length = 0, width = 0, diameter = 0, depthIn, quantity = 1 }) {
  if (!(depthIn > 0)) throw new Error('Enter a depth greater than 0.');
  if (!(quantity >= 1)) throw new Error('Quantity must be at least 1.');
  let areaFt2;
  if (shape === 'circle') { if (!(diameter > 0)) throw new Error('Enter a diameter greater than 0.'); areaFt2 = Math.PI * (diameter / 2) ** 2; }
  else { if (!(length > 0 && width > 0)) throw new Error('Enter a length and width greater than 0.'); areaFt2 = length * width; }
  areaFt2 *= quantity;
  const ft3 = areaFt2 * depthIn / 12;
  return { areaFt2, ft3, yd3: ft3 / FT3_PER_YD3, m3: (ft3 / FT3_PER_YD3) * M3_PER_YD3 };
}

// Dirt / soil: volume plus an allowance (settling, compaction, waste) and an estimated weight.
export function dirt({ length, width, depthIn, extraPct = 0, tonsPerYd3 = 1.1, bagFt3 = 0.75 }) {
  const v = volume({ length, width, depthIn });
  const yd3 = v.yd3 * (1 + extraPct / 100);
  return { ...v, orderYd3: yd3, orderFt3: yd3 * FT3_PER_YD3, tons: yd3 * tonsPerYd3, bags: Math.ceil(yd3 * FT3_PER_YD3 / bagFt3 - 1e-9) };
}

// Hot mix asphalt tonnage: area × compacted thickness × density (lb/ft³; 145 is the common estimating figure).
export function asphalt({ length, width, thicknessIn, density = 145, wastePct = 0, pricePerTon = null }) {
  if (!(density > 0)) throw new Error('Enter a density greater than 0.');
  const v = volume({ length, width, depthIn: thicknessIn });
  const lb = v.ft3 * density * (1 + wastePct / 100);
  const tons = lb / LB_PER_TON;
  return { ...v, lb, tons, tonnes: lb * KG_PER_LB / 1000, lbPerYd2PerIn: density * 9 / 12, cost: pricePerTon != null ? tons * pricePerTon : null };
}

// Bitumen (metric). Binder in a mix = mix tonnes × binder % ; sprayed coat = area × rate (L/m²), mass via density (kg/L).
export function bitumenInMix({ mixTonnes, binderPct }) {
  if (!(mixTonnes > 0)) throw new Error('Enter the asphalt quantity in tonnes.');
  if (!(binderPct > 0 && binderPct < 20)) throw new Error('Binder content should be between 0% and 20%.');
  const tonnes = mixTonnes * binderPct / 100;
  return { tonnes, kg: tonnes * 1000 };
}
export function asphaltMixTonnes({ areaM2, thicknessMm, densityTm3 = 2.325 }) {
  if (!(areaM2 > 0 && thicknessMm > 0 && densityTm3 > 0)) throw new Error('Enter area, thickness and density greater than 0.');
  const m3 = areaM2 * thicknessMm / 1000;
  return { m3, tonnes: m3 * densityTm3 };
}
export function sprayedBitumen({ areaM2, rateLm2, densityKgL = 1.0 }) {
  if (!(areaM2 > 0 && rateLm2 > 0)) throw new Error('Enter area and spray rate greater than 0.');
  const litres = areaM2 * rateLm2;
  return { litres, kg: litres * densityKgL };
}

// Board feet: thickness (in) × width (in) × length (ft) ÷ 12, per piece × pieces.
export function boardFeet({ thicknessIn, widthIn, lengthFt, pieces = 1, pricePerBf = null }) {
  if (!(thicknessIn > 0 && widthIn > 0 && lengthFt > 0)) throw new Error('Enter thickness, width and length greater than 0.');
  if (!(pieces >= 1)) throw new Error('Pieces must be at least 1.');
  const each = thicknessIn * widthIn * lengthFt / 12;
  const total = each * pieces;
  return { each, total, cubicFeet: total / 12, cost: pricePerBf != null ? total * pricePerBf : null };
}

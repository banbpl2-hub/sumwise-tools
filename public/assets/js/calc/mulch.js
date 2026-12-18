// Mulch volume and bag count. Volume = area (sq ft) × depth to add (in) ÷ 12; 27 ft³ per cubic yard (NIST HB 44).
export const FT3_PER_YD3 = 27;

export function mulchArea({ shape = 'rect', length = 0, width = 0, diameter = 0, innerDiameter = 0, areaFt2 = 0 }) {
  if (shape === 'rect') { if (!(length > 0 && width > 0)) throw new Error('Enter a length and width above zero.'); return length * width; }
  if (shape === 'circle') { if (!(diameter > 0)) throw new Error('Enter a diameter above zero.'); return Math.PI * (diameter / 2) ** 2; }
  if (shape === 'ring') {
    if (!(diameter > 0)) throw new Error('Enter the outer diameter of the ring.');
    if (!(innerDiameter >= 0) || innerDiameter >= diameter) throw new Error('The bare circle around the trunk must be smaller than the ring.');
    return Math.PI * ((diameter / 2) ** 2 - (innerDiameter / 2) ** 2);
  }
  if (shape === 'area') { if (!(areaFt2 > 0)) throw new Error('Enter an area above zero.'); return areaFt2; }
  throw new Error('Unknown shape.');
}

export function mulch({ depthIn, existingIn = 0, quantity = 1, bagFt3 = 2, pricePerBag = null, pricePerYd3 = null, deliveryFee = 0, ...shape }) {
  if (!(depthIn > 0)) throw new Error('Enter the depth you want, above zero.');
  if (!(existingIn >= 0)) throw new Error('Existing depth cannot be negative.');
  if (!(quantity >= 1)) throw new Error('Number of beds must be at least 1.');
  if (!(bagFt3 > 0)) throw new Error('Enter a bag size above zero.');
  const areaFt2 = mulchArea(shape) * quantity;
  const addIn = Math.max(depthIn - existingIn, 0);
  const ft3 = areaFt2 * addIn / 12;
  const yd3 = ft3 / FT3_PER_YD3;
  const bags = ft3 > 0 ? Math.ceil(ft3 / bagFt3 - 1e-9) : 0;
  return {
    areaFt2, addIn, ft3, yd3, bags,
    coverageFt2PerYd3: addIn > 0 ? 324 / addIn : Infinity,
    bagCost: pricePerBag != null ? bags * pricePerBag : null,
    bulkCost: pricePerYd3 != null ? yd3 * pricePerYd3 + (deliveryFee || 0) : null,
  };
}

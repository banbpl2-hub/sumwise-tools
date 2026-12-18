// Wheel offset and backspacing. Offset (mm): hub mounting surface to wheel centerline (Tire Rack).
// Backspacing (in) = (rim width + 1) / 2 + offset / 25.4, where the extra inch allows for the two flanges.
const MM = 25.4;
export function wheelGeometry({ widthIn, offsetMm }) {
  if (!(widthIn > 0)) throw new Error('Enter the rim width in inches.');
  if (!Number.isFinite(offsetMm)) throw new Error('Enter the offset in millimeters.');
  const overall = widthIn + 1;
  const backspacing = overall / 2 + offsetMm / MM;
  return { overall, backspacing, frontspacing: overall - backspacing };
}
export const offsetFromBackspacing = ({ widthIn, backspacingIn }) => (backspacingIn - (widthIn + 1) / 2) * MM;
export function wheelOffset({ widthIn, offsetMm, newWidthIn, newOffsetMm }) {
  const a = wheelGeometry({ widthIn, offsetMm }), b = wheelGeometry({ widthIn: newWidthIn, offsetMm: newOffsetMm });
  const innerIn = b.backspacing - a.backspacing; // + = inner lip moves closer to suspension
  const outerIn = b.frontspacing - a.frontspacing; // + = outer lip moves out toward the fender
  return { old: a, new: b, innerIn, outerIn, innerMm: innerIn * MM, outerMm: outerIn * MM };
}

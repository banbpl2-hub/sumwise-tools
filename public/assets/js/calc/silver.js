// Silver melt value = weight in troy ounces × purity × spot price per troy ounce.
export const G_PER_TROY_OZ = 31.1034768;
export const UNIT_TO_G = { g: 1, ozt: G_PER_TROY_OZ, oz: 28.349523125, dwt: 1.55517384, kg: 1000 };
export const PURITY = { '0.999': 'Fine silver (.999)', '0.958': 'Britannia (.958)', '0.925': 'Sterling (.925)', '0.900': 'Coin silver (.900)', '0.800': '800 silver (.800)', '0.400': '40% silver (.400)', '0.350': 'War nickel (.350)' };
// Silver content of common US coins, troy oz of pure silver per coin.
export const COINS = {
  dime90: { name: 'Pre-1965 dime (90%)', ozt: 0.0723, face: 0.10 },
  quarter90: { name: 'Pre-1965 quarter (90%)', ozt: 0.1808, face: 0.25 },
  half90: { name: 'Half dollar, 1964 and earlier (90%)', ozt: 0.3617, face: 0.50 },
  half40: { name: 'Kennedy half, 1965–1970 (40%)', ozt: 0.1479, face: 0.50 },
  dollar90: { name: 'Morgan or Peace dollar (90%)', ozt: 0.7734, face: 1.00 },
  eagle: { name: 'American Silver Eagle (1 oz .999)', ozt: 1.0, face: 1.00 },
};
export function silverValue({ weight, unit = 'g', purity = 0.925, spot = null }) {
  if (!(weight > 0)) throw new Error('Enter a weight greater than 0.');
  if (!(UNIT_TO_G[unit])) throw new Error('Choose a unit.');
  if (!(purity > 0 && purity <= 1)) throw new Error('Choose a purity.');
  const grams = weight * UNIT_TO_G[unit];
  const pureOzt = grams * purity / G_PER_TROY_OZ;
  return { grams, pureGrams: grams * purity, pureOzt, value: spot != null && spot >= 0 ? pureOzt * spot : null };
}
export function coinValue({ coin, count = 1, spot = null }) {
  const c = COINS[coin]; if (!c) throw new Error('Choose a coin.');
  if (!(count >= 1)) throw new Error('Enter at least 1 coin.');
  const ozt = c.ozt * count;
  return { ozt, face: c.face * count, value: spot != null && spot >= 0 ? ozt * spot : null };
}

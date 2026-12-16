// FFMI (Kouri et al., 1995): FFM = weight × (1 − body fat); FFMI = FFM ÷ height²;
// normalised FFMI = FFMI + 6.3 × (1.8 − height). Many calculators use 6.1; the paper's abstract gives 6.3.
export function ffmi({ weightKg, heightM, bodyFatPct, factor = 6.3 }) {
  if (!(weightKg > 0)) throw new Error('Enter your weight.');
  if (!(heightM >= 1 && heightM <= 2.5)) throw new Error('Enter a height between 1.00 and 2.50 m (3 ft 3 in to 8 ft 2 in).');
  if (!(bodyFatPct >= 2 && bodyFatPct <= 60)) throw new Error('Enter a body fat percentage between 2% and 60%.');
  const ffm = weightKg * (1 - bodyFatPct / 100);
  const value = ffm / heightM ** 2;
  return { ffm, fatMass: weightKg - ffm, ffmi: value, normalized: value + factor * (1.8 - heightM) };
}

// Daily water: National Academies Adequate Intakes for total water (beverages + food), litres/day.
export const WATER_AI = {
  'm-14-18': 3.3, 'f-14-18': 2.3, 'm-9-13': 2.4, 'f-9-13': 2.1,
  'm-19+': 3.7, 'f-19+': 2.7, pregnant: 3.0, lactating: 3.8,
};
export const FOOD_SHARE = 0.2;   // ≈20% of total water comes from food (National Academies)
export const L_TO_FLOZ = 33.814;
// sweatRate: litres lost per hour of exercise (user-chosen estimate).
export function waterIntake({ group, exerciseMin = 0, sweatRate = 0.5 }) {
  const total = WATER_AI[group];
  if (!total) throw new Error('Choose an age and sex group.');
  if (!(exerciseMin >= 0 && exerciseMin <= 600)) throw new Error('Exercise minutes should be between 0 and 600.');
  const drinks = total * (1 - FOOD_SHARE);
  const exercise = exerciseMin / 60 * sweatRate;
  const drinksTotal = drinks + exercise;
  return { total, fromFood: total * FOOD_SHARE, drinks, exercise, drinksTotal, flOz: drinksTotal * L_TO_FLOZ, cups: drinksTotal * L_TO_FLOZ / 8 };
}

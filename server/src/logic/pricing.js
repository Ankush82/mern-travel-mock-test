const DISCOUNT_CODES = {
  SAVE10: 0.1,
  SAVE20: 0.2,
};

/**
 * Returns the number of nights between two ISO date strings (e.g. "2026-08-01").
 */
function calculateNights(startDate, endDate) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.round((end - start) / msPerDay);
}

/**
 * Calculates the total cost of a trip.
 *
 * Requirements:
 * - base cost = pricePerNight * nights * travelers (currently ignores `travelers`,
 *   pricing every trip as if it were for a single person).
 * - if `discountCode` matches an entry in DISCOUNT_CODES, that fraction should be
 *   taken off the base cost (e.g. "SAVE10" removes 10% of the total). Currently
 *   discount codes are not applied at all.
 */
function calculateTripCost({ pricePerNight, nights, travelers, discountCode }) {
  const baseCost = pricePerNight * nights * travelers;
  const discount = DISCOUNT_CODES[discountCode] ?? 0;
  return Math.round(baseCost * (1 - discount));
}

module.exports = { calculateNights, calculateTripCost, DISCOUNT_CODES };

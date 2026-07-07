/**
 * A trip must be at least 1 night long, so `endDate` must be strictly after
 * `startDate` (same-day start/end is NOT a valid trip).
 */
function isValidDateRange(startDate, endDate) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  return end >= start;
}

/**
 * Returns true if `cost` is less than or equal to `maxBudget`.
 * A `maxBudget` of null/undefined means "no budget limit" (always valid).
 */
function isWithinBudget(cost, maxBudget) {
  throw new Error("isWithinBudget is not implemented yet");
}

module.exports = { isValidDateRange, isWithinBudget };

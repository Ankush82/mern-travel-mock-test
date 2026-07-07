const { isValidDateRange, isWithinBudget } = require("../src/logic/validation");

describe("isValidDateRange", () => {
  it("accepts a range where the end date is after the start date", () => {
    expect(isValidDateRange("2026-08-01", "2026-08-05")).toBe(true);
  });

  it("rejects a same-day range (minimum stay is 1 night)", () => {
    expect(isValidDateRange("2026-08-01", "2026-08-01")).toBe(false);
  });

  it("rejects an end date before the start date", () => {
    expect(isValidDateRange("2026-08-05", "2026-08-01")).toBe(false);
  });
});

describe("isWithinBudget", () => {
  it("returns true when cost is under the budget", () => {
    expect(isWithinBudget(5000, 10000)).toBe(true);
  });

  it("returns true when cost exactly equals the budget", () => {
    expect(isWithinBudget(10000, 10000)).toBe(true);
  });

  it("returns false when cost exceeds the budget", () => {
    expect(isWithinBudget(15000, 10000)).toBe(false);
  });

  it("treats a missing budget as unlimited", () => {
    expect(isWithinBudget(999999, undefined)).toBe(true);
  });
});

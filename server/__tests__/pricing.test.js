const { calculateNights, calculateTripCost } = require("../src/logic/pricing");

describe("calculateNights", () => {
  it("counts nights between two dates", () => {
    expect(calculateNights("2026-08-01", "2026-08-04")).toBe(3);
  });

  it("returns 0 for a same-day range", () => {
    expect(calculateNights("2026-08-01", "2026-08-01")).toBe(0);
  });
});

describe("calculateTripCost", () => {
  it("multiplies price per night by nights for a single traveler", () => {
    const cost = calculateTripCost({ pricePerNight: 1000, nights: 3, travelers: 1 });
    expect(cost).toBe(3000);
  });

  it("multiplies by the number of travelers", () => {
    const cost = calculateTripCost({ pricePerNight: 1000, nights: 3, travelers: 4 });
    expect(cost).toBe(12000);
  });

  it("applies a SAVE10 discount code as 10% off the total", () => {
    const cost = calculateTripCost({ pricePerNight: 1000, nights: 2, travelers: 1, discountCode: "SAVE10" });
    expect(cost).toBe(1800);
  });

  it("applies a SAVE20 discount code as 20% off the total", () => {
    const cost = calculateTripCost({ pricePerNight: 1000, nights: 2, travelers: 2, discountCode: "SAVE20" });
    expect(cost).toBe(3200);
  });

  it("ignores unknown discount codes", () => {
    const cost = calculateTripCost({ pricePerNight: 1000, nights: 2, travelers: 1, discountCode: "NOTREAL" });
    expect(cost).toBe(2000);
  });
});

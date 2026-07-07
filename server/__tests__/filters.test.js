const { filterDestinations } = require("../src/logic/filters");

const destinations = [
  { id: "1", name: "Goa Beaches", category: "beach", pricePerNight: 3500 },
  { id: "2", name: "Manali", category: "mountain", pricePerNight: 2800 },
  { id: "3", name: "Bali", category: "beach", pricePerNight: 5200 },
];

describe("filterDestinations", () => {
  it("matches search case-insensitively", () => {
    const result = filterDestinations(destinations, { search: "goa" });
    expect(result.map((d) => d.name)).toEqual(["Goa Beaches"]);
  });

  it("filters by category", () => {
    const result = filterDestinations(destinations, { category: "beach" });
    expect(result.map((d) => d.name)).toEqual(["Goa Beaches", "Bali"]);
  });

  it("returns everything when category is 'all' and search is empty", () => {
    const result = filterDestinations(destinations, {});
    expect(result).toHaveLength(3);
  });

  it("excludes destinations above maxPricePerNight", () => {
    const result = filterDestinations(destinations, { maxPricePerNight: 3000 });
    expect(result.map((d) => d.name)).toEqual(["Manali"]);
  });

  it("combines search, category, and maxPricePerNight", () => {
    const result = filterDestinations(destinations, { category: "beach", maxPricePerNight: 4000 });
    expect(result.map((d) => d.name)).toEqual(["Goa Beaches"]);
  });
});

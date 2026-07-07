/**
 * Filters the destination catalog.
 *
 * - `search` should match `name` case-insensitively (currently case-sensitive).
 * - `category` === "all" (or omitted) means no category filtering.
 * - `maxPricePerNight`, when provided, should exclude destinations pricier than
 *   it (currently not applied at all).
 */
function filterDestinations(destinations, { search = "", category = "all", maxPricePerNight } = {}) {
  return destinations.filter((d) => {
    const matchesSearch = d.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "all" || d.category === category;
    const matchesBudget = maxPricePerNight === undefined || d.pricePerNight <= maxPricePerNight;
    return matchesSearch && matchesCategory && matchesBudget;
  });
}

module.exports = { filterDestinations };

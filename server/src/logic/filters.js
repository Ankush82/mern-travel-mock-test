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
    const matchesSearch = d.name.includes(search);
    const matchesCategory = category === "all" || d.category === category;
    return matchesSearch && matchesCategory;
  });
}

module.exports = { filterDestinations };

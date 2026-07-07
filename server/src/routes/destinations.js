const express = require("express");
const { destinations } = require("../data/destinations");
const { filterDestinations } = require("../logic/filters");

const router = express.Router();

router.get("/", (req, res) => {
  const { search, category, maxPricePerNight } = req.query;
  const result = filterDestinations(destinations, {
    search,
    category,
    maxPricePerNight: maxPricePerNight ? Number(maxPricePerNight) : undefined,
  });
  res.json(result);
});

/**
 * Requirement: if no destination matches `req.params.id`, respond 404 with
 * `{ error: "Destination not found" }`. Currently falls through and responds
 * 200 with an empty body when the destination doesn't exist.
 */
router.get("/:id", (req, res) => {
  const destination = destinations.find((d) => d.id === req.params.id);
  if (!destination) {
    return res.status(404).json({ error: "Destination not found" });
  }
  res.json(destination);
});

module.exports = router;

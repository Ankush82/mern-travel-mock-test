const express = require("express");
const { destinations } = require("../data/destinations");
const store = require("../data/tripsStore");
const { calculateNights, calculateTripCost } = require("../logic/pricing");
const { isValidDateRange } = require("../logic/validation");

const router = express.Router();

/**
 * Requirements:
 * - 404 with { error: "Destination not found" } if destinationId doesn't exist.
 * - 400 with { error: "Invalid date range" } if the date range fails
 *   isValidDateRange (currently this check is never called, so invalid date
 *   ranges are accepted and priced with a negative/zero night count).
 * - otherwise create the trip, store it, and respond 201 with the created trip.
 */
router.post("/", (req, res) => {
  const { destinationId, travelerName, travelers, startDate, endDate, discountCode } = req.body;

  const destination = destinations.find((d) => d.id === destinationId);
  if (!destination) {
    return res.status(404).json({ error: "Destination not found" });
  }

  if (!isValidDateRange(startDate, endDate)) {
    return res.status(400).json({ error: "Invalid date range" });
  }

  const nights = calculateNights(startDate, endDate);
  const totalCost = calculateTripCost({
    pricePerNight: destination.pricePerNight,
    nights,
    travelers,
    discountCode,
  });

  const trip = {
    id: store.nextId++,
    destinationId,
    travelerName,
    travelers,
    startDate,
    endDate,
    nights,
    totalCost,
  };
  store.trips.push(trip);
  res.status(201).json(trip);
});

router.get("/", (req, res) => {
  res.json(store.trips);
});

/**
 * Requirement: removes the trip with the matching id from the store and
 * responds 204. Currently the id comparison never matches (route params are
 * always strings, trip ids are stored as numbers), so nothing is ever removed.
 */
router.delete("/:id", (req, res) => {
  store.trips = store.trips.filter((t) => String(t.id) !== req.params.id);
  res.status(204).send();
});

module.exports = router;

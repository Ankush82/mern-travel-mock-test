const express = require("express");
const cors = require("cors");
const destinationsRouter = require("./routes/destinations");
const tripsRouter = require("./routes/trips");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/destinations", destinationsRouter);
app.use("/api/trips", tripsRouter);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

module.exports = app;

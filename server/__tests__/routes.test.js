const request = require("supertest");
const app = require("../src/app");

describe("GET /api/destinations", () => {
  it("returns the full catalog by default", async () => {
    const res = await request(app).get("/api/destinations");
    expect(res.status).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it("filters by category", async () => {
    const res = await request(app).get("/api/destinations?category=beach");
    expect(res.status).toBe(200);
    expect(res.body.every((d) => d.category === "beach")).toBe(true);
  });
});

describe("GET /api/destinations/:id", () => {
  it("returns the matching destination", async () => {
    const res = await request(app).get("/api/destinations/d1");
    expect(res.status).toBe(200);
    expect(res.body.name).toBe("Goa Beaches");
  });

  it("returns 404 for an unknown id", async () => {
    const res = await request(app).get("/api/destinations/does-not-exist");
    expect(res.status).toBe(404);
    expect(res.body.error).toBeTruthy();
  });
});

describe("POST /api/trips", () => {
  it("creates a trip for a valid date range", async () => {
    const res = await request(app).post("/api/trips").send({
      destinationId: "d2",
      travelerName: "Asha",
      travelers: 2,
      startDate: "2026-09-01",
      endDate: "2026-09-04",
    });
    expect(res.status).toBe(201);
    expect(res.body.totalCost).toBe(2800 * 3 * 2);
  });

  it("returns 404 for an unknown destination", async () => {
    const res = await request(app).post("/api/trips").send({
      destinationId: "does-not-exist",
      travelerName: "Asha",
      travelers: 1,
      startDate: "2026-09-01",
      endDate: "2026-09-04",
    });
    expect(res.status).toBe(404);
  });

  it("returns 400 for an invalid date range", async () => {
    const res = await request(app).post("/api/trips").send({
      destinationId: "d2",
      travelerName: "Asha",
      travelers: 1,
      startDate: "2026-09-04",
      endDate: "2026-09-01",
    });
    expect(res.status).toBe(400);
  });
});

describe("GET/DELETE /api/trips", () => {
  it("removes a trip so it no longer shows up in the list", async () => {
    const created = await request(app).post("/api/trips").send({
      destinationId: "d1",
      travelerName: "Rohit",
      travelers: 1,
      startDate: "2026-10-01",
      endDate: "2026-10-03",
    });
    expect(created.status).toBe(201);
    const tripId = created.body.id;

    const del = await request(app).delete(`/api/trips/${tripId}`);
    expect(del.status).toBe(204);

    const list = await request(app).get("/api/trips");
    expect(list.body.find((t) => t.id === tripId)).toBeUndefined();
  });
});

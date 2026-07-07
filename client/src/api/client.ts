import type { Destination } from "../types/travel";

export async function fetchDestinations(params: {
  search?: string;
  category?: string;
  maxPricePerNight?: number;
}): Promise<Destination[]> {
  const query = new URLSearchParams();
  if (params.search) query.set("search", params.search);
  if (params.category && params.category !== "all") query.set("category", params.category);
  if (params.maxPricePerNight) query.set("maxPricePerNight", String(params.maxPricePerNight));

  const res = await fetch(`/api/destinations?${query.toString()}`);
  if (!res.ok) throw new Error("Failed to load destinations");
  return res.json();
}

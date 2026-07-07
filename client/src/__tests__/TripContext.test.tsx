import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TripProvider, useTrip } from "../context/TripContext";
import type { ReactNode } from "react";

const wrapper = ({ children }: { children: ReactNode }) => <TripProvider>{children}</TripProvider>;

const goa = { destinationId: "d1", name: "Goa", pricePerNight: 1000, nights: 2, travelers: 1 };
const bali = { destinationId: "d2", name: "Bali", pricePerNight: 2000, nights: 3, travelers: 2 };

describe("TripContext", () => {
  it("starts empty", () => {
    const { result } = renderHook(() => useTrip(), { wrapper });
    expect(result.current.items).toEqual([]);
    expect(result.current.total).toBe(0);
  });

  it("adds an item and computes the total", () => {
    const { result } = renderHook(() => useTrip(), { wrapper });
    act(() => result.current.addItem(goa));
    expect(result.current.items).toHaveLength(1);
    expect(result.current.total).toBe(2000); // 1000 * 2 nights * 1 traveler
  });

  it("recomputes the total after adding a second item", () => {
    const { result } = renderHook(() => useTrip(), { wrapper });
    act(() => result.current.addItem(goa));
    act(() => result.current.addItem(bali));
    expect(result.current.total).toBe(2000 + 12000); // + 2000 * 3 nights * 2 travelers
  });

  it("recomputes the total after removing an item", () => {
    const { result } = renderHook(() => useTrip(), { wrapper });
    act(() => result.current.addItem(goa));
    act(() => result.current.addItem(bali));
    act(() => result.current.removeItem("d1"));
    expect(result.current.items).toHaveLength(1);
    expect(result.current.total).toBe(12000);
  });

  it("clears the trip", () => {
    const { result } = renderHook(() => useTrip(), { wrapper });
    act(() => result.current.addItem(goa));
    act(() => result.current.clearTrip());
    expect(result.current.items).toEqual([]);
    expect(result.current.total).toBe(0);
  });
});

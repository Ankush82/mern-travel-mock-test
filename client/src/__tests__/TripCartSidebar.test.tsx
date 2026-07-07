import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { useEffect } from "react";
import { TripCartSidebar } from "../components/TripCartSidebar";
import { TripProvider, useTrip } from "../context/TripContext";
import type { TripItem } from "../types/travel";

const goa: TripItem = { destinationId: "d1", name: "Goa", pricePerNight: 1000, nights: 2, travelers: 1 };
const bali: TripItem = { destinationId: "d2", name: "Bali", pricePerNight: 2000, nights: 3, travelers: 2 };

function Seed({ items }: { items: TripItem[] }) {
  const { addItem } = useTrip();
  useEffect(() => {
    items.forEach(addItem);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}

function renderWithTrip(items: TripItem[]) {
  return render(
    <TripProvider>
      <Seed items={items} />
      <TripCartSidebar />
    </TripProvider>
  );
}

describe("TripCartSidebar", () => {
  it("shows an empty message with no items", () => {
    renderWithTrip([]);
    expect(screen.getByText(/no destinations added yet/i)).toBeInTheDocument();
  });

  it("lists each added item", () => {
    renderWithTrip([goa, bali]);
    expect(screen.getByText("Goa")).toBeInTheDocument();
    expect(screen.getByText("Bali")).toBeInTheDocument();
  });

  it("removes the correct item when its Remove button is clicked", async () => {
    renderWithTrip([goa, bali]);
    const goaItem = screen.getByText("Goa").closest("li")!;
    await userEvent.click(within(goaItem).getByRole("button", { name: /remove/i }));

    expect(screen.queryByText("Goa")).not.toBeInTheDocument();
    expect(screen.getByText("Bali")).toBeInTheDocument();
  });

  it("clears the whole trip when Clear trip is clicked", async () => {
    renderWithTrip([goa, bali]);
    await userEvent.click(screen.getByRole("button", { name: /clear trip/i }));
    expect(screen.getByText(/no destinations added yet/i)).toBeInTheDocument();
  });
});

import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { DestinationList } from "../components/DestinationList";
import type { Destination } from "../types/travel";

const destinations: Destination[] = [
  { id: "d1", name: "Goa Beaches", country: "India", category: "beach", pricePerNight: 3500, rating: 4.5, maxTravelers: 6 },
];

describe("DestinationList", () => {
  it("shows a loading indicator while loading", () => {
    render(<DestinationList destinations={[]} loading={true} error={null} onAdd={vi.fn()} />);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("shows an error message when error is set", () => {
    render(
      <DestinationList destinations={[]} loading={false} error="Failed to load destinations" onAdd={vi.fn()} />
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Failed to load destinations");
  });

  it("shows an empty state when there are no destinations and no error", () => {
    render(<DestinationList destinations={[]} loading={false} error={null} onAdd={vi.fn()} />);
    expect(screen.getByText(/no destinations found/i)).toBeInTheDocument();
  });

  it("renders a card per destination", () => {
    render(<DestinationList destinations={destinations} loading={false} error={null} onAdd={vi.fn()} />);
    expect(screen.getByText("Goa Beaches")).toBeInTheDocument();
  });
});

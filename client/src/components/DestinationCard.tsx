import type { Destination } from "../types/travel";

interface DestinationCardProps {
  destination: Destination;
  onAdd: (destination: Destination) => void;
}

export function DestinationCard({ destination, onAdd }: DestinationCardProps) {
  return (
    <div className="destination-card">
      <h3>{destination.name}</h3>
      <p>{destination.country}</p>
      <p>₹{destination.pricePerNight.toLocaleString("en-IN")} / night</p>
      <p>★ {destination.rating}</p>
      <button onClick={() => onAdd(destination)}>Add to trip</button>
    </div>
  );
}

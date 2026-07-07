import type { Destination } from "../types/travel";
import { DestinationCard } from "./DestinationCard";

interface DestinationListProps {
  destinations: Destination[];
  loading: boolean;
  error: string | null;
  onAdd: (destination: Destination) => void;
}

/**
 * Requirements:
 * - while `loading` is true, render an element with role="status"
 * - if `error` is set, render an element with role="alert" showing the message
 * - if not loading, no error, and `destinations` is empty, render "No destinations found"
 * - otherwise render a DestinationCard per destination
 */
export function DestinationList({ destinations, loading, error, onAdd }: DestinationListProps) {
  if (loading) {
    return <p role="status">Loading destinations...</p>;
  }

  if (error) {
    return <p role="alert">{error}</p>;
  }

  if (destinations.length === 0) {
    return <p>No destinations found</p>;
  }

  return (
    <div className="destination-list">
      {destinations.map((d) => (
        <DestinationCard key={d.id} destination={d} onAdd={onAdd} />
      ))}
    </div>
  );
}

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
export function DestinationList({ destinations, onAdd }: DestinationListProps) {
  return (
    <div className="destination-list">
      {destinations.map((d) => (
        <DestinationCard key={d.id} destination={d} onAdd={onAdd} />
      ))}
    </div>
  );
}

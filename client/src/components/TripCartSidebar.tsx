import { useTrip } from "../context/TripContext";

/**
 * Requirement: clicking "Remove" on an item must remove that specific item
 * from the trip. Currently the remove button passes the destination's
 * display `name` instead of its `destinationId` to `removeItem`, which
 * expects an id -- so the ids never match and nothing is removed.
 */
export function TripCartSidebar() {
  const { items, total, removeItem, clearTrip } = useTrip();

  return (
    <aside className="trip-cart">
      <h2>Your trip</h2>
      {items.length === 0 && <p>No destinations added yet.</p>}
      <ul>
        {items.map((item) => (
          <li key={item.destinationId}>
            <span>{item.name}</span>
            <span>
              {item.travelers} traveler{item.travelers > 1 ? "s" : ""}, {item.nights} night
              {item.nights > 1 ? "s" : ""}
            </span>
            <button onClick={() => removeItem(item.destinationId)}>Remove</button>
          </li>
        ))}
      </ul>
      <p className="trip-total">Total: ₹{total.toLocaleString("en-IN")}</p>
      <button onClick={clearTrip} disabled={items.length === 0}>
        Clear trip
      </button>
    </aside>
  );
}

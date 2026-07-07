import { createContext, useContext, useReducer, type ReactNode } from "react";
import type { TripItem } from "../types/travel";

interface TripState {
  items: TripItem[];
  total: number;
}

type TripAction =
  | { type: "ADD_ITEM"; item: TripItem }
  | { type: "REMOVE_ITEM"; destinationId: string }
  | { type: "CLEAR_TRIP" };

interface TripContextValue extends TripState {
  addItem: (item: TripItem) => void;
  removeItem: (destinationId: string) => void;
  clearTrip: () => void;
}

function itemCost(item: TripItem): number {
  return item.pricePerNight * item.nights * item.travelers;
}

/**
 * Requirements:
 * - ADD_ITEM appends the item and recomputes `total` from every item in the cart.
 * - REMOVE_ITEM removes the matching item and must ALSO recompute `total` from
 *   the remaining items (currently it removes the item but leaves the old
 *   `total` untouched, so the displayed total goes stale after a removal).
 * - CLEAR_TRIP empties `items` and resets `total` to 0 (currently unimplemented
 *   -- dispatching it does nothing).
 */
function tripReducer(state: TripState, action: TripAction): TripState {
  switch (action.type) {
    case "ADD_ITEM": {
      const items = [...state.items, action.item];
      return { items, total: items.reduce((sum, item) => sum + itemCost(item), 0) };
    }
    case "REMOVE_ITEM": {
      const items = state.items.filter((item) => item.destinationId !== action.destinationId);
      return { items, total: items.reduce((sum, item) => sum + itemCost(item), 0) };
    }
    case "CLEAR_TRIP":
      return { items: [], total: 0 };
    default:
      return state;
  }
}

const TripContext = createContext<TripContextValue | null>(null);

export function TripProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(tripReducer, { items: [], total: 0 });

  const value: TripContextValue = {
    ...state,
    addItem: (item) => dispatch({ type: "ADD_ITEM", item }),
    removeItem: (destinationId) => dispatch({ type: "REMOVE_ITEM", destinationId }),
    clearTrip: () => dispatch({ type: "CLEAR_TRIP" }),
  };

  return <TripContext.Provider value={value}>{children}</TripContext.Provider>;
}

export function useTrip(): TripContextValue {
  const ctx = useContext(TripContext);
  if (!ctx) throw new Error("useTrip must be used within a TripProvider");
  return ctx;
}

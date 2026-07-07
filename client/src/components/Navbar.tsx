import { useOnlineStatus } from "../hooks/useOnlineStatus";
import { CurrencyDropdown } from "./CurrencyDropdown";

export function Navbar() {
  const isOnline = useOnlineStatus();

  return (
    <nav className="navbar">
      <span className="brand">Wanderlist</span>
      {!isOnline && (
        <span role="status" className="offline-badge">
          You're offline &mdash; changes won't be saved
        </span>
      )}
      <CurrencyDropdown />
    </nav>
  );
}

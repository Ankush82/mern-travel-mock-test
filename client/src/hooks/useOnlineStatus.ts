import { useEffect, useState } from "react";

/**
 * Tracks whether the browser currently has network connectivity, by
 * listening to the window's "online" and "offline" events.
 *
 * Requirement: the listeners must be removed when the component unmounts
 * (or the effect re-runs) -- currently they're never cleaned up, so every
 * remount of a component using this hook adds another pair of listeners.
 */
export function useOnlineStatus(): boolean {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return isOnline;
}

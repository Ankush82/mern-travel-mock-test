import { useEffect } from "react";

/**
 * Calls `onEscape` whenever the Escape key is pressed while `active` is true.
 *
 * Requirement: the keydown listener must only be attached while `active` is
 * true, and removed again once `active` becomes false or the component
 * unmounts. Currently the listener is attached unconditionally on mount and
 * never checks `active` at all, so Escape triggers `onEscape` even when the
 * modal/dropdown using this hook is supposed to be closed.
 */
export function useEscapeKey(active: boolean, onEscape: () => void): void {
  useEffect(() => {
    if (!active) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onEscape();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [active, onEscape]);
}

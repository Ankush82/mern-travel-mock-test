import { useEffect, type RefObject } from "react";

/**
 * Calls `onOutsideClick` whenever a mousedown happens outside the element
 * referenced by `ref`. Used to close dropdowns/popovers.
 *
 * Not implemented yet -- currently does nothing at all, so nothing ever
 * closes when clicking outside it.
 */
export function useClickOutside(ref: RefObject<HTMLElement | null>, onOutsideClick: () => void): void {
  useEffect(() => {
    const handleMouseDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onOutsideClick();
      }
    };

    document.addEventListener("mousedown", handleMouseDown);
    return () => document.removeEventListener("mousedown", handleMouseDown);
  }, [ref, onOutsideClick]);
}

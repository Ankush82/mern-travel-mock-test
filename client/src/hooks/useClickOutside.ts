import { useEffect, type RefObject } from "react";

/**
 * Calls `onOutsideClick` whenever a mousedown happens outside the element
 * referenced by `ref`. Used to close dropdowns/popovers.
 *
 * Not implemented yet -- currently does nothing at all, so nothing ever
 * closes when clicking outside it.
 */
export function useClickOutside(ref: RefObject<HTMLElement | null>, onOutsideClick: () => void): void {
  // TODO: attach a "mousedown" listener on `document` that calls
  // `onOutsideClick` when the click target is outside `ref.current`, and
  // clean it up on unmount.
}

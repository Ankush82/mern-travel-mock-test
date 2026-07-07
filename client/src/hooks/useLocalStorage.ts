import { useState } from "react";

/**
 * Like useState, but the value is initialized from localStorage (falling
 * back to `initialValue` if the key isn't set yet), and every update should
 * be written back to localStorage too.
 *
 * Requirement: whenever the returned setter is called, the new value must
 * also be persisted to `localStorage.setItem(key, ...)`. Currently it only
 * reads from localStorage once on mount and never writes updates back, so a
 * page reload always loses the latest value.
 */
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void] {
  const [value, setValue] = useState<T>(() => {
    const stored = localStorage.getItem(key);
    return stored !== null ? (JSON.parse(stored) as T) : initialValue;
  });

  const setAndPersist = (next: T) => {
    setValue(next);
    localStorage.setItem(key, JSON.stringify(next));
  };

  return [value, setAndPersist];
}

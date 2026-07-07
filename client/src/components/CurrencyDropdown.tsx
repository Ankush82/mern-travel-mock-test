import { useRef, useState } from "react";
import { useClickOutside } from "../hooks/useClickOutside";

const CURRENCIES = ["INR", "USD", "EUR"];

export function CurrencyDropdown() {
  const [open, setOpen] = useState(false);
  const [currency, setCurrency] = useState("INR");
  const containerRef = useRef<HTMLDivElement>(null);

  useClickOutside(containerRef, () => setOpen(false));

  return (
    <div className="currency-dropdown" ref={containerRef}>
      <button onClick={() => setOpen((o) => !o)}>{currency} ▾</button>
      {open && (
        <ul role="listbox">
          {CURRENCIES.map((c) => (
            <li key={c}>
              <button
                role="option"
                aria-selected={c === currency}
                onClick={() => {
                  setCurrency(c);
                  setOpen(false);
                }}
              >
                {c}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

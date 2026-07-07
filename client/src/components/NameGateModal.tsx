import { useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useEscapeKey } from "../hooks/useEscapeKey";

export function NameGateModal() {
  const [travelerName, setTravelerName] = useLocalStorage("travelerName", "");
  const [open, setOpen] = useState(travelerName === "");
  const [draft, setDraft] = useState("");

  useEscapeKey(open, () => setOpen(false));

  if (!open) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <h2>What should we call you?</h2>
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Your name"
          aria-label="Your name"
        />
        <button
          onClick={() => {
            setTravelerName(draft);
            setOpen(false);
          }}
          disabled={draft.trim() === ""}
        >
          Continue
        </button>
      </div>
    </div>
  );
}

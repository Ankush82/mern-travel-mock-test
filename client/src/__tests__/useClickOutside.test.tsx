import { useRef } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { useClickOutside } from "../hooks/useClickOutside";

function TestHarness({ onOutsideClick }: { onOutsideClick: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useClickOutside(ref, onOutsideClick);

  return (
    <div>
      <div ref={ref} data-testid="inside">
        <button>Inside button</button>
      </div>
      <button data-testid="outside">Outside button</button>
    </div>
  );
}

describe("useClickOutside", () => {
  it("calls the handler when clicking outside the ref'd element", async () => {
    const onOutsideClick = vi.fn();
    render(<TestHarness onOutsideClick={onOutsideClick} />);
    await userEvent.click(screen.getByTestId("outside"));
    expect(onOutsideClick).toHaveBeenCalledTimes(1);
  });

  it("does NOT call the handler when clicking inside the ref'd element", async () => {
    const onOutsideClick = vi.fn();
    render(<TestHarness onOutsideClick={onOutsideClick} />);
    await userEvent.click(screen.getByText("Inside button"));
    expect(onOutsideClick).not.toHaveBeenCalled();
  });
});

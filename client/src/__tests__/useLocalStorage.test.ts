import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { useLocalStorage } from "../hooks/useLocalStorage";

describe("useLocalStorage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("falls back to the initial value when nothing is stored", () => {
    const { result } = renderHook(() => useLocalStorage("name", "guest"));
    expect(result.current[0]).toBe("guest");
  });

  it("reads an existing value from localStorage on mount", () => {
    localStorage.setItem("name", JSON.stringify("Asha"));
    const { result } = renderHook(() => useLocalStorage("name", "guest"));
    expect(result.current[0]).toBe("Asha");
  });

  it("persists updates to localStorage", () => {
    const { result } = renderHook(() => useLocalStorage("name", "guest"));
    act(() => result.current[1]("Rohit"));
    expect(result.current[0]).toBe("Rohit");
    expect(localStorage.getItem("name")).toBe(JSON.stringify("Rohit"));
  });

  it("still has the persisted value after remounting", () => {
    const { result, unmount } = renderHook(() => useLocalStorage("name", "guest"));
    act(() => result.current[1]("Rohit"));
    unmount();

    const { result: second } = renderHook(() => useLocalStorage("name", "guest"));
    expect(second.current[0]).toBe("Rohit");
  });
});

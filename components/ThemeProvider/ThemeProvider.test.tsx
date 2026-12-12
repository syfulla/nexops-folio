import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { ThemeProvider, useTheme } from "./ThemeProvider";

function ThemeConsumer() {
  const { resolvedTheme, toggleTheme } = useTheme();
  return (
    <button type="button" onClick={toggleTheme}>
      theme:{resolvedTheme}
    </button>
  );
}

describe("ThemeProvider", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove("dark");
  });

  it("initializes with light mode when defaultMode is light", () => {
    render(
      <ThemeProvider defaultMode="light">
        <ThemeConsumer />
      </ThemeProvider>
    );
    expect(screen.getByRole("button")).toHaveTextContent("theme:light");
    expect(document.documentElement).not.toHaveClass("dark");
  });

  it("toggles between light and dark and persists to localStorage", () => {
    render(
      <ThemeProvider defaultMode="light">
        <ThemeConsumer />
      </ThemeProvider>
    );

    const btn = screen.getByRole("button");
    fireEvent.click(btn);
    expect(btn).toHaveTextContent("theme:dark");
    expect(localStorage.getItem("nexops-theme")).toBe("dark");
    expect(document.documentElement).toHaveClass("dark");

    fireEvent.click(btn);
    expect(btn).toHaveTextContent("theme:light");
    expect(localStorage.getItem("nexops-theme")).toBe("light");
    expect(document.documentElement).not.toHaveClass("dark");
  });
});

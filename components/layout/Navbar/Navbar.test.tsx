import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "./Navbar";

const navItems = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/projects" },
];

describe("Navbar", () => {
  it("renders brand text and navigation links", () => {
    render(
      <ThemeProvider defaultMode="light">
        <Navbar brandText="nexops.dev" nav={navItems} />
      </ThemeProvider>
    );

    expect(screen.getByText("nexops.dev")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "About" })).toHaveAttribute(
      "href",
      "/#about"
    );
    expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute(
      "href",
      "/projects"
    );
  });

  it("toggles the mobile navigation menu", () => {
    render(
      <ThemeProvider defaultMode="light">
        <Navbar brandText="nexops.dev" nav={navItems} />
      </ThemeProvider>
    );

    const menuButton = screen.getByRole("button", {
      name: "Toggle navigation menu",
    });
    expect(screen.getAllByRole("link", { name: "About" })).toHaveLength(1);

    fireEvent.click(menuButton);
    expect(screen.getAllByRole("link", { name: "About" })).toHaveLength(2);
  });
});

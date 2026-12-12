import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { portfolioConfig } from "@/config/portfolio";
import { Hero } from "./Hero";

describe("Hero", () => {
  it("renders name, preferredName, role, tagline, and CTAs", () => {
    render(
      <Hero
        config={{
          ...portfolioConfig,
          hero: {
            greeting: "Hi, I'm",
            name: "Shaik Syfulla",
            preferredName: "Syf",
            role: "Full-Stack & Platform Engineer",
            tagline: "Building reliable cloud systems.",
            availability: {
              label: "Open to new opportunities",
              available: true,
            },
            primaryCta: { label: "View Projects", href: "/projects" },
            secondaryCta: { label: "Get in Touch", href: "/#contact" },
          },
        }}
      />
    );

    expect(screen.getByText("Hi, I'm")).toBeInTheDocument();
    expect(screen.getByText("Shaik Syfulla")).toBeInTheDocument();
    expect(screen.getByText("(goes by Syf)")).toBeInTheDocument();
    expect(
      screen.getByText("Full-Stack & Platform Engineer")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Open to new opportunities")
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "View Projects" })
    ).toHaveAttribute("href", "/projects");
    expect(
      screen.getByRole("link", { name: "Get in Touch" })
    ).toHaveAttribute("href", "/#contact");
  });

  it("omits optional preferredName, availability, and secondaryCta when absent", () => {
    render(
      <Hero
        config={{
          ...portfolioConfig,
          hero: {
            greeting: "Hello",
            name: "Shaik Syfulla",
            role: "Engineer",
            tagline: "Tagline",
            primaryCta: { label: "Projects", href: "/projects" },
          },
        }}
      />
    );

    expect(screen.queryByText(/goes by/)).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "Get in Touch" })
    ).not.toBeInTheDocument();
  });
});

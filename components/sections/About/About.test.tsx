import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { portfolioConfig } from "@/config/portfolio";
import { About } from "./About";

describe("About", () => {
  it("renders heading, paragraphs, and highlights", () => {
    render(
      <About
        config={{
          ...portfolioConfig,
          about: {
            heading: "About",
            paragraphs: ["First paragraph.", "Second paragraph."],
            highlights: [
              { label: "Experience", value: "3+ Years" },
              { label: "Focus", value: "Web & DevOps" },
            ],
          },
          experience: {
            heading: "Experience",
            items: [
              {
                type: "work",
                role: "Senior Software Engineer",
                organization: "Ford Motors",
                period: "Apr 2024 — Present",
                startDate: "2024-04",
                summary: "Building systems.",
              },
              {
                type: "work",
                role: "Software Engineer",
                organization: "LatentView Analytics",
                period: "Jul 2021 — Aug 2024",
                startDate: "2021-07",
                endDate: "2024-08",
                summary: "Analytics apps.",
              },
            ],
          },
        }}
      />
    );

    expect(screen.getByRole("heading", { name: "About" })).toBeInTheDocument();
    expect(screen.getByText("First paragraph.")).toBeInTheDocument();
    expect(screen.getByText("Second paragraph.")).toBeInTheDocument();
    expect(screen.getByText("Web & DevOps")).toBeInTheDocument();
    expect(screen.getByText(/\d+\+ Years/)).toBeInTheDocument();
  });
});

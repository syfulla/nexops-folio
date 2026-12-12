import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { portfolioConfig } from "@/config/portfolio";
import { Experience } from "./Experience";

describe("Experience", () => {
  it("renders work and education items with location and highlights", () => {
    render(
      <Experience
        config={{
          ...portfolioConfig,
          experience: {
            heading: "Experience & Education",
            items: [
              {
                type: "work",
                role: "Senior Software Engineer",
                organization: "Ford Motors",
                period: "Apr 2024 — Present",
                location: "Chennai, India",
                summary: "Building scalable systems.",
                highlights: ["Improved CI speed."],
              },
              {
                type: "education",
                role: "Bachelor of Technology in Mechanical Engineering",
                organization:
                  "Bharath Institute of Higher Education and Research",
                period: "May 2021",
                location: "Chennai, Tamil Nadu",
                summary: "Graduated with an 8.0 GPA.",
              },
            ],
          },
        }}
      />
    );

    expect(
      screen.getByRole("heading", { name: "Experience & Education" })
    ).toBeInTheDocument();
    expect(screen.getByText("Senior Software Engineer")).toBeInTheDocument();
    expect(screen.getByText("Ford Motors · Chennai, India")).toBeInTheDocument();
    expect(screen.getByText("Improved CI speed.")).toBeInTheDocument();
    expect(
      screen.getByText("Bachelor of Technology in Mechanical Engineering")
    ).toBeInTheDocument();
    expect(screen.getByText("Graduated with an 8.0 GPA.")).toBeInTheDocument();
  });
});

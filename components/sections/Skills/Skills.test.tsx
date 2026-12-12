import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { portfolioConfig } from "@/config/portfolio";
import { Skills } from "./Skills";

describe("Skills", () => {
  it("renders skill categories and items", () => {
    render(
      <Skills
        config={{
          ...portfolioConfig,
          skills: {
            heading: "Skills & Stack",
            categories: [
              { name: "Frontend", items: ["TypeScript", "Next.js"] },
              { name: "Infra", items: ["Docker", "Kubernetes"] },
            ],
          },
        }}
      />
    );

    expect(
      screen.getByRole("heading", { name: "Skills & Stack" })
    ).toBeInTheDocument();
    expect(screen.getByText("Frontend")).toBeInTheDocument();
    expect(screen.getByText("TypeScript")).toBeInTheDocument();
    expect(screen.getByText("Kubernetes")).toBeInTheDocument();
  });
});

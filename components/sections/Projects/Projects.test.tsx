import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { portfolioConfig } from "@/config/portfolio";
import { Projects } from "./Projects";

describe("Projects", () => {
  it("renders featured projects and hides non-featured when featured exist", () => {
    render(
      <Projects
        config={{
          ...portfolioConfig,
          projects: {
            heading: "Featured Projects",
            subheading: "Selected work.",
            items: [
              {
                title: "NexOps Folio",
                description: "Portfolio app",
                tags: ["Next.js"],
                repoUrl: "https://github.com/syfulla/nexops-folio",
                liveUrl: "https://example.com",
                featured: true,
              },
              {
                title: "Hidden Utility",
                description: "Not featured",
                tags: ["Node.js"],
                featured: false,
              },
            ],
          },
        }}
      />
    );

    expect(screen.getByText("NexOps Folio")).toBeInTheDocument();
    expect(screen.queryByText("Hidden Utility")).not.toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "All projects" })
    ).toHaveAttribute("href", "/projects");
    expect(
      screen.getByRole("link", { name: "NexOps Folio source repository" })
    ).toHaveAttribute("href", "https://github.com/syfulla/nexops-folio");
  });
});

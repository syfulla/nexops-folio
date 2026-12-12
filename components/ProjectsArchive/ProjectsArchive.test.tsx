import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { ProjectItem } from "@/config/types";
import { ProjectsArchive } from "./ProjectsArchive";

const mockProjects: ProjectItem[] = [
  {
    title: "Alpha App",
    description: "Next.js portfolio",
    tags: ["Next.js", "TypeScript"],
  },
  {
    title: "Beta CLI",
    description: "Kubernetes CLI tool",
    tags: ["Go", "Kubernetes"],
  },
];

describe("ProjectsArchive", () => {
  it("renders all projects initially", () => {
    render(<ProjectsArchive items={mockProjects} />);
    expect(screen.getByText("Alpha App")).toBeInTheDocument();
    expect(screen.getByText("Beta CLI")).toBeInTheDocument();
  });

  it("filters projects when a tag button is clicked", () => {
    render(<ProjectsArchive items={mockProjects} />);

    fireEvent.click(screen.getByRole("button", { name: "Go" }));
    expect(screen.queryByText("Alpha App")).not.toBeInTheDocument();
    expect(screen.getByText("Beta CLI")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "All" }));
    expect(screen.getByText("Alpha App")).toBeInTheDocument();
    expect(screen.getByText("Beta CLI")).toBeInTheDocument();
  });
});

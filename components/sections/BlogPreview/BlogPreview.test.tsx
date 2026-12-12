import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { portfolioConfig } from "@/config/portfolio";
import * as blogLib from "@/lib/blog";
import { BlogPreview } from "./BlogPreview";

vi.mock("@/lib/blog", () => ({
  getAllPosts: vi.fn(),
}));

describe("BlogPreview", () => {
  it("renders up to previewCount published posts", async () => {
    vi.mocked(blogLib.getAllPosts).mockResolvedValue([
      {
        slug: "post-1",
        title: "First Post",
        date: "2026-12-12",
        summary: "Summary one",
        tags: ["Next.js"],
        published: true,
        readingTime: "2 min read",
      },
      {
        slug: "post-2",
        title: "Second Post",
        date: "2026-12-10",
        summary: "Summary two",
        tags: ["DevOps"],
        published: true,
        readingTime: "3 min read",
      },
    ]);

    const ui = await BlogPreview({
      config: {
        ...portfolioConfig,
        blog: {
          heading: "Writing",
          subheading: "Notes on engineering.",
          previewCount: 1,
        },
      },
    });
    render(ui);

    expect(screen.getByText("First Post")).toBeInTheDocument();
    expect(screen.queryByText("Second Post")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: /First Post/i })).toHaveAttribute(
      "href",
      "/blog/post-1"
    );
  });

  it("renders empty state when no posts exist", async () => {
    vi.mocked(blogLib.getAllPosts).mockResolvedValue([]);

    const ui = await BlogPreview({
      config: {
        ...portfolioConfig,
        blog: {
          heading: "Writing",
          subheading: "Notes on engineering.",
          previewCount: 3,
        },
      },
    });
    render(ui);

    expect(screen.getByText(/No articles published yet/i)).toBeInTheDocument();
  });
});

import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SocialIcon } from "./SocialIcon";

describe("SocialIcon", () => {
  it.each(["github", "linkedin", "email", "website"] as const)(
    "renders an SVG icon for %s",
    (platform) => {
      const { container } = render(<SocialIcon platform={platform} />);
      const svg = container.querySelector("svg");
      expect(svg).toBeInTheDocument();
    }
  );

  it("applies custom className", () => {
    const { container } = render(
      <SocialIcon platform="github" className="h-6 w-6 text-accent" />
    );
    const svg = container.querySelector("svg");
    expect(svg).toHaveClass("h-6", "w-6", "text-accent");
  });
});

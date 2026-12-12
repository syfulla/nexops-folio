import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Footer } from "./Footer";

describe("Footer", () => {
  it("renders author name, footer text, and social links", () => {
    render(
      <Footer
        authorName="Shaik Syfulla"
        footerText="Built with Next.js"
        socials={[
          {
            platform: "github",
            label: "GitHub",
            href: "https://github.com/syfulla",
          },
          {
            platform: "email",
            label: "Email",
            href: "mailto:hello@example.com",
          },
        ]}
      />
    );

    expect(screen.getByText("Shaik Syfulla")).toBeInTheDocument();
    expect(screen.getByText("Built with Next.js")).toBeInTheDocument();

    const githubLink = screen.getByRole("link", { name: "GitHub" });
    expect(githubLink).toHaveAttribute("target", "_blank");
    expect(githubLink).toHaveAttribute("rel", "noopener noreferrer");

    const emailLink = screen.getByRole("link", { name: "Email" });
    expect(emailLink).not.toHaveAttribute("target");
  });
});

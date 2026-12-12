import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { portfolioConfig } from "@/config/portfolio";
import { Contact } from "./Contact";

describe("Contact", () => {
  it("renders email link, location, and social links", () => {
    render(
      <Contact
        config={{
          ...portfolioConfig,
          contact: {
            heading: "Contact",
            subheading: "Reach out anytime.",
            email: "hello@example.com",
            location: "Chennai, India",
            socials: [
              {
                platform: "github",
                label: "GitHub",
                href: "https://github.com/syfulla",
              },
              {
                platform: "linkedin",
                label: "LinkedIn",
                href: "https://www.linkedin.com/in/shaik-syfulla-8430521b8/",
              },
            ],
          },
        }}
      />
    );

    expect(
      screen.getByRole("heading", { name: "Contact" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "hello@example.com" })
    ).toHaveAttribute("href", "mailto:hello@example.com");
    expect(screen.getByText("Chennai, India")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/shaik-syfulla-8430521b8/"
    );
  });
});

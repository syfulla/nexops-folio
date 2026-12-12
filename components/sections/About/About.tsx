import type { PortfolioConfig } from "@/config/types";
import { resolveExperienceValue } from "@/lib/experience";

interface AboutProps {
  config: PortfolioConfig;
}

export function About({ config }: AboutProps) {
  const { about, experience } = config;

  return (
    <section id="about" className="scroll-mt-20 border-t border-border py-14">
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">
        {about.heading}
      </h2>

      <div className="mt-6 grid gap-8 md:grid-cols-3">
        <div className="space-y-4 md:col-span-2">
          {about.paragraphs.map((paragraph, index) => (
            <p key={index} className="text-base leading-7 text-muted">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-3 md:grid-cols-1">
          {about.highlights.map((item) => {
            const displayValue =
              item.label.toLowerCase() === "experience"
                ? resolveExperienceValue(item.value, experience.items)
                : item.value;

            return (
              <div
                key={item.label}
                className="rounded-xl border border-border bg-surface p-4"
              >
                <p className="text-xs font-medium uppercase tracking-wider text-muted">
                  {item.label}
                </p>
                <p className="mt-1 font-mono text-lg font-semibold text-foreground">
                  {displayValue}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

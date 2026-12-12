import { Briefcase, GraduationCap } from "lucide-react";
import type { PortfolioConfig } from "@/config/types";

interface ExperienceProps {
  config: PortfolioConfig;
}

export function Experience({ config }: ExperienceProps) {
  const { experience } = config;

  return (
    <section
      id="experience"
      className="scroll-mt-20 border-t border-border py-14"
    >
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">
        {experience.heading}
      </h2>

      <div className="mt-8 space-y-8">
        {experience.items.map((item, idx) => (
          <div
            key={`${item.organization}-${idx}`}
            className="relative pl-8 before:absolute before:left-[11px] before:top-2 before:bottom-0 before:w-px before:bg-border last:before:hidden"
          >
            <div className="absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-surface text-accent">
              {item.type === "education" ? (
                <GraduationCap className="h-3.5 w-3.5" />
              ) : (
                <Briefcase className="h-3.5 w-3.5" />
              )}
            </div>

            <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
              <div>
                <h3 className="text-base font-semibold text-foreground">
                  {item.role}
                </h3>
                <p className="text-sm font-medium text-accent">
                  {item.organization}
                  {item.location ? ` · ${item.location}` : ""}
                </p>
              </div>
              <span className="font-mono text-xs text-muted">{item.period}</span>
            </div>

            <p className="mt-2 text-sm leading-6 text-muted">{item.summary}</p>

            {item.highlights && item.highlights.length > 0 && (
              <ul className="mt-3 list-disc space-y-1 pl-4 text-sm text-muted">
                {item.highlights.map((highlight, hIdx) => (
                  <li key={hIdx}>{highlight}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

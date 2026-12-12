import type { PortfolioConfig } from "@/config/types";

interface SkillsProps {
  config: PortfolioConfig;
}

export function Skills({ config }: SkillsProps) {
  const { skills } = config;

  return (
    <section id="skills" className="scroll-mt-20 border-t border-border py-14">
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">
        {skills.heading}
      </h2>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {skills.categories.map((category) => (
          <div
            key={category.name}
            className="rounded-xl border border-border bg-surface p-5"
          >
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              {category.name}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {category.items.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md border border-border bg-surface-muted px-2.5 py-1 text-xs font-medium text-foreground"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

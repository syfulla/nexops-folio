import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PortfolioConfig } from "@/config/types";

interface HeroProps {
  config: PortfolioConfig;
}

export function Hero({ config }: HeroProps) {
  const { hero } = config;

  return (
    <section id="hero" className="py-16 sm:py-24">
      {hero.availability && (
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted">
          <span
            className={`h-2 w-2 rounded-full ${
              hero.availability.available ? "bg-accent" : "bg-muted"
            }`}
          />
          <span>{hero.availability.label}</span>
        </div>
      )}

      <p className="font-mono text-sm text-accent">{hero.greeting}</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        {hero.name}
        {hero.preferredName && (
          <span className="ml-3 align-middle font-mono text-sm font-normal text-muted sm:text-base">
            (goes by {hero.preferredName})
          </span>
        )}
      </h1>
      <p className="mt-3 text-xl font-medium text-muted sm:text-2xl">
        {hero.role}
      </p>
      <p className="mt-5 max-w-2xl text-base leading-7 text-muted">
        {hero.tagline}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link
          href={hero.primaryCta.href}
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 dark:text-zinc-950"
        >
          <span>{hero.primaryCta.label}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>

        {hero.secondaryCta && (
          <Link
            href={hero.secondaryCta.href}
            className="inline-flex items-center rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/50"
          >
            {hero.secondaryCta.label}
          </Link>
        )}
      </div>
    </section>
  );
}

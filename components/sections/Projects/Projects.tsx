import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { PortfolioConfig, ProjectItem } from "@/config/types";
import { SocialIcon } from "@/components/SocialIcon";

interface ProjectCardProps {
  project: ProjectItem;
}

interface ProjectsProps {
  config: PortfolioConfig;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent/40">
      <div>
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-semibold text-foreground">
            {project.title}
          </h3>
          <div className="flex items-center gap-2 text-muted">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} source repository`}
                className="transition-colors hover:text-accent"
              >
                <SocialIcon platform="github" className="h-4 w-4" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
                className="transition-colors hover:text-accent"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        <p className="mt-2 text-sm leading-6 text-muted">
          {project.description}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-surface-muted px-2 py-0.5 font-mono text-xs text-muted"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

export function Projects({ config }: ProjectsProps) {
  const { projects } = config;
  const featured = projects.items.filter((p) => p.featured !== false);
  const itemsToShow = featured.length > 0 ? featured : projects.items;

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t border-border py-14"
    >
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            {projects.heading}
          </h2>
          <p className="mt-1 text-sm text-muted">{projects.subheading}</p>
        </div>

        <Link
          href="/projects"
          className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
        >
          <span>All projects</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {itemsToShow.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}

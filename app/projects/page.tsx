import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getPortfolioConfig } from "@/lib/remote-config";
import { ProjectsArchive } from "@/components/ProjectsArchive";

export async function generateMetadata(): Promise<Metadata> {
  const config = await getPortfolioConfig();
  return {
    title: "Projects",
    description: config.projects.subheading,
  };
}

export default async function ProjectsPage() {
  const config = await getPortfolioConfig();

  return (
    <div className="mx-auto max-w-4xl px-6 py-14">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back home</span>
      </Link>

      <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        Projects
      </h1>
      <p className="mt-2 text-base text-muted">{config.projects.subheading}</p>

      <ProjectsArchive items={config.projects.items} />
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import type { ProjectItem } from "@/config/types";
import { ProjectCard } from "@/components/sections/Projects";

interface ProjectsArchiveProps {
  items: ProjectItem[];
}

export function ProjectsArchive({ items }: ProjectsArchiveProps) {
  const [selectedTag, setSelectedTag] = useState<string>("All");

  const tags = useMemo(() => {
    const allTags = new Set<string>();
    for (const item of items) {
      for (const tag of item.tags) {
        allTags.add(tag);
      }
    }
    return ["All", ...Array.from(allTags).sort()];
  }, [items]);

  const filtered = useMemo(() => {
    if (selectedTag === "All") return items;
    return items.filter((item) => item.tags.includes(selectedTag));
  }, [items, selectedTag]);

  return (
    <div>
      <div className="mt-6 flex flex-wrap gap-2">
        {tags.map((tag) => {
          const active = tag === selectedTag;
          return (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(tag)}
              className={`rounded-lg border px-3 py-1 font-mono text-xs transition-colors ${
                active
                  ? "border-accent bg-accent text-white dark:text-zinc-950"
                  : "border-border bg-surface text-muted hover:border-accent/40 hover:text-foreground"
              }`}
            >
              {tag}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {filtered.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </div>
  );
}

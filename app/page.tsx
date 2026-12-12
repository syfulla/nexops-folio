import type { ComponentType } from "react";
import { getPortfolioConfig } from "@/lib/remote-config";
import type { PortfolioConfig, SectionId } from "@/config/types";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { Contact } from "@/components/sections/Contact";

const SECTION_COMPONENTS: Record<
  SectionId,
  ComponentType<{ config: PortfolioConfig }>
> = {
  hero: Hero,
  about: About,
  experience: Experience,
  projects: Projects,
  skills: Skills,
  blog: BlogPreview,
  contact: Contact,
};

export default async function HomePage() {
  const config = await getPortfolioConfig();
  const enabledSections = config.sections.filter((s) => s.enabled);

  return (
    <div className="mx-auto max-w-4xl px-6">
      {enabledSections.map((section) => {
        const Component = SECTION_COMPONENTS[section.id];
        return <Component key={section.id} config={config} />;
      })}
    </div>
  );
}

import { cacheLife, cacheTag } from "next/cache";
import { portfolioConfig as fallbackConfig } from "@/config/portfolio";
import type { PortfolioConfig } from "@/config/types";
import { getContentRepo } from "@/lib/content-repo";

function mergeWithFallback(remote: Partial<PortfolioConfig>): PortfolioConfig {
  return {
    site: { ...fallbackConfig.site, ...remote.site },
    theme: { ...fallbackConfig.theme, ...remote.theme },
    sections: Array.isArray(remote.sections)
      ? remote.sections
      : fallbackConfig.sections,
    nav: Array.isArray(remote.nav) ? remote.nav : fallbackConfig.nav,
    hero: { ...fallbackConfig.hero, ...remote.hero },
    about: { ...fallbackConfig.about, ...remote.about },
    experience: { ...fallbackConfig.experience, ...remote.experience },
    projects: { ...fallbackConfig.projects, ...remote.projects },
    skills: { ...fallbackConfig.skills, ...remote.skills },
    blog: { ...fallbackConfig.blog, ...remote.blog },
    contact: { ...fallbackConfig.contact, ...remote.contact },
  };
}

/**
 * Fetches portfolio configuration from the configured public GitHub repo.
 * Cached via Next.js `use cache` and invalidated by `/api/revalidate`.
 * Falls back to local `config/portfolio.ts` if unconfigured or unreachable.
 */
export async function getPortfolioConfig(): Promise<PortfolioConfig> {
  "use cache";
  cacheTag("portfolio");
  cacheLife("max");

  const repo = getContentRepo();
  if (!repo) {
    return fallbackConfig;
  }

  const url = `https://raw.githubusercontent.com/${repo.owner}/${repo.repo}/${repo.branch}/${repo.configPath}`;

  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) {
      console.warn(
        `[remote-config] Failed to fetch ${url} (${res.status}), using fallback.`
      );
      return fallbackConfig;
    }

    const data = (await res.json()) as Partial<PortfolioConfig>;
    return mergeWithFallback(data);
  } catch (err) {
    console.warn("[remote-config] Error fetching remote config:", err);
    return fallbackConfig;
  }
}

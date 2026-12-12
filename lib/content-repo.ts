export interface ContentRepoInfo {
  owner: string;
  repo: string;
  branch: string;
  configPath: string;
  blogDir: string;
}

/**
 * Parses `CONTENT_REPO` from env (supports `owner/repo`, `owner/repo@branch`,
 * or `https://github.com/owner/repo`). Returns `null` when unset or invalid.
 */
export function getContentRepo(): ContentRepoInfo | null {
  const raw = process.env.CONTENT_REPO?.trim();
  if (!raw) return null;

  const cleaned = raw
    .replace(/^https?:\/\/github\.com\//, "")
    .replace(/\.git$/, "")
    .replace(/^\/+|\/+$/g, "");

  const [repoPart, inlineBranch] = cleaned.split("@");
  const segments = repoPart.split("/").filter(Boolean);
  if (segments.length < 2) return null;

  const [owner, repo] = segments;
  const branch =
    inlineBranch?.trim() ||
    process.env.CONTENT_REPO_BRANCH?.trim() ||
    "main";

  return {
    owner,
    repo,
    branch,
    configPath:
      process.env.CONTENT_CONFIG_PATH?.trim() || "generated/portfolio.json",
    blogDir: process.env.CONTENT_BLOG_DIR?.trim() || "blog",
  };
}

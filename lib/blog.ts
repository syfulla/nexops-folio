import fs from "node:fs/promises";
import path from "node:path";
import { cacheLife, cacheTag } from "next/cache";
import matter from "gray-matter";
import { getContentRepo } from "@/lib/content-repo";

const LOCAL_BLOG_DIR = path.join(process.cwd(), "content", "blog");

export interface BlogPostMeta {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  published: boolean;
  readingTime: string;
}

export interface BlogPost extends BlogPostMeta {
  content: string;
}

interface GitHubContentItem {
  name: string;
  type: string;
  download_url: string | null;
}

function estimateReadingTime(text: string): string {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

function parsePost(slug: string, raw: string): BlogPost {
  const { data, content } = matter(raw);
  return {
    slug,
    title: typeof data.title === "string" ? data.title : slug,
    date: typeof data.date === "string" ? data.date : "2026-01-01",
    summary: typeof data.summary === "string" ? data.summary : "",
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    published: data.published !== false,
    readingTime: estimateReadingTime(content),
    content,
  };
}

function toMeta(post: BlogPost): BlogPostMeta {
  return {
    slug: post.slug,
    title: post.title,
    date: post.date,
    summary: post.summary,
    tags: post.tags,
    published: post.published,
    readingTime: post.readingTime,
  };
}

async function getLocalPosts(): Promise<BlogPostMeta[]> {
  try {
    const entries = await fs.readdir(LOCAL_BLOG_DIR);
    const mdxFiles = entries.filter(
      (file) => file.endsWith(".mdx") || file.endsWith(".md")
    );

    const posts = await Promise.all(
      mdxFiles.map(async (file) => {
        const slug = file.replace(/\.(mdx|md)$/, "");
        const raw = await fs.readFile(path.join(LOCAL_BLOG_DIR, file), "utf8");
        return toMeta(parsePost(slug, raw));
      })
    );

    return posts
      .filter((post) => post.published)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  } catch {
    return [];
  }
}

async function getLocalPostBySlug(slug: string): Promise<BlogPost | null> {
  for (const ext of [".mdx", ".md"]) {
    const filePath = path.join(LOCAL_BLOG_DIR, `${slug}${ext}`);
    try {
      const raw = await fs.readFile(filePath, "utf8");
      const post = parsePost(slug, raw);
      return post.published ? post : null;
    } catch {
      // Try next extension
    }
  }
  return null;
}

export async function getAllPosts(): Promise<BlogPostMeta[]> {
  "use cache";
  cacheTag("blog");
  cacheLife("max");

  const repo = getContentRepo();
  if (!repo) {
    return getLocalPosts();
  }

  const listUrl = `https://api.github.com/repos/${repo.owner}/${repo.repo}/contents/${repo.blogDir}?ref=${repo.branch}`;

  try {
    const res = await fetch(listUrl, {
      cache: "no-store",
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "nexops-folio",
      },
    });

    if (!res.ok) {
      console.warn(
        `[blog] Failed to list remote blog dir (${res.status}), using local fallback.`
      );
      return getLocalPosts();
    }

    const items = (await res.json()) as GitHubContentItem[];
    const mdxItems = items.filter(
      (item) =>
        item.type === "file" &&
        item.download_url &&
        (item.name.endsWith(".mdx") || item.name.endsWith(".md"))
    );

    const posts = await Promise.all(
      mdxItems.map(async (item) => {
        const slug = item.name.replace(/\.(mdx|md)$/, "");
        const fileRes = await fetch(item.download_url!, { cache: "no-store" });
        if (!fileRes.ok) return null;
        const raw = await fileRes.text();
        return toMeta(parsePost(slug, raw));
      })
    );

    return posts
      .filter((post): post is BlogPostMeta => post !== null && post.published)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  } catch (err) {
    console.warn("[blog] Error fetching remote posts, using local fallback:", err);
    return getLocalPosts();
  }
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  "use cache";
  cacheTag("blog");
  cacheLife("max");

  const repo = getContentRepo();
  if (!repo) {
    return getLocalPostBySlug(slug);
  }

  for (const ext of [".mdx", ".md"]) {
    const rawUrl = `https://raw.githubusercontent.com/${repo.owner}/${repo.repo}/${repo.branch}/${repo.blogDir}/${slug}${ext}`;
    try {
      const res = await fetch(rawUrl, { cache: "no-store" });
      if (!res.ok) continue;
      const raw = await res.text();
      const post = parsePost(slug, raw);
      return post.published ? post : null;
    } catch {
      // Try next extension
    }
  }

  return getLocalPostBySlug(slug);
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getPortfolioConfig } from "@/lib/remote-config";
import { getAllPosts } from "@/lib/blog";

export async function generateMetadata(): Promise<Metadata> {
  const config = await getPortfolioConfig();
  return {
    title: "Blog",
    description: config.blog.subheading,
  };
}

export default async function BlogIndexPage() {
  const [config, posts] = await Promise.all([
    getPortfolioConfig(),
    getAllPosts(),
  ]);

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
        {config.blog.heading}
      </h1>
      <p className="mt-2 text-base text-muted">{config.blog.subheading}</p>

      {posts.length === 0 ? (
        <p className="mt-10 text-sm text-muted">
          No articles published yet. Add an{" "}
          <code className="font-mono text-foreground">.mdx</code> file in{" "}
          <code className="font-mono text-foreground">content/blog/</code>.
        </p>
      ) : (
        <div className="mt-10 space-y-4">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent/40"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-semibold text-foreground">
                  {post.title}
                </h2>
                <span className="font-mono text-xs text-muted">
                  {post.date} · {post.readingTime}
                </span>
              </div>
              <p className="mt-2 text-sm leading-6 text-muted">
                {post.summary}
              </p>
              {post.tags.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-surface-muted px-2 py-0.5 font-mono text-xs text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

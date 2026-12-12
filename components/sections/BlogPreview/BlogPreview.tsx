import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PortfolioConfig } from "@/config/types";
import { getAllPosts } from "@/lib/blog";

interface BlogPreviewProps {
  config: PortfolioConfig;
}

export async function BlogPreview({ config }: BlogPreviewProps) {
  const { blog } = config;
  const posts = (await getAllPosts()).slice(0, blog.previewCount);

  return (
    <section id="blog" className="scroll-mt-20 border-t border-border py-14">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            {blog.heading}
          </h2>
          <p className="mt-1 text-sm text-muted">{blog.subheading}</p>
        </div>

        <Link
          href="/blog"
          className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
        >
          <span>All articles</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {posts.length === 0 ? (
        <p className="mt-6 text-sm text-muted">
          No articles published yet. Add an{" "}
          <code className="font-mono text-foreground">.mdx</code> file in{" "}
          <code className="font-mono text-foreground">content/blog/</code>.
        </p>
      ) : (
        <div className="mt-8 space-y-4">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent/40"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-semibold text-foreground">
                  {post.title}
                </h3>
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
    </section>
  );
}

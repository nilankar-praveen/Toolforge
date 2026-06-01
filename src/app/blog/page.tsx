import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { blogPosts } from "@/lib/content";
import { createMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = createMetadata({
  title: "Blog",
  description: "Practical guides for tools, service pages, technical SEO, and dependable web workflows.",
  path: "/blog"
});

export default function BlogPage() {
  const categories = [...new Set(blogPosts.map((post) => post.category))];

  return (
    <div className="container-shell py-12">
      <div className="mx-auto max-w-3xl text-center">
        <Badge>Resources</Badge>
        <h1 className="mt-4 text-5xl font-black">Guides for better web work</h1>
        <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-400">Search-friendly articles managed by the CMS architecture.</p>
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {categories.map((category) => (
          <Link key={category} href={`/blog/category/${category}`} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold dark:border-slate-800 dark:bg-slate-950">
            {category.replaceAll("-", " ")}
          </Link>
        ))}
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {blogPosts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`}>
            <Card className="lift h-full">
              <CardHeader>
                <Badge>{post.category.replaceAll("-", " ")}</Badge>
                <CardTitle>{post.title}</CardTitle>
                <CardDescription>{post.excerpt}</CardDescription>
                <p className="pt-3 text-xs font-semibold text-slate-500">{formatDate(post.publishedAt)} · {post.readingTime}</p>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}

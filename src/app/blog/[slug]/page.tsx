import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { Badge } from "@/components/ui/badge";
import { blogPosts } from "@/lib/content";
import { articleJsonLd, createMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) return {};
  return createMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article"
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();

  return (
    <article className="container-shell max-w-3xl py-12">
      <JsonLd data={articleJsonLd(post)} />
      <Link href="/blog" className="text-sm font-semibold text-indigo-600">Back to blog</Link>
      <Badge className="mt-6">{post.category.replaceAll("-", " ")}</Badge>
      <h1 className="mt-4 text-5xl font-black tracking-tight">{post.title}</h1>
      <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-400">{post.excerpt}</p>
      <p className="mt-5 text-sm font-semibold text-slate-500">{formatDate(post.publishedAt)} · {post.readingTime} · {post.author}</p>
      <div className="prose prose-slate mt-10 max-w-none dark:prose-invert">
        {post.body.map((paragraph) => (
          <p key={paragraph} className="text-lg leading-8 text-slate-700 dark:text-slate-300">{paragraph}</p>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <Link key={tag} href={`/blog/tag/${tag}`} className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold dark:bg-slate-900">#{tag}</Link>
        ))}
      </div>
    </article>
  );
}

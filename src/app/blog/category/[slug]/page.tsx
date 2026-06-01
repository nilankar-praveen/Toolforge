import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { blogPosts } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return createMetadata({
    title: `${slug.replaceAll("-", " ")} articles`,
    description: "Browse ToolForge articles by category.",
    path: `/blog/category/${slug}`
  });
}

export default async function BlogCategoryPage({ params }: Props) {
  const { slug } = await params;
  const posts = blogPosts.filter((post) => post.category === slug);
  if (!posts.length) notFound();

  return (
    <div className="container-shell py-12">
      <Badge>Category</Badge>
      <h1 className="mt-4 text-4xl font-black capitalize">{slug.replaceAll("-", " ")}</h1>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {posts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`}>
            <Card className="lift h-full">
              <CardHeader>
                <CardTitle>{post.title}</CardTitle>
                <CardDescription>{post.excerpt}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}

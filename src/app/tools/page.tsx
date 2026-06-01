import type { Metadata } from "next";
import Link from "next/link";
import { Search } from "lucide-react";
import { ToolCard } from "@/components/tool-card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { toolCategories, tools } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "All Tools",
  description: "Browse ToolForge utilities by category, popularity, and practical use case.",
  path: "/tools"
});

export default async function ToolsPage({ searchParams }: { searchParams: Promise<{ category?: string; q?: string; sort?: string }> }) {
  const resolvedSearchParams = await searchParams;
  const selectedCategory = resolvedSearchParams.category;
  const query = resolvedSearchParams.q?.toLowerCase() ?? "";
  const filtered = tools
    .filter((tool) => (selectedCategory ? tool.category === selectedCategory : true))
    .filter((tool) => (query ? `${tool.title} ${tool.description} ${tool.keywords.join(" ")}`.toLowerCase().includes(query) : true))
    .sort((a, b) => (resolvedSearchParams.sort === "newest" ? Date.parse(b.updatedAt) - Date.parse(a.updatedAt) : b.popularity - a.popularity));

  return (
    <div className="container-shell py-12">
      <div className="mx-auto max-w-3xl text-center">
        <Badge>Tool directory</Badge>
        <h1 className="mt-4 text-5xl font-black tracking-tight">Explore reliable online tools</h1>
        <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-400">Search and filter practical utilities built for fast output, clear examples, and trustworthy results.</p>
      </div>
      <form className="mx-auto mt-8 flex max-w-2xl items-center gap-3 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm dark:border-slate-800 dark:bg-slate-950">
        <Search className="ml-3 h-5 w-5 text-slate-400" />
        <Input name="q" defaultValue={resolvedSearchParams.q} placeholder="Search JSON, QR, invoice..." className="border-0 shadow-none" />
        {selectedCategory ? <input type="hidden" name="category" value={selectedCategory} /> : null}
      </form>
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        <Link href="/tools" className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold dark:border-slate-800 dark:bg-slate-950">All tools</Link>
        {toolCategories.map((category) => (
          <Link key={category.slug} href={`/tools?category=${category.slug}`} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold dark:border-slate-800 dark:bg-slate-950">
            {category.name}
          </Link>
        ))}
      </div>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((tool) => <ToolCard key={tool.slug} tool={tool} />)}
      </div>
      {!filtered.length ? (
        <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-950">
          <h2 className="text-xl font-bold">No tools found</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400">Try a different keyword or category.</p>
        </div>
      ) : null}
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Lock, ShieldCheck } from "lucide-react";
import { AdSlot } from "@/components/ad-slot";
import { JsonLd } from "@/components/json-ld";
import { SectionHeading } from "@/components/section-heading";
import { ToolCard } from "@/components/tool-card";
import { ToolRunner } from "@/components/tool-runner";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toolCategories, tools } from "@/lib/content";
import { createMetadata, faqJsonLd, toolJsonLd } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tool = tools.find((item) => item.slug === slug);
  if (!tool) return {};
  return createMetadata({
    title: tool.title,
    description: tool.description,
    path: `/tools/${tool.slug}`
  });
}

export default async function ToolPage({ params }: Props) {
  const { slug } = await params;
  const tool = tools.find((item) => item.slug === slug);
  if (!tool) notFound();
  const category = toolCategories.find((item) => item.slug === tool.category);
  const related = tool.related.map((slug) => tools.find((item) => item.slug === slug)).filter(Boolean).slice(0, 3);

  return (
    <div className="container-shell py-10">
      <JsonLd data={toolJsonLd(tool.title, tool.description, `/tools/${tool.slug}`)} />
      <JsonLd data={faqJsonLd(tool.faqs)} />
      <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-500">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/tools">Tools</Link>
        <span>/</span>
        <span className="text-slate-800 dark:text-slate-200">{tool.title}</span>
      </div>
      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div>
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-950">
            <Badge>{category?.name ?? "Tool"}</Badge>
            <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">{tool.title}</h1>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-400">{tool.description}</p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-900"><ShieldCheck className="h-4 w-4 text-emerald-500" /> {tool.trustNote}</span>
              <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-900"><CalendarDays className="h-4 w-4" /> Updated {formatDate(tool.updatedAt)}</span>
            </div>
          </div>

          <div className="mt-8">
            <ToolRunner tool={tool} />
          </div>

          <AdSlot placement="in-content" className="mt-8" />

          <section className="mt-12 grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Usage example</CardTitle>
                <CardDescription>Start with this sample, then replace it with your own content.</CardDescription>
              </CardHeader>
              <CardContent>
                <pre className="overflow-auto rounded-2xl bg-slate-100 p-4 text-sm dark:bg-slate-900">{tool.exampleInput}</pre>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Trust and accuracy note</CardTitle>
                <CardDescription>{tool.trustNote}</CardDescription>
              </CardHeader>
              <CardContent className="text-sm leading-6 text-slate-600 dark:text-slate-400">
                Validate important business, legal, financial, or production output before publishing. ToolForge focuses on clear labels, useful examples, and safe error handling.
              </CardContent>
            </Card>
          </section>

          <section className="mt-12">
            <SectionHeading className="mx-0 text-left" eyebrow="FAQ" title={`Questions about ${tool.title}`} />
            <div className="mt-6 grid gap-4">
              {tool.faqs.map((faq) => (
                <Card key={faq.question}>
                  <CardHeader>
                    <CardTitle>{faq.question}</CardTitle>
                    <CardDescription>{faq.answer}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </section>
        </div>
        <aside className="space-y-5">
          <AdSlot placement="sidebar" />
          <Card>
            <CardHeader>
              <CardTitle>Related tools</CardTitle>
              <CardDescription>Continue with similar utilities.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {related.map((item) => (item ? <ToolCard key={item.slug} tool={item} /> : null))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Premium-ready</CardTitle>
              <CardDescription>Usage limits, subscriptions, and locked advanced tools are prepared in the data model.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-400"><Lock className="h-4 w-4" /> Future plans can be enabled without redesigning tool pages.</div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}

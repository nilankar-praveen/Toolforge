import Link from "next/link";
import { ArrowRight, CheckCircle2, Search, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { AdSlot } from "@/components/ad-slot";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { ToolCard } from "@/components/tool-card";
import { blogPosts, categoryIcons, services, toolCategories, tools, trustBadges } from "@/lib/content";

export default function HomePage() {
  const popularTools = [...tools].sort((a, b) => b.popularity - a.popularity).slice(0, 6);
  const recentPosts = blogPosts.slice(0, 3);

  return (
    <div>
      <section className="container-shell grid gap-8 py-10 lg:grid-cols-[1fr_320px]">
        <div className="premium-gradient noise overflow-hidden rounded-[2rem] border border-slate-200 p-8 shadow-2xl shadow-indigo-500/10 dark:border-slate-800 sm:p-12">
          <Badge>Fast, reliable online tools</Badge>
          <h1 className="text-balance mt-6 max-w-3xl text-5xl font-black tracking-tight text-slate-950 dark:text-white sm:text-6xl">
            Smart tools for smarter work
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            Developer, text, image, marketing, and business utilities in one polished platform. Generate dependable output, discover helpful services, and keep content editable from the backend.
          </p>
          <div className="mt-8 flex max-w-2xl items-center gap-3 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-800 dark:bg-slate-950">
            <Search className="ml-3 h-5 w-5 text-slate-400" />
            <span className="flex-1 text-sm text-slate-500">Search tools... e.g. JSON Formatter, QR Code Generator</span>
            <Button asChild>
              <Link href="/tools">Search</Link>
            </Button>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-4">
            {[
              ["Fast & reliable", "Instant results"],
              ["Privacy first", "Clear data notes"],
              ["No installation", "Runs online"],
              ["Mobile friendly", "Works everywhere"]
            ].map(([title, description]) => (
              <div key={title} className="rounded-2xl border border-white/70 bg-white/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
                <CheckCircle2 className="h-5 w-5 text-indigo-600" />
                <p className="mt-2 text-sm font-bold">{title}</p>
                <p className="text-xs text-slate-500">{description}</p>
              </div>
            ))}
          </div>
        </div>
        <aside className="space-y-5">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Popular tools</CardTitle>
                <Link href="/tools" className="text-xs font-bold text-indigo-600">View all</Link>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {popularTools.slice(0, 5).map((tool) => (
                <Link key={tool.slug} href={`/tools/${tool.slug}`} className="flex items-start gap-3 rounded-2xl p-2 hover:bg-slate-100 dark:hover:bg-slate-900">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-400/10">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-slate-950 dark:text-white">{tool.title}</span>
                    <span className="text-xs text-slate-500">{tool.shortDescription}</span>
                  </span>
                </Link>
              ))}
            </CardContent>
          </Card>
          <div className="rounded-3xl bg-slate-950 p-6 text-white shadow-2xl">
            <p className="text-sm font-semibold text-indigo-200">Build a website</p>
            <h2 className="mt-2 text-2xl font-black">Launch a fast, modern service website</h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">Turn service demand into qualified leads with clear pages and contact flows.</p>
            <Button asChild className="mt-5 bg-white text-slate-950 hover:bg-slate-100">
              <Link href="/services/website-development">Get a free quote <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </div>
        </aside>
      </section>

      <section className="container-shell py-8">
        <AdSlot placement="header" />
      </section>

      <section className="container-shell py-12">
        <div className="flex items-end justify-between gap-4">
          <SectionHeading className="mx-0 text-left" eyebrow="Browse by category" title="Find the right tool fast" description="ToolForge is organized around practical jobs people search for every day." />
          <Link href="/tools" className="hidden text-sm font-bold text-indigo-600 sm:block">View all categories</Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {toolCategories.map((category) => {
            const Icon = categoryIcons[category.slug as keyof typeof categoryIcons];
            return (
              <Link key={category.slug} href={`/tools?category=${category.slug}`} className="lift rounded-3xl border border-slate-200 bg-white p-5 text-center shadow-sm dark:border-slate-800 dark:bg-slate-950">
                <span className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${category.color} text-white shadow-lg`}>
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-bold">{category.name}</h3>
                <p className="mt-1 text-xs text-slate-500">{tools.filter((tool) => tool.category === category.slug).length}+ tools</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="container-shell py-12">
        <SectionHeading eyebrow="Trending tools" title="High-demand utilities, ready now" description="Core tools launch with examples, validation, result actions, and trust notes." />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {popularTools.map((tool) => <ToolCard key={tool.slug} tool={tool} />)}
        </div>
      </section>

      <section className="container-shell py-12">
        <SectionHeading eyebrow="Services" title="Turn visitor demand into qualified leads" description="Service pages are structured for search, trust, pricing clarity, and contact conversion." />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {services.slice(0, 3).map((service) => <ServiceCard key={service.slug} service={service} />)}
        </div>
      </section>

      <section className="container-shell py-12">
        <div className="grid gap-5 rounded-3xl bg-slate-950 p-6 text-white shadow-2xl lg:grid-cols-4">
          {trustBadges.map((badge) => (
            <div key={badge.title} className="flex gap-3">
              <badge.icon className="h-6 w-6 text-indigo-300" />
              <div>
                <p className="font-bold">{badge.title}</p>
                <p className="mt-1 text-sm text-slate-300">{badge.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-shell grid gap-8 py-12 lg:grid-cols-[1fr_320px]">
        <div>
          <SectionHeading className="mx-0 text-left" eyebrow="Latest from the blog" title="Guides for useful, reliable web work" />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {recentPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="lift rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-600">{post.category.replaceAll("-", " ")}</p>
                <h3 className="mt-3 text-lg font-black">{post.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">{post.excerpt}</p>
                <p className="mt-4 text-xs font-semibold text-slate-500">{post.readingTime}</p>
              </Link>
            ))}
          </div>
        </div>
        <AdSlot placement="sidebar" />
      </section>

      <section className="container-shell py-12">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-950">
          <Zap className="mx-auto h-10 w-10 text-indigo-600" />
          <h2 className="mt-4 text-3xl font-black">Ready to forge better workflows?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-400">Use the free tools, request a service quote, or manage content from the secure backend.</p>
          <div className="mt-6 flex justify-center gap-3">
            <Button asChild><Link href="/tools">Explore tools</Link></Button>
            <Button asChild variant="secondary"><Link href="/services">View services</Link></Button>
          </div>
        </div>
      </section>
    </div>
  );
}

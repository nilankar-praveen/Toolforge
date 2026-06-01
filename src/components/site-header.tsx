"use client";

import Link from "next/link";
import { Menu, Moon, Search, ShieldCheck, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { publicNav } from "@/lib/constants";
import { siteConfig, tools } from "@/lib/content";
import { useSearchStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { query, setQuery } = useSearchStore();
  const matches = query.trim()
    ? tools.filter((tool) => `${tool.title} ${tool.description}`.toLowerCase().includes(query.toLowerCase())).slice(0, 6)
    : [];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/78 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/75">
      <div className="container-shell flex h-16 items-center gap-4">
        <Link href="/" className="flex items-center gap-2 font-extrabold tracking-tight text-slate-950 dark:text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/20">
            <ShieldCheck className="h-5 w-5" />
          </span>
          {siteConfig.name}
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {publicNav.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-xl px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="relative ml-auto hidden w-full max-w-sm lg:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search tools..." className="h-10 pl-10" />
          {matches.length > 0 && (
            <div className="absolute left-0 right-0 top-12 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl dark:border-slate-800 dark:bg-slate-950">
              {matches.map((tool) => (
                <Link key={tool.slug} href={`/tools/${tool.slug}`} onClick={() => setQuery("")} className="block rounded-xl px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-900">
                  <span className="font-semibold">{tool.title}</span>
                  <span className="block text-xs text-slate-500">{tool.shortDescription}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
        <Button variant="ghost" size="sm" aria-label="Toggle dark mode" onClick={() => document.documentElement.classList.toggle("dark")}>
          <Moon className="h-4 w-4" />
        </Button>
        <Button asChild variant="secondary" size="sm" className="hidden sm:inline-flex">
          <Link href="/admin/login">Login</Link>
        </Button>
        <Button asChild size="sm" className="hidden sm:inline-flex">
          <Link href="/contact">Get started</Link>
        </Button>
        <button className="rounded-xl p-2 md:hidden" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle menu">
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      <div className={cn("container-shell grid gap-2 pb-4 md:hidden", menuOpen ? "block" : "hidden")}>
        {publicNav.map((item) => (
          <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="rounded-xl px-3 py-2 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-900">
            {item.label}
          </Link>
        ))}
      </div>
    </header>
  );
}

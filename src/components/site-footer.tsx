import Link from "next/link";
import { BookOpen, Globe2, Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { footerColumns, siteConfig } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-white/70 py-12 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="container-shell grid gap-10 lg:grid-cols-[1.5fr_repeat(3,1fr)_1.4fr]">
        <div>
          <Link href="/" className="text-xl font-extrabold text-slate-950 dark:text-white">
            {siteConfig.name}
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-6 text-slate-600 dark:text-slate-400">
            Fast online tools and professional services for teams that value dependable output.
          </p>
          <div className="mt-5 flex gap-2">
            {[MessageCircle, Globe2, BookOpen].map((Icon, index) => (
              <span key={index} className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 dark:border-slate-800">
                <Icon className="h-4 w-4" />
              </span>
            ))}
          </div>
        </div>
        {footerColumns.map((column) => (
          <div key={column.title}>
            <h3 className="font-bold text-slate-950 dark:text-white">{column.title}</h3>
            <ul className="mt-4 space-y-3">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-slate-600 hover:text-indigo-600 dark:text-slate-400">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h3 className="font-bold text-slate-950 dark:text-white">Stay updated</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">Get product updates and practical guides in your inbox.</p>
          <form className="mt-4 flex gap-2">
            <Input type="email" placeholder="Enter your email" aria-label="Email address" />
            <Button type="submit" aria-label="Subscribe">
              <Mail className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
      <div className="container-shell mt-10 flex flex-col gap-3 border-t border-slate-200 pt-6 text-sm text-slate-500 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        <p>Built for speed, privacy, and reliable everyday work.</p>
      </div>
    </footer>
  );
}

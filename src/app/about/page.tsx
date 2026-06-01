import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trustBadges } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "About ToolForge",
  description: "Learn how ToolForge builds reliable online tools, service pages, and backend-managed content.",
  path: "/about"
});

export default function AboutPage() {
  return (
    <div className="container-shell py-12">
      <SectionHeading
        eyebrow="About ToolForge"
        title="A dependable platform for everyday web work"
        description="ToolForge combines fast utilities, service lead pages, and editable content infrastructure so the product can grow without code changes for routine updates."
      />
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {trustBadges.map((badge) => (
          <Card key={badge.title}>
            <CardHeader>
              <badge.icon className="h-8 w-8 text-indigo-600" />
              <CardTitle>{badge.title}</CardTitle>
              <CardDescription>{badge.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
      <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-8 leading-8 text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
        <p>
          The platform is designed around trust: clear tool descriptions, helpful examples, visible update dates, and focused validation. Content editors can manage pages, sections, menus, ads, affiliate blocks, FAQs, and SEO fields from the backend architecture.
        </p>
      </div>
    </div>
  );
}

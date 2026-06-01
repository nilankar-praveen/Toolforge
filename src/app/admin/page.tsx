import type { Metadata } from "next";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin-shell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { authOptions, canAccessAdmin } from "@/lib/auth";
import { blogPosts, services, tools } from "@/lib/content";

export const metadata: Metadata = {
  title: "Admin Dashboard | ToolForge",
  robots: { index: false, follow: false }
};

export default async function AdminDashboardPage() {
  const session = await getServerSession(authOptions);
  if (!canAccessAdmin(session?.user?.role)) redirect("/admin/login");

  const stats = [
    { label: "Published tools", value: tools.length, note: "Core MVP utilities" },
    { label: "Service pages", value: services.length, note: "Lead-ready offers" },
    { label: "Blog posts", value: blogPosts.length, note: "SEO content entries" },
    { label: "CMS modules", value: 12, note: "Reusable blocks prepared" }
  ];

  const modules = [
    "Page management with drafts, publish state, sections, FAQs, and SEO fields",
    "Tool and category management with examples, FAQs, usage logs, and premium flags",
    "Service page manager with pricing, process steps, lead forms, and related services",
    "Blog manager with categories, tags, comments, featured posts, and article schema",
    "Ad placements, affiliate links, redirect rules, announcements, audit logs, and settings"
  ];

  return (
    <AdminShell role={session?.user?.role}>
      <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-950">
        <Badge>Secure dashboard</Badge>
        <h1 className="mt-4 text-4xl font-black">Manage ToolForge</h1>
        <p className="mt-3 max-w-3xl text-slate-600 dark:text-slate-400">The backend is structured so the site name, homepage sections, pages, tools, services, navigation, footer, ads, affiliate blocks, SEO metadata, and requests can be updated without code changes.</p>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader>
              <CardDescription>{stat.label}</CardDescription>
              <CardTitle className="text-3xl">{stat.value}</CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Management modules</CardTitle>
          <CardDescription>Production CMS architecture included in Prisma and admin navigation.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3">
          {modules.map((module) => (
            <div key={module} className="rounded-2xl bg-slate-50 p-4 text-sm font-medium text-slate-700 dark:bg-slate-900 dark:text-slate-300">{module}</div>
          ))}
        </CardContent>
      </Card>
    </AdminShell>
  );
}

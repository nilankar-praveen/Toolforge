import type { Metadata } from "next";
import { getServerSession } from "next-auth";
import { notFound, redirect } from "next/navigation";
import { AdminShell } from "@/components/admin-shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { authOptions, canAccessAdmin } from "@/lib/auth";

const modules: Record<string, { title: string; description: string; features: string[] }> = {
  tools: {
    title: "Tool management",
    description: "Manage tool definitions, categories, examples, FAQs, SEO metadata, premium flags, and usage logs.",
    features: ["Create and edit tools", "Set category and popularity", "Manage examples and FAQs", "Review usage logs", "Configure premium readiness"]
  },
  services: {
    title: "Service management",
    description: "Manage service pages, pricing guidance, process steps, FAQs, related services, and lead routing.",
    features: ["Edit service pages", "Set starting prices", "Review lead forms", "Configure related services", "Track request status"]
  },
  marketing: {
    title: "Marketing and monetization",
    description: "Manage ad placements, affiliate links, disclosure blocks, redirects, announcements, and SEO settings.",
    features: ["Header, sidebar, content, and footer ads", "Affiliate link tracking", "Disclosure blocks", "Redirect manager", "Announcement banners"]
  },
  users: {
    title: "User management",
    description: "Manage super admins, admins, editors, and support users with role-based access.",
    features: ["Invite users", "Assign roles", "Deactivate accounts", "Review audit logs", "Protect admin routes"]
  },
  analytics: {
    title: "Analytics",
    description: "Review page views, tool usage, affiliate clicks, service leads, and conversion events.",
    features: ["Tool usage events", "Lead conversion tracking", "Affiliate performance", "Ad placement stats", "Dashboard summaries"]
  },
  settings: {
    title: "Site settings",
    description: "Manage brand name, contact details, global SEO defaults, menus, footer links, and Cloudinary settings.",
    features: ["Configurable site name", "Navigation menus", "Footer links", "SEO defaults", "Media settings"]
  }
};

type Props = { params: Promise<{ module: string }> };

export const metadata: Metadata = {
  title: "Admin Module | ToolForge",
  robots: { index: false, follow: false }
};

export default async function AdminModulePage({ params }: Props) {
  const { module: moduleKey } = await params;
  const session = await getServerSession(authOptions);
  if (!canAccessAdmin(session?.user?.role)) redirect("/admin/login");
  const adminModule = modules[moduleKey];
  if (!adminModule) notFound();

  return (
    <AdminShell role={session?.user?.role}>
      <Card>
        <CardHeader>
          <CardTitle>{adminModule.title}</CardTitle>
          <CardDescription>{adminModule.description}</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2">
          {adminModule.features.map((feature) => (
            <div key={feature} className="rounded-2xl bg-slate-50 p-4 text-sm font-semibold dark:bg-slate-900">{feature}</div>
          ))}
        </CardContent>
      </Card>
    </AdminShell>
  );
}

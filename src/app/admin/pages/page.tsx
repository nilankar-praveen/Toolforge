import type { Metadata } from "next";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { AdminPageForm } from "@/components/admin-page-form";
import { AdminShell } from "@/components/admin-shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { authOptions, canAccessAdmin } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Page Manager | ToolForge",
  robots: { index: false, follow: false }
};

export default async function AdminPagesPage() {
  const session = await getServerSession(authOptions);
  if (!canAccessAdmin(session?.user?.role)) redirect("/admin/login");

  const blockTypes = ["Hero", "Feature grid", "CTA", "FAQ", "Testimonial", "Stats", "Banner", "Rich text", "Image", "Tool showcase", "Pricing", "Comparison", "Contact form", "Affiliate", "Service showcase"];

  return (
    <AdminShell role={session?.user?.role}>
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <Card>
          <CardHeader>
            <CardTitle>Page manager</CardTitle>
            <CardDescription>Create pages, save drafts, publish, unpublish, preview, and manage SEO metadata.</CardDescription>
          </CardHeader>
          <CardContent>
            <AdminPageForm />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Reusable CMS blocks</CardTitle>
            <CardDescription>Editors can assemble pages from structured blocks and reorder sections.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {blockTypes.map((type) => <span key={type} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold dark:bg-slate-900">{type}</span>)}
          </CardContent>
        </Card>
      </div>
    </AdminShell>
  );
}

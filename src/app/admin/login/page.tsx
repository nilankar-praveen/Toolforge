import type { Metadata } from "next";
import { AdminLoginForm } from "@/components/admin-login-form";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Admin Login | ToolForge",
  robots: { index: false, follow: false }
};

export default function AdminLoginPage() {
  return (
    <div className="container-shell flex min-h-[70vh] items-center justify-center py-12">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>ToolForge admin</CardTitle>
          <CardDescription>Sign in to manage pages, tools, services, ads, SEO, and requests.</CardDescription>
        </CardHeader>
        <div className="px-6 pb-6">
          <AdminLoginForm />
        </div>
      </Card>
    </div>
  );
}

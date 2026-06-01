import Link from "next/link";
import { BarChart3, FileText, LayoutDashboard, Megaphone, MousePointerClick, Settings, ShieldCheck, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const adminNav = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Pages", href: "/admin/pages", icon: FileText },
  { label: "Tools", href: "/admin/tools", icon: ShieldCheck },
  { label: "Services", href: "/admin/services", icon: MousePointerClick },
  { label: "Marketing", href: "/admin/marketing", icon: Megaphone },
  { label: "Users", href: "/admin/users", icon: Users },
  { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
  { label: "Settings", href: "/admin/settings", icon: Settings }
];

export function AdminShell({ children, role }: { children: React.ReactNode; role?: string }) {
  return (
    <div className="container-shell grid gap-6 py-8 lg:grid-cols-[260px_1fr]">
      <aside className="h-fit rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-950">
        <div className="mb-4 flex items-center justify-between px-2">
          <p className="font-black">Admin</p>
          <Badge>{role ?? "Editor"}</Badge>
        </div>
        <nav className="space-y-1">
          {adminNav.map((item) => (
            <Link key={item.href} href={item.href} className="flex items-center gap-3 rounded-2xl px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900">
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <section>{children}</section>
    </div>
  );
}

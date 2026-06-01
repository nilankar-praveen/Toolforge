export const DEFAULT_SITE_NAME = "ToolForge";

export const ADMIN_ROLES = ["SUPER_ADMIN", "ADMIN", "EDITOR", "SUPPORT"] as const;

export const toolCategoryOrder = [
  "developer-tools",
  "text-tools",
  "image-tools",
  "marketing-tools",
  "business-tools"
] as const;

export const publicNav = [
  { label: "Home", href: "/" },
  { label: "Tools", href: "/tools" },
  { label: "Services", href: "/services" },
  { label: "Templates", href: "/blog/category/templates" },
  { label: "Blog", href: "/blog" },
  { label: "Pricing", href: "/pricing" },
  { label: "About Us", href: "/about" }
];

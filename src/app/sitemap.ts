import type { MetadataRoute } from "next";
import { blogPosts, services, tools } from "@/lib/content";
import { absoluteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/tools", "/services", "/about", "/contact", "/blog", "/pricing", "/privacy-policy", "/terms-of-service", "/disclaimer", "/cookie-policy"];
  return [
    ...staticRoutes.map((route) => ({ url: absoluteUrl(route || "/"), lastModified: new Date(), changeFrequency: "weekly" as const, priority: route === "" ? 1 : 0.7 })),
    ...tools.map((tool) => ({ url: absoluteUrl(`/tools/${tool.slug}`), lastModified: new Date(tool.updatedAt), changeFrequency: "monthly" as const, priority: 0.85 })),
    ...services.map((service) => ({ url: absoluteUrl(`/services/${service.slug}`), lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...blogPosts.map((post) => ({ url: absoluteUrl(`/blog/${post.slug}`), lastModified: new Date(post.publishedAt), changeFrequency: "monthly" as const, priority: 0.65 }))
  ];
}

import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { legalPages } from "@/lib/legal";
import { createMetadata } from "@/lib/seo";

const page = legalPages["cookie-policy"];

export const metadata: Metadata = createMetadata({ title: page.title, description: page.description, path: "/cookie-policy" });

export default function CookiePolicyPage() {
  return <LegalPage {...page} />;
}

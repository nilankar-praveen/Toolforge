import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { legalPages } from "@/lib/legal";
import { createMetadata } from "@/lib/seo";

const page = legalPages["terms-of-service"];

export const metadata: Metadata = createMetadata({ title: page.title, description: page.description, path: "/terms-of-service" });

export default function TermsPage() {
  return <LegalPage {...page} />;
}

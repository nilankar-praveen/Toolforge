import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { legalPages } from "@/lib/legal";
import { createMetadata } from "@/lib/seo";

const page = legalPages["privacy-policy"];

export const metadata: Metadata = createMetadata({ title: page.title, description: page.description, path: "/privacy-policy" });

export default function PrivacyPolicyPage() {
  return <LegalPage {...page} />;
}

import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { legalPages } from "@/lib/legal";
import { createMetadata } from "@/lib/seo";

const page = legalPages.disclaimer;

export const metadata: Metadata = createMetadata({ title: page.title, description: page.description, path: "/disclaimer" });

export default function DisclaimerPage() {
  return <LegalPage {...page} />;
}

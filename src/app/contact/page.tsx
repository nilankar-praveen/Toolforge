import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Contact",
  description: "Contact ToolForge for support, service inquiries, and business questions.",
  path: "/contact"
});

export default function ContactPage() {
  return (
    <div className="container-shell grid gap-8 py-12 lg:grid-cols-[1fr_420px]">
      <div>
        <SectionHeading className="mx-0 text-left" eyebrow="Contact" title="Tell us what you need" description="Use the form for support, partnership, service, or content questions. Spam protection and rate limiting are built in." />
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Business email</CardTitle>
              <CardDescription>{siteConfig.email}</CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Support</CardTitle>
              <CardDescription>Include the tool URL, input type, and expected result for faster help.</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Send a message</CardTitle>
          <CardDescription>We will route your request to the right queue.</CardDescription>
        </CardHeader>
        <div className="px-6 pb-6">
          <ContactForm />
        </div>
      </Card>
    </div>
  );
}

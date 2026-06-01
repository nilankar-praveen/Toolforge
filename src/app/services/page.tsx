import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { services } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Services",
  description: "Conversion-focused website, landing page, email, logo, sticker, and photo restoration services.",
  path: "/services"
});

export default function ServicesPage() {
  return (
    <div className="container-shell py-12">
      <SectionHeading
        eyebrow="Professional services"
        title="Practical services for launches, content, and creative work"
        description="Each service page is built for search demand, transparent expectations, and qualified lead capture."
      />
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => <ServiceCard key={service.slug} service={service} />)}
      </div>
    </div>
  );
}

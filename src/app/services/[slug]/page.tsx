import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { AdSlot } from "@/components/ad-slot";
import { JsonLd } from "@/components/json-ld";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { ServiceLeadForm } from "@/components/service-lead-form";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { services } from "@/lib/content";
import { createMetadata, faqJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return {};
  return createMetadata({
    title: service.title,
    description: service.description,
    path: `/services/${service.slug}`
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  const related = services.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <div className="container-shell py-10">
      <JsonLd data={faqJsonLd(service.faqs)} />
      <div className="mb-6 flex gap-2 text-sm text-slate-500">
        <Link href="/">Home</Link><span>/</span><Link href="/services">Services</Link><span>/</span><span>{service.title}</span>
      </div>
      <section className="grid gap-8 lg:grid-cols-[1fr_420px]">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-950">
          <Badge>{service.eyebrow}</Badge>
          <h1 className="mt-4 text-5xl font-black tracking-tight">{service.title}</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-400">{service.description}</p>
          <p className="mt-6 text-2xl font-black text-indigo-600">{service.startingPrice}</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {service.benefits.map((benefit) => (
              <div key={benefit} className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 dark:bg-slate-900">
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                <span className="text-sm font-semibold">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Request a quote</CardTitle>
            <CardDescription>Share your goals and we will reply with next steps.</CardDescription>
          </CardHeader>
          <div className="px-6 pb-6">
            <ServiceLeadForm serviceSlug={service.slug} />
          </div>
        </Card>
      </section>

      <AdSlot placement="in-content" className="mt-8" />

      <section className="mt-12">
        <SectionHeading eyebrow="Process" title="Clear steps from brief to delivery" />
        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {service.process.map((step, index) => (
            <Card key={step}>
              <CardHeader>
                <Badge>Step {index + 1}</Badge>
                <CardTitle>{step}</CardTitle>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-12 grid gap-8 lg:grid-cols-2">
        <div>
          <SectionHeading className="mx-0 text-left" eyebrow="FAQ" title="Service questions" />
          <div className="mt-6 space-y-4">
            {service.faqs.map((faq) => (
              <Card key={faq.question}>
                <CardHeader>
                  <CardTitle>{faq.question}</CardTitle>
                  <CardDescription>{faq.answer}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
        <div>
          <SectionHeading className="mx-0 text-left" eyebrow="Related services" title="More ways to get help" />
          <div className="mt-6 grid gap-4">
            {related.map((item) => <ServiceCard key={item.slug} service={item} />)}
          </div>
        </div>
      </section>
    </div>
  );
}

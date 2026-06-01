import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Pricing",
  description: "ToolForge is free for core tools and prepared for future premium plans.",
  path: "/pricing"
});

export default function PricingPage() {
  return (
    <div className="container-shell py-12">
      <SectionHeading eyebrow="Pricing" title="Core tools are free. Premium plans are prepared." description="The subscription architecture is included so usage limits, advanced tools, and team features can be enabled later." />
      <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-2">
        {[
          { name: "Free", price: "$0", features: ["Core tools", "Examples and FAQs", "Copy and download actions", "Public service pages"] },
          { name: "Future Pro", price: "Coming later", features: ["Higher usage limits", "Saved history", "Favorite tools", "Advanced exports"] }
        ].map((plan) => (
          <Card key={plan.name}>
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <p className="text-3xl font-black text-indigo-600">{plan.price}</p>
            </CardHeader>
            <CardContent className="space-y-3">
              {plan.features.map((feature) => (
                <p key={feature} className="flex items-center gap-2 text-sm"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> {feature}</p>
              ))}
              <Button className="mt-4 w-full">Get started</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

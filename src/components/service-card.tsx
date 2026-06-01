import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { ServiceDefinition } from "@/lib/content";

export function ServiceCard({ service }: { service: ServiceDefinition }) {
  return (
    <Card className="lift h-full">
      <CardHeader>
        <p className="text-sm font-semibold text-indigo-600">{service.eyebrow}</p>
        <CardTitle>{service.title}</CardTitle>
        <CardDescription>{service.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <p className="text-sm font-bold text-slate-950 dark:text-white">{service.startingPrice}</p>
        <Button asChild variant="secondary">
          <Link href={`/services/${service.slug}`}>
            View service <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}

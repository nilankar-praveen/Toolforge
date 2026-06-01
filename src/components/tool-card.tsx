import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toolCategories, type ToolDefinition } from "@/lib/content";

export function ToolCard({ tool }: { tool: ToolDefinition }) {
  const category = toolCategories.find((item) => item.slug === tool.category);

  return (
    <Link href={`/tools/${tool.slug}`} className="group block h-full">
      <Card className="lift h-full overflow-hidden">
        <CardHeader>
          <div className="flex items-center justify-between gap-3">
            <Badge>{category?.name ?? "Tool"}</Badge>
            <ShieldCheck className="h-4 w-4 text-emerald-500" aria-hidden />
          </div>
          <CardTitle className="group-hover:text-indigo-600">{tool.title}</CardTitle>
          <CardDescription>{tool.shortDescription}</CardDescription>
        </CardHeader>
        <CardContent>
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600">
            Use tool <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </CardContent>
      </Card>
    </Link>
  );
}

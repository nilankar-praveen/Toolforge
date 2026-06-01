import { NextResponse } from "next/server";
import { tools } from "@/lib/content";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.toLowerCase() ?? "";
  const category = searchParams.get("category");
  const results = tools
    .filter((tool) => (category ? tool.category === category : true))
    .filter((tool) => (query ? `${tool.title} ${tool.description} ${tool.keywords.join(" ")}`.toLowerCase().includes(query) : true))
    .slice(0, 20)
    .map(({ slug, title, shortDescription, category: toolCategory }) => ({ slug, title, shortDescription, category: toolCategory }));

  return NextResponse.json({ results });
}

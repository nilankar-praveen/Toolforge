import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const link = await prisma.affiliateLink.findUnique({ where: { slug } });
  if (!link?.isActive) {
    return NextResponse.json({ error: "Affiliate link not found." }, { status: 404 });
  }

  await prisma.affiliateLink.update({
    where: { id: link.id },
    data: { clicks: { increment: 1 } }
  });

  return NextResponse.redirect(link.destinationUrl);
}

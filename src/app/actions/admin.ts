"use server";

import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";
import { authOptions, canAccessAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { pageSchema, type PageInput } from "@/lib/validations";

async function requireAdmin() {
  const session = await getServerSession(authOptions);
  if (!canAccessAdmin(session?.user?.role)) {
    throw new Error("Unauthorized");
  }
  if (!session) throw new Error("Unauthorized");
  return session;
}

export async function upsertPage(input: PageInput) {
  const session = await requireAdmin();
  const parsed = pageSchema.parse(input);

  const page = await prisma.page.upsert({
    where: { slug: parsed.slug },
    update: {
      title: parsed.title,
      status: parsed.status,
      seoTitle: parsed.seoTitle,
      metaDescription: parsed.metaDescription,
      publishedAt: parsed.status === "PUBLISHED" ? new Date() : null,
      updatedById: session.user?.id
    },
    create: {
      title: parsed.title,
      slug: parsed.slug,
      status: parsed.status,
      seoTitle: parsed.seoTitle,
      metaDescription: parsed.metaDescription,
      publishedAt: parsed.status === "PUBLISHED" ? new Date() : null,
      createdById: session.user?.id,
      updatedById: session.user?.id
    }
  });

  await prisma.auditLog.create({
    data: {
      actorId: session.user?.id,
      action: "PAGE_UPSERT",
      entityType: "Page",
      entityId: page.id,
      metadata: { slug: page.slug, status: page.status }
    }
  });

  revalidatePath("/");
  revalidatePath(`/${page.slug}`);
  return { ok: true, pageId: page.id };
}

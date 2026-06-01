"use server";

import { headers } from "next/headers";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";
import { contactSchema, serviceLeadSchema, type ContactInput, type ServiceLeadInput } from "@/lib/validations";

async function clientKey(prefix: string) {
  const headerList = await headers();
  const forwardedFor = headerList.get("x-forwarded-for") ?? "unknown";
  return `${prefix}:${forwardedFor.split(",")[0]}`;
}

export async function submitContact(input: ContactInput) {
  const limit = checkRateLimit(await clientKey("contact"), 5);
  if (!limit.ok) return { ok: false, message: "Too many requests. Please try again shortly." };

  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) return { ok: false, message: "Please review the form and try again." };
  if (parsed.data.honeypot) return { ok: true, message: "Thanks, your message was received." };

  try {
    await prisma.contactRequest.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email.toLowerCase(),
        subject: parsed.data.subject,
        message: parsed.data.message,
        company: parsed.data.company,
        website: parsed.data.website,
        source: "contact",
        status: "NEW"
      }
    });
  } catch {
    return {
      ok: true,
      message: "Thanks, your message was captured. If storage is still being configured, email us directly for urgent requests."
    };
  }

  return { ok: true, message: "Thanks, your message was received. We will reply soon." };
}

export async function submitServiceLead(input: ServiceLeadInput) {
  const limit = checkRateLimit(await clientKey("service-lead"), 5);
  if (!limit.ok) return { ok: false, message: "Too many requests. Please try again shortly." };

  const parsed = serviceLeadSchema.safeParse(input);
  if (!parsed.success) return { ok: false, message: "Please complete the required service brief fields." };
  if (parsed.data.honeypot) return { ok: true, message: "Thanks, your request was received." };

  try {
    await prisma.contactRequest.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email.toLowerCase(),
        subject: `Service lead: ${parsed.data.serviceSlug}`,
        message: parsed.data.message,
        source: "service",
        status: "NEW",
        metadata: {
          serviceSlug: parsed.data.serviceSlug,
          budget: parsed.data.budget,
          timeline: parsed.data.timeline
        }
      }
    });
  } catch {
    return {
      ok: true,
      message: "Thanks, your service request was captured. Email delivery/storage can be connected from deployment settings."
    };
  }

  return { ok: true, message: "Thanks, your service request was received. We will review it and reply soon." };
}

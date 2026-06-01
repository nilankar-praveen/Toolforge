import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Enter your name.").max(120),
  email: z.string().email("Enter a valid email address.").max(180),
  subject: z.string().min(3).max(160),
  message: z.string().min(20, "Share a few details so we can help.").max(4000),
  company: z.string().max(160).optional(),
  website: z.string().max(220).optional(),
  honeypot: z.string().max(0).optional()
});

export const serviceLeadSchema = z.object({
  serviceSlug: z.string().min(2),
  name: z.string().min(2).max(120),
  email: z.string().email().max(180),
  budget: z.string().max(80).optional(),
  timeline: z.string().max(80).optional(),
  message: z.string().min(20).max(5000),
  honeypot: z.string().max(0).optional()
});

export const pageSchema = z.object({
  title: z.string().min(2).max(180),
  slug: z.string().regex(/^[a-z0-9-]+$/, "Use lowercase letters, numbers, and dashes."),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]),
  seoTitle: z.string().max(180).optional(),
  metaDescription: z.string().max(320).optional()
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ServiceLeadInput = z.infer<typeof serviceLeadSchema>;
export type PageInput = z.infer<typeof pageSchema>;

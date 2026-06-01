# ToolForge

ToolForge is a production-oriented Next.js 15 tool platform with public utility tools, service lead pages, blog content, SEO routes, monetization-ready ad slots, and an authenticated CMS/admin foundation.

## Stack

- Next.js 15 App Router
- TypeScript with strict mode
- Tailwind CSS
- Shadcn-style UI primitives
- Prisma + PostgreSQL
- NextAuth credentials auth with role support
- Zod, React Hook Form, Zustand
- Cloudinary configuration
- Server Actions for contact, lead, and admin workflows

## Getting started

```bash
npm install
cp .env.example .env
npm run prisma:generate
npm run dev
```

Set `DATABASE_URL`, `NEXTAUTH_SECRET`, and `NEXTAUTH_URL` before using authentication or persisted CMS forms.

## Core routes

- `/` polished homepage
- `/tools` tool directory with category filtering
- `/tools/[slug]` interactive tool pages
- `/services` service directory
- `/services/[slug]` lead-generation service pages
- `/blog`, `/blog/[slug]`, category pages, and tag pages
- `/about`, `/contact`, legal pages, and pricing
- `/admin` authenticated dashboard and CMS modules

## Deployment notes

1. Provision PostgreSQL and set `DATABASE_URL`.
2. Set `NEXTAUTH_SECRET` to a long random value.
3. Set `NEXT_PUBLIC_SITE_URL` and `NEXTAUTH_URL` to the production domain.
4. Run `npm run prisma:generate` and apply migrations with `npx prisma migrate deploy`.
5. Create the first `SUPER_ADMIN` user in the database or add a seed script for your deployment workflow.
6. Configure Cloudinary only if media uploads are enabled.
7. Add Google AdSense and affiliate settings in the admin data model before activating ad code.

## CMS architecture

The Prisma schema includes management models for pages, reusable blocks, homepage sections, tools, categories, examples, FAQs, services, blog posts, navigation, footer links, ad placements, affiliate links, SEO settings, redirects, announcements, contact requests, analytics events, subscriptions, audit logs, favorites, and history.

The public MVP ships with curated content and interactive tools while the backend model is ready for full database-driven management.

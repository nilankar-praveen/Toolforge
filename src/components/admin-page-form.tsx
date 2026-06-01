"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { upsertPage } from "@/app/actions/admin";

export function AdminPageForm() {
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function onSubmit(formData: FormData) {
    startTransition(async () => {
      try {
        await upsertPage({
          title: String(formData.get("title") ?? ""),
          slug: String(formData.get("slug") ?? ""),
          status: String(formData.get("status") ?? "DRAFT") as "DRAFT" | "PUBLISHED" | "ARCHIVED",
          seoTitle: String(formData.get("seoTitle") ?? ""),
          metaDescription: String(formData.get("metaDescription") ?? "")
        });
        setMessage("Page saved. Add sections and blocks from the full CMS editor.");
      } catch {
        setMessage("Unable to save page. Check permissions and required fields.");
      }
    });
  }

  return (
    <form action={onSubmit} className="space-y-4">
      <Input name="title" placeholder="Page title" required />
      <Input name="slug" placeholder="page-slug" required />
      <select name="status" className="h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm dark:border-slate-800 dark:bg-slate-950">
        <option value="DRAFT">Draft</option>
        <option value="PUBLISHED">Published</option>
        <option value="ARCHIVED">Archived</option>
      </select>
      <Input name="seoTitle" placeholder="SEO title" />
      <Input name="metaDescription" placeholder="Meta description" />
      {message ? <p className="rounded-xl bg-slate-100 px-4 py-3 text-sm dark:bg-slate-900">{message}</p> : null}
      <Button type="submit" disabled={isPending}>{isPending ? "Saving..." : "Save page"}</Button>
    </form>
  );
}

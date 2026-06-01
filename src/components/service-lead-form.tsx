"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { submitServiceLead } from "@/app/actions/contact";
import { serviceLeadSchema, type ServiceLeadInput } from "@/lib/validations";

export function ServiceLeadForm({ serviceSlug }: { serviceSlug: string }) {
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const form = useForm<ServiceLeadInput>({
    resolver: zodResolver(serviceLeadSchema),
    defaultValues: { serviceSlug, name: "", email: "", budget: "", timeline: "", message: "", honeypot: "" }
  });

  function onSubmit(values: ServiceLeadInput) {
    startTransition(async () => {
      const result = await submitServiceLead(values);
      setMessage(result.message);
      if (result.ok) form.reset({ serviceSlug, name: "", email: "", budget: "", timeline: "", message: "", honeypot: "" });
    });
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <input type="text" tabIndex={-1} autoComplete="off" className="hidden" {...form.register("honeypot")} />
      <input type="hidden" {...form.register("serviceSlug")} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input placeholder="Your name" {...form.register("name")} />
        <Input type="email" placeholder="Email address" {...form.register("email")} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input placeholder="Budget range" {...form.register("budget")} />
        <Input placeholder="Ideal launch timing" {...form.register("timeline")} />
      </div>
      <Textarea placeholder="Share goals, links, and requirements..." {...form.register("message")} />
      {Object.values(form.formState.errors).length ? <p className="text-sm text-rose-600">Please complete the required fields with valid details.</p> : null}
      {message ? <p className="rounded-xl bg-slate-100 px-4 py-3 text-sm text-slate-700 dark:bg-slate-900 dark:text-slate-300">{message}</p> : null}
      <Button type="submit" disabled={isPending}>{isPending ? "Submitting..." : "Request a quote"}</Button>
    </form>
  );
}

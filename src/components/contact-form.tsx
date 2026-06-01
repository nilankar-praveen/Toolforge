"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { submitContact } from "@/app/actions/contact";
import { contactSchema, type ContactInput } from "@/lib/validations";

export function ContactForm({ subject = "General inquiry" }: { subject?: string }) {
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const form = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { subject, name: "", email: "", message: "", company: "", website: "", honeypot: "" }
  });

  function onSubmit(values: ContactInput) {
    startTransition(async () => {
      const result = await submitContact(values);
      setMessage(result.message);
      if (result.ok) form.reset({ subject, name: "", email: "", message: "", company: "", website: "", honeypot: "" });
    });
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <input type="text" tabIndex={-1} autoComplete="off" className="hidden" {...form.register("honeypot")} />
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Input placeholder="Your name" {...form.register("name")} />
          {form.formState.errors.name ? <p className="mt-1 text-xs text-rose-600">{form.formState.errors.name.message}</p> : null}
        </div>
        <div>
          <Input type="email" placeholder="Email address" {...form.register("email")} />
          {form.formState.errors.email ? <p className="mt-1 text-xs text-rose-600">{form.formState.errors.email.message}</p> : null}
        </div>
      </div>
      <Input placeholder="Subject" {...form.register("subject")} />
      <Textarea placeholder="Tell us what you need..." {...form.register("message")} />
      {form.formState.errors.message ? <p className="text-xs text-rose-600">{form.formState.errors.message.message}</p> : null}
      {message ? <p className="rounded-xl bg-slate-100 px-4 py-3 text-sm text-slate-700 dark:bg-slate-900 dark:text-slate-300">{message}</p> : null}
      <Button type="submit" disabled={isPending}>
        {isPending ? "Sending..." : "Send message"} <Send className="h-4 w-4" />
      </Button>
    </form>
  );
}

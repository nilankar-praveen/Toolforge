import { SectionHeading } from "@/components/section-heading";

export function LegalPage({ title, description, sections }: { title: string; description: string; sections: readonly string[] }) {
  return (
    <div className="container-shell max-w-3xl py-12">
      <SectionHeading eyebrow="Legal" title={title} description={description} />
      <div className="mt-10 space-y-5 rounded-3xl border border-slate-200 bg-white p-8 text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
        {sections.map((section) => (
          <p key={section} className="leading-8">{section}</p>
        ))}
      </div>
    </div>
  );
}

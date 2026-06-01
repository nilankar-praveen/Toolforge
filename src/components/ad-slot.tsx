import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type AdSlotProps = {
  placement: "header" | "in-content" | "sidebar" | "footer";
  className?: string;
};

export function AdSlot({ placement, className }: AdSlotProps) {
  return (
    <aside
      className={cn(
        "rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 p-4 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-400",
        className
      )}
      aria-label={`${placement} advertisement placement`}
    >
      <Badge className="mb-2 bg-white dark:bg-slate-950">Sponsored placement</Badge>
      <p className="mx-auto max-w-xl">
        {placement === "sidebar"
          ? "Configurable sidebar ad slot for high-intent tool pages."
          : "Configurable ad slot managed from the backend."}
      </p>
    </aside>
  );
}

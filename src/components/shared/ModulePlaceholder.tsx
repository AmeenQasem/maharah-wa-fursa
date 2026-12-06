import type { LucideIcon } from "lucide-react";
import { Construction } from "lucide-react";

/** Clearly-labelled state for modules that are planned but not implemented yet. */
export function ModulePlaceholder({ icon: Icon, title, description, planned }: { icon: LucideIcon; title: string; description: string; planned: string[] }) {
  return (
    <section className="animate-rise">
      <div className="flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-xl bg-emerald-soft text-brand"><Icon className="size-5" /></span>
        <h1 className="text-2xl font-bold text-brand md:text-3xl">{title}</h1>
      </div>
      <p className="mt-3 max-w-2xl text-muted-foreground">{description}</p>
      <div className="mt-8 rounded-2xl border border-dashed border-gold/60 bg-gold-soft/50 p-6">
        <div className="flex items-center gap-2 font-semibold text-gold-foreground">
          <Construction className="size-4" /> هذه الوحدة قيد التطوير
        </div>
        <p className="mt-1 text-sm text-muted-foreground">لا توجد بيانات أو نتائج حقيقية هنا بعد. ستُبنى هذه الوحدة في مرحلة لاحقة وتشمل:</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {planned.map((p) => (
            <li key={p} className="flex items-start gap-2 rounded-lg bg-card px-3 py-2 text-sm shadow-soft">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-emerald" />{p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

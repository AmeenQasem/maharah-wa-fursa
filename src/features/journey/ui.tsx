import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PageHeader({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return <div className="animate-rise"><p className="text-sm font-medium text-emerald">{eyebrow}</p><h1 className="mt-1 text-2xl font-bold text-brand md:text-3xl">{title}</h1><p className="mt-2 max-w-2xl text-muted-foreground">{text}</p></div>;
}
export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={cn("rounded-2xl border border-border bg-card p-5 shadow-soft", className)}>{children}</section>;
}
export function Loading() { return <p role="status" className="mt-8 flex items-center gap-2 text-muted-foreground"><Loader2 className="size-4 animate-spin" /> جارٍ التحميل…</p>; }
export function ErrorBox({ message, retry }: { message: string; retry?: () => void }) {
  return <div role="alert" className="mt-6 flex flex-wrap items-center gap-3 rounded-xl border border-destructive/40 bg-destructive/5 p-4 text-sm"><AlertCircle className="size-4 text-destructive" /><span className="flex-1">{message}</span>{retry && <Button size="sm" variant="outline" onClick={retry}>إعادة المحاولة</Button>}</div>;
}
export function Empty({ text, to, action }: { text: string; to?: "/assessment" | "/opportunities"; action?: string }) {
  return <Card className="mt-6 border-dashed text-center"><p className="text-muted-foreground">{text}</p>{to && action && <Button asChild variant="emerald" className="mt-4"><Link to={to}>{action}</Link></Button>}</Card>;
}
export function Chip({ children, tone = "neutral" }: { children: ReactNode; tone?: "good" | "bad" | "warn" | "neutral" }) {
  const tones = { good: "bg-emerald-soft text-brand", bad: "bg-destructive/10 text-destructive", warn: "bg-gold-soft text-gold-foreground", neutral: "bg-muted text-foreground" };
  return <span dir="auto" className={cn("inline-flex rounded-full px-2.5 py-1 text-xs font-medium", tones[tone])}>{children}</span>;
}
export function ProviderNote({ provider, method, demo, dataset }: { provider: string; method: string; demo: boolean; dataset: string }) {
  return <p className="mt-4 rounded-xl bg-gold-soft px-4 py-3 text-xs text-gold-foreground">
    المزوّد: <strong>{provider === "local" ? "مزوّد المطابقة المحلي (Local provider)" : provider}</strong> — ليس محرك أميمة. الطريقة: <span dir="ltr">{method}</span>. البيانات: {dataset}{demo ? " (بيانات عرض توضيحي)" : ""}.
  </p>;
}
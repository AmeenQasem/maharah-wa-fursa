import { createFileRoute, redirect, useRouter } from "@tanstack/react-router";
import { Building2, GraduationCap } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { chooseInitialRole } from "@/services/supabase/roles";
import type { SelfServiceRole } from "@/types/roles";
import { safeRedirect } from "@/features/authentication/redirect";
import { pageMeta } from "@/config/metadata";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/onboarding")({
  validateSearch: (s: Record<string, unknown>): { redirect?: string } => typeof s["redirect"] === "string" ? { redirect: safeRedirect(s["redirect"]) } : {},
  beforeLoad: ({ context, search }) => {
    if (context.roles.length > 0) throw redirect({ to: safeRedirect(search.redirect) });
  },
  head: () => ({ meta: pageMeta("اختر نوع حسابك | مهارة وفرصة", "حدّد نوع حسابك للبدء.") }),
  component: Onboarding,
});

function Onboarding() {
  const router = useRouter();
  const target = safeRedirect(Route.useSearch().redirect);
  const [busy, setBusy] = useState(false);
  async function pick(role: SelfServiceRole) {
    setBusy(true);
    try {
      await chooseInitialRole(role);
      await router.invalidate();
      await router.navigate({ to: target, replace: true });
    } catch {
      toast.error("تعذّر حفظ نوع الحساب.");
    } finally { setBusy(false); }
  }
  const opts = [
    { role: "job_seeker" as const, icon: GraduationCap, title: "أنا باحث عن عمل", text: "أريد معرفة مهاراتي وتطويرها والوصول إلى فرص مناسبة." },
    { role: "employer" as const, icon: Building2, title: "أنا جهة عمل", text: "أريد نشر فرص واكتشاف مرشحين بكفاءات موثّقة." },
  ];
  return (
    <div className="mx-auto max-w-2xl animate-rise">
      <h1 className="text-2xl font-bold text-brand md:text-3xl">كيف ستستخدم المنصة؟</h1>
      <p className="mt-2 text-muted-foreground">يُحدَّد نوع الحساب مرة واحدة ويحدد الوحدات المتاحة لك.</p>
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {opts.map((o) => (
          <Button variant="outline" key={o.role} disabled={busy} onClick={() => pick(o.role)} className="h-auto flex-col items-start whitespace-normal rounded-2xl border border-border bg-card p-6 text-start shadow-soft transition-all hover:border-emerald hover:shadow-lift disabled:opacity-60">
            <o.icon className="size-7 text-emerald" />
            <h2 className="mt-4 font-bold text-brand">{o.title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{o.text}</p>
          </Button>
        ))}
      </div>
    </div>
  );
}

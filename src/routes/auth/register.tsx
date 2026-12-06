import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Building2, GraduationCap, MailCheck } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { AuthLayout } from "@/components/layouts/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SocialSignIn } from "@/features/authentication/SocialSignIn";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";
import type { SelfServiceRole } from "@/types/roles";
import { requireSuccess, runAuthAction, validateRegistration } from "@/features/authentication/actions";
import { authReturnUrl, safeRedirect } from "@/features/authentication/redirect";

export const Route = createFileRoute("/auth/register")({
  validateSearch: (s: Record<string, unknown>): { redirect?: string } => typeof s["redirect"] === "string" ? { redirect: safeRedirect(s["redirect"]) } : {},
  head: () => ({
    meta: [
      { title: "إنشاء حساب | مهارة وفرصة" },
      { name: "description", content: "أنشئ حسابك كباحث عن عمل أو كجهة عمل وابدأ رحلتك." },
      { property: "og:title", content: "إنشاء حساب | مهارة وفرصة" },
      { property: "og:description", content: "أنشئ حسابك كباحث عن عمل أو كجهة عمل وابدأ رحلتك." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RegisterPage,
});

const TYPES: Array<{ value: SelfServiceRole; label: string; hint: string; icon: typeof GraduationCap }> = [
  { value: "job_seeker", label: "باحث عن عمل", hint: "خريج أو مبتدئ في المجال", icon: GraduationCap },
  { value: "employer", label: "جهة عمل", hint: "منشأة صغيرة أو متوسطة", icon: Building2 },
];

function RegisterPage() {
  const navigate = useNavigate();
  const target = safeRedirect(Route.useSearch().redirect);
  const [type, setType] = useState<SelfServiceRole>("job_seeker");
  const [loading, setLoading] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    await runAuthAction({
      setBusy: setLoading,
      request: async () => {
        const input = validateRegistration({ name: String(f.get("name")), email: String(f.get("email")), password: String(f.get("password")), role: type });
        const result = requireSuccess(await supabase.auth.signUp({ email: input.email, password: input.password, options: { emailRedirectTo: authReturnUrl(window.location.origin, target), data: { full_name: input.name, account_type: input.role } } }));
        return { ...result, email: input.email };
      },
      onSuccess: async ({ data, email }): Promise<void> => {
        if (data.session) {
          await navigate({ to: target, replace: true });
          return;
        }
        setSentTo(email);
      },
      onError: () => toast.error("تعذّر إنشاء الحساب. تحقّق من البيانات والاتصال ثم حاول مجدداً."),
    });
  }

  if (sentTo) {
    return (
      <AuthLayout title="تحقّق من بريدك" subtitle="خطوة واحدة متبقية.">
        <div className="rounded-2xl bg-emerald-soft p-6 text-center">
          <MailCheck className="mx-auto size-10 text-emerald" />
          <p className="mt-3">أرسلنا رابط التأكيد إلى <strong dir="ltr">{sentTo}</strong>. افتح الرابط لتفعيل حسابك ثم سجّل الدخول.</p>
        </div>
        <Button asChild variant="outline" size="lg" className="mt-6 w-full"><Link to="/auth/login" search={{ redirect: target }}>العودة لتسجيل الدخول</Link></Button>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="أنشئ حسابك" subtitle="ابدأ رحلتك من المهارة إلى الفرصة.">
      <SocialSignIn destination={target} onSignedIn={() => navigate({ to: target, replace: true })} />
      <form onSubmit={onSubmit} className="grid gap-4">
        <fieldset className="grid grid-cols-2 gap-2">
          <legend className="mb-1.5 text-sm font-medium">نوع الحساب</legend>
          {TYPES.map((t) => (
            <label key={t.value} className={cn("cursor-pointer rounded-xl border p-3 transition-colors", type === t.value ? "border-emerald bg-emerald-soft" : "border-border bg-card hover:border-emerald/50")}>
              <input type="radio" name="type" value={t.value} checked={type === t.value} onChange={() => setType(t.value)} className="sr-only" />
              <t.icon className="size-5 text-brand" />
              <span className="mt-2 block text-sm font-semibold">{t.label}</span>
              <span className="block text-xs text-muted-foreground">{t.hint}</span>
            </label>
          ))}
        </fieldset>
        <div className="grid gap-1.5">
          <Label htmlFor="name">{type === "employer" ? "اسم المسؤول" : "الاسم الكامل"}</Label>
          <Input id="name" name="name" autoComplete="name" required className="h-11" />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="email">البريد الإلكتروني</Label>
          <Input id="email" name="email" type="email" dir="ltr" autoComplete="email" required className="h-11" />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="password">كلمة المرور</Label>
          <Input id="password" name="password" type="password" dir="ltr" autoComplete="new-password" minLength={8} required className="h-11" />
        </div>
        <Button type="submit" size="lg" variant="emerald" disabled={loading}>{loading ? "جارٍ الإنشاء…" : "إنشاء الحساب"}</Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        لديك حساب؟ <Link to="/auth/login" search={{ redirect: target }} className="font-semibold text-emerald hover:underline">سجّل الدخول</Link>
      </p>
    </AuthLayout>
  );
}

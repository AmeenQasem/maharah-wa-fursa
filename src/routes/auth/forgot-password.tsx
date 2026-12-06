import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { AuthLayout } from "@/components/layouts/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { pageMeta } from "@/config/metadata";
import { requireSuccess, runAuthAction, validateEmail } from "@/features/authentication/actions";
import { authReturnUrl, safeRedirect } from "@/features/authentication/redirect";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth/forgot-password")({
  validateSearch: (s: Record<string, unknown>): { redirect?: string } => typeof s["redirect"] === "string" ? { redirect: safeRedirect(s["redirect"]) } : {},
  head: () => ({ meta: pageMeta("استعادة كلمة المرور | مهارة وفرصة", "اطلب رابطاً آمناً لاستعادة حسابك.") }),
  component: ForgotPassword,
});

function ForgotPassword() {
  const target = safeRedirect(Route.useSearch().redirect);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email")).trim();
    await runAuthAction({
      setBusy,
      request: async () => {
        validateEmail(email);
        return requireSuccess(await supabase.auth.resetPasswordForEmail(email, { redirectTo: authReturnUrl(window.location.origin, target, "/auth/reset-password") }));
      },
      onSuccess: () => setSent(true),
      onError: () => toast.error("تعذّر إرسال الرابط. حاول مجدداً."),
    });
  }
  return <AuthLayout title="استعادة كلمة المرور" subtitle="استعد الوصول إلى حسابك.">
    {sent ? <p role="status" className="text-center text-muted-foreground">إذا كان البريد مرتبطاً بحساب، فستصلك رسالة لاستعادة كلمة المرور.</p> :
      <form onSubmit={submit} className="grid gap-4">
        <Label htmlFor="recovery-email">البريد الإلكتروني</Label>
        <Input id="recovery-email" name="email" type="email" dir="ltr" autoComplete="email" required />
        <Button size="lg" disabled={busy}>{busy ? "جارٍ الإرسال…" : "إرسال رابط الاستعادة"}</Button>
      </form>}
    <p className="mt-6 text-center text-sm"><Link to="/auth/login" search={{ redirect: target }} className="text-emerald hover:underline">العودة لتسجيل الدخول</Link></p>
  </AuthLayout>;
}
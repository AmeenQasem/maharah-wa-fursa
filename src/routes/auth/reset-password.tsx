import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { AuthLayout } from "@/components/layouts/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { pageMeta } from "@/config/metadata";
import { requireSuccess, runAuthAction, validatePassword } from "@/features/authentication/actions";
import { useAuthSession } from "@/features/authentication/SessionContext";
import { safeRedirect } from "@/features/authentication/redirect";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth/reset-password")({
  validateSearch: (s: Record<string, unknown>): { redirect?: string } => typeof s["redirect"] === "string" ? { redirect: safeRedirect(s["redirect"]) } : {},
  head: () => ({ meta: pageMeta("كلمة مرور جديدة | مهارة وفرصة", "عيّن كلمة مرور جديدة باستخدام رابط الاستعادة.") }),
  component: ResetPassword,
});

function ResetPassword() {
  const target = safeRedirect(Route.useSearch().redirect);
  const { user, loading, recovery } = useAuthSession();
  const [busy, setBusy] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    const hash = new URLSearchParams(window.location.hash.slice(1));
    const search = new URLSearchParams(window.location.search);
    if (hash.has("error") || hash.has("error_code") || search.has("error") || search.has("error_code")) setInvalid(true);
  }, []);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    await runAuthAction({
      setBusy,
      request: async () => {
        if (!recovery || !user || invalid) throw new Error("Invalid recovery session");
        const password = String(form.get("password"));
        validatePassword(password, String(form.get("confirmation")));
        requireSuccess(await supabase.auth.getUser());
        return requireSuccess(await supabase.auth.updateUser({ password }));
      },
      onSuccess: () => { toast.success("تم تحديث كلمة المرور."); return navigate({ to: target, replace: true }); },
      onError: (error) => toast.error(error instanceof Error && error.message.includes("كلمتا") ? error.message : "تعذّر تحديث كلمة المرور. تحقّق من الرابط وكلمة المرور."),
    });
  }
  const ready = recovery && user && !invalid;
  return <AuthLayout title="كلمة مرور جديدة" subtitle="أكمل استعادة حسابك.">
    {loading ? <p role="status">جارٍ التحقق من الرابط…</p> : ready ?
      <form onSubmit={submit} className="grid gap-4">
        <Label htmlFor="new-password">كلمة المرور الجديدة</Label>
        <Input id="new-password" name="password" type="password" dir="ltr" autoComplete="new-password" minLength={8} required />
        <Label htmlFor="confirm-password">تأكيد كلمة المرور</Label>
        <Input id="confirm-password" name="confirmation" type="password" dir="ltr" autoComplete="new-password" minLength={8} required />
        <Button size="lg" disabled={busy}>{busy ? "جارٍ الحفظ…" : "حفظ كلمة المرور"}</Button>
      </form> : <div className="grid gap-4"><p role="alert">رابط الاستعادة غير صالح أو انتهت صلاحيته.</p><Button asChild variant="outline"><Link to="/auth/forgot-password" search={{ redirect: target }}>طلب رابط جديد</Link></Button></div>}
  </AuthLayout>;
}
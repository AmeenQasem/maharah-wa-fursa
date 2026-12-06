import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { AuthLayout } from "@/components/layouts/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { safeRedirect } from "@/features/authentication/redirect";
import { SocialSignIn } from "@/features/authentication/SocialSignIn";
import { supabase } from "@/integrations/supabase/client";
import { requireSuccess, runAuthAction, validateEmail } from "@/features/authentication/actions";
import { useAuthSession } from "@/features/authentication/SessionContext";

export const Route = createFileRoute("/auth/login")({
  validateSearch: (s: Record<string, unknown>): { redirect?: string } =>
    typeof s["redirect"] === "string" ? { redirect: s["redirect"] } : {},
  head: () => ({
    meta: [
      { title: "تسجيل الدخول | مهارة وفرصة" },
      { name: "description", content: "سجّل الدخول لمتابعة رحلتك من المهارة إلى الفرصة." },
      { property: "og:title", content: "تسجيل الدخول | مهارة وفرصة" },
      { property: "og:description", content: "سجّل الدخول لمتابعة رحلتك من المهارة إلى الفرصة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const { redirect } = Route.useSearch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [callbackFailed, setCallbackFailed] = useState(false);
  const { user } = useAuthSession();
  const target = safeRedirect(redirect);
  const goNext = () => navigate({ to: target, replace: true });

  // Returning from OAuth, or already signed in.
  useEffect(() => {
    const hash = new URLSearchParams(window.location.hash.slice(1));
    const search = new URLSearchParams(window.location.search);
    const failed = hash.has("error") || hash.has("error_code") || search.has("error") || search.has("error_code");
    setCallbackFailed(failed);
    if (user && !failed) void navigate({ to: target, replace: true });
  }, [user, navigate, target]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    await runAuthAction({
      setBusy: setLoading,
      request: async () => {
        const email = String(f.get("email")).trim();
        validateEmail(email);
        return requireSuccess(await supabase.auth.signInWithPassword({ email, password: String(f.get("password")) }));
      },
      onSuccess: goNext,
      onError: (error) => toast.error(error instanceof Error && error.message === "Email not confirmed" ? "يرجى تأكيد بريدك الإلكتروني أولاً." : "تعذّر الدخول. تحقّق من بياناتك واتصالك ثم حاول مجدداً."),
    });
  }

  return (
    <AuthLayout title="مرحباً بعودتك" subtitle="سجّل الدخول لمتابعة رحلتك.">
      {callbackFailed && <p role="alert" className="mb-4 text-sm text-destructive">تعذّر إكمال تسجيل الدخول أو تأكيد البريد. حاول مجدداً أو اطلب رابطاً جديداً.</p>}
      <SocialSignIn onSignedIn={goNext} destination={target} />
      <form onSubmit={onSubmit} className="grid gap-4">
        <div className="grid gap-1.5">
          <Label htmlFor="email">البريد الإلكتروني</Label>
          <Input id="email" name="email" type="email" dir="ltr" autoComplete="email" required className="h-11" />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="password">كلمة المرور</Label>
          <Input id="password" name="password" type="password" dir="ltr" autoComplete="current-password" required className="h-11" />
        </div>
        <Button type="submit" size="lg" disabled={loading}>{loading ? "جارٍ الدخول…" : "تسجيل الدخول"}</Button>
      </form>
      <p className="mt-4 text-center text-sm"><Link to="/auth/forgot-password" search={{ redirect: target }} className="text-emerald hover:underline">نسيت كلمة المرور؟</Link></p>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        ليس لديك حساب؟ <Link to="/auth/register" search={{ redirect: target }} className="font-semibold text-emerald hover:underline">أنشئ حساباً</Link>
      </p>
    </AuthLayout>
  );
}

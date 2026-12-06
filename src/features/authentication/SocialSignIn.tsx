import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { useState } from "react";
import { toast } from "sonner";
import { GoogleIcon } from "@/components/shared/GoogleIcon";
import { Button } from "@/components/ui/button";
import { lovable } from "@/integrations/lovable/index";
import { supabase } from "@/integrations/supabase/client";
import { authReturnUrl } from "./redirect";
import { requireSuccess, runAuthAction } from "./actions";

export function SocialSignIn({ onSignedIn, destination = "/dashboard" }: { onSignedIn: () => void | Promise<unknown>; destination?: string }) {
  const [busy, setBusy] = useState<"google" | "lovable" | null>(null);
  async function go(provider: "google" | "lovable") {
    await runAuthAction({
      setBusy: (value) => setBusy(value ? provider : null),
      request: async () => {
        const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: authReturnUrl(window.location.origin, destination) });
        if (result.error) throw result.error;
        if (!result.redirected) {
          const { data } = requireSuccess(await supabase.auth.getUser());
          if (!data.user) throw new Error("No established session");
        }
        return result;
      },
      onSuccess: async (result): Promise<void> => {
        if (!result.redirected) await onSignedIn();
      },
      onError: () => toast.error("تعذّر تسجيل الدخول. حاول مرة أخرى."),
    });
  }
  return (
    <div className="grid gap-2">
      <Button type="button" variant="google" size="lg" disabled={busy !== null} onClick={() => go("google")}>
        <GoogleIcon /> المتابعة باستخدام Google
      </Button>
      <Button type="button" variant="outline" size="lg" disabled={busy !== null} onClick={() => go("lovable")}>
        <LovableMark /> المتابعة باستخدام Lovable
      </Button>
      <div className="my-3 flex items-center gap-3 text-xs text-muted-foreground">
        <span className="h-px flex-1 bg-border" /> أو بالبريد الإلكتروني <span className="h-px flex-1 bg-border" />
      </div>
    </div>
  );
}

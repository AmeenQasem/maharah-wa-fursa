import { Link, useNavigate, useRouter } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { LogOut, Menu } from "lucide-react";
import { useState, type ReactNode } from "react";
import { BrandMark } from "@/components/shared/BrandMark";
import { Button } from "@/components/ui/button";
import { modulesForRoles } from "@/config/modules";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";
import type { AppRole } from "@/types/roles";
import { toast } from "sonner";
import { requireSuccess, runAuthAction } from "@/features/authentication/actions";

const ROLE_LABEL: Record<AppRole, string> = { job_seeker: "باحث عن عمل", employer: "جهة عمل", admin: "مشرف" };

export function AppShell({ roles, email, children }: { roles: AppRole[]; email: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const router = useRouter();
  const items = modulesForRoles(roles);

  async function signOut() {
    await runAuthAction({ setBusy: setSigningOut,
      request: async () => {
        await queryClient.cancelQueries();
        queryClient.clear();
        return requireSuccess(await supabase.auth.signOut());
      },
      onSuccess: async () => { await router.invalidate(); await navigate({ to: "/auth/login", replace: true }); },
      onError: () => toast.error("تعذّر تسجيل الخروج. حاول مرة أخرى."),
    });
  }

  const nav = (
    <nav className="flex flex-1 flex-col gap-1" aria-label="وحدات المنصة">
      {items.map((m) => (
        <Link
          key={m.key}
          to={m.path}
          onClick={() => setOpen(false)}
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/80 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          activeProps={{ className: "bg-sidebar-accent text-sidebar-accent-foreground" }}
        >
          <m.icon className="size-4" /> {m.title}
        </Link>
      ))}
    </nav>
  );

  const account = (
    <div className="border-t border-sidebar-border pt-4">
      <p className="truncate text-sm font-medium text-sidebar-foreground" dir="ltr">{email}</p>
      <p className="text-xs text-sidebar-primary">{roles.map((r) => ROLE_LABEL[r]).join("، ") || "بدون نوع حساب"}</p>
      <Button variant="onBrand" size="sm" className="mt-3 w-full" onClick={signOut} disabled={signingOut}><LogOut /> {signingOut ? "جارٍ الخروج…" : "تسجيل الخروج"}</Button>
    </div>
  );

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[16rem_1fr]">
      <aside className="sticky top-0 hidden h-screen flex-col gap-6 bg-sidebar p-5 lg:flex">
        <BrandMark tone="light" />
        {nav}
        {account}
      </aside>
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between bg-sidebar px-4 lg:hidden">
        <BrandMark tone="light" />
        <Button variant="onBrand" size="icon" onClick={() => setOpen(true)} aria-label="فتح القائمة"><Menu /></Button>
      </header>
      <div className={cn("fixed inset-0 z-50 lg:hidden", open ? "" : "pointer-events-none")} aria-hidden={!open}>
        <div className={cn("absolute inset-0 bg-foreground/40 transition-opacity", open ? "opacity-100" : "opacity-0")} onClick={() => setOpen(false)} />
        <div className={cn("absolute inset-y-0 start-0 flex w-72 flex-col gap-6 bg-sidebar p-5 transition-transform", open ? "translate-x-0" : "translate-x-full")}>
          <BrandMark tone="light" />
          {nav}
          {account}
        </div>
      </div>
      <main className="container-page py-8 lg:py-12">{children}</main>
    </div>
  );
}

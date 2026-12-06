import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { BrandMark } from "@/components/shared/BrandMark";
import { Button } from "@/components/ui/button";
import { useAuthSession } from "@/features/authentication/SessionContext";

const NAV = [
  { href: "/#how", label: "كيف تعمل" },
  { href: "/#modules", label: "الوحدات" },
  { href: "/#value", label: "لمن المنصة" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { user, loading } = useAuthSession();
  const account = user ? <Button asChild variant="emerald"><Link to="/dashboard">لوحتي</Link></Button> : !loading ? <>
    <Button asChild variant="ghost"><Link to="/auth/login">تسجيل الدخول</Link></Button>
    <Button asChild variant="emerald"><Link to="/auth/register">أنشئ حسابك</Link></Button>
  </> : null;
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <BrandMark />
        <nav className="hidden items-center gap-7 md:flex" aria-label="التنقل الرئيسي">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="text-sm font-medium text-muted-foreground transition-colors hover:text-brand">{n.label}</a>
          ))}
          <Link to="/impact" className="text-sm font-medium text-muted-foreground transition-colors hover:text-brand">الأثر</Link>
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          {account}
        </div>
        <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setOpen((o) => !o)} aria-label="القائمة" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      {open && (
        <div className="border-t border-border md:hidden">
          <nav className="container-page flex flex-col gap-1 py-3" aria-label="التنقل">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 font-medium hover:bg-muted">{n.label}</a>
            ))}
            <Link to="/impact" className="rounded-lg px-3 py-2 font-medium hover:bg-muted">الأثر</Link>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {account}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

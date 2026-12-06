import type { ReactNode } from "react";
import { BrandMark } from "@/components/shared/BrandMark";
import { SITE } from "@/config/site";

export function AuthLayout({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col px-5 py-8 sm:px-10">
        <BrandMark />
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10 animate-rise">
          <h1 className="text-2xl font-bold text-brand">{title}</h1>
          <p className="mt-1 text-muted-foreground">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
      </div>
      <aside className="relative hidden overflow-hidden bg-brand lg:block" aria-hidden="true">
        <div className="pattern-dots absolute inset-0 opacity-40" />
        <div className="relative flex h-full flex-col justify-end p-12 text-brand-foreground">
          <p className="text-4xl font-bold leading-snug">{SITE.tagline}</p>
          <p className="mt-4 max-w-md text-brand-foreground/75">ماذا أعرف؟ ← ماذا يجب أن أتعلّم؟ ← أين يمكنني أن أعمل؟</p>
        </div>
      </aside>
    </div>
  );
}

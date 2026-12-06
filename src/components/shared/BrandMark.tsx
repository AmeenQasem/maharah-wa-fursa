import { Link } from "@tanstack/react-router";
import { SITE } from "@/config/site";
import { cn } from "@/lib/utils";

/** Logo: two linked nodes (skill → opportunity) plus the Arabic wordmark. */
export function BrandMark({ tone = "brand", className }: { tone?: "brand" | "light"; className?: string }) {
  return (
    <Link to="/" className={cn("inline-flex items-center gap-2.5", className)} aria-label={SITE.nameAr}>
      <span className={cn("grid size-9 place-items-center rounded-xl", tone === "brand" ? "bg-brand" : "bg-brand-foreground/10")}>
        <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
          <circle cx="7" cy="16" r="3" className="fill-emerald" />
          <circle cx="17" cy="8" r="3" className="fill-gold" />
          <path d="M9.2 13.8 14.8 10.2" strokeWidth="2" strokeLinecap="round" className="stroke-brand-foreground" />
        </svg>
      </span>
      <span className={cn("text-lg font-bold", tone === "brand" ? "text-brand" : "text-brand-foreground")}>{SITE.nameAr}</span>
    </Link>
  );
}

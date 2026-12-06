import { BrandMark } from "@/components/shared/BrandMark";
import { SITE } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="bg-brand text-brand-foreground">
      <div className="container-page flex flex-col items-start justify-between gap-4 py-10 md:flex-row md:items-center">
        <BrandMark tone="light" />
        <p className="text-sm text-brand-foreground/70">{SITE.nameEn} — طبقة تربط المهارات بالتعلّم وبفرص العمل.</p>
      </div>
    </footer>
  );
}

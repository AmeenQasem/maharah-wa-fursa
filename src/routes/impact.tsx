import { createFileRoute } from "@tanstack/react-router";
import { BarChart3 } from "lucide-react";
import { PublicLayout } from "@/components/layouts/PublicLayout";

export const Route = createFileRoute("/impact")({
  head: () => ({
    meta: [
      { title: "أثر المنصة | مهارة وفرصة" },
      { name: "description", content: "لوحة عامة ستعرض مؤشرات أثر مهارة وفرصة في سد فجوة المهارات." },
      { property: "og:title", content: "أثر المنصة | مهارة وفرصة" },
      { property: "og:description", content: "لوحة عامة ستعرض مؤشرات أثر مهارة وفرصة في سد فجوة المهارات." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Impact,
});

const METRICS = ["عدد المهارات التي تم تقييمها", "الفجوات المهارية التي تم سدّها", "ملفات الكفاءة الموثّقة", "الفرص المنشورة والمطابقات"];

function Impact() {
  return (
    <PublicLayout>
      <section className="container-page py-16 md:py-24">
        <span className="grid size-12 place-items-center rounded-xl bg-emerald-soft text-brand"><BarChart3 className="size-6" /></span>
        <h1 className="mt-5 text-3xl font-bold text-brand md:text-4xl">أثر المنصة</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">ستعرض هذه الصفحة مؤشرات مجمّعة ومجهولة المصدر بعد إطلاق المنصة. لا توجد أرقام بعد — لن نعرض بيانات قبل أن تكون حقيقية.</p>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {METRICS.map((m) => (
            <div key={m} className="rounded-2xl border border-dashed border-border bg-card p-5">
              <p className="text-3xl font-bold text-muted-foreground/50">—</p>
              <p className="mt-2 text-sm font-medium">{m}</p>
            </div>
          ))}
        </div>
      </section>
    </PublicLayout>
  );
}

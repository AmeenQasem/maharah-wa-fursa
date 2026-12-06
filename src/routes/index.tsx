import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Building2, Check, GraduationCap, Lightbulb, Search, TrendingUp } from "lucide-react";
import { PublicLayout } from "@/components/layouts/PublicLayout";
import { Button } from "@/components/ui/button";
import { CORE_MODULES } from "@/config/modules";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "مهارة وفرصة — من مهاراتك إلى فرصتك القادمة" },
      { name: "description", content: "اكتشف مهاراتك، اعرف ما تحتاج إلى تطويره، وأثبت كفاءتك، ثم اقترب من الفرص التي تناسبك." },
      { property: "og:title", content: "مهارة وفرصة — من مهاراتك إلى فرصتك القادمة" },
      { property: "og:description", content: "منصة تربط تقييم المهارات والتعلّم وتوثيق الكفاءة بفرص العمل الحقيقية." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const STEPS = [
  { icon: Search, title: "اكتشف مهاراتك", q: "ماذا أعرف؟", text: "قيّم مهاراتك الحالية وحدّد الفجوات بينها وبين ما يطلبه السوق فعلاً." },
  { icon: TrendingUp, title: "طوّر كفاءتك", q: "ماذا يجب أن أتعلّم؟", text: "اتبع مساراً تعليمياً ومهام عملية، ووثّق ما أنجزته بأدلة واضحة." },
  { icon: Lightbulb, title: "اكتشف فرصك", q: "أين يمكنني أن أعمل؟", text: "اقترب من فرص العمل والمشاريع التي تناسب كفاءاتك وتفضيلاتك." },
];

const SEEKERS = ["افهم مهاراتك الفعلية", "اكتشف فجواتك المهارية", "ابنِ أدلة عملية على كفاءتك", "صِل إلى فرص ذات صلة"];
const EMPLOYERS = ["انشر الفرص المتاحة", "اكتشف مرشحين مناسبين", "راجع كفاءات موثّقة", "قلّل الفرز اليدوي للمرشحين"];

function Landing() {
  return (
    <PublicLayout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pattern-dots absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-page relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.15fr_1fr]">
          <div className="animate-rise">
            <span className="inline-flex items-center gap-2 rounded-full bg-gold-soft px-3 py-1 text-xs font-semibold text-gold-foreground">
              <span className="size-1.5 rounded-full bg-gold" /> للخريجين الجدد في القطاع التقني والرقمي
            </span>
            <h1 className="mt-5 text-4xl font-extrabold text-brand sm:text-5xl lg:text-6xl">
              من مهاراتك إلى <span className="text-emerald">فرصتك</span> القادمة
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              اكتشف مهاراتك، اعرف ما تحتاج إلى تطويره، وأثبت كفاءتك، ثم اقترب من الفرص التي تناسبك.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="xl"><Link to="/auth/register">ابدأ رحلتك <ArrowLeft /></Link></Button>
              <Button asChild size="xl" variant="outline"><a href="#how">كيف تعمل المنصة؟</a></Button>
            </div>
          </div>
          <JourneyVisual />
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="scroll-mt-20 bg-surface py-20">
        <div className="container-page">
          <SectionTitle eyebrow="كيف تعمل" title="رحلة واحدة متصلة بثلاث مراحل" />
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="relative rounded-2xl border border-border bg-card p-6 shadow-soft">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-xl bg-brand text-brand-foreground"><s.icon className="size-5" /></span>
                  <span className="text-5xl font-extrabold text-border">{i + 1}</span>
                </div>
                <p className="mt-5 text-sm font-semibold text-gold">{s.q}</p>
                <h3 className="mt-1 text-xl font-bold text-brand">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Modules */}
      <section id="modules" className="scroll-mt-20 py-20">
        <div className="container-page">
          <SectionTitle eyebrow="الوحدات" title="خمس وحدات مترابطة" text="لا تحلّ المنصة محل منصات التوظيف أو التدريب، بل تربط بينها في طبقة واحدة." />
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
            {CORE_MODULES.map((m, i) => (
              <div key={m.key} className="bg-card p-6">
                <span className="text-xs font-bold text-gold">0{i + 1}</span>
                <m.icon className="mt-3 size-6 text-emerald" />
                <h3 className="mt-3 font-bold text-brand">{m.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{m.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Value */}
      <section id="value" className="scroll-mt-20 bg-surface py-20">
        <div className="container-page grid gap-6 md:grid-cols-2">
          <ValueCard icon={GraduationCap} title="للباحثين عن عمل" items={SEEKERS} tone="emerald" />
          <ValueCard icon={Building2} title="لجهات العمل" items={EMPLOYERS} tone="gold" />
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl bg-brand px-6 py-14 text-center text-brand-foreground md:px-16">
            <div className="pattern-dots absolute inset-0 opacity-30" aria-hidden="true" />
            <div className="relative">
              <h2 className="text-3xl font-bold md:text-4xl">خطوتك الأولى تبدأ بمعرفة ما تجيده</h2>
              <p className="mx-auto mt-3 max-w-xl text-brand-foreground/75">أنشئ حسابك وابدأ رحلتك من المهارة إلى الفرصة.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button asChild size="xl" variant="gold"><Link to="/auth/register">ابدأ رحلتك</Link></Button>
                <Button asChild size="xl" variant="onBrand"><Link to="/auth/login">لديّ حساب</Link></Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}

function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-semibold text-emerald">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-bold text-brand md:text-4xl">{title}</h2>
      {text && <p className="mt-3 text-muted-foreground">{text}</p>}
    </div>
  );
}

function ValueCard({ icon: Icon, title, items, tone }: { icon: typeof GraduationCap; title: string; items: string[]; tone: "emerald" | "gold" }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-8 shadow-soft">
      <span className={tone === "emerald" ? "grid size-12 place-items-center rounded-xl bg-emerald-soft text-emerald" : "grid size-12 place-items-center rounded-xl bg-gold-soft text-gold"}>
        <Icon className="size-6" />
      </span>
      <h3 className="mt-5 text-2xl font-bold text-brand">{title}</h3>
      <ul className="mt-5 grid gap-3">
        {items.map((it) => (
          <li key={it} className="flex items-center gap-3">
            <span className={tone === "emerald" ? "grid size-6 place-items-center rounded-full bg-emerald text-emerald-foreground" : "grid size-6 place-items-center rounded-full bg-gold text-gold-foreground"}><Check className="size-3.5" /></span>
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Illustrative journey diagram — not real user data. */
function JourneyVisual() {
  const nodes = [
    { label: "ماذا أعرف؟", cls: "bg-card text-brand border border-border" },
    { label: "ماذا أتعلّم؟", cls: "bg-emerald text-emerald-foreground" },
    { label: "أين أعمل؟", cls: "bg-gold text-gold-foreground" },
  ];
  return (
    <div className="relative mx-auto w-full max-w-sm animate-rise [animation-delay:150ms]" aria-hidden="true">
      <div className="rounded-3xl bg-brand p-8 shadow-lift">
        <div className="relative flex flex-col gap-6">
          <span className="absolute inset-y-6 start-6 w-px bg-brand-foreground/20" />
          {nodes.map((n, i) => (
            <div key={n.label} className="relative flex items-center gap-4">
              <span className={`z-10 grid size-12 shrink-0 place-items-center rounded-full text-lg font-bold ${n.cls}`}>{i + 1}</span>
              <span className="text-lg font-semibold text-brand-foreground">{n.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

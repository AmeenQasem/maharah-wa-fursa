import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { modulesForRoles } from "@/config/modules";
import { pageMeta } from "@/config/metadata";
import { ProgressPanel } from "./_seeker/-components/ProgressPanel";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({ meta: pageMeta("لوحتي | مهارة وفرصة", "نقطة انطلاقك إلى وحدات المنصة.") }),
  component: Dashboard,
});

function Dashboard() {
  const { user, roles } = Route.useRouteContext();
  const name = (user.user_metadata["full_name"] as string | undefined) ?? "";
  const isEmployer = roles.includes("employer");
  const isSeeker = roles.includes("job_seeker") || roles.includes("admin");
  const tiles = modulesForRoles(roles).filter((m) => m.key !== "dashboard");
  return (
    <div className="animate-rise">
      <p className="text-sm font-medium text-emerald">{isEmployer ? "لوحة جهة العمل" : "رحلتك المهنية"}</p>
      <h1 className="mt-1 text-2xl font-bold text-brand md:text-3xl">أهلاً{name ? `، ${name}` : ""}</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        {isEmployer ? "من هنا ستنشر الفرص وتستعرض المرشحين عند إطلاق الوحدات." : "ابدأ بتقييم مهاراتك، ثم تابع مسارك التعليمي وابنِ ملف كفاءتك."}
      </p>
      {isSeeker && <ProgressPanel />}
      <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {tiles.map((m, i) => (
          <Link key={m.key} to={m.path} className="group rounded-2xl border border-border bg-card p-5 shadow-soft transition-shadow hover:shadow-lift">
            <div className="flex items-center justify-between">
              <span className="grid size-10 place-items-center rounded-xl bg-emerald-soft text-brand"><m.icon className="size-5" /></span>
              {m.core && <span className="text-xs font-semibold text-gold">الخطوة {i + 1}</span>}
            </div>
            <h2 className="mt-4 font-bold text-brand">{m.title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{m.description}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-emerald">فتح <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" /></span>
          </Link>
        ))}
      </div>
    </div>
  );
}

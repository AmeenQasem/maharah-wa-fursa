import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useJourney, errorText } from "@/features/journey/useJourney";
import { Card, Chip, ErrorBox, Loading } from "@/features/journey/ui";
import { canonicalSkill } from "@/features/skills-assessment/schema";

export function ProgressPanel() {
  const journey = useJourney();
  if (journey.isPending) return <Loading />;
  if (journey.error) return <ErrorBox message={errorText(journey.error)} retry={() => journey.refetch()} />;
  const { runs, dataset, tasks } = journey.data;
  const first = runs[0]; const latest = runs.at(-1);
  if (!first || !latest) return <Card className="mt-8"><h2 className="font-bold text-brand">لوحة التقدّم</h2><p className="mt-2 text-sm text-muted-foreground">لا توجد نتائج مطابقة محفوظة بعد.</p><Button asChild className="mt-3" variant="emerald"><Link to="/assessment">ابدأ بتقييم مهاراتك</Link></Button></Card>;
  const initialIds = new Set(first.skills.map((s) => canonicalSkill(s.name)));
  const added = latest.skills.filter((s) => !initialIds.has(canonicalSkill(s.name)));
  const ids = [...new Set([...latest.results, ...first.results].map((r) => r.opportunity.opportunityId))];
  const rows = ids.map((id) => {
    // Score of the same opportunity in each run; absent from a top-3 run means not recorded there.
    const a = first.results.find((r) => r.opportunity.opportunityId === id); const b = latest.results.find((r) => r.opportunity.opportunityId === id);
    return { id, title: (b ?? a)!.opportunity.title, before: a?.score, after: b?.score };
  });
  return <Card className="mt-8">
    <h2 className="font-bold text-brand">لوحة التقدّم</h2>
    <p className="mt-1 text-xs text-muted-foreground">مقارنة أول نتيجة محفوظة ({new Date(first.createdAt).toLocaleString("ar")}) بآخر نتيجة ({new Date(latest.createdAt).toLocaleString("ar")}) بنفس الطريقة ومجموعة البيانات «{dataset?.name}». عدد مرات المطابقة: {runs.length}. المهام المنجزة: {tasks.filter((t) => t.status === "done").length}.</p>
    <div className="mt-4 overflow-x-auto"><table className="w-full text-sm"><thead><tr className="text-start text-xs text-muted-foreground"><th className="py-2 text-start">الفرصة</th><th>الأولية</th><th>الحالية</th><th>الفرق</th></tr></thead>
      <tbody>{rows.map((r) => <tr key={r.id} className="border-t border-border"><td dir="auto" className="py-2">{r.title}</td>
        <td className="text-center" dir="ltr">{r.before === undefined ? "—" : `${r.before}%`}</td><td className="text-center font-bold text-emerald" dir="ltr">{r.after === undefined ? "خارج الأعلى 3" : `${r.after}%`}</td>
        <td className="text-center" dir="ltr">{r.before !== undefined && r.after !== undefined ? `${r.after - r.before >= 0 ? "+" : ""}${Math.round((r.after - r.before) * 100) / 100}` : "—"}</td></tr>)}</tbody></table></div>
    <div className="mt-4"><p className="text-xs font-semibold">مهارات أضيفت منذ أول مطابقة</p><div className="mt-1 flex flex-wrap gap-1.5">{added.length ? added.map((s) => <Chip key={s.name} tone="good">{s.name}</Chip>) : <span className="text-xs text-muted-foreground">لا يوجد بعد</span>}</div></div>
    <ol className="mt-4 grid gap-1 text-xs text-muted-foreground">{runs.map((r, i) => <li key={r.id}>#{i + 1} · {new Date(r.createdAt).toLocaleString("ar")} · {r.skills.length} مهارة · أعلى درجة <span dir="ltr">{r.results[0]?.score ?? 0}%</span></li>)}</ol>
  </Card>;
}
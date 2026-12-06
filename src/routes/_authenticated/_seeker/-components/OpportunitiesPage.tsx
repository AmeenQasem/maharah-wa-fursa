import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { importDataset, rerunMatching } from "@/features/journey/journey.functions";
import { errorText, useJourney, useRefreshJourney } from "@/features/journey/useJourney";
import { Card, Chip, Empty, ErrorBox, Loading, PageHeader, ProviderNote } from "@/features/journey/ui";

export function OpportunitiesPage() {
  const journey = useJourney();
  const rerun = useServerFn(rerunMatching);
  const refresh = useRefreshJourney();
  const [busy, setBusy] = useState(false);
  if (journey.isPending) return <Loading />;
  if (journey.error) return <ErrorBox message={errorText(journey.error)} retry={() => journey.refetch()} />;
  const { dataset, runs, skills, isAdmin } = journey.data;
  const latest = runs.at(-1);
  async function match() { setBusy(true); try { const r = await rerun(); if (r.status === "no_dataset") toast.error("لا توجد بيانات فرص."); await refresh(); } catch (e) { toast.error(errorText(e)); } finally { setBusy(false); } }
  return <div>
    <PageHeader eyebrow="الخطوة 2 — أين يمكنني أن أعمل؟" title="مطابقة الفرص" text="أعلى ثلاث فرص وفق تغطية مهاراتك المؤكدة لمتطلبات كل فرصة، مع المهارات المطابقة والناقصة." />
    {isAdmin && <ImportPanel onDone={refresh} />}
    {!dataset ? <Empty text="لم تُستورد بيانات الفرص الخاصة بالفريق بعد، لذلك لا تُعرض أي فرص. لن نعرض فرصاً مختلقة." /> :
      !skills.length ? <Empty text="أكّد مهاراتك أولاً لبدء المطابقة." to="/assessment" action="الانتقال إلى تقييم المهارات" /> :
      !latest ? <Card className="mt-6"><Button onClick={match} disabled={busy}>{busy ? "جارٍ المطابقة…" : "تشغيل المطابقة"}</Button></Card> : <>
        <ProviderNote provider={latest.provider} method={latest.method} demo={dataset.demo} dataset={dataset.name} />
        {latest.results.length < 3 && <p className="mt-3 text-sm text-muted-foreground">تحتوي البيانات على {latest.results.length} فرصة فقط.</p>}
        <ol className="mt-6 grid gap-4">
          {latest.results.map((m, i) => <li key={m.opportunity.opportunityId}><Card>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div><p className="text-xs text-gold">#{i + 1} · {m.opportunity.sector} · {m.opportunity.employmentType}</p><h2 dir="auto" className="mt-1 text-lg font-bold text-brand">{m.opportunity.title}</h2></div>
              <div className="text-center"><p className="text-3xl font-extrabold text-emerald" dir="ltr">{m.score}%</p><p className="text-xs text-muted-foreground">نسبة المطابقة</p></div>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted"><div className="h-full bg-emerald" style={{ width: `${m.score}%` }} /></div>
            <p dir="auto" className="mt-3 text-sm text-muted-foreground">{m.opportunity.description}</p>
            <SkillRow label="مهارات مطابقة" items={m.matchedSkills} tone="good" />
            <SkillRow label="مهارات مطلوبة ناقصة" items={m.missingRequired} tone="bad" />
            <SkillRow label="مهارات مفضلة تحسّن ملاءمتك" items={m.missingPreferred} tone="warn" />
            <SkillRow label="موجودة لكن مستواها غير محدد" items={m.unknownLevels} tone="neutral" />
            <SkillRow label="مستواك أقل من المطلوب" items={m.levelGaps} tone="warn" />
            <p className="mt-3 text-xs text-muted-foreground">الخبرة المطلوبة: <span dir="auto">{m.opportunity.experienceRequirements}</span></p>
            <p className="mt-2 text-sm">{m.explanation}</p>
          </Card></li>)}
        </ol>
        <div className="mt-6 flex flex-wrap gap-3"><Button asChild variant="emerald"><Link to="/learning-path">عرض الفجوات والمسار التعليمي</Link></Button><Button variant="outline" onClick={match} disabled={busy}>إعادة المطابقة</Button></div>
      </>}
  </div>;
}
function SkillRow({ label, items, tone }: { label: string; items: string[]; tone: "good" | "bad" | "warn" | "neutral" }) {
  if (!items.length) return null;
  return <div className="mt-3"><p className="text-xs font-semibold">{label}</p><div className="mt-1 flex flex-wrap gap-1.5">{items.map((s) => <Chip key={s} tone={tone}>{s}</Chip>)}</div></div>;
}
function ImportPanel({ onDone }: { onDone: () => unknown }) {
  const run = useServerFn(importDataset);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({ name: "", source: "", demo: false, text: "", format: "json" as "json" | "csv" });
  async function submit() { setBusy(true); try { const r = await run({ data: form }); toast.success(`تم استيراد ${r.count} فرصة.`); await onDone(); } catch (e) { toast.error(errorText(e)); } finally { setBusy(false); } }
  return <Card className="mt-6"><details><summary className="cursor-pointer font-bold text-brand">استيراد بيانات الفرص (للمشرفين)</summary>
    <div className="mt-4 grid gap-3">
      <p className="text-xs text-muted-foreground">الحقول: opportunityId, title, description, requiredSkills, preferredSkills, experienceRequirements, sector, employmentType. المهارات مصفوفة كائنات {"{"}name, category?, level?{"}"} (في CSV تُكتب كنص JSON).</p>
      <Label htmlFor="ds-name">اسم مجموعة البيانات</Label><Input id="ds-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <Label htmlFor="ds-source">المصدر</Label><Input id="ds-source" value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} />
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.demo} onChange={(e) => setForm({ ...form, demo: e.target.checked })} /> بيانات عرض توضيحي</label>
      <select aria-label="الصيغة" className="h-9 rounded-md border border-input bg-background px-2 text-sm" value={form.format} onChange={(e) => setForm({ ...form, format: e.target.value as "json" | "csv" })}><option value="json">JSON</option><option value="csv">CSV</option></select>
      <input type="file" accept=".json,.csv" aria-label="ملف البيانات" onChange={async (e) => { const f = e.target.files?.[0]; if (f) setForm({ ...form, text: await f.text(), format: f.name.endsWith(".csv") ? "csv" : "json" }); }} />
      <Textarea aria-label="محتوى البيانات" dir="ltr" rows={5} value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} />
      <Button onClick={submit} disabled={busy || !form.name || !form.source || !form.text}>{busy ? "جارٍ الاستيراد…" : "تحقق واستيراد"}</Button>
    </div></details></Card>;
}
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { CATEGORY_LABELS, LEVEL_LABELS, type CandidateSkill } from "@/features/skills-assessment/schema";
import { addAcquiredSkill, updateTaskStatus } from "@/features/journey/journey.functions";
import { errorText, useJourney, useRefreshJourney } from "@/features/journey/useJourney";
import { Card, Chip, Empty, ErrorBox, Loading, PageHeader } from "@/features/journey/ui";

const STATUS = { todo: "لم تبدأ", in_progress: "قيد التنفيذ", done: "منجزة" } as const;
const PRIORITY = { 1: "أولوية عالية", 2: "أولوية متوسطة", 3: "أولوية منخفضة" } as Record<number, string>;

export function LearningPage() {
  const journey = useJourney();
  const update = useServerFn(updateTaskStatus);
  const refresh = useRefreshJourney();
  if (journey.isPending) return <Loading />;
  if (journey.error) return <ErrorBox message={errorText(journey.error)} retry={() => journey.refetch()} />;
  const { tasks, runs } = journey.data;
  const done = tasks.filter((t) => t.status === "done").length;
  async function setStatus(id: string, status: keyof typeof STATUS) { try { await update({ data: { id, status } }); await refresh(); } catch (e) { toast.error(errorText(e)); } }
  return <div>
    <PageHeader eyebrow="الخطوة 3 — ماذا يجب أن أتعلّم؟" title="الفجوات والمسار التعليمي" text="توصيات مبنية على المهارات الناقصة في فرصك الأعلى. إنجاز المهمة لا يضيف المهارة تلقائياً؛ أضفها بنفسك مع دليل ثم أعد المطابقة." />
    {!runs.length ? <Empty text="شغّل المطابقة أولاً لتحديد فجواتك." to="/assessment" action="ابدأ من تقييم المهارات" /> : <>
      <Card className="mt-6"><p className="text-sm font-semibold">التقدّم: {done}/{tasks.length} مهام منجزة</p>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted"><div className="h-full bg-gold" style={{ width: `${tasks.length ? (done / tasks.length) * 100 : 0}%` }} /></div></Card>
      {!tasks.length && <Empty text="لا توجد فجوات في فرصك الحالية." />}
      <ul className="mt-6 grid gap-4 md:grid-cols-2">
        {tasks.map((t) => <li key={t.id}><Card className="h-full">
          <div className="flex items-center justify-between gap-2"><h2 dir="auto" className="font-bold text-brand">{t.skill}</h2><Chip tone={t.priority === 1 ? "bad" : t.priority === 2 ? "warn" : "neutral"}>{PRIORITY[t.priority]}</Chip></div>
          <p className="mt-2 text-sm text-muted-foreground">{t.reason}</p>
          <p className="mt-2 text-sm"><strong>الهدف:</strong> {t.objective}</p>
          <p className="mt-1 text-sm"><strong>مهمة عملية مقترحة:</strong> {t.task}</p>
          <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label={`حالة ${t.skill}`}>{(Object.keys(STATUS) as Array<keyof typeof STATUS>).map((s) => <Button key={s} size="sm" variant={t.status === s ? "emerald" : "outline"} aria-pressed={t.status === s} onClick={() => setStatus(t.id, s)}>{STATUS[s]}</Button>)}</div>
          {t.status === "done" && <AcquireForm skill={t.skill} />}
        </Card></li>)}
      </ul>
      <p className="mt-4 text-xs text-muted-foreground">التوصيات اقتراحات للممارسة وليست دورات معتمدة، ولا تتضمن مدة تقديرية لعدم توفر بيانات تدعمها.</p>
    </>}
  </div>;
}
export function AcquireForm({ skill = "" }: { skill?: string }) {
  const add = useServerFn(addAcquiredSkill);
  const refresh = useRefreshJourney();
  const [form, setForm] = useState<CandidateSkill>({ name: skill, category: "technical", level: "unspecified", evidence: "", source: "acquired" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  async function submit() {
    setError(null);
    if (!form.name.trim() || !form.evidence.trim()) return setError("أدخل اسم المهارة ودليلاً على اكتسابها.");
    setBusy(true);
    try { await add({ data: { ...form, source: "acquired" } }); await refresh(); toast.success("أُضيفت المهارة وأُعيد حساب المطابقة."); setForm({ ...form, evidence: "" }); }
    catch (e) { setError(errorText(e)); } finally { setBusy(false); }
  }
  return <div className="mt-4 grid gap-2 rounded-xl bg-emerald-soft p-3">
    <Label>إضافة مهارة مكتسبة وإعادة المطابقة</Label>
    <Input aria-label="المهارة المكتسبة" dir="auto" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
    <div className="grid grid-cols-2 gap-2">
      <select aria-label="فئة المهارة المكتسبة" className="h-9 rounded-md border border-input bg-background px-2 text-sm" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as CandidateSkill["category"] })}>{Object.entries(CATEGORY_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
      <select aria-label="مستوى المهارة المكتسبة" className="h-9 rounded-md border border-input bg-background px-2 text-sm" value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value as CandidateSkill["level"] })}>{Object.entries(LEVEL_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
    </div>
    <Textarea aria-label="دليل اكتساب المهارة" dir="auto" rows={2} placeholder="ما الذي أنجزته لإثبات المهارة؟" value={form.evidence} onChange={(e) => setForm({ ...form, evidence: e.target.value })} />
    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    <Button size="sm" onClick={submit} disabled={busy}>{busy ? "جارٍ إعادة الحساب…" : "إضافة وإعادة المطابقة"}</Button>
  </div>;
}
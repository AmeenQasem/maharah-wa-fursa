import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Plus, Sparkles, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CATEGORY_LABELS, LEVEL_LABELS, confirmedSkillsSchema, type CandidateSkill } from "@/features/skills-assessment/schema";
import { confirmSkills, extractSkills } from "@/features/journey/journey.functions";
import { errorText, useJourney, useRefreshJourney } from "@/features/journey/useJourney";
import { Card, ErrorBox, Loading, PageHeader } from "@/features/journey/ui";
import { isCvTooShort, MANUAL_SKILLS_MESSAGE } from "@/features/skills-assessment/input";
import { ManualSkillsPicker } from "@/features/skills-assessment/ManualSkillsPicker";

const blank = (): CandidateSkill => ({ name: "", category: "technical", level: "unspecified", evidence: "", source: "manual" });

export function AssessmentPage() {
  const journey = useJourney();
  const [cv, setCv] = useState("");
  const [skills, setSkills] = useState<CandidateSkill[] | null>(null);
  const [model, setModel] = useState<string | null>(null);
  const [busy, setBusy] = useState<"extract" | "confirm" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showPicker, setShowPicker] = useState(false);
  const extract = useServerFn(extractSkills);
  const confirm = useServerFn(confirmSkills);
  const refresh = useRefreshJourney();
  const navigate = useNavigate();
  const list = skills ?? journey.data?.skills ?? [];
  const update = (i: number, patch: Partial<CandidateSkill>) => setSkills(list.map((s, j) => (j === i ? { ...s, ...patch } : s)));

  async function runExtract() {
    setError(null);
    if (isCvTooShort(cv)) { setShowPicker(true); return; }
    setShowPicker(false);
    setBusy("extract");
    try {
      const res = await extract({ data: { cvText: cv } });
      setModel(res.model);
      if (!res.skills.length) setShowPicker(true);
      const existing = list.filter((s) => s.source !== "cv");
      setSkills([...res.skills, ...existing.filter((e) => !res.skills.some((r) => r.name.toLowerCase() === e.name.toLowerCase()))]);
    } catch (e) { setError(errorText(e)); setShowPicker(true); } finally { setBusy(null); }
  }
  async function runConfirm() {
    setError(null);
    const parsed = confirmedSkillsSchema.safeParse(list);
    if (!parsed.success) return setError(parsed.error.issues[0]?.path.length ? "أكمل اسم ودليل كل مهارة (الدليل إلزامي)." : parsed.error.issues[0]?.message ?? "بيانات غير صالحة.");
    setBusy("confirm");
    try {
      const res = await confirm({ data: { skills: parsed.data, cvText: cv.trim() || null, model } });
      await refresh(); setSkills(null);
      toast.success("تم حفظ مهاراتك.");
      await navigate({ to: "/opportunities" });
      if (res.status === "no_dataset") toast.message("لا توجد بيانات فرص مستوردة بعد.");
    } catch (e) { setError(errorText(e)); } finally { setBusy(null); }
  }

  return <div>
    <PageHeader eyebrow="الخطوة 1 — ماذا أعرف؟" title="تقييم المهارات" text="الصق نص سيرتك الذاتية لاستخراج المهارات بالذكاء الاصطناعي، أو أضفها يدوياً. راجع كل مهارة ودليلها ثم أكّدها." />
    {journey.isPending && <Loading />}
    {journey.error && <ErrorBox message={errorText(journey.error)} retry={() => journey.refetch()} />}
    <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.3fr]">
      <Card>
        <Label htmlFor="cv">نص السيرة الذاتية (CV)</Label>
        <Textarea id="cv" dir="auto" value={cv} onChange={(e) => setCv(e.target.value)} rows={12} maxLength={20000} className="mt-2" placeholder="الصق نص سيرتك الذاتية هنا…" />
        <Button className="mt-3 w-full" variant="emerald" onClick={runExtract} disabled={busy !== null}><Sparkles /> {busy === "extract" ? "جارٍ الاستخراج…" : "استخراج المهارات"}</Button>
        <p className="mt-3 text-xs text-muted-foreground">كل مهارة مستخرجة تستند إلى اقتباس حرفي من نصك. يُقدّر المستوى من مدة الممارسة أو إنجاز ملموس؛ أوصاف مثل «خبير» وحدها تعني مستوى «غير محدد». هذا تقدير وليس شهادة معتمدة.</p>
      </Card>
      <Card>
        <div className="flex items-center justify-between gap-2"><h2 className="font-bold text-brand">المهارات للمراجعة ({list.length})</h2>
          <Button size="sm" variant="outline" onClick={() => setSkills([...list, blank()])}><Plus /> إضافة يدوية</Button></div>
        {!list.length && <p className="mt-4 text-sm text-muted-foreground">لا توجد مهارات بعد.</p>}
        {showPicker && <>
          <p role="status" className="mt-4 text-sm font-semibold text-brand">{MANUAL_SKILLS_MESSAGE}</p>
          <ManualSkillsPicker skills={list} onChange={setSkills} disabled={busy !== null} />
        </>}
        <ul className="mt-4 grid gap-3">
          {list.map((s, i) => <li key={i} className="grid gap-2 rounded-xl border border-border p-3">
            <div className="flex gap-2"><Input aria-label="اسم المهارة" dir="auto" value={s.name} placeholder="اسم المهارة" onChange={(e) => update(i, { name: e.target.value })} />
              <Button size="icon" variant="ghost" aria-label={`حذف ${s.name || "المهارة"}`} onClick={() => setSkills(list.filter((_, j) => j !== i))}><Trash2 /></Button></div>
            <div className="grid grid-cols-2 gap-2">
              <select aria-label="الفئة" className="h-9 rounded-md border border-input bg-background px-2 text-sm" value={s.category} onChange={(e) => update(i, { category: e.target.value as CandidateSkill["category"] })}>{Object.entries(CATEGORY_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
              <select aria-label="المستوى" className="h-9 rounded-md border border-input bg-background px-2 text-sm" value={s.level} onChange={(e) => update(i, { level: e.target.value as CandidateSkill["level"] })}>{Object.entries(LEVEL_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
            </div>
            <Textarea aria-label="الدليل الداعم" dir="auto" rows={2} value={s.evidence} placeholder="الدليل الداعم (مثال: مشروع أو خبرة)" onChange={(e) => update(i, { evidence: e.target.value })} />
            <p className="text-xs text-muted-foreground">المصدر: {s.source === "cv" ? "مستخرج من السيرة الذاتية" : s.source === "acquired" ? "مهارة مكتسبة (تصريح ذاتي)" : "إدخال يدوي (تصريح ذاتي)"}</p>
          </li>)}
        </ul>
        {error && <ErrorBox message={error} />}
        <Button className="mt-4 w-full" size="lg" onClick={runConfirm} disabled={busy !== null || !list.length}>{busy === "confirm" ? "جارٍ الحفظ والمطابقة…" : "تأكيد المهارات ومطابقة الفرص"}</Button>
      </Card>
    </div>
  </div>;
}
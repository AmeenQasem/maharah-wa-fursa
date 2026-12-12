import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { canonicalSkill, confirmedSkillsSchema, skillSchema, type CandidateSkill } from "@/features/skills-assessment/schema";
import { cvTextSchema } from "@/features/skills-assessment/input";
import { opportunitySchema, rankedMatchSchema, type RankedMatch } from "@/services/matching/contracts";
import { LOCAL_METHOD } from "@/services/matching/local";
import { recommendLearning } from "@/services/learning/recommendations";

type Ctx = { supabase: any; userId: string };
async function requireRole(ctx: Ctx, roles: Array<"job_seeker" | "admin">) {
  for (const role of roles) { const { data } = await ctx.supabase.rpc("has_role", { _user_id: ctx.userId, _role: role }); if (data === true) return; }
  throw new Error("غير مصرح لك بهذا الإجراء.");
}
const fail = (error: unknown, message: string): never => { if (error) { console.error(message, error); throw new Error(message); } throw new Error(message); };

export const extractSkills = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ cvText: cvTextSchema }).parse(d))
  .handler(async ({ data, context }) => {
    await requireRole(context, ["job_seeker", "admin"]);
    const { consumeAiQuota } = await import("@/services/ai/quota");
    await consumeAiQuota(context.supabase, "skill_extraction");
    const { extractSkillsWithAi, EXTRACTION_MODEL } = await import("@/services/ai/skills.server");
    return { skills: await extractSkillsWithAi(data.cvText), model: EXTRACTION_MODEL };
  });

export const confirmSkills = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ skills: confirmedSkillsSchema, cvText: z.string().max(20000).nullable(), model: z.string().max(100).nullable() }).parse(d))
  .handler(async ({ data, context }) => {
    await requireRole(context, ["job_seeker", "admin"]);
    const { data: assessment, error } = await context.supabase.from("skill_assessments").insert({ user_id: context.userId, cv_text: data.cvText, extraction_model: data.model }).select("id").single();
    if (error || !assessment) fail(error, "تعذّر حفظ التقييم.");
    const { error: saveError } = await context.supabase.rpc("replace_my_skills", { _assessment_id: assessment!.id, _skills: data.skills.map((s) => ({ ...s, canonical: canonicalSkill(s.name) })) });
    if (saveError) fail(saveError, "تعذّر حفظ المهارات.");
    return runMatchingFor(context);
  });

async function loadSkills(ctx: Ctx): Promise<CandidateSkill[]> {
  const { data, error } = await ctx.supabase.from("candidate_skills").select("name, category, level, evidence, source").order("created_at");
  if (error) fail(error, "تعذّر تحميل المهارات.");
  return z.array(skillSchema).parse(data ?? []);
}

async function runMatchingFor(ctx: Ctx) {
  const skills = await loadSkills(ctx);
  if (!skills.length) throw new Error("أكّد مهاراتك أولاً.");
  const { data: dataset, error } = await ctx.supabase.from("opportunity_datasets").select("id").eq("is_active", true).maybeSingle();
  if (error) fail(error, "تعذّر تحميل بيانات الفرص.");
  if (!dataset) return { status: "no_dataset" as const };
  const { data: rows, error: rowError } = await ctx.supabase.from("opportunities").select("*").eq("dataset_id", dataset.id);
  if (rowError) fail(rowError, "تعذّر تحميل الفرص.");
  if (!rows?.length) return { status: "no_dataset" as const };
  const opportunities = rows.map((r: any) => opportunitySchema.parse({ opportunityId: r.external_id, title: r.title, description: r.description, requiredSkills: r.required_skills, preferredSkills: r.preferred_skills, experienceRequirements: r.experience_requirements, sector: r.sector, employmentType: r.employment_type }));
  const { localProvider } = await import("@/services/matching/local.server");
  const results = await localProvider.recommendOpportunities({ candidateId: ctx.userId, skills, experience: "", preferences: { workModes: [], locations: [] } }, opportunities);
  const { data: run, error: runError } = await ctx.supabase.from("matching_runs").insert({ user_id: ctx.userId, dataset_id: dataset.id, provider: localProvider.name, method: LOCAL_METHOD, skills_snapshot: skills, results }).select("id").single();
  if (runError || !run) fail(runError, "تعذّر حفظ نتائج المطابقة.");
  const recs = recommendLearning(results);
  const have = new Set(skills.map((s) => canonicalSkill(s.name)));
  const { data: existing } = await ctx.supabase.from("learning_tasks").select("id, canonical_skill");
  const stale = (existing ?? []).filter((t: any) => have.has(t.canonical_skill) || !recs.some((r) => canonicalSkill(r.skill) === t.canonical_skill) ).map((t: any) => t.id);
  // Only remove tasks that are no longer gaps and were never started; completed history stays.
  if (stale.length) await ctx.supabase.from("learning_tasks").delete().in("id", stale).eq("status", "todo");
  if (recs.length) {
    const { error: taskError } = await ctx.supabase.from("learning_tasks").upsert(recs.map((r) => ({ user_id: ctx.userId, run_id: run!.id, skill: r.skill, canonical_skill: canonicalSkill(r.skill), priority: r.priority, reason: r.reason, objective: r.objective, task: r.task })), { onConflict: "user_id,canonical_skill", ignoreDuplicates: false });
    if (taskError) fail(taskError, "تعذّر حفظ المسار التعليمي.");
  }
  return { status: "ok" as const };
}

export const rerunMatching = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  await requireRole(context, ["job_seeker", "admin"]);
  return runMatchingFor(context);
});

export const addAcquiredSkill = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => skillSchema.extend({ source: z.literal("acquired") }).parse(d))
  .handler(async ({ data, context }) => {
    await requireRole(context, ["job_seeker", "admin"]);
    const { error } = await context.supabase.from("candidate_skills").upsert({ user_id: context.userId, name: data.name, canonical_name: canonicalSkill(data.name), category: data.category, level: data.level, evidence: data.evidence, source: "acquired" }, { onConflict: "user_id,canonical_name" });
    if (error) fail(error, "تعذّر إضافة المهارة.");
    return runMatchingFor(context);
  });

export const updateTaskStatus = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ id: z.string().uuid(), status: z.enum(["todo", "in_progress", "done"]) }).parse(d))
  .handler(async ({ data, context }) => {
    await requireRole(context, ["job_seeker", "admin"]);
    const { data: rows, error } = await context.supabase.from("learning_tasks").update({ status: data.status, updated_at: new Date().toISOString() }).eq("id", data.id).select("id");
    if (error || !rows?.length) fail(error, "تعذّر تحديث المهمة.");
    return { ok: true };
  });

export type RunRecord = { id: string; createdAt: string; provider: string; method: string; skills: CandidateSkill[]; results: RankedMatch[] };
export const getJourney = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  await requireRole(context, ["job_seeker", "admin"]);
  const skills = await loadSkills(context);
  const [datasetQ, runsQ, tasksQ, adminQ] = await Promise.all([
    context.supabase.from("opportunity_datasets").select("id, name, source, is_demonstration, created_at").eq("is_active", true).maybeSingle(),
    context.supabase.from("matching_runs").select("id, created_at, provider, method, dataset_id, skills_snapshot, results").order("created_at").limit(50),
    context.supabase.from("learning_tasks").select("id, skill, priority, reason, objective, task, status").order("priority").order("skill"),
    context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" }),
  ]);
  if (datasetQ.error || runsQ.error || tasksQ.error) fail(datasetQ.error ?? runsQ.error ?? tasksQ.error, "تعذّر تحميل بيانات رحلتك.");
  const dataset = datasetQ.data;
  const runs: RunRecord[] = (runsQ.data ?? []).filter((r: any) => !dataset || r.dataset_id === dataset.id).map((r: any) => ({ id: r.id, createdAt: r.created_at, provider: r.provider, method: r.method, skills: z.array(skillSchema).parse(r.skills_snapshot), results: z.array(rankedMatchSchema).parse(r.results) }));
  return { skills, dataset: dataset ? { name: dataset.name as string, source: dataset.source as string, demo: dataset.is_demonstration as boolean } : null, runs,
    tasks: (tasksQ.data ?? []) as Array<{ id: string; skill: string; priority: number; reason: string; objective: string; task: string; status: "todo" | "in_progress" | "done" }>, isAdmin: adminQ.data === true };
});

export const importDataset = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ name: z.string().trim().min(1).max(200), source: z.string().trim().min(1).max(500), demo: z.boolean(), format: z.enum(["json", "csv"]), text: z.string().min(2).max(2000000) }).parse(d))
  .handler(async ({ data, context }) => {
    await requireRole(context, ["admin"]);
    const { parseDataset } = await import("@/services/matching/import");
    let rows;
    try { rows = parseDataset(data.text, data.format); } catch (e) { throw new Error(e instanceof z.ZodError ? `بيانات غير صالحة: ${e.issues.slice(0, 3).map((i) => `${i.path.join(".")} ${i.message}`).join("؛ ")}` : e instanceof Error ? e.message : "ملف غير صالح."); }
    const { error } = await context.supabase.rpc("import_opportunity_dataset", { _name: data.name, _source: data.source, _demo: data.demo, _rows: rows });
    if (error) fail(error, "تعذّر استيراد البيانات.");
    return { count: rows.length };
  });
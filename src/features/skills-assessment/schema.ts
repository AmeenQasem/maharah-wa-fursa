import { z } from "zod";

export const categorySchema = z.enum(["technical", "professional", "language", "personal", "managerial"]);
export const levelSchema = z.enum(["beginner", "intermediate", "advanced", "unspecified"]);
export const skillSchema = z.object({
  name: z.string().trim().min(1).max(100), category: categorySchema,
  level: levelSchema, evidence: z.string().trim().min(1).max(1500),
  source: z.enum(["cv", "manual", "acquired"]),
});
export type CandidateSkill = z.infer<typeof skillSchema>;
export const CATEGORY_LABELS = { technical: "تقنية", professional: "مهنية", language: "لغوية", personal: "شخصية", managerial: "إدارية" };
export const LEVEL_LABELS = { beginner: "مبتدئ", intermediate: "متوسط", advanced: "متقدم", unspecified: "غير محدد" };
/** Conservative aliases, not fuzzy matching or inferred skills. */
const aliases: Record<string, string> = { "js": "javascript", "ts": "typescript", "react.js": "react", "reactjs": "react", "node.js": "nodejs", "node js": "nodejs", "powerbi": "power bi", "ms excel": "excel", "microsoft excel": "excel", ...accountingAliases() };

/**
 * Accounting & finance track (roadmap path B): exact Arabic/English names of the same skill only.
 * Ambiguous abbreviations (e.g. "ar", "ap") and product names that are also common words are deliberately excluded.
 */
function accountingAliases(): Record<string, string> {
  const groups: Record<string, string[]> = {
    "excel": ["اكسل", "إكسل", "مايكروسوفت اكسل", "مايكروسوفت إكسل"],
    "المحاسبة": ["محاسبة", "accounting"],
    "المحاسبة المالية": ["financial accounting"],
    "قيود اليومية": ["القيود اليومية", "journal entries", "journal entry"],
    "التسويات البنكية": ["تسوية البنوك", "التسوية البنكية", "المطابقات البنكية", "bank reconciliation", "bank reconciliations"],
    "الذمم المدينة": ["accounts receivable"],
    "الذمم الدائنة": ["accounts payable"],
    "الإقفال الشهري": ["الاقفال الشهري", "month-end close", "month end close"],
    "الإقفال السنوي": ["الاقفال السنوي", "year-end close", "year end close"],
    "القوائم المالية": ["إعداد القوائم المالية", "اعداد القوائم المالية", "financial statements"],
    "ifrs": ["المعايير الدولية للتقرير المالي", "المعايير الدولية لإعداد التقارير المالية"],
    "ضريبة القيمة المضافة": ["vat", "value added tax"],
    "الزكاة": ["zakat"],
    "الأصول الثابتة": ["الاصول الثابتة", "fixed assets"],
    "الإهلاك": ["الاهلاك", "depreciation"],
    "الرواتب": ["مسير الرواتب", "payroll"],
    "إعداد الموازنات": ["اعداد الموازنات", "الموازنات التقديرية", "budgeting"],
    "التحليل المالي": ["financial analysis"],
    "المراجعة الداخلية": ["التدقيق الداخلي", "internal audit"],
    "quickbooks": ["كويك بوكس"],
    "odoo": ["أودو", "اودو"],
    "daftra": ["دفترة"],
  };
  const map: Record<string, string> = {};
  for (const [canonical, names] of Object.entries(groups)) for (const name of names) map[name.normalize("NFKC").toLocaleLowerCase("en")] = canonical;
  return map;
}
export function canonicalSkill(name: string) {
  const normalized = name.normalize("NFKC").trim().toLocaleLowerCase("en").replace(/\s+/g, " ");
  return aliases[normalized] ?? normalized;
}
export const confirmedSkillsSchema = z.array(skillSchema).min(1).max(100).superRefine((skills, ctx) => {
  const ids = skills.map((s) => canonicalSkill(s.name));
  if (new Set(ids).size !== ids.length) ctx.addIssue({ code: "custom", message: "احذف المهارات المكررة قبل التأكيد." });
});
const aiOutputSchema = z.object({ skills: z.array(skillSchema.omit({ source: true }).extend({
  // Unlike manual evidence, AI quotes must not be trimmed or otherwise rewritten.
  evidence: z.string().min(1).max(1500).refine((quote) => quote.trim().length > 0),
})).max(100) });

const levelFromYears = (years: number): CandidateSkill["level"] => years < 1 ? "beginner" : years <= 3 ? "intermediate" : "advanced";

function durationLevel(evidence: string): CandidateSkill["level"] | null {
  const text = evidence.toLowerCase().replace(/[٠-٩]/g, (n) => String(n.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (n) => String(n.charCodeAt(0) - 0x06f0)).replace(/٫/g, ".")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/سنتين|سنتان|عامين|عامان/g, "2 سنوات")
    .replace(/(?:سنة|عام)\s+واحد[ةه]?/g, "1 سنوات")
    .replace(/ثلاث(?:ة)?\s+(سنوات|أعوام)/g, "3 سنوات")
    .replace(/أربع(?:ة)?\s+(سنوات|أعوام)/g, "4 سنوات")
    .replace(/خمس(?:ة)?\s+(سنوات|أعوام)/g, "5 سنوات")
    .replace(/ست(?:ة)?\s+(أشهر|شهور)/g, "6 أشهر");
  const durations = [...text.matchAll(/(?:(less than|under|more than|over|أقل من|اكثر من|أكثر من)\s+)?(\d+(?:\.\d+)?)(?:\s*(?:–|-|to|إلى)\s*(\d+(?:\.\d+)?))?\s*(years?|months?|سنة|سنوات|عام|أعوام|أشهر|شهور|شهر)(?![\p{L}])/gu)];
  if (!durations.length) return null;
  const levels = durations.map((match) => {
    const unit = match[4] ?? "";
    const divisor = /month|أشهر|شهور|شهر/u.test(unit) ? 12 : 1;
    const years = Number(match[2]) / divisor;
    const relation = match[1];
    if (relation) {
      if (/less|under|أقل/u.test(relation)) return years <= 1 ? "beginner" : "unspecified";
      return years >= 3 ? "advanced" : "unspecified";
    }
    const level = levelFromYears(years);
    return match[3] && levelFromYears(Number(match[3]) / divisor) !== level ? "unspecified" : level;
  });
  // Conflicting durations or ranges crossing a boundary cannot justify a level.
  return new Set(levels).size === 1 ? levels[0] ?? "unspecified" : "unspecified";
}

function hasConcreteAchievement(evidence: string) {
  // A completed action with an outcome can support the model's assessment;
  // adjectives, proficiency claims, and a skill name alone cannot.
  return /\b(?:built|developed|delivered|implemented|completed|created|launched|designed|increased|reduced)\s+\S+/iu.test(evidence)
    || /(?:أنجزت|انجزت|نفذت|نفّذت|صممت|صمّمت|طورت|طوّرت|بنيت|أطلقت|اطلقت|سلمت|سلّمت|خيطت|فصّلت|حققت|حقّقت)\s+\S+/u.test(evidence);
}

export function validateExtraction(value: unknown, cv: string): CandidateSkill[] {
  const parsed = aiOutputSchema.parse(value);
  return parsed.skills.map((skill) => {
    if (!cv.includes(skill.evidence)) throw new Error("أعاد التحليل دليلاً غير موجود في النص. راجع المهارات يدوياً.");
    const level = durationLevel(skill.evidence) ?? (hasConcreteAchievement(skill.evidence) ? skill.level : "unspecified");
    return { ...skill, level, source: "cv" as const };
  }).filter((s, i, list) => list.findIndex((item) => canonicalSkill(item.name) === canonicalSkill(s.name)) === i);
}
import { z } from "zod";
import { canonicalSkill, categorySchema, levelSchema } from "@/features/skills-assessment/schema";

export const requirementSchema = z.object({ name: z.string().trim().min(1).max(100), category: categorySchema.default("technical"), level: levelSchema.default("unspecified") });
export const opportunitySchema = z.object({
  opportunityId: z.string().trim().min(1).max(100), title: z.string().trim().min(1).max(250), description: z.string().trim().min(1).max(10000),
  requiredSkills: z.array(requirementSchema).max(100), preferredSkills: z.array(requirementSchema).max(100),
  experienceRequirements: z.string().trim().min(1).max(2000), sector: z.string().trim().min(1).max(200), employmentType: z.string().trim().min(1).max(100),
}).superRefine((o, ctx) => {
  if (!o.requiredSkills.length && !o.preferredSkills.length) ctx.addIssue({ code: "custom", message: "يلزم تحديد مهارة مطلوبة أو مفضلة واحدة على الأقل." });
});
export type Opportunity = z.infer<typeof opportunitySchema>;
export const datasetSchema = z.array(opportunitySchema).min(1).max(500).superRefine((rows, ctx) => {
  if (new Set(rows.map((r) => r.opportunityId)).size !== rows.length) ctx.addIssue({ code: "custom", message: "معرّفات الفرص مكررة." });
});
export const rankedMatchSchema = z.object({
  opportunity: opportunitySchema, score: z.number().min(0).max(100), matchedSkills: z.array(z.string()),
  missingRequired: z.array(z.string()), missingPreferred: z.array(z.string()), unknownLevels: z.array(z.string()), levelGaps: z.array(z.string()), explanation: z.string(),
});
export type RankedMatch = z.infer<typeof rankedMatchSchema>;
export function uniqueRequirements(items: Opportunity["requiredSkills"]) {
  return items.filter((item, i) => items.findIndex((s) => canonicalSkill(s.name) === canonicalSkill(item.name)) === i);
}
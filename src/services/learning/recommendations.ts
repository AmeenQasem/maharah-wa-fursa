import type { RankedMatch } from "@/services/matching/contracts";
import { canonicalSkill } from "@/features/skills-assessment/schema";
export interface LearningRecommendation { skill: string; priority: number; reason: string; objective: string; task: string; }
export function recommendLearning(matches: RankedMatch[]): LearningRecommendation[] {
  const map = new Map<string, LearningRecommendation>();
  for (const match of matches) {
    for (const [names, priority, reason] of [[match.missingRequired, 1, "مهارة مطلوبة غير مضافة"], [match.levelGaps, 2, "المستوى المصرّح به أقل من المطلوب"], [match.unknownLevels, 2, "تحتاج إلى توثيق مستوى المهارة"], [match.missingPreferred, 3, "مهارة مفضلة تحسّن التغطية"]] as const) {
      for (const skill of names) {
        const id = canonicalSkill(skill); const existing = map.get(id);
        if (!existing || priority < existing.priority) map.set(id, { skill, priority, reason: `${reason} لفرصة «${match.opportunity.title}».`, objective: `طبّق ${skill} على مشكلة عملية مرتبطة بمتطلبات الفرصة.`, task: `أنجز مشروعاً صغيراً باستخدام ${skill}، ثم أضف وصفاً لما طبّقته ودليلاً على النتيجة.` });
      }
    }
  }
  return [...map.values()].sort((a, b) => a.priority - b.priority || a.skill.localeCompare(b.skill)).slice(0, 12);
}
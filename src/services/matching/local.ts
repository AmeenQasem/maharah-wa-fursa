import type { CandidateSkill } from "@/features/skills-assessment/schema";
import { canonicalSkill } from "@/features/skills-assessment/schema";
import { opportunitySchema, rankedMatchSchema, uniqueRequirements, type Opportunity, type RankedMatch } from "./contracts";

export const LOCAL_METHOD = "skill-coverage-80-20-v1";
const levels = { unspecified: 0, beginner: 1, intermediate: 2, advanced: 3 };
export function scoreOpportunity(skills: CandidateSkill[], input: Opportunity): RankedMatch {
  const opportunity = opportunitySchema.parse(input);
  const required = uniqueRequirements(opportunity.requiredSkills);
  const preferred = uniqueRequirements(opportunity.preferredSkills).filter((s) => !required.some((r) => canonicalSkill(r.name) === canonicalSkill(s.name)));
  const candidate = new Map(skills.map((s) => [canonicalSkill(s.name), s]));
  const present = (name: string) => candidate.has(canonicalSkill(name));
  const coverage = (list: typeof required) => list.length ? list.filter((s) => present(s.name)).length / list.length : 0;
  const rw = required.length ? preferred.length ? 0.8 : 1 : 0;
  const pw = preferred.length ? required.length ? 0.2 : 1 : 0;
  const all = [...required, ...preferred];
  const missingRequired = required.filter((s) => !present(s.name)).map((s) => s.name);
  const missingPreferred = preferred.filter((s) => !present(s.name)).map((s) => s.name);
  return rankedMatchSchema.parse({ opportunity, score: Math.round((coverage(required) * rw + coverage(preferred) * pw) * 10000) / 100,
    matchedSkills: all.filter((s) => present(s.name)).map((s) => s.name), missingRequired, missingPreferred,
    unknownLevels: all.filter((s) => present(s.name) && candidate.get(canonicalSkill(s.name))?.level === "unspecified").map((s) => s.name),
    levelGaps: all.filter((s) => { const c = candidate.get(canonicalSkill(s.name)); return c && c.level !== "unspecified" && levels[c.level] < levels[s.level]; }).map((s) => s.name),
    explanation: `تغطية المهارات المطلوبة: ${required.filter((s) => present(s.name)).length}/${required.length}، والمفضلة: ${preferred.filter((s) => present(s.name)).length}/${preferred.length}. الدرجة تقيس وجود المهارات المصرّح بها، وليست ضماناً للتوظيف أو إثباتاً للكفاءة.`,
  });
}
export function rankOpportunities(skills: CandidateSkill[], opportunities: Opportunity[]) {
  return opportunities.map((o) => scoreOpportunity(skills, o)).sort((a, b) => b.score - a.score || a.opportunity.opportunityId.localeCompare(b.opportunity.opportunityId, "en")).slice(0, 3);
}
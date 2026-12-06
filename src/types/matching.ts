/**
 * Provider-neutral matching contracts used by the UI.
 * These are OUR internal shapes. The Omaima adapter will translate them to/from
 * Omaima's real API once its contract is shared — nothing here assumes that contract.
 */
import type { CandidateSkill } from "@/features/skills-assessment/schema";
export interface CandidateCompetencyInput {
  candidateId: string;
  skills: CandidateSkill[];
  experience: string;
  preferences: { workModes: Array<"onsite" | "remote" | "hybrid" | "freelance">; locations: string[] };
}

export interface OpportunityRequirementInput {
  opportunityId: string;
  requiredSkills: Array<{ skillId: string; minLevel: number; weight: number }>;
}

export interface MatchExplanation {
  summary: string;
  factors: Array<{ label: string; impact: "positive" | "negative" | "neutral" }>;
}

export interface SkillGap {
  skillId: string;
  currentLevel: number;
  requiredLevel: number;
}

export interface MatchResult {
  candidateId: string;
  opportunityId: string;
  score: number; // 0..1, provided by the engine — never computed in the UI
  explanation: MatchExplanation;
  gaps: SkillGap[];
}

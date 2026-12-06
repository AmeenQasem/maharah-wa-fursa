import type { CandidateCompetencyInput } from "@/types/matching";
import type { Opportunity, RankedMatch } from "./contracts";

/**
 * Integration boundary for any matching engine (Omaima first).
 * UI and feature code depend on this interface only, so the provider can be swapped.
 * Implementations must run server-side (createServerFn) — never call the engine from the browser.
 */
export interface MatchingProvider {
  readonly name: string;
  /** Recommended opportunities for a candidate, with scores, explanations and gaps. */
  recommendOpportunities(
    candidate: CandidateCompetencyInput,
    opportunities: Opportunity[],
  ): Promise<RankedMatch[]>;
  /** Score one candidate against one opportunity. */
  scoreMatch(
    candidate: CandidateCompetencyInput,
    opportunity: Opportunity,
  ): Promise<RankedMatch>;
}

export class MatchingNotConfiguredError extends Error {
  constructor(provider: string) {
    super(`Matching provider "${provider}" is not configured yet.`);
    this.name = "MatchingNotConfiguredError";
  }
}

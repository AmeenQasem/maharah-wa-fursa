import { MatchingNotConfiguredError, type MatchingProvider } from "./provider";

/**
 * Omaima (أميمة) adapter — PLACEHOLDER.
 * Omaima's API contract has not been shared yet, so no endpoint, payload or auth scheme
 * is assumed. When it is available:
 *  1. Store its credentials as a server secret (e.g. OMAIMA_API_KEY) — never in client code.
 *  2. Map our internal types (src/types/matching.ts) to Omaima's request/response here.
 *  3. Expose results to the UI through a createServerFn in the opportunity-matching feature.
 */
export const omaimaProvider: MatchingProvider = {
  name: "omaima",
  async recommendOpportunities() {
    throw new MatchingNotConfiguredError("omaima");
  },
  async scoreMatch() {
    throw new MatchingNotConfiguredError("omaima");
  },
};

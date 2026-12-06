import type { MatchingProvider } from "./provider";
import { rankOpportunities, scoreOpportunity } from "./local";

export const localProvider: MatchingProvider = {
  name: "local", async recommendOpportunities(candidate, opportunities) { return rankOpportunities(candidate.skills, opportunities); },
  async scoreMatch(candidate, opportunity) { return scoreOpportunity(candidate.skills, opportunity); },
};
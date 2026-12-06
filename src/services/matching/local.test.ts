import { describe, expect, it } from "vitest";
import type { CandidateSkill } from "@/features/skills-assessment/schema";
import { validateExtraction } from "@/features/skills-assessment/schema";
import { rankOpportunities, scoreOpportunity } from "./local";
import type { Opportunity } from "./contracts";
import { recommendLearning } from "@/services/learning/recommendations";

// Fictional test fixtures only.
const job = (id: string, req: string[], pref: string[] = []): Opportunity => ({ opportunityId: id, title: `Test ${id}`, description: "Fixture", requiredSkills: req.map((name) => ({ name, category: "technical", level: "unspecified" })), preferredSkills: pref.map((name) => ({ name, category: "technical", level: "unspecified" })), experienceRequirements: "None", sector: "Test", employmentType: "Test" });
const skill = (name: string, level: CandidateSkill["level"] = "unspecified"): CandidateSkill => ({ name, category: "technical", level, evidence: "x", source: "manual" });

describe("local matching v1", () => {
  it("weights required 80% and preferred 20%", () => expect(scoreOpportunity([skill("Excel")], job("A", ["Excel", "SQL"], ["Power BI"])).score).toBe(40));
  it("uses full weight when only required skills exist", () => expect(scoreOpportunity([skill("Excel")], job("A", ["Excel", "SQL"])).score).toBe(50));
  it("recalculates from the same method when a skill is added", () => {
    const o = job("A", ["Excel", "SQL"], ["Power BI"]);
    expect(scoreOpportunity([skill("Excel"), skill("Power BI")], o).score).toBe(60);
  });
  it("separates missing required from preferred", () => {
    const r = scoreOpportunity([skill("Excel")], job("A", ["Excel", "SQL"], ["Power BI"]));
    expect(r.missingRequired).toEqual(["SQL"]);
    expect(r.missingPreferred).toEqual(["Power BI"]);
  });
  it("treats an unknown level as present, not missing", () => {
    const r = scoreOpportunity([skill("SQL")], job("A", ["SQL"]));
    expect(r.missingRequired).toEqual([]);
    expect(r.unknownLevels).toEqual(["SQL"]);
  });
  it("matches curated aliases only", () => expect(scoreOpportunity([skill("JS")], job("A", ["JavaScript"])).score).toBe(100));
  it("returns at most three, ranked with stable ties", () => {
    const ranked = rankOpportunities([skill("Excel")], [job("D", ["SQL"]), job("C", ["Excel"]), job("B", ["Excel", "SQL"]), job("A", ["Excel"])]);
    expect(ranked.map((r) => r.opportunity.opportunityId)).toEqual(["A", "C", "B"]);
  });
  it("prioritizes missing required skills in learning", () => {
    const recs = recommendLearning([scoreOpportunity([skill("Excel")], job("A", ["Excel", "SQL"], ["Power BI"]))]);
    expect(recs.map((r) => [r.skill, r.priority])).toEqual([["SQL", 1], ["Excel", 2], ["Power BI", 3]]);
  });
});
describe("AI extraction validation", () => {
  const cv = "Built dashboards in Excel. Advanced SQL user.";
  it("rejects evidence not present in the CV", () => expect(() => validateExtraction({ skills: [{ name: "Python", category: "technical", level: "unspecified", evidence: "Wrote Python" }] }, cv)).toThrow());
  it("accepts a level supported by a completed achievement", () => expect(validateExtraction({ skills: [{ name: "Excel", category: "technical", level: "intermediate", evidence: "Built dashboards in Excel" }] }, cv)[0]?.level).toBe("intermediate"));
  it("rejects self-described levels alone", () => expect(validateExtraction({ skills: [{ name: "SQL", category: "technical", level: "advanced", evidence: "Advanced SQL user" }] }, cv)[0]?.level).toBe("unspecified"));
});
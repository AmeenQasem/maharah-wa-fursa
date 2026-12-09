import { describe, expect, it } from "vitest";
import { canonicalSkill, confirmedSkillsSchema } from "./schema";
import { COMMON_SKILLS, searchCommonSkills } from "./common-skills";
import { scoreOpportunity } from "@/services/matching/local";

const skill = (name: string) => ({
  name,
  category: "professional" as const,
  level: "unspecified" as const,
  evidence: "تصريح ذاتي",
  source: "manual" as const,
});

describe("accounting & finance taxonomy", () => {
  it.each([
    ["إكسل", "excel"],
    ["اكسل", "excel"],
    ["Microsoft Excel", "excel"],
    ["Bank Reconciliation", "التسويات البنكية"],
    ["تسوية البنوك", "التسويات البنكية"],
    ["Journal Entries", "قيود اليومية"],
    ["VAT", "ضريبة القيمة المضافة"],
    ["Zakat", "الزكاة"],
    ["Month-End Close", "الإقفال الشهري"],
    ["الاهلاك", "الإهلاك"],
    ["Accounts Payable", "الذمم الدائنة"],
    ["المعايير الدولية للتقرير المالي", "ifrs"],
    ["كويك بوكس", "quickbooks"],
  ])("maps %s to %s", (input, expected) => {
    expect(canonicalSkill(input)).toBe(expected);
    expect(canonicalSkill(expected)).toBe(expected);
  });

  it("does not map ambiguous abbreviations", () => {
    expect(canonicalSkill("AR")).toBe("ar");
    expect(canonicalSkill("AP")).toBe("ap");
  });

  it("treats Arabic and English names of one skill as duplicates on confirmation", () => {
    expect(confirmedSkillsSchema.safeParse([skill("Excel"), skill("إكسل")]).success).toBe(false);
    expect(confirmedSkillsSchema.safeParse([skill("Excel"), skill("الزكاة")]).success).toBe(true);
  });

  it("matches an Arabic CV skill against an English job requirement", () => {
    const result = scoreOpportunity([skill("التسويات البنكية"), skill("إكسل")], {
      opportunityId: "acc-1",
      title: "محاسب مبتدئ",
      description: "وظيفة اختبارية لاختبار المطابقة فقط.",
      requiredSkills: [
        { name: "Bank Reconciliation", category: "professional", level: "beginner" },
        { name: "Excel", category: "technical", level: "beginner" },
        { name: "VAT", category: "professional", level: "beginner" },
      ],
      preferredSkills: [],
      experienceRequirements: "حديث تخرج",
      sector: "المحاسبة",
      employmentType: "دوام كامل",
    });
    expect(result.matchedSkills).toEqual(["Bank Reconciliation", "Excel"]);
    expect(result.missingRequired).toEqual(["VAT"]);
  });

  it("offers accounting skills in the manual picker without duplicates", () => {
    expect(searchCommonSkills("التسويات").map((s) => s.name)).toEqual(["التسويات البنكية"]);
    const ids = COMMON_SKILLS.map((s) => canonicalSkill(s.name));
    expect(new Set(ids).size).toBe(ids.length);
  });
});

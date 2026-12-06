import { describe, expect, it } from "vitest";
import { cvCharacterCount, cvTextSchema, isCvTooShort } from "./input";
import { manualPickerSkill, searchCommonSkills } from "./common-skills";
import { confirmedSkillsSchema, validateExtraction } from "./schema";

describe("CV input validation", () => {
  it("accepts exactly three characters", () => expect(cvTextSchema.parse("  SQL  ")).toBe("SQL"));
  it("rejects fewer than three trimmed characters", () => {
    expect(cvTextSchema.safeParse(" أب ").success).toBe(false);
    expect(isCvTooShort("   ")).toBe(true);
  });
  it("accepts three Arabic characters", () => expect(cvTextSchema.safeParse("فنن").success).toBe(true));
  it("counts the supplied Arabic tailoring description correctly", () => {
    const cv = "أخيط ملابس نسائية وأفصّل حسب المقاس من البيت";
    expect(cvCharacterCount(cv)).toBe(44);
    expect(cvTextSchema.parse(cv)).toBe(cv);
    expect(validateExtraction({ skills: [{ name: "الخياطة", category: "professional", level: "unspecified", evidence: "أخيط ملابس نسائية" }] }, cv)[0]?.name).toBe("الخياطة");
  });
  it("counts Unicode code points instead of UTF-16 code units", () => expect(cvCharacterCount("أ😀ب")).toBe(3));
});

describe("manual skill selection", () => {
  it("searches Arabic and English skills", () => {
    expect(searchCommonSkills("خيا").map((s) => s.name)).toEqual(["الخياطة"]);
    expect(searchCommonSkills("excel").map((s) => s.name)).toEqual(["Excel"]);
    expect(searchCommonSkills("الانجليزية").map((s) => s.name)).toEqual(["الإنجليزية"]);
  });
  it("allows confirmation without inventing proficiency or CV evidence", () => {
    const skill = manualPickerSkill({ name: "الخياطة", category: "professional" });
    expect(skill.source).toBe("manual");
    expect(skill.level).toBe("unspecified");
    expect(confirmedSkillsSchema.safeParse([skill]).success).toBe(true);
  });
});
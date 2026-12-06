import { describe, expect, it } from "vitest";
import { confirmedSkillsSchema, validateExtraction, type CandidateSkill } from "./schema";

type Raw = { name: string; category: CandidateSkill["category"]; level: CandidateSkill["level"]; evidence: string };

/** Runs the real validator and returns the level it persisted for the single skill. */
const levelOf = (cv: string, skill: Raw) => validateExtraction({ skills: [skill] }, cv)[0]?.level;

describe("AI skill level evidence rules", () => {
  it("maps duration to a level instead of trusting the model's claim", () => {
    expect(levelOf("I used Excel for 8 months", { name: "Excel", category: "technical", level: "advanced", evidence: "used Excel for 8 months" })).toBe("beginner");
    expect(levelOf("I used Excel for 1 year", { name: "Excel", category: "technical", level: "advanced", evidence: "used Excel for 1 year" })).toBe("intermediate");
  });
  it("keeps intermediate through three years and requires more than three for advanced", () => {
    expect(levelOf("I used Excel for 3 years", { name: "Excel", category: "technical", level: "beginner", evidence: "Excel for 3 years" })).toBe("intermediate");
    expect(levelOf("I used Excel for 4 years", { name: "Excel", category: "technical", level: "intermediate", evidence: "Excel for 4 years" })).toBe("advanced");
  });
  it("treats 'less than' and 'more than' as ranges that may not justify a level", () => {
    expect(levelOf("I have less than 6 months of Python", { name: "Python", category: "technical", level: "advanced", evidence: "less than 6 months of Python" })).toBe("beginner");
    expect(levelOf("I have less than 2 years of Python", { name: "Python", category: "technical", level: "advanced", evidence: "less than 2 years of Python" })).toBe("unspecified");
    expect(levelOf("I have more than 2 years of Python", { name: "Python", category: "technical", level: "advanced", evidence: "more than 2 years of Python" })).toBe("unspecified");
    expect(levelOf("I have more than 5 years of Python", { name: "Python", category: "technical", level: "beginner", evidence: "more than 5 years of Python" })).toBe("advanced");
  });
  it("leaves a level unspecified when a stated range crosses a boundary", () => {
    expect(levelOf("I used SQL for 1 to 5 years", { name: "SQL", category: "technical", level: "advanced", evidence: "SQL for 1 to 5 years" })).toBe("unspecified");
    expect(levelOf("I used SQL for 1 to 3 years", { name: "SQL", category: "technical", level: "advanced", evidence: "SQL for 1 to 3 years" })).toBe("intermediate");
  });
  it("leaves the level unspecified when quoted durations disagree", () => {
    const cv = "I used Excel for 5 years and Figma for 3 months";
    expect(levelOf(cv, { name: "Excel", category: "technical", level: "advanced", evidence: "Excel for 5 years and Figma for 3 months" })).toBe("unspecified");
  });
  it("reads Arabic durations and Arabic-Indic digits", () => {
    expect(levelOf("أستخدم إكسل ٥ سنوات", { name: "إكسل", category: "professional", level: "beginner", evidence: "إكسل ٥ سنوات" })).toBe("advanced");
    expect(levelOf("أستخدم إكسل أكثر من ٥ سنوات", { name: "إكسل", category: "professional", level: "beginner", evidence: "أكثر من ٥ سنوات" })).toBe("advanced");
    expect(levelOf("أستخدم إكسل أقل من ٦ أشهر", { name: "إكسل", category: "professional", level: "advanced", evidence: "أقل من ٦ أشهر" })).toBe("beginner");
  });
  it("does not let a self-description justify a level", () => {
    expect(levelOf("I am an expert in Photoshop", { name: "Photoshop", category: "professional", level: "advanced", evidence: "an expert in Photoshop" })).toBe("unspecified");
    expect(levelOf("أنا متقدم في تصميم الأزياء", { name: "تصميم الأزياء", category: "professional", level: "advanced", evidence: "متقدم في تصميم الأزياء" })).toBe("unspecified");
  });
  it("accepts a concrete completed achievement as level evidence", () => {
    const cv = "I built a reporting dashboard in Excel that cut weekly work by 10 hours";
    expect(levelOf(cv, { name: "Excel", category: "technical", level: "advanced", evidence: "built a reporting dashboard in Excel" })).toBe("advanced");
    expect(levelOf("صممت ٣ فساتين سهرة وسلمتها للعميلات", { name: "تصميم الأزياء", category: "professional", level: "intermediate", evidence: "صممت ٣ فساتين سهرة" })).toBe("intermediate");
  });
  it("rejects evidence that is not an exact quote from the CV", () => {
    expect(() => levelOf("I used Excel for 2 years", { name: "Excel", category: "technical", level: "intermediate", evidence: "used excel for 2 years" })).toThrow(/دليلاً غير موجود/);
    expect(() => levelOf("أخيط ملابس نسائية", { name: "الخياطة", category: "professional", level: "unspecified", evidence: "أُخيط ملابس نسائية" })).toThrow(/دليلاً غير موجود/);
  });
  it("keeps CV skills confirmed-ready and cv-sourced", () => {
    const [skill] = validateExtraction({ skills: [{ name: "Excel", category: "technical", level: "beginner", evidence: "used Excel for 2 years" }] }, "I used Excel for 2 years");
    expect(skill?.source).toBe("cv");
    expect(skill?.level).toBe("intermediate");
    expect(confirmedSkillsSchema.safeParse([skill]).success).toBe(true);
  });
  it("keeps one entry per canonical skill", () => {
    const cv = "I used React and reactjs daily";
    const skills = validateExtraction({ skills: [
      { name: "React", category: "technical", level: "unspecified", evidence: "I used React" },
      { name: "reactjs", category: "technical", level: "unspecified", evidence: "reactjs" },
    ] }, cv);
    expect(skills.map((s) => s.name)).toEqual(["React"]);
  });
});

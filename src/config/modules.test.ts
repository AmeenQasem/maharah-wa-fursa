import { describe, expect, it } from "vitest";
import { canAccessModule, modulesForRoles, type ModulePath } from "./modules";

describe("module access by role", () => {
  it("job seekers do not see the employer dashboard", () => {
    expect(modulesForRoles(["job_seeker"]).map((m) => m.path)).not.toContain("/employer");
  });
  it("employers do not see the skills assessment", () => {
    expect(modulesForRoles(["employer"]).map((m) => m.path)).not.toContain("/assessment");
  });
  for (const path of ["/assessment", "/learning-path", "/competency-profile", "/opportunities"] satisfies ModulePath[]) {
    it(`allows seekers to access ${path}`, () => expect(canAccessModule(["job_seeker"], path)).toBe(true));
    it(`denies employers access to ${path}`, () => expect(canAccessModule(["employer"], path)).toBe(false));
  }
  it("denies employer access to job seekers", () => expect(canAccessModule(["job_seeker"], "/employer")).toBe(false));
  it("allows employers to access their module", () => expect(canAccessModule(["employer"], "/employer")).toBe(true));
  it("keeps existing administrator access to both areas", () => {
    expect(canAccessModule(["admin"], "/assessment")).toBe(true);
    expect(canAccessModule(["admin"], "/employer")).toBe(true);
  });
  it("denies private module access to unassigned users", () => expect(canAccessModule([], "/assessment")).toBe(false));
});

import { describe, expect, it } from "vitest";
import { authReturnUrl, safeRedirect } from "./redirect";

describe("safeRedirect", () => {
  it("keeps same-origin paths", () => expect(safeRedirect("/assessment")).toBe("/assessment"));
  it("rejects external URLs", () => expect(safeRedirect("https://evil.com")).toBe("/dashboard"));
  it("rejects protocol-relative URLs", () => expect(safeRedirect("//evil.com")).toBe("/dashboard"));
  it("rejects backslash URLs", () => expect(safeRedirect("/\\evil.com")).toBe("/dashboard"));
  it("rejects encoded auth loops", () => expect(safeRedirect("/%61uth/login")).toBe("/dashboard"));
  it("rejects auth destinations", () => expect(safeRedirect("/auth/login")).toBe("/dashboard"));
  it("rejects onboarding loops", () => expect(safeRedirect("/onboarding")).toBe("/dashboard"));
  it("rejects control characters", () => expect(safeRedirect("/assessment\n")).toBe("/dashboard"));
  it("rejects malformed URL encodings", () => expect(safeRedirect("/%ZZ")).toBe("/dashboard"));
  it("preserves a protected destination through a public callback", () => {
    expect(authReturnUrl("https://app.example", "/assessment?step=2#skills")).toBe("https://app.example/auth/login?redirect=%2Fassessment%3Fstep%3D2%23skills");
  });
});

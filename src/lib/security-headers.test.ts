import { describe, expect, it } from "vitest";
import { SECURITY_HEADERS, withSecurityHeaders } from "./security-headers";

describe("withSecurityHeaders", () => {
  it("adds every security header to a plain response", () => {
    const res = withSecurityHeaders(
      new Response("ok", { headers: { "content-type": "text/html" } }),
    );
    for (const [name, value] of Object.entries(SECURITY_HEADERS))
      expect(res.headers.get(name)).toBe(value);
    expect(res.headers.get("content-type")).toBe("text/html");
  });
  it("never overwrites a header that is already set", () => {
    const res = withSecurityHeaders(
      new Response("ok", { headers: { "content-security-policy": "default-src 'self'" } }),
    );
    expect(res.headers.get("content-security-policy")).toBe("default-src 'self'");
  });
  it("keeps status and body, and works when headers are immutable", async () => {
    const original = Response.redirect("https://example.com/", 302);
    const res = withSecurityHeaders(original);
    expect(res.status).toBe(302);
    expect(res.headers.get("location")).toBe("https://example.com/");
    expect(res.headers.get("x-content-type-options")).toBe("nosniff");
  });
  it("keeps the Lovable editor preview able to frame the app but blocks other sites", () => {
    const csp = SECURITY_HEADERS["content-security-policy"];
    expect(csp).toContain("frame-ancestors 'self'");
    expect(csp).toContain("https://*.lovable.app");
    expect(csp).not.toMatch(/script-src|default-src|connect-src/);
  });
});

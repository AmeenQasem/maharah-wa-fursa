import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter } from "@tanstack/react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { AppRole } from "@/types/roles";

const auth = vi.hoisted(() => ({ signedIn: false, roles: [] as AppRole[] }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: {
  auth: { getUser: async () => ({ data: { user: auth.signedIn ? { id: "test-user", email: "test@example.com" } : null }, error: null }) },
  from: () => ({ select: () => ({ eq: async () => ({ data: auth.roles.map((role) => ({ role })), error: null }) }) }),
} }));
import { routeTree } from "@/routeTree.gen";

async function open(path: string) {
  const router = createRouter({ routeTree, history: createMemoryHistory({ initialEntries: [path] }), context: { queryClient: new QueryClient() }, isServer: false });
  await router.load();
  return router;
}
describe("real protected route guards (auth transport mocked)", () => {
  beforeEach(() => { auth.signedIn = false; auth.roles = []; });
  it("redirects signed-out assessment access and preserves its destination", async () => {
    const router = await open("/assessment");
    expect(router.state.location.pathname).toBe("/auth/login");
    expect(router.state.location.search["redirect"]).toBe("/assessment");
  });
  it("sends an unassigned user to onboarding with the intended destination", async () => {
    auth.signedIn = true;
    const router = await open("/assessment");
    expect(router.state.location.pathname).toBe("/onboarding");
    expect(router.state.location.search["redirect"]).toBe("/assessment");
  });
  it("does not loop on unassigned-user onboarding", async () => {
    auth.signedIn = true;
    expect((await open("/onboarding")).state.location.pathname).toBe("/onboarding");
  });
  it("allows seekers into assessment", async () => {
    auth.signedIn = true; auth.roles = ["job_seeker"];
    expect((await open("/assessment")).state.location.pathname).toBe("/assessment");
  });
  it("redirects employers away from assessment", async () => {
    auth.signedIn = true; auth.roles = ["employer"];
    expect((await open("/assessment")).state.location.pathname).toBe("/dashboard");
  });
  it("redirects seekers away from employer pages", async () => {
    auth.signedIn = true; auth.roles = ["job_seeker"];
    expect((await open("/employer")).state.location.pathname).toBe("/dashboard");
  });
  it("allows employers into their module", async () => {
    auth.signedIn = true; auth.roles = ["employer"];
    expect((await open("/employer")).state.location.pathname).toBe("/employer");
  });
});
import { beforeEach, describe, expect, it, vi } from "vitest";
const mocks = vi.hoisted(() => ({ rpc: vi.fn(), eq: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { rpc: mocks.rpc, from: () => ({ select: () => ({ eq: mocks.eq }) }) } }));
import { chooseInitialRole, fetchMyRoles } from "./roles";

describe("role data access", () => {
  beforeEach(() => vi.resetAllMocks());
  it("limits self-service selection to a job seeker", async () => {
    mocks.rpc.mockResolvedValue({ error: null });
    await chooseInitialRole("job_seeker");
    expect(mocks.rpc).toHaveBeenCalledWith("choose_initial_role", { _role: "job_seeker" });
  });
  it("limits self-service selection to an employer", async () => {
    mocks.rpc.mockResolvedValue({ error: null });
    await chooseInitialRole("employer");
    expect(mocks.rpc).toHaveBeenCalledWith("choose_initial_role", { _role: "employer" });
  });
  it("surfaces database refusal of repeated role selection", async () => {
    mocks.rpc.mockResolvedValue({ error: new Error("role already set") });
    await expect(chooseInitialRole("employer")).rejects.toThrow("role already set");
  });
  it("queries roles only for the supplied user", async () => {
    mocks.eq.mockResolvedValue({ data: [{ role: "job_seeker" }], error: null });
    await expect(fetchMyRoles("test-user")).resolves.toEqual(["job_seeker"]);
    expect(mocks.eq).toHaveBeenCalledWith("user_id", "test-user");
  });
  it("does not convert a database failure into empty roles", async () => {
    mocks.eq.mockResolvedValue({ data: null, error: new Error("offline") });
    await expect(fetchMyRoles("test-user")).rejects.toThrow("offline");
  });
});
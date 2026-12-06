import { describe, expect, it, vi } from "vitest";
import { recoveryUserForEvent, refreshIdentity } from "./session";

function operations(event: string, previousId: string | null = "a", nextId: string | null = "a") {
  return { event, previousId, nextId, cancel: vi.fn(async () => {}), clear: vi.fn(), invalidateRouter: vi.fn(async () => {}), invalidateQueries: vi.fn(async () => {}) };
}
describe("session lifecycle", () => {
  it("does not refetch on token refresh", async () => {
    const op = operations("TOKEN_REFRESHED");
    await refreshIdentity(op);
    expect(op.invalidateRouter).not.toHaveBeenCalled();
    expect(op.invalidateQueries).not.toHaveBeenCalled();
  });
  it("does not refetch on initial hydration", async () => {
    const op = operations("INITIAL_SESSION");
    await refreshIdentity(op);
    expect(op.invalidateRouter).not.toHaveBeenCalled();
  });
  it("clears protected state without refetching after sign-out", async () => {
    const op = operations("SIGNED_OUT", "a", null);
    await refreshIdentity(op);
    expect(op.cancel).toHaveBeenCalledOnce();
    expect(op.clear).toHaveBeenCalledOnce();
    expect(op.invalidateRouter).toHaveBeenCalledOnce();
    expect(op.invalidateQueries).not.toHaveBeenCalled();
  });
  it("clears cached data when switching identities", async () => {
    const op = operations("SIGNED_IN", "a", "b");
    await refreshIdentity(op);
    expect(op.clear).toHaveBeenCalledOnce();
    expect(op.invalidateQueries).toHaveBeenCalledOnce();
  });
  it("refreshes roles after an identity update", async () => {
    const op = operations("USER_UPDATED");
    await refreshIdentity(op);
    expect(op.invalidateRouter).toHaveBeenCalledOnce();
    expect(op.clear).not.toHaveBeenCalled();
  });
  it("retains recovery continuity only for the same user", () => {
    expect(recoveryUserForEvent("INITIAL_SESSION", "a", "a")).toBe("a");
    expect(recoveryUserForEvent("INITIAL_SESSION", "b", "a")).toBeNull();
  });
  it("clears recovery continuity after a password update", () => expect(recoveryUserForEvent("USER_UPDATED", "a", "a")).toBeNull());
});
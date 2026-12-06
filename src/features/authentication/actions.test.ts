import { describe, expect, it, vi } from "vitest";
import { requireSuccess, runAuthAction, validatePassword, validateRegistration } from "./actions";

describe("authentication actions", () => {
  it("resets loading after a rejected request", async () => {
    const setBusy = vi.fn();
    const onError = vi.fn();
    const success = vi.fn();
    const result = await runAuthAction({ setBusy, request: () => Promise.reject(new Error("offline")), onSuccess: success, onError });
    expect(result).toBe(false);
    expect(setBusy.mock.calls).toEqual([[true], [false]]);
    expect(onError).toHaveBeenCalledOnce();
    expect(success).not.toHaveBeenCalled();
  });
  it("handles SDK returned errors instead of treating them as success", async () => {
    const onSuccess = vi.fn();
    const onError = vi.fn();
    expect(await runAuthAction({ setBusy: vi.fn(), request: async () => requireSuccess({ error: new Error("denied") }), onSuccess, onError })).toBe(false);
    expect(onSuccess).not.toHaveBeenCalled();
    expect(onError).toHaveBeenCalledOnce();
  });
  it("resets loading when navigation fails", async () => {
    const setBusy = vi.fn();
    expect(await runAuthAction({ setBusy, request: async () => 1, onSuccess: async () => { throw new Error("navigation failed"); }, onError: vi.fn() })).toBe(false);
    expect(setBusy).toHaveBeenLastCalledWith(false);
  });
  it("awaits successful completion before releasing loading", async () => {
    const calls: string[] = [];
    expect(await runAuthAction({ setBusy: (busy) => { calls.push(String(busy)); }, request: async () => 1, onSuccess: async () => { calls.push("success"); }, onError: vi.fn() })).toBe(true);
    expect(calls).toEqual(["true", "success", "false"]);
  });
  it("does not accept administrator self-registration", () => {
    expect(() => validateRegistration({ name: "Test", email: "test@example.com", password: "abcdefgh", role: "admin" })).toThrow("نوع الحساب غير مسموح");
  });
  it("requires at least eight password characters", () => {
    expect(() => validatePassword("1234567")).toThrow();
    expect(() => validatePassword("12345678")).not.toThrow();
  });
  it("requires matching password confirmation", () => expect(() => validatePassword("abcdefgh", "abcdEfgh")).toThrow());
});
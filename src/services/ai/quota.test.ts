import { describe, expect, it, vi } from "vitest";
import { AI_QUOTA_EXCEEDED_MESSAGE, AI_QUOTA_UNAVAILABLE_MESSAGE, consumeAiQuota } from "./quota";

const client = (data: unknown, error: { code?: string } | null = null) => {
  const rpc = vi.fn(async () => ({ data, error }));
  return { rpc };
};

describe("consumeAiQuota", () => {
  it("allows the call when the database grants quota", async () => {
    const c = client(true);
    await expect(consumeAiQuota(c, "skill_extraction")).resolves.toBeUndefined();
    expect(c.rpc).toHaveBeenCalledWith("consume_ai_quota", { _feature: "skill_extraction" });
  });
  it("refuses with a manual-entry hint when the daily limit is reached", async () => {
    await expect(consumeAiQuota(client(false), "skill_extraction")).rejects.toThrow(
      AI_QUOTA_EXCEEDED_MESSAGE,
    );
  });
  it.each(["PGRST202", "42883"])("fails open while the SQL is not deployed (%s)", async (code) => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    await expect(
      consumeAiQuota(client(null, { code }), "skill_extraction"),
    ).resolves.toBeUndefined();
  });
  it("fails closed on any other database error", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    await expect(
      consumeAiQuota(client(null, { code: "42501" }), "skill_extraction"),
    ).rejects.toThrow(AI_QUOTA_UNAVAILABLE_MESSAGE);
  });
});

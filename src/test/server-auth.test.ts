import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

type Handler = (options: { next: (options: { context: { userId: string; claims: Record<string, unknown>; supabase: unknown } }) => Promise<unknown> }) => Promise<unknown>;
const transport = vi.hoisted(() => ({
  handler: undefined as Handler | undefined,
  getRequest: vi.fn(),
  getClaims: vi.fn(),
  createClient: vi.fn(),
}));
vi.mock("@tanstack/react-start", () => ({ createMiddleware: () => ({ server: (handler: Handler) => { transport.handler = handler; return {}; } }) }));
vi.mock("@tanstack/react-start/server", () => ({ getRequest: transport.getRequest }));
vi.mock("@supabase/supabase-js", () => ({ createClient: transport.createClient }));
import "@/integrations/supabase/auth-middleware";

async function invoke() {
  const handler = transport.handler;
  if (!handler) throw new Error("Auth middleware was not registered");
  const next = vi.fn(async (options: { context: { userId: string; claims: Record<string, unknown>; supabase: unknown } }) => options.context);
  return { result: await handler({ next }), next };
}
describe("generated server auth middleware (transport mocked, real handler)", () => {
  beforeEach(() => {
    vi.stubEnv("SUPABASE_URL", "https://test.example");
    vi.stubEnv("SUPABASE_PUBLISHABLE_KEY", "sb_publishable_test");
    transport.createClient.mockReturnValue({ auth: { getClaims: transport.getClaims } });
    transport.getClaims.mockResolvedValue({ data: { claims: { sub: "verified-user" } }, error: null });
  });
  afterEach(() => { vi.unstubAllEnvs(); vi.clearAllMocks(); });
  it("rejects a missing bearer header", async () => {
    transport.getRequest.mockReturnValue(new Request("https://test.example"));
    await expect(invoke()).rejects.toThrow("No authorization header");
    expect(transport.createClient).not.toHaveBeenCalled();
  });
  it("rejects malformed bearer tokens", async () => {
    transport.getRequest.mockReturnValue(new Request("https://test.example", { headers: { Authorization: "Bearer invalid" } }));
    await expect(invoke()).rejects.toThrow("Invalid token");
    expect(transport.createClient).not.toHaveBeenCalled();
  });
  it("rejects failed server verification of a token", async () => {
    transport.getRequest.mockReturnValue(new Request("https://test.example", { headers: { Authorization: "Bearer test.token.signature" } }));
    transport.getClaims.mockResolvedValue({ data: null, error: new Error("expired") });
    await expect(invoke()).rejects.toThrow("Invalid token");
  });
  it("rejects a token with no verified subject", async () => {
    transport.getRequest.mockReturnValue(new Request("https://test.example", { headers: { Authorization: "Bearer test.token.signature" } }));
    transport.getClaims.mockResolvedValue({ data: { claims: {} }, error: null });
    await expect(invoke()).rejects.toThrow("No user ID");
  });
  it("passes only the server-verified identity and scoped client", async () => {
    transport.getRequest.mockReturnValue(new Request("https://test.example", { headers: { Authorization: "Bearer test.token.signature" } }));
    const { result, next } = await invoke();
    expect(result).toMatchObject({ userId: "verified-user", claims: { sub: "verified-user" } });
    expect(next).toHaveBeenCalledOnce();
    expect(transport.getClaims).toHaveBeenCalledWith("test.token.signature");
  });
});
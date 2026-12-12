/**
 * Per-user AI quota, enforced in the database by `public.consume_ai_quota`
 * (supabase/security-hardening/03_ai_usage_quota.sql).
 *
 * Fail-open ONLY while that function is not deployed yet (PostgREST PGRST202 /
 * Postgres 42883), so shipping this code before the SQL cannot block anyone.
 * Any other error fails closed: no AI call is made, and manual entry still works.
 */
export const AI_QUOTA_EXCEEDED_MESSAGE =
  "وصلت إلى الحد اليومي لتحليل السيرة الذاتية بالذكاء الاصطناعي. أضف مهاراتك يدوياً الآن، أو أعد المحاولة غداً.";
export const AI_QUOTA_UNAVAILABLE_MESSAGE =
  "تعذّر التحقق من حصة الذكاء الاصطناعي. أضف المهارات يدوياً أو أعد المحاولة لاحقاً.";

type RpcResult = { data: unknown; error: { code?: string; message?: string } | null };
type RpcClient = { rpc: (fn: string, args: Record<string, unknown>) => PromiseLike<RpcResult> };

const NOT_DEPLOYED = new Set(["PGRST202", "42883"]);

// `unknown`: the generated Database types only list RPCs that are already deployed.
export async function consumeAiQuota(
  supabase: unknown,
  feature: "skill_extraction",
): Promise<void> {
  const { data, error } = await (supabase as RpcClient).rpc("consume_ai_quota", {
    _feature: feature,
  });
  if (error) {
    if (error.code && NOT_DEPLOYED.has(error.code)) {
      console.warn("AI quota function not deployed yet; skipping quota check.");
      return;
    }
    console.error("AI quota check failed", error.code);
    throw new Error(AI_QUOTA_UNAVAILABLE_MESSAGE);
  }
  if (data !== true) throw new Error(AI_QUOTA_EXCEEDED_MESSAGE);
}

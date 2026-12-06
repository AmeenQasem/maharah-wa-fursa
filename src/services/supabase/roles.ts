import { supabase } from "@/integrations/supabase/client";
import type { AppRole, SelfServiceRole } from "@/types/roles";

/**
 * Reads the signed-in user's roles. RLS only returns the caller's own rows,
 * and every future table enforces access with `has_role()` in its policies,
 * so this is a UX gate on top of server-side enforcement.
 */
export async function fetchMyRoles(userId: string): Promise<AppRole[]> {
  const { data, error } = await supabase.from("user_roles").select("role").eq("user_id", userId);
  if (error) throw error;
  return (data ?? []).map((r) => r.role);
}

/** One-time choice of account type (enforced by the `choose_initial_role` database function). */
export async function chooseInitialRole(role: SelfServiceRole): Promise<void> {
  if (role !== "job_seeker" && role !== "employer") throw new Error("Role not allowed");
  const { error } = await supabase.rpc("choose_initial_role", { _role: role });
  if (error) throw error;
}

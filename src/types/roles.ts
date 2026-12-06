/** Account roles. Mirrors the `public.app_role` enum in the database. */
export type AppRole = "job_seeker" | "employer" | "admin";
/** Roles a user may pick for themselves at sign-up. */
export type SelfServiceRole = Extract<AppRole, "job_seeker" | "employer">;
export const SELF_SERVICE_ROLES: readonly SelfServiceRole[] = ["job_seeker", "employer"];
export function isSelfServiceRole(v: unknown): v is SelfServiceRole {
  return v === "job_seeker" || v === "employer";
}

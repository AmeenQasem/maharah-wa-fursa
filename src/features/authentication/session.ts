/** A single identity transition owns protected-cache teardown; token refresh is not an identity change. */
export async function refreshIdentity(options: {
  event: string;
  previousId: string | null;
  nextId: string | null;
  cancel: () => Promise<unknown>;
  clear: () => void;
  invalidateRouter: () => Promise<unknown>;
  invalidateQueries: () => Promise<unknown>;
}) {
  if (!["SIGNED_IN", "SIGNED_OUT", "USER_UPDATED"].includes(options.event)) return;
  if (options.event === "SIGNED_OUT" || (options.previousId !== null && options.previousId !== options.nextId)) {
    await options.cancel();
    options.clear();
  }
  await options.invalidateRouter();
  if (options.event !== "SIGNED_OUT") await options.invalidateQueries();
}

/** UI continuity only, never an authorization credential. Password updates still validate the user with Auth. */
export const RECOVERY_USER_KEY = "mahara-recovery-user";
export function recoveryUserForEvent(event: string, userId: string | null, previous: string | null): string | null {
  if (!userId || event === "SIGNED_OUT" || event === "USER_UPDATED") return null;
  if (event === "PASSWORD_RECOVERY") return userId;
  return previous === userId ? previous : null;
}
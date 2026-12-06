import type { SelfServiceRole } from "@/types/roles";

export function validateEmail(email: string) {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) throw new Error("يرجى إدخال بريد إلكتروني صحيح.");
}
export function validatePassword(password: string, confirmation?: string) {
  if (password.length < 8) throw new Error("استخدم كلمة مرور من 8 أحرف على الأقل.");
  if (confirmation !== undefined && password !== confirmation) throw new Error("كلمتا المرور غير متطابقتين.");
}
export function validateRegistration(input: { name: string; email: string; password: string; role: string }) {
  if (!input.name.trim()) throw new Error("يرجى إدخال الاسم.");
  validateEmail(input.email);
  validatePassword(input.password);
  if (input.role !== "job_seeker" && input.role !== "employer") throw new Error("نوع الحساب غير مسموح.");
  const role: SelfServiceRole = input.role;
  return { ...input, name: input.name.trim(), email: input.email.trim(), role };
}
export function requireSuccess<T extends { error: unknown }>(result: T): T {
  if (result.error) throw result.error;
  return result;
}
/** Covers returned SDK errors and rejected requests, including success callbacks. */
export async function runAuthAction<T>(options: {
  request: () => Promise<T>;
  onSuccess: (result: T) => void | Promise<unknown>;
  onError: (error: unknown) => void;
  setBusy: (busy: boolean) => void;
}) {
  options.setBusy(true);
  try {
    await options.onSuccess(await options.request());
    return true;
  } catch (error) {
    options.onError(error);
    return false;
  } finally { options.setBusy(false); }
}

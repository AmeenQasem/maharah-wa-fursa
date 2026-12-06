/** Only allow same-origin relative paths as post-auth destinations. */
export function safeRedirect(value: unknown, fallback = "/dashboard"): string {
  if (typeof value !== "string") return fallback;
  if (!value.startsWith("/") || value.startsWith("//") || /[\\\u0000-\u0020]/.test(value)) return fallback;
  try {
    const url = new URL(value, "https://app.invalid");
    const path = decodeURIComponent(url.pathname);
    if (url.origin !== "https://app.invalid" || /[\\\u0000-\u0020]/.test(path) || path.startsWith("//") || path === "/auth" || path.startsWith("/auth/") || path === "/onboarding") return fallback;
    return url.pathname + url.search + url.hash;
  } catch { return fallback; }
}

export function authReturnUrl(origin: string, destination: unknown, path = "/auth/login") {
  return `${origin}${path}?redirect=${encodeURIComponent(safeRedirect(destination))}`;
}

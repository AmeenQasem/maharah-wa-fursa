/**
 * Security headers added to every response the app server produces (audit item 23).
 *
 * Deliberately conservative so nothing can break:
 * - The CSP only restricts framing, <base> and plugins. It does NOT restrict scripts,
 *   styles, images or connections, so Lovable, Supabase, Google sign-in and the AI
 *   gateway keep working exactly as before.
 * - frame-ancestors still allows the Lovable editor preview to embed the app, while
 *   blocking every other site (clickjacking protection).
 * - Headers already set by the hosting edge or a route are never overwritten.
 */
export const SECURITY_HEADERS: Readonly<Record<string, string>> = {
  "content-security-policy":
    "frame-ancestors 'self' https://lovable.dev https://*.lovable.dev https://*.lovable.app; base-uri 'self'; object-src 'none'",
  "permissions-policy":
    "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  "cross-origin-opener-policy": "same-origin-allow-popups",
};

export function withSecurityHeaders(response: Response): Response {
  // Responses can have immutable headers (e.g. from fetch); copy only when needed.
  const missing = Object.entries(SECURITY_HEADERS).filter(([name]) => !response.headers.has(name));
  if (missing.length === 0) return response;
  let headers: Headers;
  try {
    headers = response.headers;
    for (const [name, value] of missing) headers.set(name, value);
    return response;
  } catch {
    headers = new Headers(response.headers);
    for (const [name, value] of missing) headers.set(name, value);
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }
}

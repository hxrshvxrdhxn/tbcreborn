import { cleanText } from "@/lib/security";

/** Hosts allowed to post the public forms (CSRF check on Origin / Referer). */
export function allowedOrigin(value: string): boolean {
  try {
    const host = new URL(value).hostname;
    return (
      host === "turbobytesconsulting.com" ||
      host === "www.turbobytesconsulting.com" ||
      host === "localhost"
    );
  } catch {
    return false;
  }
}

/**
 * Hosts allowed to call the cookie-authenticated admin API (CSRF check on
 * Origin / Referer). The admin pages are also served from the admin. and
 * blog. subdomains, so those are allowed here but not on the public forms.
 */
export function allowedAdminOrigin(value: string): boolean {
  try {
    const host = new URL(value).hostname;
    return (
      /^(www\.|admin\.|blog\.)?turbobytesconsulting\.(com|in)$/.test(host) ||
      host === "localhost"
    );
  } catch {
    return false;
  }
}

/** The Origin header, or the Referer when a browser leaves Origin out. */
export function requestOrigin(req: { headers: { get(name: string): string | null } }): string {
  return req.headers.get("origin") || req.headers.get("referer") || "";
}

/** Returns a copy with every string value passed through cleanText. */
export function cleanStrings<T extends Record<string, unknown>>(data: T): T {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(data)) {
    out[k] = typeof v === "string" ? cleanText(v) : v;
  }
  return out as T;
}

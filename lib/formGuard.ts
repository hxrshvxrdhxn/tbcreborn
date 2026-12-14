import { cleanText } from "@/lib/security";

/** Hosts allowed to post the public forms (CSRF check on Origin / Referer). */
export function allowedOrigin(value: string): boolean {
  try {
    const host = new URL(value).hostname;
    return (
      host === "turbobytesconsulting.com" ||
      host === "www.turbobytesconsulting.com" ||
      host === "localhost" ||
      (host.startsWith("tbcreborn") && host.endsWith("-hxrshvxrdhxns-projects.vercel.app"))
    );
  } catch {
    return false;
  }
}

/** Returns a copy with every string value passed through cleanText. */
export function cleanStrings<T extends Record<string, unknown>>(data: T): T {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(data)) {
    out[k] = typeof v === "string" ? cleanText(v) : v;
  }
  return out as T;
}

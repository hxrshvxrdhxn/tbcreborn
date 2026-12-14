import crypto from "crypto";

/**
 * Constant-time string equality comparison using SHA-256 digests.
 * Digestion ensures both inputs have equal 32-byte buffers before timingSafeEqual,
 * preventing length leakage as well as content-dependent timing leaks.
 */
export function timingSafeStringEqual(a: string, b: string): boolean {
  if (typeof a !== "string" || typeof b !== "string") {
    return false;
  }
  const hashA = crypto.createHash("sha256").update(a).digest();
  const hashB = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

/**
 * Verifies Authorization header formatted as 'Bearer <token>' against expected token in constant time.
 */
export function verifyBearerToken(authHeader: string | null | undefined, expectedToken: string | undefined): boolean {
  if (!authHeader || !expectedToken) {
    return false;
  }
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  if (!match) {
    return false;
  }
  const provided = match[1].trim();
  return timingSafeStringEqual(provided, expectedToken);
}

/**
 * Extracts the client IP from reverse proxy headers.
 *
 * Uses the right-most X-Forwarded-For entry: that is the one our own proxy
 * (Caddy) adds, so a client cannot choose it. The left-most entry is whatever
 * the client sent and is trivially spoofed to dodge per-IP rate limits.
 */
export function getClientIp(req: { headers: { get(name: string): string | null } }): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const parts = forwarded.split(",").map((p) => p.trim()).filter(Boolean);
    const last = parts[parts.length - 1];
    if (last) return last.slice(0, 64);
  }
  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 64);
  return "unknown";
}

/**
 * Cleans free text from public forms before it is stored or emailed:
 * removes control characters (except tab and newline), zero-width and
 * bidirectional override characters, and normalises to NFC so look-alike
 * spellings compare equal.
 */
export function cleanText(value: string): string {
  return value
    .normalize("NFC")
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u2069\uFEFF]/g, "")
    .trim();
}

/** A single-line version of cleanText, safe for email subjects and headers. */
export function cleanLine(value: string, max = 200): string {
  return cleanText(value).replace(/[\r\n\t]+/g, " ").slice(0, max);
}

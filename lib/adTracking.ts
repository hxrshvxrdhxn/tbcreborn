// Retargeting pixels. Both IDs are public (they appear in every page's HTML), so they live
// here rather than in secrets. Leave an ID empty and that pixel never loads. Pixels load only
// after the visitor accepts cookies (see DeferredAnalytics).
//
// LinkedIn: Campaign Manager → Analyze → Insight Tag → "Partner ID" (digits only).
// Meta: Events Manager → Data sources → your pixel → "Dataset ID" (digits only).
export const LINKEDIN_PARTNER_ID = "";
export const META_PIXEL_ID = "";

export function hasConsent(): boolean {
  return typeof document !== "undefined" && document.cookie.includes("CookieConsent=true");
}

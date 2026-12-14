import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { isValidSession } from "@/lib/session";

/**
 * Server-side admin check for admin pages. Middleware already guards these
 * routes; this is a second lock so a middleware gap (or a matcher change)
 * can never expose leads or drafts.
 */
export async function requireAdmin(loginPath: "/admin/login" | "/blog-admin/login"): Promise<void> {
  const token = cookies().get("admin_session")?.value;
  if (!token || !(await isValidSession(token))) {
    redirect(loginPath);
  }
}

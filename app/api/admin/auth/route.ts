import { NextRequest, NextResponse } from "next/server";
import { addSession, removeSession } from "@/lib/session";
import { authRateLimiter, globalAuthLimiter, GLOBAL_KEY } from "@/lib/rate-limit";
import { timingSafeStringEqual, getClientIp } from "@/lib/security";
import { z } from "zod";
import { allowedAdminOrigin, requestOrigin } from "@/lib/formGuard";

function forbidden() {
  return NextResponse.json({ error: "Forbidden" }, { status: 403 });
}

const loginSchema = z.object({
  password: z.string().min(1).max(256),
});

export async function POST(req: NextRequest) {
  // CSRF: the login form must come from one of our own pages.
  if (!allowedAdminOrigin(requestOrigin(req))) return forbidden();

  const ip = getClientIp(req);

  if (authRateLimiter.isRateLimited(`auth_${ip}`) || globalAuthLimiter.isRateLimited(GLOBAL_KEY)) {
    return NextResponse.json(
      { error: "Too many login attempts. Try again in 15 minutes." },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
    }

    const { password } = parsed.data;
    const adminPwd = process.env.ADMIN_PASSWORD;

    if (!adminPwd || !timingSafeStringEqual(password, adminPwd)) {
      return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
    }

    const sessionToken = await addSession();

    const res = NextResponse.json({ success: true });
    res.cookies.set("admin_session", sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 12, // 12 hours
      path: "/",
    });
    return res;
  } catch (err) {
    console.error("Admin auth error:", err);
    return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
  }
}

export async function DELETE(req: NextRequest) {
  if (!allowedAdminOrigin(requestOrigin(req))) return forbidden();

  const token = req.cookies.get("admin_session")?.value;
  if (token) {
    await removeSession(token);
  }
  const res = NextResponse.json({ success: true });
  res.cookies.delete("admin_session");
  return res;
}

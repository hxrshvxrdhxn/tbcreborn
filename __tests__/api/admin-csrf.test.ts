import { NextRequest } from "next/server";
import { POST as authPost, DELETE as authDelete } from "@/app/api/admin/auth/route";
import { POST as postsPost, DELETE as postsDelete } from "@/app/api/admin/posts/route";
import { GET as verifyBlog } from "@/app/api/cron/verify-blog/route";
import { addSession } from "@/lib/session";
import { allowedAdminOrigin, allowedOrigin } from "@/lib/formGuard";

const upsert = jest.fn().mockResolvedValue({});
const del = jest.fn().mockResolvedValue({});

jest.mock("@/lib/prisma", () => ({
  prisma: {
    post: {
      upsert: (...args: unknown[]) => upsert(...args),
      delete: (...args: unknown[]) => del(...args),
    },
  },
}));

jest.mock("@/lib/posts", () => ({
  getAllPosts: jest.fn().mockRejectedValue(new Error("internal db detail: relation Post")),
}));

const SITE = "https://turbobytesconsulting.com";

function req(url: string, init: { method: string; body?: unknown; origin?: string; cookie?: string; auth?: string }) {
  const headers: Record<string, string> = { "x-forwarded-for": `10.9.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 250)}` };
  if (init.origin) headers.origin = init.origin;
  if (init.cookie) headers.cookie = `admin_session=${init.cookie}`;
  if (init.auth) headers.authorization = init.auth;
  return new NextRequest(url, {
    method: init.method,
    body: init.body === undefined ? undefined : JSON.stringify(init.body),
    headers,
  });
}

describe("admin origin allow-list", () => {
  it("allows our own hosts and localhost", () => {
    expect(allowedAdminOrigin("https://turbobytesconsulting.com")).toBe(true);
    expect(allowedAdminOrigin("https://admin.turbobytesconsulting.com/login")).toBe(true);
    expect(allowedAdminOrigin("https://blog.turbobytesconsulting.in")).toBe(true);
    expect(allowedAdminOrigin("http://localhost:7000")).toBe(true);
  });

  it("rejects other and look-alike hosts", () => {
    expect(allowedAdminOrigin("")).toBe(false);
    expect(allowedAdminOrigin("https://evil.example")).toBe(false);
    expect(allowedAdminOrigin("https://turbobytesconsulting.com.evil.example")).toBe(false);
    expect(allowedAdminOrigin("https://evilturbobytesconsulting.com")).toBe(false);
    expect(allowedAdminOrigin("https://x.admin.turbobytesconsulting.com")).toBe(false);
  });

  it("keeps the public-form list narrower than the admin list", () => {
    expect(allowedOrigin("https://admin.turbobytesconsulting.com")).toBe(false);
  });
});

describe("admin API CSRF and validation", () => {
  let token: string;

  beforeAll(async () => {
    process.env.SESSION_SECRET = "test_session_secret_for_unit_tests_32_chars_long";
    process.env.ADMIN_PASSWORD = "correct_password";
    token = await addSession();
  });

  beforeEach(() => {
    upsert.mockClear();
    del.mockClear();
  });

  it("rejects a login with no Origin or Referer", async () => {
    const res = await authPost(req(`${SITE}/api/admin/auth`, { method: "POST", body: { password: "correct_password" } }));
    expect(res.status).toBe(403);
  });

  it("rejects a login from another site", async () => {
    const res = await authPost(req(`${SITE}/api/admin/auth`, { method: "POST", body: { password: "correct_password" }, origin: "https://evil.example" }));
    expect(res.status).toBe(403);
  });

  it("rejects a cross-site logout", async () => {
    const res = await authDelete(req(`${SITE}/api/admin/auth`, { method: "DELETE", origin: "https://evil.example", cookie: token }));
    expect(res.status).toBe(403);
  });

  it("rejects a cross-site post save even with a valid session", async () => {
    const res = await postsPost(req(`${SITE}/api/admin/posts`, { method: "POST", origin: "https://evil.example", cookie: token, body: { title: "T", body: "B" } }));
    expect(res.status).toBe(403);
    expect(upsert).not.toHaveBeenCalled();
  });

  it("rejects a cross-site post delete even with a valid session", async () => {
    const res = await postsDelete(req(`${SITE}/api/admin/posts`, { method: "DELETE", origin: "https://evil.example", cookie: token, body: { slug: "a-post" } }));
    expect(res.status).toBe(403);
    expect(del).not.toHaveBeenCalled();
  });

  it("still needs a session from our own origin", async () => {
    const res = await postsPost(req(`${SITE}/api/admin/posts`, { method: "POST", origin: SITE, body: { title: "T", body: "B" } }));
    expect(res.status).toBe(401);
  });

  it("saves a valid post from our own origin", async () => {
    const res = await postsPost(req(`${SITE}/api/admin/posts`, { method: "POST", origin: SITE, cookie: token, body: { title: "Hello World", body: "Body", status: "draft" } }));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ success: true, slug: "hello-world" });
    expect(upsert).toHaveBeenCalledTimes(1);
  });

  it.each([
    ["a slug with a slash", { title: "T", body: "B", slug: "../etc/passwd" }],
    ["a slug with a space", { title: "T", body: "B", slug: "a b" }],
    ["an unknown status", { title: "T", body: "B", status: "live" }],
    ["a missing body", { title: "T" }],
    ["a title with nothing to slug", { title: "!!!", body: "B" }],
  ])("rejects %s", async (_label, body) => {
    const res = await postsPost(req(`${SITE}/api/admin/posts`, { method: "POST", origin: SITE, cookie: token, body }));
    expect(res.status).toBe(400);
    expect(upsert).not.toHaveBeenCalled();
  });

  it("rejects a delete with a bad slug", async () => {
    const res = await postsDelete(req(`${SITE}/api/admin/posts`, { method: "DELETE", origin: SITE, cookie: token, body: { slug: "a/b" } }));
    expect(res.status).toBe(400);
    expect(del).not.toHaveBeenCalled();
  });
});

describe("cron error responses", () => {
  it("does not leak internal error messages", async () => {
    process.env.CRON_SECRET = "test-secret";
    const res = await verifyBlog(req(`${SITE}/api/cron/verify-blog`, { method: "GET", auth: "Bearer test-secret" }));
    expect(res.status).toBe(500);
    const json = await res.json();
    expect(json).toEqual({ error: "Failed to verify blog" });
    expect(JSON.stringify(json)).not.toContain("internal db detail");
  });
});

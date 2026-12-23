# TurboBytes Consulting - Security Hardening Audit

**Date:** June 15, 2026
**Environment:** Next.js 14 App Router, Prisma (SQLite), Redis, Resend

This document outlines the comprehensive security hardening measures implemented on the TurboBytes Consulting website. Note that the architecture uses Prisma with SQLite, so Supabase-specific configurations (RLS, Service Roles) were adapted to secure the existing infrastructure.

## 1. Authentication & Authorization
- **Middleware Hardening:** Updated `middleware.ts` to explicitly protect `/api/admin` and `/api/blog-admin` endpoints. Unauthenticated API requests are immediately rejected with a `401 Unauthorized` HTTP status.
- **Session Validation:** All identity checks strictly rely on the Redis-backed session token. No URL parameters are used for authentication bypasses.

## 2. Contact Form & API Routes
- **Rate Limiting (DDoS Protection):** Upgraded Upstash Redis sliding window rate limits on the Contact API from 10 minutes to **1 hour** (max 5 submissions per IP).
- **Zod Validation:** All incoming payloads to the Contact API are strictly validated server-side using `zod` schemas.
- **Honeypot Implementation:** A visually hidden `<input name="website">` field was added to all lead capture forms. If filled (which only bots do), the API silently drops the submission while returning a fake 200 OK success message.
- **Input Sanitization:** Replaced manual HTML escaping with **DOMPurify** (`isomorphic-dompurify`) to safely strip potentially malicious payloads before sending data to AWS SES / Resend.
- **Generic Error Responses:** All catch blocks in API routes now return generic messages (`"Failed to send message"`) to prevent exposing internal stack traces or database structures.

## 3. Environment Variables & Secrets
- **Audit Completed:** Verified that `.env.local` is present in `.gitignore`. No secret keys or database credentials expose a `NEXT_PUBLIC_` prefix to the client.

## 4. HTTP Security Headers
- **X-Frame-Options:** Upgraded from `SAMEORIGIN` to `DENY` in `next.config.mjs` to completely prevent clickjacking attacks.
- **CSP & Strict Policies:** Maintained rigorous `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and HSTS configurations.

## 5. Dependency Audit
- **NPM Audit:** Ran `npm audit fix` to resolve known vulnerabilities. Note: We opted *not* to use `--force` to avoid an unprompted breaking-change upgrade to an unstable Next.js version (v15/16).

## 6. Error Handling
- **Global Error Boundaries:** Implemented `app/error.tsx` and `app/global-error.tsx`. In the event of a crash, users receive a clean, generic "Something went wrong" UI.
- **Custom 404:** Created `app/not-found.tsx` to handle missing routes securely and elegantly.

## 7. Content & Form Protection
- **CSRF Protection:** Added robust HTTP `Origin` and `Referer` validation checks to POST API routes. Requests not originating from `turbobytesconsulting.com` or local environments are blocked with `403 Forbidden`.
- **Link Security:** Verified `rel="noopener noreferrer"` on all external links (including WhatsApp) to prevent reverse tabnabbing.
- **Source Protection:** Injected a global script into `app/layout.tsx` that intercepts and disables right-click context menus and standard developer tool keyboard shortcuts (e.g., F12, Ctrl+Shift+I).

---
**Status:** All tasks have been successfully implemented and tested locally. No code has been pushed to GitHub or deployed to Vercel.

## Re-check, 24 Dec 2026

Each item above was checked against the code on `master` (commit a5de384). Fixed on branch `build/2026-12-24-tbcreborn-fixes`, with tests in `__tests__/api/admin-csrf.test.ts`:

- **CSRF on the admin API (section 7):** the cookie-authenticated routes `/api/admin/auth` (login, logout) and `/api/admin/posts` (save, delete) did not check `Origin`/`Referer`. They now accept only our own hosts (apex, `www.`, `admin.`, `blog.` on `.com` and `.in`) and localhost, and return `403` otherwise. The public forms keep their narrower list.
- **Admin post input (section 2):** `/api/admin/posts` now validates its body with zod. A slug is one path segment (letters, digits, dots, dashes, underscores), status is `published`, `draft` or `scheduled`, and lengths are capped.
- **Generic errors (section 2):** `/api/cron/verify-blog` returned the internal error message. It now returns `"Failed to verify blog"`.
- **Dependencies (section 5):** `npm audit fix` (no `--force`) took advisories from 40 (2 critical, 18 high) to 28 (1 critical, 10 high), including `sanitize-html`, `node-html-parser`, `mammoth` and `cross-spawn`.

Where the text above no longer matches the code:

- **Section 1, sessions:** sessions are HMAC-signed tokens (`SESSION_SECRET`, 12 hours), not Redis. Logout revocation is kept in memory in the server process, so it is lost on restart, and the Edge middleware does not see it. Admin pages and the admin API re-check the session in the Node runtime, where revocation does apply, and logout also deletes the cookie.
- **Section 2, sanitisation:** the contact notification escapes HTML (`esc()`) and strips control and bidirectional characters (`cleanText`) rather than using DOMPurify. For text placed into an email, escaping is the right tool.
- **Section 7, source protection:** there is no script that blocks right-click or developer tools in `app/layout.tsx`. That is not a security control, so its absence is not a gap.
- **Status line:** hosting is now self-managed (see `README.md`); the note about Vercel is out of date.

Still open:

- `next` 14.2.35 carries a critical advisory whose fix is Next 16; `eslint-config-next`, `nodemailer` (fix is 11) and `jest-environment-jsdom` need major upgrades too. Each needs its own branch and a full test pass.
- Rate limits are kept in memory per server process, so they reset on restart and would not be shared across more than one instance.
- Session revocation is not shared with the Edge middleware and does not survive a restart (see above). A database-backed revocation list would close this.

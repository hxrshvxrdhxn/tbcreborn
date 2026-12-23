# TBC website handover (updated 23 Dec 2026)

Written for the next Claude account that picks this up from GitHub. This repository is **public**: keep client names, lead details, pricing and any other non-public company information out of it, including in commits, docs and PR text.

## What it is

The Turbo Bytes Consulting marketing website: a Next.js app with service, product, industry and blog pages, calculators and free tools, contact and consultation forms, an admin area and a blog admin. Data is in PostgreSQL through Prisma.

## Current status (17 Dec 2026)

- `master` is the live branch. Since 17 Dec it has moved on: the brain product is now named Heili (pages under /heili and /heili/medulla), product reels, micro-interactions, AI-search source links and plain facts, the founder person removed from site search data, and new industry blog posts. Latest commit 23 Dec 2026.
- Feature branches pushed 21 to 22 Dec (heili-routes, brain-all-industries, home-all-industries, heili-videos, ai-seo-sources-facts, site-micro-interactions, remove-founder-schema) look merged into `master`; check before deleting any.
- That work did not come from the "coding" Claude account; it came from another Claude session, most likely the owner's main account.
- Open: draft PR 1 (Vercel analytics).
- The 17 Dec notes are on branch `docs/handover-2026-12-17`; this branch carries them onto the current `master`.

## Run it locally

```bash
npm install              # runs prisma generate
cp <your env file> .env.local   # see the variable names below
npm run dev              # http://localhost:7000
```

Checks: `npm run lint`, `npm test` (Jest), `npm run test:e2e` (Playwright), `npm run test:a11y`, `npm run check:links`, `npm run build`.

## Deployment

- Self-hosted server with Docker Compose and Caddy, set up from `deploy/server` (`bootstrap.sh`, `compose.yml`, `Caddyfile`).
- Pull-based deploy: `deploy/server/deploy.sh` runs on a schedule on the server, fetches `master`, and rebuilds whenever `master` has a new commit. **Every push to `master` goes live.** This handover is on the branch `docs/handover-2026-12-17` for that reason; the owner merges.
- The same server also serves other TBC apps from `deploy/server/apps`; a change to the Caddy or Compose files affects them too.
- Backups, health checks and security scans: `backup.sh`, `health.sh`, `security-scan.sh`, plus fail2ban rules in `deploy/server/fail2ban`.
- `vercel.json` is still in the repo from earlier Vercel hosting.

## Environment variable names

Names only; never commit values.

- `DATABASE_URL`
- `SESSION_SECRET`, `ADMIN_PASSWORD`
- `CRON_SECRET`
- `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`
- `GOOGLE_SHEETS_WEBHOOK_URL`
- `VISIT_SALT`
- `VERCEL_ENV`, `VERCEL_URL`, `NODE_ENV`, `PLAYWRIGHT_TEST_BASE_URL`

Server secrets are set on the server with `deploy/server/set-secret.sh`; `env-status.sh` shows which names are set.

## Open tasks and known bugs

- Draft PR 1 (Vercel analytics) is open; decide whether it still applies now that hosting is self-managed.
- Ask the owner for the current list of website tasks; it is not kept in this public repo.

## Next 3 steps

1. Ask the owner what is next for the website before changing anything.
2. Run `npm run lint`, `npm test` and `npm run build` on `master` to confirm a clean baseline.
3. Keep every change on a branch with a PR, since a push to `master` deploys.

## Update 24 Dec 2026

Branch `build/2026-12-24-tbcreborn-fixes`, from `origin/master` at a5de384. Not merged, not deployed: the owner merges.

### What was built

- **Failing tests fixed.** On `master`, 2 of 95 Jest tests failed: the post importer's dry run needed a database, and two glossary SEO descriptions were over 160 characters. The importer now only connects when `DATABASE_URL` is set (its test strips that variable), and the two descriptions were shortened.
- **Security (from `SECURITY_AUDIT.md`).** Origin/Referer CSRF check on `/api/admin/auth` and `/api/admin/posts`; zod validation of admin post saves and deletes (slug format, status values, lengths); generic error from `/api/cron/verify-blog`; `npm audit fix` without `--force` (40 advisories down to 28). New tests in `__tests__/api/admin-csrf.test.ts`. `SECURITY_AUDIT.md` has a re-check section.
- **Jest config.** `sanitize-html` 2.19 pulls in ES-module-only `htmlparser2` 12, so `jest.config.js` now lets Jest compile those packages.
- **README.** Real setup steps, every environment variable name the code reads, and the checks.

### What works

- `npm ci`, `npm run lint`, `npx tsc --noEmit`: clean.
- `npm test`: 112 of 112 pass (16 suites).
- `npm run build`: passes with `DATABASE_URL` and `DIRECT_URL` pointing at a local PostgreSQL database with the schema pushed. Without a database the build fails by design, because blog pages are built from it.
- A local `next start` of that build served the home page, a blog post and a glossary page (200).
- Not run: Playwright end-to-end and accessibility tests (no browser here).
- Correction to the notes above: `master` no longer has a `vercel.json`, and there are no GitHub Actions workflows. Only `master` deploys.

### What's left

- `next` 14.2.35 has a critical advisory whose fix is Next 16; `eslint-config-next`, `nodemailer` and `jest-environment-jsdom` need major upgrades too.
- Session revocation and rate limits are in memory per process: lost on restart, and revocation is not seen by the Edge middleware. A database-backed store would close this.
- `prisma/migrations` holds only one migration; the server uses `prisma db push`. A fresh database needs `db push`, not `migrate deploy`.

### Next 3 steps

1. Review branch `build/2026-12-24-tbcreborn-fixes` and merge it into `master` when happy (that deploys). After the merge, log in to the admin and save one post to confirm the new Origin check passes on the live hosts.
2. Plan the Next 14 to 16 upgrade on its own branch, with the Playwright tests run against a local build.
3. Move session revocation and rate limits to PostgreSQL so they survive restarts.

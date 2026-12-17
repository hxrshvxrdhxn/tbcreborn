# TBC website handover (17 Dec 2026)

Written for the next Claude account that picks this up from GitHub. This repository is **public**: keep client names, lead details, pricing and any other non-public company information out of it, including in commits, docs and PR text.

## What it is

The Turbo Bytes Consulting marketing website: a Next.js app with service, product, industry and blog pages, calculators and free tools, contact and consultation forms, an admin area and a blog admin. Data is in PostgreSQL through Prisma.

## Current status (17 Dec 2026)

- `master` is the live branch. The latest change is the owner's merge of PR 9 (smooth animations) on 17 Dec 2026.
- Open: draft PR 1 (Vercel analytics).
- Other TBC product work was paused by the owner on 14 Dec 2026; the website was still being changed after that by the owner.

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

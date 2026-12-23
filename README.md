# Turbo Bytes Consulting website

The Turbo Bytes Consulting marketing site: a [Next.js](https://nextjs.org) 14 App Router app with service, product, industry and blog pages, calculators and free tools, contact and consultation forms, an admin area and a blog admin. Data is in PostgreSQL through Prisma.

This repository is public. Never commit `.env` files, secret values, client or lead details.

## Requirements

- Node.js 20 (the server image uses `node:20-alpine`) and npm
- PostgreSQL 14 or later, for local development and for `npm run build`

## Setup

```bash
npm ci                            # installs packages and runs `prisma generate`
cp /path/to/your/env .env.local   # fill in the variables listed below
npx prisma db push                # creates the tables in the database named by DATABASE_URL
npm run dev                       # http://localhost:7000
```

Use a local database for development. `prisma db push` changes the schema of whatever database `DATABASE_URL` points at, so never run it from your machine against the live database.

The site reads `.env.local` (and `.env`), both ignored by git.

## Environment variables

Names only; never commit values.

| Name | Needed for |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string. Required for `npm run dev`, `npm run build` (blog pages are built from the database) and the site itself. |
| `DIRECT_URL` | Direct (non-pooled) PostgreSQL connection for Prisma. Locally, set it to the same value as `DATABASE_URL`. |
| `SESSION_SECRET` | Signs admin session tokens. Admin login fails closed without it. |
| `ADMIN_PASSWORD` | Password for `/admin` and `/blog-admin`. |
| `CRON_SECRET` | Bearer token for `/api/cron/*` and `/api/mobile/*`. |
| `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS` | Outgoing mail for form notifications (port 465). Without them forms still save, and no mail is sent. |
| `SMTP_FROM` | Optional sender address for notifications. |
| `GOOGLE_SHEETS_WEBHOOK_URL` | Optional: copies form submissions and alerts to a Google Sheet. |
| `VISIT_SALT` | Salt for hashing visitor IPs in visit stats (falls back to `CRON_SECRET`). |
| `INTERNAL_ORIGIN` | Optional: the site's own internal address for self-calls (default `http://127.0.0.1:3000`). |
| `PLAYWRIGHT_TEST_BASE_URL` | Optional: base URL for the Playwright tests (default `http://localhost:7000`). |

On the server, secrets are set with `deploy/server/set-secret.sh`, and `deploy/server/env-status.sh` shows which names are set.

## Checks

```bash
npm run lint          # ESLint
npx tsc --noEmit      # type check
npm test              # Jest unit and API tests (no database needed)
npm run build         # production build; needs DATABASE_URL and DIRECT_URL pointing at a database with the schema
npm run check:links   # internal link check
npm run test:e2e      # Playwright end-to-end tests (needs a running site and installed browsers)
npm run test:a11y     # accessibility tests (Playwright + axe)
```

`scripts/import-handoff-posts.ts` imports Markdown posts. It is a dry run unless given `--apply`, and it only connects to a database when `DATABASE_URL` is set.

## Hosting

The site runs on TBC's own server (Docker, Caddy and PostgreSQL), not on Vercel. The files in `deploy/server` set it up, and the server pulls `master` every 5 minutes, so **every push to `master` goes live**. Work on a branch and merge only when it is ready. The scheduled jobs that used to be Vercel crons run from `/etc/cron.d/tbc` through `deploy/server/cron-call.sh`.

## Security

See `SECURITY_AUDIT.md` for the hardening in place and the items still open.

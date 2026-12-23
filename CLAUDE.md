# TBC website: notes for coding agents

- **This repository is public.** Never commit secrets, client names, lead or contact details, pricing, internal plans or security findings. Put those in the owner's private repos or ask the owner.
- **A push to `master` deploys** (pull-based deploy on the server, `deploy/server/deploy.sh`). Work on a branch and open a PR; the owner merges.
- `deploy/server` also configures other apps on the same server. Treat changes to `compose.yml`, `Caddyfile` and `apps/` as production changes and get the owner's yes.
- Next.js App Router, TypeScript, Tailwind, Prisma with PostgreSQL. Dev server on port 7000.
- Before a PR: `npm run lint`, `npm test`, `npm run build`; run Playwright (`npm run test:e2e`, `npm run test:a11y`) for UI changes and `npm run check:links` after changing routes.
- British spelling in site copy. Conventional commits.
- Do not deploy or change server settings without the owner's yes.

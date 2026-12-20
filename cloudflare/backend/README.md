# Cloudflare backend

This is the Cloudflare Workers API for Secure Sense. The Vercel frontend uses this Worker for learner authentication and learner data APIs backed by D1.

This setup starts with an empty database. It does not import records from the crashed self-hosted Supabase instance. Keep the old server or storage untouched if recovery may still be possible.

Before using this for real learner accounts, schedule D1 exports, keep a copy outside the Cloudflare account, and test restoring it. See Cloudflare's [D1 import and export guide](https://developers.cloudflare.com/d1/best-practices/import-export-data/).

## What is included

- Better Auth email/password accounts, email verification, email sign-in codes and password-reset codes.
- Resend delivery for authentication emails.
- Per-user progress sync and project submissions, with server-side ownership checks.
- Account email preferences and account deletion.
- Admin learner/submission endpoints. An administrator must be promoted manually in D1.
- D1 schema for learner progress, projects and email preferences.

The learner account, progress, project submission, review retrieval and account-email preference flows use this API. The Next.js `/admin/learning` page and scheduled learner follow-up job still read the legacy Supabase project and do not yet include new D1 learners or submissions. News refresh, enquiry delivery and Signal Desk also remain on their existing deployment.

## Local development

Requires Node.js 20 or later.

```powershell
cd cloudflare\backend
npm install
if (-not (Test-Path .dev.vars)) { Copy-Item .dev.vars.example .dev.vars }
npx wrangler dev
```

Replace the example values in `.dev.vars` with local-only test values. Never commit `.dev.vars`.

The local frontend origin is configured as `http://localhost:9002`. Update `APP_ORIGINS` in `.dev.vars` for the exact frontend origin(s) you intend to allow; do not use `*`.

## First Cloudflare deployment

Authenticate locally; do not paste an API token into chat or commit one:

```powershell
npx wrangler login
npx wrangler deploy
```

Wrangler provisions the D1 database from `wrangler.jsonc` if it does not exist. Configure the Worker secrets from the `cloudflare\backend` directory:

```powershell
npx wrangler secret put BETTER_AUTH_SECRET
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put RESEND_FROM
npx wrangler secret put BOOTSTRAP_TOKEN
```

Use a unique random `BETTER_AUTH_SECRET` with at least 32 characters and a separate random `BOOTSTRAP_TOKEN`. `RESEND_FROM` must be a sender address verified by Resend.

Set `APP_ORIGINS` in the Worker variables to the exact frontend origins. Production currently allows `https://www.zeenthecyber.online` and `https://secure-sense.vercel.app`. Do not include a trailing slash or use a wildcard.

For production authentication, bind the Worker to `api.zeenthecyber.online` (or an API hostname under the same parent domain as the Vercel site) before switching the frontend. The `workers.dev` address is for initial smoke tests; browsers may block auth cookies when the API is on a different site.

The first protected setup call creates Better Auth's D1 schema:

```powershell
$token = Read-Host "BOOTSTRAP_TOKEN"
Invoke-RestMethod -Method Post `
  -Uri "https://secure-sense-api.<your-workers-subdomain>.workers.dev/_internal/migrate-auth" `
  -Headers @{ Authorization = "Bearer $token" }
```

Then apply the learner tables and remove the temporary bootstrap secret:

```powershell
npm run db:migrate:remote
npx wrangler secret delete BOOTSTRAP_TOKEN
```

The auth schema setup endpoint returns 404 when `BOOTSTRAP_TOKEN` is absent. Delete the secret immediately after the initial migration.

## Promote the first administrator

Create and verify the administrator account through Better Auth first. Then run this in the D1 console, replacing the email with the exact administrator email:

```sql
UPDATE "user" SET role = 'admin' WHERE lower(email) = lower('admin@example.com');
```

The role is server-owned and is not accepted from public sign-up requests.

## API routes

- `GET /health`
- `/api/auth/*` — Better Auth
- `GET|PUT /api/learn/progress`
- `GET|POST /api/learn/projects`
- `GET|PATCH|DELETE /api/learn/account`
- `GET /api/admin/learners`
- `GET /api/admin/submissions`
- `PATCH /api/admin/submissions/:id`

Browser requests must use credentials and come from an origin listed in `APP_ORIGINS`. The Vercel frontend calls the Worker using `NEXT_PUBLIC_CLOUDFLARE_AUTH_URL`; no Cloudflare API key belongs in frontend code.

## Checks

```powershell
npm test
npm run typecheck
npm run deploy -- --dry-run
```

# SuleZeen website

The public website for SuleZeen: dispatch, tracking and verified handover for agricultural marketplaces, the ZeenTheCyber cybersecurity community and security services, and SuleZeen Studio. Built with Next.js (App Router), React, TypeScript and Tailwind CSS, and deployed on Vercel.

This repository is the company website. The supply-chain pages describe and illustrate the product; they do not run warehouse, finance, escrow or ledger operations.

## Routes

| Path | What it is |
|---|---|
| `/` | Home |
| `/supply-chain` | Agricultural product, maize pilot and workflow illustration |
| `/cybersecurity`, `/community`, `/platform`, `/integrations`, `/solutions` | ZeenTheCyber community, research, tools and security services |
| `/studio` | Tech training tracks, creator learning, earning and planning tools |
| `/company`, `/investors` | Company profile and investor bio |
| `/learn` | Free self-paced courses |
| `/contact`, `/request-a-quote` | Enquiry form and contact routes |
| `/privacy`, `/terms` | Policies |
| `/signal-desk`, `/admin` | Private workspaces, off unless enabled (see `docs/`) |

## Develop

Requires Node.js 20 or later.

```bash
npm install
cp .env.example .env.local   # then fill in what you need
npm run dev                  # http://localhost:9002
```

## Check before deploying

```bash
npm run typecheck
npm run test:access
npm run test:documents
npm run test:enquiry         # mock sender; never sends mail
npm run build
```

## Configuration

Every variable is listed with notes in [.env.example](.env.example).

- **Enquiries** go to `admin@zeenthecyber.online` through Resend. Without `RESEND_API_KEY` the form shows an error and offers an email draft.
- **Article analysis** needs `GEMINI_API_KEY`.
- **Rate limiting** applies to enquiries and analysis. Set the Upstash variables to share counts across server instances.
- **Search and social**: set the verification codes and `NEXT_PUBLIC_SOCIAL_LINKS`.
- **Analytics**: Vercel Web Analytics and Speed Insights load on public pages when hosted on Vercel. Enable both in the Vercel project settings.

## Courses

Courses work without any setup: progress is saved in the learner's browser.

To add accounts and project review:

1. Create a Supabase project and run [supabase/schema.sql](supabase/schema.sql) in its SQL editor.
2. Set the three Supabase variables from `.env.example`, then redeploy.
3. In Supabase, under Authentication, set the site URL and add `https://your-domain/learn/account` as a redirect URL.
4. Configure custom SMTP there (Resend works). Supabase's built-in email is for testing only.
5. Review projects at `/admin/learning`, protected by the same credentials as `/admin`.

Lesson progress is reported by the learner's browser, so treat records of completion as self-reported.

## Where content lives

| Content | File |
|---|---|
| Company and Studio copy | `src/lib/company.ts` |
| Tech training tracks | `src/lib/studio-tracks.ts` |
| Earning paths and channel plan | `src/lib/studio-growth.ts` |
| Articles | `src/lib/articles.ts` |
| Course lessons and quizzes | `src/lib/learn/courses/` |
| Investor bio | `src/lib/investor-bio.ts` |
| Achievements and reporting period | `src/lib/achievements.ts` |
| Contact destinations | `src/lib/contact.ts` |
| Privacy policy and terms | `src/app/(site)/privacy`, `src/app/(site)/terms` |

Keep claims truthful: do not add figures, customers, certifications, course dates or outcomes that cannot be supported. Update the privacy policy whenever the site starts collecting or sending something new.

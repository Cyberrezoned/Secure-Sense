# Sign-in email templates

Supabase Auth sends these when someone signs in, confirms an email, recovers
an account, changes their email or is invited. They share the design of the
course follow-up emails in `src/lib/learn/email-layout.ts`.

Do not edit the `.html` files by hand. Change `scripts/build-email-templates.mts`
or the layout, then rebuild:

    node node_modules/tsx/dist/cli.mjs scripts/build-email-templates.mts

On the self-hosted server the files live in
`~/supabase-project/email-templates/` inside the Supabase VM. A small private
nginx container (`supabase-email-templates`, defined in
`docker-compose.override.yml`) serves them to the auth container, and the
`GOTRUE_MAILER_TEMPLATES_*` and `GOTRUE_MAILER_SUBJECTS_*` settings point at
them. After copying new files, restart auth:

    docker compose up -d --force-recreate auth

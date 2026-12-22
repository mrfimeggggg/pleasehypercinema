# HYPERCINEMA — Netlify + Supabase deployment

This project uses the PostgreSQL wire protocol through the `pg` package. Supabase provides PostgreSQL, so the existing database layer and JSONB collections are retained. The app does **not** need the Supabase JavaScript SDK or browser-side database credentials.

## Netlify build settings
- Base directory: leave blank (repository root)
- Build command: `npm install`
- Publish directory: `public`
- Functions directory: `netlify/functions` (configured in `netlify.toml`)
- Node version: 20 or newer

## Supabase database connection
1. Create a Supabase project.
2. In the Supabase dashboard open **Connect** and select the **Session pooler** connection string (recommended for this Node `pg` application on Netlify). If using the Transaction pooler instead, use its transaction-pooler connection string.
3. Copy the URI and keep its password private. The pooler username commonly includes the project reference, for example `postgres.<project-ref>`; copy the exact value Supabase provides.
4. In Netlify, open **Site configuration → Environment variables** and add `SUPABASE_DB_URL` with the full PostgreSQL URI. Include TLS as specified by Supabase (normally `sslmode=require`).
5. You may use `DATABASE_URL` instead; `SUPABASE_DB_URL` takes precedence when both are set. Do not set both unless you intentionally want the Supabase-specific variable to override the other one.

The app creates its `hc_json_store` table automatically at startup and seeds its collections from the included local JSON files only when the matching database collection does not already exist. Existing Supabase collection data is not overwritten during startup.

## Other required Netlify environment variables
Set these for the Production context (and Deploy Previews only if needed):

- `NODE_ENV=production`
- `SUPABASE_DB_URL` — Supabase PostgreSQL pooler URI (or use `DATABASE_URL`)
- `UGMOV_API_URL=https://movapi.ugbigbrands.com`
- `UGMOV_API_KEY` — your UG MOV API key
- `ADMIN_EMAIL` — super-admin email
- `ADMIN_PASSWORD` — super-admin password
- `ADMIN_SESSION_SECRET` — long random secret, at least 32 characters
- `ADULT_ACCESS_PASSCODE` — adult-section passcode (if enabled)
- `ADULT_ACCESS_SECRET` — long random secret (if adult access is enabled)
- `MARZPAY_API_KEY` and `MARZPAY_API_SECRET` — if MarzPay payments are enabled
- `MARZPAY_CALLBACK_URL=https://YOUR-DOMAIN/api/payments/webhook` — replace `YOUR-DOMAIN` with the live domain
- `TMDB_API_KEY` — if TMDB fallback/catalogue features are used

Do not put the Supabase `service_role` key or database password in frontend files, commit `.env`, or paste secrets into public build logs. This app connects server-side using the PostgreSQL URI; Supabase `anon` and `service_role` API keys are not needed for this database connection. Changes to Netlify environment variables require a new deploy.

## What the Netlify adapter does
- Adapts the existing Node HTTP backend through `serverless-http`.
- Rewrites `/api/*`, stream/image/download proxy paths, `/search`, `/dashboard`, and health checks to the function.
- Uses signed stateless administrator cookies for serverless requests.
- Retains the existing `public/` frontend and PostgreSQL JSONB collection storage.

## Deploy and verify
1. Deploy the repository/ZIP contents to Netlify.
2. Add the environment variables above.
3. Trigger a fresh deploy.
4. Open `https://YOUR-DOMAIN/health`. Confirm it reports `status: ok` and `database: connected`.
5. Test registration/login, admin login, catalogue endpoints, playback, payments, and downloads separately.

## Important limitations
Netlify Functions are not a general-purpose always-on Node server. Long-running video proxying, FFmpeg conversion, large downloads, and provider streaming may hit serverless execution, response-size, or timeout limits. A successful site deploy and database health check do not prove these media workflows work. Test them with real streams; if they exceed Netlify's limits, keep the media/API backend on a suitable Node host and use Netlify for the frontend.

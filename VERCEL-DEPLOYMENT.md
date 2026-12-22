# HYPERCINEMA — Vercel deployment

## Project settings
- Root Directory: `.` (the folder containing `package.json`, `server.js`, `vercel.json`, and `public/`)
- Framework Preset: Other
- Build Command: `npm install` (also declared in `vercel.json`)
- Output Directory: `public` (also declared in `vercel.json`)
- Install Command: leave the default, or `npm install`

Do not set the output directory to `hc_netlify_inspect`, `hc_netlify_inspect/public`, or the repository root. This archive is flattened so `public/` is directly under the project root.

## Required environment variables
Set these in Vercel → Project → Settings → Environment Variables for Production (and Preview if needed):
- `NODE_ENV=production`
- `SUPABASE_DB_URL` (Supabase PostgreSQL connection string) or `DATABASE_URL`
- `UGMOV_API_URL=https://movapi.ugbigbrands.com`
- `UGMOV_API_KEY`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `ADMIN_SESSION_SECRET` (use a new random secret of at least 32 characters)
- `ADULT_ACCESS_PASSCODE` and `ADULT_ACCESS_SECRET` if adult access is enabled
- `MARZPAY_API_KEY` and `MARZPAY_API_SECRET` if MarzPay is enabled
- `MARZPAY_CALLBACK_URL` set to the callback route actually configured by the payment provider
- `TMDB_API_KEY` if TMDB features are enabled

Never put secrets in source files or commit `.env`.

## Deploy and verify
1. Upload the contents of this ZIP to the repository root (not an extra nested folder).
2. Confirm Vercel Root Directory points to the folder containing `vercel.json`.
3. Redeploy with a fresh deployment.
4. Open `/health`; a healthy database-backed deployment should return JSON with `status: ok` and `database: connected`.
5. Open `/css/site-foundation.css` and `/assets/logo.png` to verify static assets are being served. The homepage should then load its dark theme.
6. Test login, registration, admin functions, catalogue and playback separately.

A successful build does not prove that Supabase, UG MOV streaming, TMDB, or MarzPay credentials and external services are working. Playback and payments require separate live tests.

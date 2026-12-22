# Netlify runtime directory fix

Netlify Functions run from a read-only deployed bundle. The previous server startup attempted to create `data/` beside the bundled function and crashed with `ENOENT`.

This update separates data paths:
- Bundled, read-only catalogues (`licensed-movie-catalog.json`, `Genius_live.json`, and seed JSON) are read from the deployed `data/` directory.
- Mutable fallback JSON files are written under `/tmp/hypercinema-data` on Netlify.
- Persistent user/payment/admin collections continue to use Supabase PostgreSQL when `SUPABASE_DB_URL` (or `DATABASE_URL`) is configured.

`/tmp` is ephemeral, so it is only a runtime fallback; Supabase remains the persistent store.

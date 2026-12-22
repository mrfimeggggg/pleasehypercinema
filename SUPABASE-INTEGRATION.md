# Supabase integration notes

HYPERCINEMA is connected to Supabase through Supabase's managed PostgreSQL database. Its existing `pg` driver, `hc_json_store` table, and JSONB collection persistence remain in use. This avoids rewriting the existing application storage layer or changing the catalogue format.

## Netlify environment variable
Set `SUPABASE_DB_URL` to the PostgreSQL connection URI from Supabase → Connect → Session pooler. Use the exact username, host, port, database, and password shown by Supabase. Ensure TLS is enabled (`sslmode=require` where provided). The app also supports `DATABASE_URL` for backwards compatibility; `SUPABASE_DB_URL` takes precedence.

No Supabase API key is required for this server-side PostgreSQL connection. Never expose the database password or service-role key in public frontend code.

## First-start behavior
On first connection the app creates `hc_json_store`. It seeds each known collection from the project's local `data/*.json` file only if that collection does not already exist in the database. On later starts it loads the database payload. The existing database collection is not replaced by the local seed during startup.

## Verification
After deploying with the variable set, open `/health`. Expected response includes `status: ok` and `database: connected`. Then test account creation, login, admin functions, catalogue loading, payment callbacks, and media downloads.

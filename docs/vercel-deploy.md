# Vercel Deployment Setup (apps/web)

This project now includes a real Next.js app in `apps/web`.

Use these exact settings in Vercel when importing the repository:

- **Framework Preset**: Next.js
- **Root Directory**: `apps/web`
- **Build Command**: `npm run build`
- **Install Command**: `npm install`
- **Output Directory**: leave blank (default for Next.js)

## Environment variables to set in Vercel

Add all of these in **Project Settings -> Environment Variables**:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `DATABASE_URL`
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`
- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`
- `SENTRY_DSN`
- `SQUARE_ENV`
- `SQUARE_ACCESS_TOKEN`
- `SQUARE_LOCATION_ID`

You can copy keys from your local `.env` setup into Vercel.

## Verify deployment

After deploy, check:

- `/` loads and shows environment setup status cards.
- `/api/health` returns JSON with `"ok": true`.


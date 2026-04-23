# SupplyFlow Web App (Next.js + Supabase)

This app is the frontend/web runtime for SupplyFlow.

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Supabase client wiring (server/client helpers)

## 1) Install dependencies

From the repository root:

```bash
npm install
```

## 2) Configure environment variables

Copy `.env.example` to `.env.local`:

```bash
cp apps/web/.env.example apps/web/.env.local
```

Required values:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server only)

Recommended values for full platform wiring:

- `DATABASE_URL`
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`
- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`
- `SENTRY_DSN`
- `SQUARE_ENV` (`sandbox` or `production`)
- `SQUARE_ACCESS_TOKEN`
- `SQUARE_LOCATION_ID`

## 3) Run the app

From the repository root:

```bash
npm run web:dev
```

Open:

- Home: `http://localhost:3000`
- Health: `http://localhost:3000/api/health`

## 4) Vercel settings

- Framework preset: **Next.js**
- Root directory: **`apps/web`**
- Build command: `npm run build`
- Install command: `npm install`
- Add the environment variables listed above

## Notes

- The home page intentionally shows env readiness status so setup is easy to verify.
- The health endpoint checks required env presence and reports ready/not_ready.

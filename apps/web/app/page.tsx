import { getEnvStatus } from "@/lib/env";

function StatusBadge({ enabled }: { enabled: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
        enabled
          ? "bg-green-100 text-green-700"
          : "bg-amber-100 text-amber-700"
      }`}
    >
      {enabled ? "configured" : "missing"}
    </span>
  );
}

export default function Home() {
  const status = getEnvStatus();

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-8 px-6 py-10">
      <header className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
          SupplyFlow
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Next.js + Supabase Starter
        </h1>
        <p className="max-w-2xl text-sm text-slate-600">
          This app is scaffolded for Vercel deployment. Add environment variables
          in Vercel (Project Settings → Environment Variables), then confirm the
          status below before building the rest of the platform.
        </p>
      </header>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-slate-900">
          Required environment variables
        </h2>
        <div className="space-y-3">
          {status.required.map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between gap-3 rounded-lg border border-slate-100 px-3 py-2"
            >
              <code className="text-xs text-slate-700">{item.key}</code>
              <StatusBadge enabled={item.present} />
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="mb-2 text-lg font-semibold text-slate-900">Quick checks</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700">
          <li>
            Health endpoint:{" "}
            <a className="text-blue-700 underline" href="/api/health">
              /api/health
            </a>
          </li>
          <li>
            Client can read only{" "}
            <code className="text-xs">NEXT_PUBLIC_SUPABASE_*</code> values.
          </li>
          <li>
            Keep <code className="text-xs">SUPABASE_SERVICE_ROLE_KEY</code> server
            only.
          </li>
        </ul>
      </section>
    </main>
  );
}

import { NextResponse } from "next/server";
import { getEnvSummary } from "@/lib/env";

export async function GET() {
  const summary = getEnvSummary();
  return NextResponse.json(
    {
      ok: summary.healthy,
      status: summary.healthy ? "ok" : "degraded",
      app: "supplyflow-web",
      env: summary,
      timestamp: new Date().toISOString(),
    },
    { status: 200 },
  );
}

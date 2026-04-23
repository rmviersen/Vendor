type EnvStatus = {
  key: string;
  required: boolean;
  present: boolean;
  scope: "public" | "server";
};

const REQUIRED_PUBLIC_KEYS = [
  "NEXT_PUBLIC_SUPABASE_URL",
  "NEXT_PUBLIC_SUPABASE_ANON_KEY",
] as const;

const REQUIRED_SERVER_KEYS = [
  "SUPABASE_SERVICE_ROLE_KEY",
  "DATABASE_URL",
  "UPSTASH_REDIS_REST_URL",
  "UPSTASH_REDIS_REST_TOKEN",
  "RESEND_API_KEY",
  "RESEND_FROM_EMAIL",
  "SENTRY_DSN",
  "SQUARE_ENV",
  "SQUARE_ACCESS_TOKEN",
  "SQUARE_LOCATION_ID",
] as const;

function hasValue(value: string | undefined): boolean {
  return typeof value === "string" && value.trim().length > 0;
}

function getKeyStatus(
  key: string,
  scope: "public" | "server",
  required = true,
): EnvStatus {
  return {
    key,
    required,
    present: hasValue(process.env[key]),
    scope,
  };
}

export const env = {
  next_public_supabase_url: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  next_public_supabase_anon_key: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
  supabase_service_role_key: process.env.SUPABASE_SERVICE_ROLE_KEY ?? "",
} as const;

export function getSupabasePublicConfig(): {
  url: string;
  anonKey: string;
} {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!hasValue(url)) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL");
  }
  if (!hasValue(anonKey)) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_ANON_KEY");
  }

  return {
    url: url as string,
    anonKey: anonKey as string,
  };
}

export function getEnvChecklist(): EnvStatus[] {
  return [
    ...REQUIRED_PUBLIC_KEYS.map((key) => getKeyStatus(key, "public")),
    ...REQUIRED_SERVER_KEYS.map((key) => getKeyStatus(key, "server")),
  ];
}

export function getEnvSummary(): {
  total: number;
  present: number;
  missing: number;
  healthy: boolean;
} {
  const checklist = getEnvChecklist();
  const present = checklist.filter((item) => item.present).length;
  const total = checklist.length;

  return {
    total,
    present,
    missing: total - present,
    healthy: present === total,
  };
}

export function getEnvStatus(): {
  required: EnvStatus[];
  summary: ReturnType<typeof getEnvSummary>;
} {
  const required = getEnvChecklist();
  return {
    required,
    summary: getEnvSummary(),
  };
}

export const hasRequiredServerEnv = REQUIRED_SERVER_KEYS.every((key) =>
  hasValue(process.env[key]),
);

export const appEnv = {
  node_env: process.env.NODE_ENV ?? "development",
} as const;

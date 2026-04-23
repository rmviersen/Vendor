import { createClient } from "@supabase/supabase-js";
import { env } from "@/lib/env";

export const supabaseServer = createClient(
  env.next_public_supabase_url,
  env.supabase_service_role_key,
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  },
);

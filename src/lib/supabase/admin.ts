import { createClient } from "@supabase/supabase-js";

import { env, supabaseServerKey } from "@/lib/env";
import type { Database } from "@/lib/supabase/database.types";

export function getSupabaseAdminClient() {
  if (
    !env.NEXT_PUBLIC_SUPABASE_URL ||
    !supabaseServerKey
  ) {
    return null;
  }

  return createClient<Database>(
    env.NEXT_PUBLIC_SUPABASE_URL,
    supabaseServerKey,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    },
  );
}

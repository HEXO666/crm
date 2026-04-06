import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

import { env, supabasePublicKey } from "@/lib/env";
import type { Database } from "@/lib/supabase/database.types";

export async function getSupabaseServerClient() {
  if (!env.NEXT_PUBLIC_SUPABASE_URL || !supabasePublicKey) {
    return null;
  }

  const cookieStore = await cookies();

  return createServerClient<Database>(
    env.NEXT_PUBLIC_SUPABASE_URL,
    supabasePublicKey,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options);
            });
          } catch {
            // Server Components can read cookies but cannot always mutate them.
          }
        },
      },
    },
  );
}

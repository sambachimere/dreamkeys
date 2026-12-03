import { Database } from "@/types/database/schema";
import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";

export const createClient = (): SupabaseClient<Database> => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (url && anonKey) {
    return createBrowserClient<Database>(url, anonKey);
  }

  return new Proxy({} as SupabaseClient<Database>, {
    get(_target, prop) {
      if (prop === "then") return undefined;
      throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY");
    },
  });
};

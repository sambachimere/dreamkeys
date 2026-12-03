import "server-only";

import { Database } from "@/types/database/schema";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export const createAdminInstance = (): SupabaseClient<Database> => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL");
  }
  if (!serviceRoleKey) {
    throw new Error("Missing SUPABASE_SERVICE_ROLE_KEY");
  }

  return createClient<Database>(url, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
};

let cachedAdminClient: SupabaseClient<Database> | null = null;

function getAdminInstance(): SupabaseClient<Database> {
  if (!cachedAdminClient) {
    cachedAdminClient = createAdminInstance();
  }
  return cachedAdminClient;
}

export const supabaseAdmin: SupabaseClient<Database> = new Proxy(
  {} as SupabaseClient<Database>,
  {
    get(_target, prop) {
      const client = getAdminInstance();
      const value = Reflect.get(client, prop, client);
      return typeof value === "function" ? value.bind(client) : value;
    },
  },
);

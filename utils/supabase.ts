import { Database } from "@/types/database/schema";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL: string = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const SUPABASE_ANON_KEY: string = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

if (!SUPABASE_URL) console.error("Missing SUPABASE_URL");
if (!SUPABASE_ANON_KEY) console.error("Missing SUPABASE_ANON_KEY");

export const SUPABASE_PUBLIC_STORAGE_URL = `${SUPABASE_URL}/storage/v1/object/public`;

// export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_ANON_KEY);
export const supabase = createClientComponentClient<Database>();
export const adminAuthSupabase = supabase.auth.admin;

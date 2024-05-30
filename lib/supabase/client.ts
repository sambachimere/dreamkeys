import { Database } from "@/types/database/schema";
import { createBrowserClient } from "@supabase/ssr";

const PUBLIC_SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const PUBLIC_SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!PUBLIC_SUPABASE_URL) console.error("Missing PUBLIC_SUPABASE_URL");
if (!PUBLIC_SUPABASE_ANON_KEY) console.error("Missing PUBLIC_SUPABASE_ANON_KEY");

export const createClient = () => createBrowserClient<Database>(PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY);

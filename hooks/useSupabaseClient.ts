import { createClient } from "@/lib/supabase/server";

export default function useSupabaseClient() {
  const supabase = createClient();

  return supabase;
}

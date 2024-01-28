import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";

export default function useSupabaseClient() {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

  return supabase;
}

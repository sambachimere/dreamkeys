import "server-only";
import { unstable_noStore } from "next/cache";

import { supabaseAdmin } from "@/lib/supabase/admin";

export async function getInterventions() {
  unstable_noStore();

  const { data, error, status } = await supabaseAdmin
    .from("interventions")
    .select("*, properties(*), tenant_files(*), payments(*)")
    .order("created_at", { ascending: false });

  if (error && status !== 406) {
    console.warn(error);
    throw error;
  }

  return data || [];
}


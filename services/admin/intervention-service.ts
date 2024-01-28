import "server-only";

import { supabaseAdmin } from "@/lib/supabase/admin";

export async function getInterventions() {
  const { data, error, status } = await supabaseAdmin
    .rpc("get_interventions")
    .order("intervention_created_at", { ascending: false });
  // const { data, error, status } = await supabaseAdmin
  //   .from("interventions")
  //   .select(`*, properties(*), tenant_files(*), payments(*)`);

  console.log("getInterventions -> data: ", data);

  if (error && status !== 406) {
    console.warn(error);
    throw error;
  }

  // return data as InterventionWithAllRelations[];
  return data;
}

"use server";
import "server-only";

import { cookies } from "next/headers";

import { createClient } from "@/lib/supabase/server";

export async function getInterventionsByTenantFileId(params: { tenantFileId }) {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase.rpc("get_interventions_by_tenant_file", {
    p_tenant_file_id: params.tenantFileId,
  });

  if (error) {
    throw error;
  }

  return data;
}

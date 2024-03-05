import "server-only";

import { supabaseAdmin } from "@/lib/supabase/admin";
import { Tenants } from "@/services/client/tenant-service";

export async function getTenantsByTenantFileId(params: { tenantFileId }) {
  if (!params.tenantFileId) {
    console.warn("Unable to retrieve tenant file: Missing params");
    return;
  }

  const { data, error, status } = await supabaseAdmin
    .from("tenants")
    .select(`*, tenant_files(*)`)
    .eq("tenant_file_id", params.tenantFileId);

  if (error && status !== 406) {
    console.warn(error);
  }

  return data as Tenants["Row"][];
}

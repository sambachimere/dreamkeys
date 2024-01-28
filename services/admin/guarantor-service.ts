import "server-only";

import { supabaseAdmin } from "@/lib/supabase/admin";
import { Guarantors } from "@/services/client/guarantor-service";
import { Tenants } from "@/services/client/tenant-service";

export async function getGuarantorsByTenant(params: { tenantId: Tenants["Row"]["tenant_id"] }) {
  if (!params.tenantId) {
    console.warn("Unable to retrieve tenant's guarantors : Missing params");
    return;
  }

  const { data, error, status } = await supabaseAdmin.from("guarantors").select("*").eq("tenant_id", params.tenantId);

  if (error && status !== 406) {
    console.warn(error);
  }

  return data as Guarantors["Row"][];
}

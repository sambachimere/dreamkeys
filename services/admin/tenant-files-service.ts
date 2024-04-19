import "server-only";

import { supabaseAdmin } from "@/lib/supabase/admin";
import { TenantFilesWithAllRelations } from "@/services/client/tenant-files-service";

export async function getTenantFilesWithAllRelations() {
  const { data, error, status } = await supabaseAdmin
    .from("tenant_files")
    .select(
      `
        *
        , profiles(*)
        , tenants(*,
            guarantors(*)
          )
      `,
    )
    .order("created_at", { ascending: false });

  if (error && status !== 406) {
    throw error;
  }

  return data as TenantFilesWithAllRelations[];
}

export async function getTenantFileById(params: { tenantFileId: number }) {
  if (!params.tenantFileId) {
    console.warn("Unable to retrieve tenant file: missing params");
    return;
  }

  const { data, error, status } = await supabaseAdmin //
    .from("tenant_files")
    .select("*")
    .eq("tenant_file_id", params.tenantFileId)
    .single();

  if (error && status !== 406) {
    throw error;
  }

  return data as any;
}

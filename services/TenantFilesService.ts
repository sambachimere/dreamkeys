import { Database } from "@/types/database/schema";
import { supabase } from "@/utils/supabase";

export type TenantFiles = Database["public"]["Tables"]["tenant_files"];

export async function createUserTenantFile({ createParams }: { createParams: TenantFiles["Insert"] }) {
  if (!createParams.tenant_id) {
    console.warn("Unable to create user's tenant file: Missing params");
    return;
  }

  const { error, status } = await supabase //
    .from("tenant_files")
    .insert({ tenant_id: createParams.tenant_id });

  if (error && status !== 406) {
    console.warn(error);
  }
}

export async function getTenantFilesByUserId(params: { userId: string }) {
  if (!params.userId) {
    console.warn("Unable to retrieve tenant file: Missing params");
    return;
  }

  const { data, error, status } = await supabase //
    .from("tenant_files")
    .select(`*`);

  if (error && status !== 406) {
    console.warn(error);
  }

  return data as TenantFiles["Row"][];
}

export async function deleteTenantFilesById(params: { tenantFileId: TenantFiles["Row"]["tenant_file_id"] }) {
  if (!params.tenantFileId) {
    console.warn("Unable to delete tenant file: Missing params");
    return;
  }

  const { error, status } = await supabase //
    .from("tenant_files")
    .delete()
    .eq("tenant_file_id", params.tenantFileId);

  if (error && status !== 406) {
    console.warn(error);
    throw error;
  }
}

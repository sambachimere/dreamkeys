import { Database } from "@/types/database/schema";
import { SUPABASE_PUBLIC_STORAGE_URL, supabase } from "@/utils/supabase";
import { TenantFiles } from "./TenantFilesService";

export type Tenants = Database["public"]["Tables"]["tenants"];
export type TenantsWithAllRelations = Tenants["Row"] & {
  tenant_files: TenantFiles["Row"][];
};

export async function getTenantsByTenantFileId(params: { tenantFileId: string }) {
  if (!params.tenantFileId) {
    console.warn("Unable to retrieve tenant file: Missing params");
    return;
  }

  const { data, error, status } = await supabase //
    .from("tenants")
    .select(`*, tenant_files(*)`)
    .eq("tenant_file_id", params.tenantFileId);

  if (error && status !== 406) {
    console.warn(error);
  }

  return data as Tenants["Row"][];
}

export async function createTenant(params: { tenantFileId: Tenants["Insert"]["tenant_file_id"]; tenant: Tenants["Insert"] }) {
  if (!params.tenantFileId) {
    console.warn("Unable to create tenant: Missing params");
    return;
  }

  if (!params.tenant) {
    console.warn("No tenant to create");
    return;
  }

  const { data, error, status } = await supabase //
    .from("tenants")
    .insert({ ...params.tenant })
    .select()
    .single();

  if (error && status !== 406) {
    console.warn(error);
  }

  return data as Tenants["Row"];
}

export async function updateTenant(params: { tenantFileId: Tenants["Insert"]["tenant_file_id"]; tenant: Tenants["Update"] }) {
  if (!params.tenantFileId) {
    console.warn("Unable to update tenant: Missing params");
    return;
  }

  if (!params.tenant) {
    console.warn("No tenant to update");
    return;
  }

  const { data, error, status } = await supabase //
    .from("tenants")
    .update({ ...params.tenant, tenant_file_id: Number(params.tenantFileId) })
    .eq("tenant_id", params.tenant.tenant_id)
    .select()
    .single();

  if (error && status !== 406) {
    console.warn(error);
  }

  return data as Tenants["Row"];
}

export async function deleteTenantById(params: { tenantId: Tenants["Row"]["tenant_id"] }) {
  if (!params.tenantId) {
    return;
  }

  const { error, status } = await supabase //
    .from("tenants")
    .delete()
    .eq("tenant_id", params.tenantId);

  if (error && status !== 406) {
    throw error;
  }
}

export async function uploadTenantDocumentMediaFile(tenantId: string, folderName: string, file: File) {
  const filePath = `${tenantId}/${folderName}/${file.name}`;

  console.log("filePath: ", filePath);

  const { error: uploadError } = await supabase.storage //
    .from("tenants")
    .upload(filePath, file, { upsert: true });

  if (uploadError) {
    console.warn(uploadError);
    throw uploadError;
  }

  return filePath;
}

export async function deleteTenantDocumentMediaFile(filePath: string) {
  const { error: deleteError } = await supabase.storage //
    .from("tenants")
    .remove([filePath]);

  if (deleteError) {
    console.warn(deleteError);
    throw deleteError;
  }
}

async function getTenantDocumentMediaFileSrc(filePath: string) {
  return `${SUPABASE_PUBLIC_STORAGE_URL}/property-documents/${filePath}`;
}

import { Database } from "@/types/database/schema";
import { supabase } from "@/utils/supabase";
import { Tenants } from "./TenantService";

export type Guarantors = Database["public"]["Tables"]["guarantors"];

export async function getGuarantorsByTenantFileId(params: { tenantFileId }) {
  if (!params.tenantFileId) {
    console.warn("Unable to retrieve tenant file: Missing params");
    return;
  }

  const { data, error, status } = await supabase //
    .from("tenant_files")
    .select(`tenants(guarantors(*))`)
    .eq("tenant_file_id", params.tenantFileId);

  const guarantorsWithTenant = (data as any)?.[0]?.tenants?.flatMap?.((tenant) =>
    tenant.guarantors.flatMap((guarantor) => guarantor)
  ) as (Guarantors["Row"] & { tenants: Tenants["Row"] })[];

  if (error && status !== 406) {
    console.warn(error);
  }

  return guarantorsWithTenant.sort((a, b) => {
    if (a.guarantor_id === b.guarantor_id) return 0;

    if (a.guarantor_id < b.guarantor_id) {
      return -1;
    } else {
      return 1;
    }
  });
}

export async function getGuarantorsByTenantIds(params: { tenantIds: Tenants["Row"]["tenant_id"][] }) {
  if (!params.tenantIds) {
    console.warn("Unable to retrieve tenant's guarantors : Missing params");
    return;
  }

  const { data, error, status } = await supabase //
    .from("guarantors")
    .select(`*, tenants(*)`)
    .in("tenant_id", params.tenantIds);

  if (error && status !== 406) {
    console.warn(error);
  }

  return data;
}

export async function getGuarantor(params: { guarantorId: Guarantors["Row"]["guarantor_id"] }) {
  if (!params.guarantorId) {
    return;
  }

  const { data, error, status } = await supabase //
    .from("guarantors")
    .select("*")
    .eq("guarantor_id", params.guarantorId)
    .single();

  if (error && status !== 406) {
    throw error;
  }

  return data as Guarantors["Row"];
}

export async function createGuarantor(params: { guarantor: Guarantors["Insert"] }) {
  if (!params.guarantor) {
    console.warn("No guarantor to create");
    return;
  }

  const { data, error, status } = await supabase //
    .from("guarantors")
    .insert({ ...params.guarantor })
    .select()
    .single();

  if (error && status !== 406) {
    console.warn(error);
  }

  return data as Guarantors["Row"];
}

export async function updateGuarantor(params: { guarantor: Guarantors["Update"] }) {
  if (!params.guarantor.guarantor_id) {
    console.warn("Unable to update guarantor: Missing params");
    return;
  }

  if (!params.guarantor) {
    console.warn("No guarantor to update");
    return;
  }

  const { data, error, status } = await supabase //
    .from("guarantors")
    .update({ ...params.guarantor })
    .eq("guarantor_id", params.guarantor.guarantor_id)
    .select()
    .single();

  if (error && status !== 406) {
    console.warn(error);
  }

  return data as Guarantors["Row"];
}

export async function deleteGuarantorById(params: { guarantorId: Guarantors["Row"]["guarantor_id"] }) {
  if (!params.guarantorId) {
    console.warn("Unable to delete guarantor: Missing params");
    return;
  }

  const { error, status } = await supabase //
    .from("guarantors")
    .delete()
    .eq("guarantor_id", params.guarantorId);

  if (error && status !== 406) {
    console.warn(error);
  }
}

/**
 * upload file to storage bucket "tenants" under `{tenantId}/{folderName}` folder, use consistent filename to overwrite existing file
 */
export async function uploadGuarantorDocumentMediaFiles(guarantorId: string, folderName: string, file: File) {
  if (!guarantorId) {
    console.warn("Unable to upload guarantor document media files: Missing params");
    return;
  }

  if (!file) {
    console.warn("Unable to upload guarantor media files: Missing file");
    return;
  }

  const filePath = `${guarantorId}/${folderName}/${file.name}`;

  const { error: uploadError } = await supabase.storage //
    .from("guarantors")
    .upload(
      filePath, //
      file,
      {
        upsert: true, //
        contentType: "application/pdf",
      }
    );

  if (uploadError) {
    console.warn(uploadError);
    throw uploadError;
  }

  return filePath;
}

export async function downloadGuarantorDocumentMediaFile(filepath: string) {
  if (!filepath) {
    console.warn("Unable to download guarantor document media files: Missing filepath");
    return;
  }

  const { data, error } = await supabase.storage //
    .from("guarantors")
    .download(filepath);

  if (error) {
    console.warn(error, filepath);
    throw error;
  }

  return data;
}

export async function deleteGuarantorDocumentMediaFile(filePath: string) {
  if (!filePath) {
    console.warn("Unable to delete tenant document media files: Missing filepath");
    return;
  }

  const { error: deleteError } = await supabase.storage //
    .from("guarantors")
    .remove([filePath]);

  if (deleteError) {
    console.warn(deleteError);
    throw deleteError;
  }
}

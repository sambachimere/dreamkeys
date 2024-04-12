import { Database } from "@/types/database/schema";
import { createClient } from "@/lib/supabase/client";
import { Tenants } from "./tenant-service";

export type Guarantors = Database["public"]["Tables"]["guarantors"];

const supabase = createClient();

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
    tenant.guarantors.flatMap((guarantor) => guarantor),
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

export async function getGuarantorsByTenant(params: { tenantId: Tenants["Row"]["tenant_id"] }) {
  if (!params.tenantId) {
    console.warn("Unable to retrieve tenant's guarantors : Missing params");
    return;
  }

  const { data, error, status } = await supabase //
    .from("guarantors")
    .select("*")
    .eq("tenant_id", params.tenantId);

  if (error && status !== 406) {
    console.warn(error);
  }

  return data as Guarantors["Row"][];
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
    console.error("No guarantor to create");
    return;
  }

  if (!params.guarantor.tenant_id) {
    console.error("Unable to create guarantor: Missing tenant_id");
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

export async function updateGuarantorColumns(params: { guarantorId; updates }) {
  if (!params.updates) {
    console.warn("Unable to update guarantor: Missing params");
    return;
  }

  const _updates = { ...params.updates };

  console.log("updateGuarantorColumns -> _updates", _updates);

  const { data, error, status } = await supabase //
    .from("guarantors")
    .update({ ..._updates })
    .eq("guarantor_id", params.guarantorId)
    .select()
    .single();

  if (error && status !== 406) {
    console.warn(error);
    alert(error.message);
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
      },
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

export async function downloadGuarantorDocumentMediasFiles(guarantorId: string, folderName: string): Promise<any[]> {
  if (!guarantorId || !folderName) {
    console.warn("Unable to download guarantor document media files: Missing guarantorId or folderName");
    return;
  }

  const filePath = `${guarantorId}/${folderName}`;
  const { data, error } = await supabase.storage.from("guarantors").list(filePath);

  if (error) {
    console.error(error.message);
    throw error;
  }

  const filesNames = data.map((file) => file.name);

  // console.log("downloadTenantDocumentMediasFiles -> filesNames", filesNames);

  try {
    const downloadedFiles = await Promise.all(
      filesNames.map(async (fileName) => {
        const { data: fileData, error: fileError } = await supabase.storage
          .from("guarantors")
          .download(`${filePath}/${fileName}`);

        if (fileError) {
          console.warn(fileError);
          throw fileError;
        }

        return {
          fileName,
          fileData,
        };
      }),
    );

    // console.log("downloadedFiles", downloadedFiles);

    return downloadedFiles;
  } catch (downloadError) {
    console.error(downloadError);
    throw downloadError;
  }
}

export async function deleteGuarantorDocumentMediaFile(guarantorId: string, folderName: string, fileName: string) {
  if (!guarantorId || !folderName || !fileName) {
    console.warn("Unable to delete guarantor document media file: Missing guarantorId, folderName or fileName");
    return;
  }

  const filePath = `${guarantorId}/${folderName}/${fileName}`;

  console.log("deleteGuarantorDocumentMediaFile filePath", filePath);

  const { error: deleteError } = await supabase.storage //
    .from("guarantors")
    .remove([filePath]);

  if (deleteError) {
    console.warn(deleteError);
    throw deleteError;
  }
}

// export async function deleteGuarantorDocumentMediaFile(filePath: string) {
//   if (!filePath) {
//     console.warn("Unable to delete tenant document media files: Missing filepath");
//     return;
//   }

//   const { error: deleteError } = await supabase.storage //
//     .from("guarantors")
//     .remove([filePath]);

//   if (deleteError) {
//     console.warn(deleteError);
//     throw deleteError;
//   }
// }

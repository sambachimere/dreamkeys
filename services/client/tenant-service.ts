import { Database } from "@/types/database/schema";
import { SUPABASE_PUBLIC_STORAGE_URL } from "@/lib/supabase";
import { TenantFiles } from "./tenant-files-service";
import { createClient } from "@/lib/supabase/client";
import { Guarantors } from "./guarantor-service";

export type Tenants = Database["public"]["Tables"]["tenants"];
export type TenantsWithAllRelations = Tenants["Row"] & {
  tenant_files?: TenantFiles["Row"];
  guarantors?: Guarantors["Row"][];
};

const supabase = createClient();

export async function getTenantsByTenantFileId(params: { tenantFileId }) {
  if (!params.tenantFileId) {
    console.warn("Unable to retrieve tenant file: Missing params");
    return;
  }

  const { data, error, status } = await supabase //
    .from("tenants")
    .select(`*, guarantors(*), tenant_files(*)`)
    .eq("tenant_file_id", params.tenantFileId);

  if (error && status !== 406) {
    console.warn(error);
  }

  return data as TenantsWithAllRelations[];
}

export async function getTenant(params: { tenantId: Tenants["Row"]["tenant_id"] }) {
  // console.log("getTenant -> tenantId", params.tenantId);
  if (!params.tenantId) {
    return;
  }

  const { data, error, status } = await supabase //
    .from("tenants")
    .select("*")
    .eq("tenant_id", params.tenantId)
    .single();

  console.log("getTenant -> data", data);

  if (error && status !== 406) {
    throw error;
  }

  return data as Tenants["Row"];
}

export async function createTenant(params: {
  tenantFileId: Tenants["Insert"]["tenant_file_id"];
  tenant: Tenants["Insert"];
}) {
  if (!params.tenantFileId) {
    console.warn("Unable to create tenant: Missing params");
    throw new Error("Unable to create tenant: Missing params");
  }

  console.log("createTenant -> params: ", params);

  if (!params.tenant) {
    console.warn("No tenant to create");
    return;
  }

  const { data, error, status } = await supabase //
    .from("tenants")
    .insert({ ...params.tenant })
    .select()
    .single();

  console.log("createTenant -> data", data);
  console.log("createTenant -> error", error);

  if (error && status !== 406) {
    console.warn(error);
    throw error;
  }

  return data as Tenants["Row"];
}

export async function updateTenant(params: {
  tenantFileId: Tenants["Insert"]["tenant_file_id"];
  tenant: Tenants["Update"];
}) {
  if (!params.tenantFileId) {
    console.warn("Unable to update tenant: Missing params");
    return;
  }

  // console.log("params.tenant", params.tenant);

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

export async function updateTenantColumns(params: { tenantId; updates }) {
  if (!params.updates) {
    console.warn("Unable to update tenant: Missing params");
    return;
  }

  const _updates = { ...params.updates };

  console.log("updateTenantColumns -> _updates", _updates);

  const { data, error, status } = await supabase //
    .from("tenants")
    .update({ ..._updates })
    .eq("tenant_id", params.tenantId)
    .select()
    .single();

  if (error && status !== 406) {
    console.warn(error);
    alert(error.message);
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

/**
 * upload file to storage bucket "tenants" under `{tenantId}/{folderName}` folder, use consistent filename to overwrite existing file
 */
export async function uploadTenantDocumentMediaFiles(tenantId: string, folderName: string, file: File) {
  // console.log("uploadTenantDocumentMediaFiles -> tenantId: ", tenantId);
  if (!tenantId) {
    console.warn("Unable to upload tenant document media files: Missing params");
    return;
  }

  if (!file) {
    console.warn("Unable to upload tenant media files: Missing file");
    return;
  }

  const filePath = `${tenantId}/${folderName}/${file.name}`;

  const { error: uploadError } = await supabase.storage //
    .from("tenants")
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

export async function uploadTenantDocumentMediaFile(tenantId: string, folderName: string, file: File) {
  const filePath = `${tenantId}/${folderName}/${file.name}`;

  // console.log("filePath: ", filePath);

  const { error: uploadError } = await supabase.storage //
    .from("tenants")
    .upload(filePath, file, { upsert: true });

  if (uploadError) {
    console.warn(uploadError);
    throw uploadError;
  }

  return filePath;
}

export async function downloadTenantDocumentMediaFile(filepath: string) {
  if (!filepath) {
    console.warn("Unable to download tenant document media files: Missing filepath");
    return;
  }

  const { data, error } = await supabase.storage //
    .from("tenants")
    .download(filepath);

  if (error) {
    console.warn(error, filepath);
    throw error;
  }

  return data;
}

export async function downloadTenantDocumentMediasFiles(tenantId: string, folderName: string): Promise<any[]> {
  if (!tenantId || !folderName) {
    console.warn("Unable to download tenant document media files: Missing tenantId or folderName");
    return;
  }

  const filePath = `${tenantId}/${folderName}`;
  const { data, error } = await supabase.storage.from("tenants").list(filePath);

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
          .from("tenants")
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

export async function deleteTenantDocumentMediaFile(tenantId: string, folderName: string, fileName: string) {
  if (!tenantId || !folderName || !fileName) {
    console.warn("Unable to delete tenant document media file: Missing tenantId, folderName or fileName");
    return;
  }

  const filePath = `${tenantId}/${folderName}/${fileName}`;

  console.log("deleteTenantDocumentMediaFile filePath", filePath);

  const { error: deleteError } = await supabase.storage //
    .from("tenants")
    .remove([filePath]);

  if (deleteError) {
    console.warn(deleteError);
    throw deleteError;
  }
}

export function getTenantDocumentMediaFileSrc(filePath: string) {
  return `${SUPABASE_PUBLIC_STORAGE_URL}/tenants/${filePath}`;
}

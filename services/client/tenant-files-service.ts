import { Tenants } from "@/services/client/tenant-service";
import { Database } from "@/types/database/schema";
import { createClient } from "@/lib/supabase/client";
import { Guarantors } from "./guarantor-service";

export type TenantFiles = Database["public"]["Tables"]["tenant_files"];
export type TenantFile = {
  created_at: string | null;
  prefered_move_in_timescope: string | null;
  previous_city: string | null;
  previous_lessor_email: string | null;
  previous_lessor_fullname: string | null;
  previous_lessor_phone_number: string | null;
  previous_lessor_type: string | null;
  rental_end_date: string | null;
  rental_start_date: string;
  tenant_file_id: number;
  tenant_type: string | null;
  user_id: string;
};
export type TenantFilesWithAllRelations = TenantFiles["Row"] & {
  tenants?: (Tenants["Row"] & {
    guarantors?: Guarantors["Row"][];
  })[];
};

const supabase = createClient();

export async function createUserTenantFile({ createParams }: { createParams: TenantFiles["Insert"] }) {
  if (!createParams.user_id) {
    console.warn("Unable to create user's tenant file: Missing params");
    return;
  }

  const { error, status } = await supabase //
    .from("tenant_files")
    .insert({
      user_id: createParams.user_id,
      rental_start_date: createParams.rental_start_date,
      rental_end_date: createParams.rental_end_date,
    });

  if (error && status !== 406) {
    console.warn(error);
  }
}

export async function getUserTenantFile(params: { userId: string }) {
  // console.log("getUserTenantFile params", params);

  if (!params.userId) {
    console.warn("Unable to retrieve tenant file: Missing params");
    return;
  }

  // console.log("params.userId", params.userId);

  const { data, error, status } = await supabase //
    .from("tenant_files")
    .select("*")
    .eq("user_id", params.userId)
    .single();

  if (error && status !== 406) {
    console.warn(error);
  }

  return data as TenantFiles["Row"];
  // return data;
}

export async function getTenantFileById(params: { tenantFileId: TenantFiles["Row"]["tenant_file_id"] }) {
  if (!params.tenantFileId) {
    console.warn("Unable to retrieve tenant file: Missing params");
    return;
  }

  const { data, error, status } = await supabase //
    .from("tenant_files")
    .select(`*, tenants(*, guarantors(*))`)
    .eq("tenant_file_id", params.tenantFileId)
    .order("tenant_file_id", { ascending: true })
    .single();

  if (error && status !== 406) {
    console.warn(error);
  }

  return data as TenantFilesWithAllRelations;
}

export async function updateTenantFile(params: { tenantFile: TenantFiles["Update"] }) {
  if (!params.tenantFile) {
    console.warn("Unable to update tenant file: Missing params");
    return;
  }

  const { error, status } = await supabase //
    .from("tenant_files")
    .update(params.tenantFile)
    .eq("tenant_file_id", params.tenantFile.tenant_file_id);

  if (error && status !== 406) {
    console.warn(error);
  }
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

// LEGACY
export async function getTenantFilesByUserId(params: { userId: string }) {
  if (!params.userId) {
    console.warn("Unable to retrieve tenant file: Missing params");
    return;
  }

  console.log("params.userId", params.userId);

  const { data, error, status } = await supabase //
    .from("tenant_files")
    .select(`*, tenants(*, guarantors(*))`)
    .order("tenant_file_id", { ascending: true });

  if (error && status !== 406) {
    console.warn(error);
  }

  return data as TenantFilesWithAllRelations[];
}

"use server";
import "server-only";

import { cookies } from "next/headers";

import { createClient } from "@/lib/supabase/server";
import { Database } from "@/types/database/schema";
import { Properties } from "./properties-service";

export type Intervention = Database["public"]["Tables"]["interventions"];
export type InterventionWithAllRelations = Intervention["Row"] & {
  properties: Properties["Row"];
  // tenant_files?: TenantFiles["Row"][];
  tenant_files?: any;
  // payments?: Payments["Row"][];
  payments?: any;
};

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

export async function getInterventionById(params: { interventionId: Intervention["Row"]["intervention_id"] }) {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

  if (!params.interventionId) {
    console.warn("Unable to retrieve intervention: Missing params");
    return;
  }

  const { data, error, status } = await supabase //
    .from("interventions")
    .select(`*, properties(*), tenant_files(*), payments(*)`)
    .eq("intervention_id", params.interventionId)
    .single();

  if (error && status !== 406) {
    console.warn(error);
    throw error;
  }

  // console.log("InterventionWithAllRelations: ", data);

  return data as InterventionWithAllRelations;
}

export async function downloadInterventionFile(filepath: string | null) {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

  if (!filepath) {
    console.warn("Unable to download intervention media files: Missing filepath");
    return;
  }

  const { data, error } = await supabase.storage //
    .from("interventions")
    .download(filepath);

  // console.log("downloadInterventionFile -> data", data);

  if (error) {
    console.warn(error, filepath);
    throw error;
  }

  return data;
}
// TODO: Fix or delete
// export async function downloadInterventionFile(filepath) {
//   if (!filepath) {
//     console.warn("Missing filepath");
//     return null;
//   }

//   try {
//     const { data, error } = await supabase.storage.from("interventions").download(filepath);
//     if (error) throw error;

//     // Create a Blob URL from the Blob data
//     const blobUrl = URL.createObjectURL(data);
//     return blobUrl;
//   } catch (e) {
//     console.error(e);
//     return null;
//   }
// }
// async function processInterventionFile(filepath) {
//   const blobUrl = await downloadInterventionFile(filepath);
//   if (blobUrl) {
//     const base64 = await getBase64(blobUrl);
//     console.log(base64); // This will be your base64 encoded string
//     // Note: Remember to revoke the Blob URL when done to free memory
//     URL.revokeObjectURL(blobUrl);
//   }
// }

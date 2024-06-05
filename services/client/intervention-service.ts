import { Database } from "@/types/database/schema";
import { createClient } from "@/lib/supabase/client";
import { Profiles } from "./profile-service";
import { Properties } from "./properties-service";
import { TenantFiles } from "./tenant-files-service";
import { Payments } from "./payments-service";

export type Intervention = Database["public"]["Tables"]["interventions"];
export type InterventionWithAllRelations = Intervention["Row"] & {
  properties: Properties["Row"];
  // tenant_files?: TenantFiles["Row"][];
  tenant_files?: any;
  // payments?: Payments["Row"][];
  payments?: any;
};

const SELECT_INTERVENTION_WITH_ALL_RELATIONS = `
  *
  , properties(*)
  , tenant_files(*)
  , payments(*)
`;

const supabase = createClient();

export async function getInterventionById(params: { interventionId: Intervention["Row"]["intervention_id"] }) {
  if (!params.interventionId) {
    console.warn("Unable to retrieve intervention: Missing params");
    return;
  }

  const { data, error, status } = await supabase //
    .from("interventions")
    .select(SELECT_INTERVENTION_WITH_ALL_RELATIONS)
    .eq("intervention_id", params.interventionId)
    .single();

  if (error && status !== 406) {
    console.warn(error);
    throw error;
  }

  // console.log("InterventionWithAllRelations: ", data);

  return data as InterventionWithAllRelations;
}

export async function getInterventionsByUserId(params: { userId: string }) {
  if (!params.userId) {
    console.warn("Unable to retrieve interventions: Missing params");
    return;
  }

  // const { data, error, status } = await supabase
  //   .rpc("get_user_interventions", { p_user_id: params.userId })
  //   .order("intervention_created_at", { ascending: false });
  const { data, error, status } = await supabase //
    .from("interventions")
    .select(SELECT_INTERVENTION_WITH_ALL_RELATIONS)
    .eq("properties.owner_id", params.userId)
    .order("created_at", { ascending: false });

  // console.log("getInterventionsByUserId -> data: ", data);

  if (error && status !== 406) {
    console.warn(error);
    throw error;
  }

  // return data;
  return data as InterventionWithAllRelations[];
}

export async function getInterventionsByTenantFileId(params: { tenantFileId: number }) {
  if (!params.tenantFileId) {
    console.warn("Unable to retrieve interventions: Missing params");
    return;
  }

  const { data, error, status } = await supabase //
    .from("interventions")
    .select(SELECT_INTERVENTION_WITH_ALL_RELATIONS)
    .eq("tenant_file_id", params.tenantFileId)
    .order("created_at", { ascending: false });

  console.log("getInterventionsByTenantFileId -> data: ", data);

  if (error && status !== 406) {
    console.warn(error);
    throw error;
  }

  // return data;
  return data as InterventionWithAllRelations[];
}

export async function createInterventionByPropertyId({
  property_id,
  intervention,
}: {
  property_id: Intervention["Row"]["property_id"];
  intervention: Intervention["Insert"];
}) {
  if (!property_id) {
    console.warn("Unable to create intervention: Missing params");
    return;
  }

  const { data, error, status } = await supabase //
    .from("interventions")
    .insert(intervention)
    .select()
    .single();

  if (error && status !== 406) {
    console.warn(error);
    throw error;
  }

  return data as Intervention["Row"];
}

export async function updateInterventionById({
  intervention_id,
  intervention,
}: {
  intervention_id: Intervention["Row"]["intervention_id"];
  intervention: Intervention["Update"];
}) {
  if (!intervention_id) {
    console.warn("Unable to update intervention: Missing params");
    return;
  }
  console.log("updateInterventionById -> intervention", intervention);

  const { data, error, status } = await supabase //
    .from("interventions")
    .update(intervention)
    .eq("intervention_id", intervention_id)
    .select()
    .single();

  console.log("updateInterventionById -> data", data);
  console.log("updateInterventionById -> error", error);

  if (error && status !== 406) {
    console.warn(error);
    throw error;
  }

  return data as Intervention["Row"];
}

export async function deleteInterventionById(params: { interventionId: Intervention["Row"]["intervention_id"] }) {
  if (!params.interventionId) {
    console.warn("Unable to delete intervention: Missing params");
    return;
  }

  const { error, status } = await supabase //
    .from("interventions")
    .delete()
    .eq("intervention_id", params.interventionId);

  if (error && status !== 406) {
    console.warn(error);
    throw error;
    throw error;
  }
}

/**
 * upload file to storage bucket "intervention" under `{interventionId}` folder, use consistent filename to overwrite existing file
 */
export async function uploadInterventionFiles(interventionId: string, file: File, filename: string) {
  if (!interventionId) {
    console.warn("Unable to upload intervention media files: Missing params");
    return;
  }

  if (!file) {
    console.warn("Unable to upload intervention media files: Missing file");
    return;
  }

  const filePath = `${interventionId}/${filename}`;

  const { error: uploadError } = await supabase.storage //
    .from("interventions")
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

export async function downloadInterventionFile(filepath: string | null) {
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

export async function deleteInterventionFile(filepath: string) {
  if (!filepath) {
    console.warn("Unable to delete intervention media files: Missing filepath");
    return;
  }

  const { error } = await supabase.storage //
    .from("interventions")
    .remove([filepath]);

  if (error) {
    console.warn(error);
    throw error;
    throw error;
  }
}

export async function getUserCurrentInterventionCount(params: { userId: Profiles["Row"]["profile_id"] }) {
  if (!params.userId) {
    console.warn("Unable to retrieve interventions: Missing params");
    return;
  }

  const { data: interventionCount, error } = await supabase //
    .rpc("get_user_current_intervention_count", { p_user_id: params.userId });

  if (error) {
    console.warn(error);
    throw error;
    return -1;
  }

  return interventionCount;
}

// TODO: move to supabase-admin.ts
export async function uploadQuotationFiles(interventionId: string, file: File, filename: string) {
  if (!interventionId) {
    console.warn("Unable to upload quotation media files: Missing params");
    return;
  }

  if (!file) {
    console.warn("Unable to upload quotation media files: Missing file");
    return;
  }

  const filePath = `${interventionId}/quotations/${filename}`;

  const { error: uploadError } = await supabase.storage //
    .from("interventions")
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

export async function downloadQuotationFile(filepath: string | null) {
  if (!filepath) {
    console.warn("Unable to download quotation media files: Missing filepath");
    return;
  }

  const { data, error } = await supabase.storage //
    .from("interventions")
    .download(filepath);

  if (error) {
    console.warn(error, filepath);
    throw error;
  }

  return data;
}

export async function deleteQuotationFile(filepath: string) {
  if (!filepath) {
    console.warn("Unable to delete quotation media files: Missing filepath");
    return;
  }

  const { error } = await supabase.storage //
    .from("interventions")
    .remove([filepath]);

  if (error) {
    console.warn(error);
    throw error;
  }
}

export async function uploadRealisationMediasFiles(interventionId: string, file: File, filename: string) {
  if (!interventionId) {
    console.warn("Unable to upload realisation media files: Missing params");
    return;
  }

  if (!file) {
    console.warn("Unable to upload realisation media files: Missing file");
    return;
  }

  const filePath = `${interventionId}/realisations/${filename}`;

  const { error: uploadError } = await supabase.storage //
    .from("interventions")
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

export async function downloadRealisationFile(filepath: string | null) {
  if (!filepath) {
    console.warn("Unable to download realisation media files: Missing filepath");
    return;
  }

  const { data, error } = await supabase.storage //
    .from("interventions")
    .download(filepath);

  if (error) {
    console.warn(error, filepath);
    throw error;
  }

  return data;
}

export async function deleteRealisationFile(filepath: string) {
  if (!filepath) {
    console.warn("Unable to delete realisation media files: Missing filepath");
    return;
  }

  const { error } = await supabase.storage //
    .from("interventions")
    .remove([filepath]);

  if (error) {
    console.warn(error);
    throw error;
  }
}

export async function uploadBillFile(interventionId: string, file: File, filename: string) {
  if (!interventionId) {
    console.warn("Unable to upload bill file: Missing params");
    return;
  }

  if (!file) {
    console.warn("Unable to upload bill file: Missing file");
    return;
  }

  const filePath = `${interventionId}/bills/${filename}`;

  const { error: uploadError } = await supabase.storage //
    .from("interventions")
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

export async function downloadBillFile(filepath: string | null) {
  if (!filepath) {
    console.warn("Unable to download realisation media files: Missing filepath");
    return;
  }

  const { data, error } = await supabase.storage //
    .from("interventions")
    .download(filepath);

  if (error) {
    console.warn(error, filepath);
    throw error;
  }

  return data;
}

export async function deleteBillFile(filepath: string) {
  if (!filepath) {
    console.warn("Unable to delete bill file: Missing filepath");
    return;
  }

  const { error } = await supabase.storage //
    .from("interventions")
    .remove([filepath]);

  if (error) {
    console.warn(error);
    throw error;
  }
}

export async function getInterventionPaymentById(params: { paymentId: Payments["Row"]["payment_id"] }) {
  if (!params.paymentId) {
    console.warn("Unable to retrieve payment: Missing params");
    return;
  }

  const { data, error, status } = await supabase //
    .from("payments")
    .select(`*`)
    .eq("payment_id", params.paymentId)
    .single();

  if (error && status !== 406) {
    console.warn(error);
    throw error;
  }

  return data as Payments["Row"];
}

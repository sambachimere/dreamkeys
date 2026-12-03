"use server";
import "server-only";

import { createClient } from "@/lib/supabase/server";
import { Database } from "@/types/database/schema";
import { Properties } from "@/services/server/properties-service";
import { TenantFiles } from "@/services/server/tenant-file-service";
import { Profiles } from "@/services/server/profile-service";
import { Tenants } from "@/services/server/tenant-service";
import { Guarantors } from "@/services/client/guarantor-service";
import { ApplicationStatuses } from "@/types/database/application-statuses";

export type Applications = Database["public"]["Tables"]["applications"];
export type ApplicationWithProperties = Applications["Row"] & { properties: Properties["Row"] };
export type ApplicationWithAllRelations = Applications["Row"] & {
  properties: Properties["Row"];
  tenant_files: TenantFiles["Row"] & {
    profiles: Profiles["Row"];
    tenants?: (Tenants["Row"] & {
      guarantors?: Guarantors["Row"][];
    })[];
  };
};

export async function getOwnerPropertiesWithApplications(params: { ownerId: string }) {
  const supabase = createClient();

  const { data, error } = await supabase
    .rpc("get_owner_properties_with_applications", {
      owner_uuid: params.ownerId,
    })
    .order("created_at", { ascending: false });

  if (error) {
    throw error;
  }

  return data;
}

export async function getOwnerPropertiesWithApplicationsSummaries(params: { ownerId: string }) {
  const supabase = createClient();

  const { data, error } = await supabase
    .rpc("get_owner_properties_with_applications_summaries", {
      owner_uuid: params.ownerId,
    })
    .not("publication_date", "is", null)
    .order("created_at", { ascending: false });

  console.log("getOwnerPropertiesWithApplicationsSummaries -> data", data);

  if (error) {
    throw error;
  }

  return data;
}

export async function getOwnerApplicationsByProperty(params: { webpageSlug; ownerId: string }) {
  const supabase = createClient();

  const { data, error } = await supabase.rpc("get_owner_applications_by_property", {
    p_webpage_slug: params.webpageSlug,
    p_owner_id: params.ownerId,
  });

  if (error) {
    throw error;
  }

  return data;
}

export async function getOwnerApplicationByProperty(params: { webpageSlug; ownerId; applicationId }) {
  const supabase = createClient();

  const { data, error } = await supabase
    .rpc("get_owner_applications_by_property", {
      p_webpage_slug: params.webpageSlug,
      p_owner_id: params.ownerId,
    })
    .eq("application_id", params.applicationId)
    .single();

  if (error) {
    throw error;
  }

  return data;
}

export async function getApplicationsByPropertyIds(params: { propertyIds: Properties["Row"]["property_id"][] }) {
  const supabase = createClient();

  const { data, error } = await supabase //
    .from("applications")
    .select(`*, properties(*), tenant_files(*, profiles(*), tenants(*, guarantors(*)))`)
    .in("property_id", params.propertyIds)
    .eq("show_to_owner", true)
    .order("application_id", { ascending: true });

  if (error) {
    console.warn("error", error);
  }

  return data as ApplicationWithAllRelations[];
}

export async function updateApplicationStatus(params: { applicationId: string; status: string }) {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("applications")
    .update({ status: params.status })
    .eq("application_id", Number(params.applicationId));

  if (error) {
    throw error;
  }

  return data;
}

export async function getValidatedApplicationForProperty(params: { propertyId: string; ownerId: string }) {
  const supabase = createClient();

  const { data, error } = await supabase.rpc("get_validated_application_for_property", {
    p_property_id: Number(params.propertyId),
    p_owner_id: params.ownerId,
  });

  if (error) {
    console.error(error);
    // throw error;
  }

  return data;
}

export async function getApplicationsByTenantFileId(params: { tenantFileId: TenantFiles["Row"]["tenant_file_id"] }) {
  if (!params.tenantFileId) {
    console.warn("Unable to retrieve applications by tenant file: Missing params");
    return [];
  }

  const supabase = createClient();
  const { data, error } = await supabase //
    .from("applications")
    .select(`*, properties(*), tenant_files(*, profiles(*), tenants(*, guarantors(*)))`)
    .eq("tenant_file_id", params.tenantFileId)
    .order("application_id", { ascending: true });

  if (error) {
    console.warn("error", error);
  }

  return data as ApplicationWithAllRelations[];
}

export async function getLastValidatedApplicationForTenantFile(params: { tenantFileId: number }) {
  if (!params.tenantFileId) {
    console.warn("Unable to retrieve applications by tenant file: Missing params");
    return null;
  }

  const supabase = createClient();
  const { data, error } = await supabase
    .from("applications")
    .select(`*, properties(*), tenant_files(*, profiles(*), tenants(*, guarantors(*)))`)
    .match({
      tenant_file_id: params.tenantFileId,
      status: ApplicationStatuses.VALIDATED,
    })
    .order("created_at", { ascending: false })
    .limit(1);

  if (error) {
    console.error(error);
  }

  return data?.[0] as ApplicationWithAllRelations;
}

export async function getCurrentConfirmedApplicationByTenantFile(params: { tenantFileId: number }) {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("applications")
    .select(`*, properties(*), tenant_files(*, profiles(*), tenants(*, guarantors(*)))`)
    .eq("tenant_file_id", params.tenantFileId)
    .eq("status", ApplicationStatuses.CONFIRMED)
    .lte("rental_start_date", new Date().toISOString())
    .or(`rental_end_date.is.NULL,rental_end_date.gt.${new Date().toISOString()}`)
    .order("created_at", { ascending: false })
    .limit(1);

  if (error) {
    console.error(error);
  }

  return data?.[0] as ApplicationWithAllRelations;
}
// TODO: to delete if not needed anymore
// export async function getCurrentConfirmedApplicationByTenantFile(params: { tenantFileId: number }) {
//   const supabase = createClient();

//   const { data, error } = await supabase
//     .from("applications")
//     .select(`*, properties(*), tenant_files(*, profiles(*), tenants(*, guarantors(*)))`)
//     .match({
//       tenant_file_id: params.tenantFileId,
//       status: ApplicationStatuses.CONFIRMED,
//     })
//     .lte("rental_start_date", new Date().toISOString())
//     .or(`rental_end_date.gte.${new Date().toISOString()},rental_end_date.is.null`)
//     .order("created_at", { ascending: false })
//     .limit(1);

//   if (error) {
//     console.error(error);
//   }

//   return data?.[0] as ApplicationWithAllRelations;
// }

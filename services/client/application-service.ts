import { Database } from "@/types/database/schema";
import { Profiles } from "./profile-service";
import { createClient } from "@/lib/supabase/client";
import { TenantFiles } from "./tenant-files-service";
import { Properties } from "./properties-service";
import { Tenants } from "./tenant-service";
import { Guarantors } from "./guarantor-service";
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

const supabase = createClient();

export async function getApplicationById(params: { applicationId: Applications["Row"]["application_id"] }) {
  if (!params.applicationId) {
    return console.warn("Unable to retrieve application: Missing params");
  }

  const { data, error } = await supabase //
    .from("applications")
    .select(`*, properties(*), tenant_files(*, profiles(*), tenants(*, guarantors(*)))`)
    .eq("application_id", params.applicationId)
    .single();

  if (error) {
    console.warn("error", error);
  }

  return data as ApplicationWithAllRelations;
}

export async function getApplicationsByUserId(params: { userId: Profiles["Row"]["profile_id"] }) {
  if (!params.userId) {
    return console.warn("Unable to retrieve user applications: Missing params");
  }

  const { data, error } = await supabase //
    .from("applications")
    .select(`*, properties(*), tenant_files(*, profiles(*), tenants(*, guarantors(*)))`)
    .match({
      "tenant_files.user_id": params.userId,
    })
    .order("application_id", { ascending: true });

  if (error) {
    console.warn("error", error);
  }

  return data as ApplicationWithAllRelations[];
}

export async function getApplicationsByOwnerId(params: { ownerId: Profiles["Row"]["profile_id"] }) {
  const { data, error } = await supabase //
    .from("applications")
    .select(`*, properties(*), tenant_files(*, profiles(*), tenants(*, guarantors(*)))`)
    .match({
      "properties.owner_id": params.ownerId,
    })
    .order("application_id", { ascending: true });

  if (error) {
    console.warn("error", error);
  }

  return data as ApplicationWithAllRelations[];
}

export async function getApplicationsByPropertyIds(params: { propertyIds: Properties["Row"]["property_id"][] }) {
  const { data, error } = await supabase //
    .from("applications")
    .select(`*, properties(*), tenant_files(*, profiles(*), tenants(*, guarantors(*)))`)
    .in("property_id", params.propertyIds)
    .order("application_id", { ascending: true });

  if (error) {
    console.warn("error", error);
  }

  return data as ApplicationWithAllRelations[];
}

export async function getUserApplicationForProperty(params: {
  propertyId: Properties["Row"]["property_id"];
  tenantFileId;
}) {
  const { data, error } = await supabase //
    .from("applications")
    .select("*")
    .match({
      property_id: params.propertyId,
      tenant_file_id: params.tenantFileId,
    })
    .order("created_at", { ascending: false });

  if (error) {
    console.warn("error", error);
  }

  return data?.[0] as Applications["Row"];
}

export async function getApplicationsByTenantFileId(params: { tenantFileId: TenantFiles["Row"]["tenant_file_id"] }) {
  if (!params.tenantFileId) {
    return console.warn("Unable to retrieve applications by tenant file: Missing params");
  }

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

export async function createApplication(params: {
  tenantFile: TenantFiles["Row"];
  property: Properties["Row"];
  rentalStartDate;
  name;
}) {
  if (!params.tenantFile || !params.property) {
    return console.warn("Unable to create application: Missing params");
  }

  const _application: Applications["Insert"] = {
    tenant_file_id: params.tenantFile.tenant_file_id,
    property_id: params.property.property_id,
    status: ApplicationStatuses.PENDING,
    rental_start_date: params.rentalStartDate,
    name: params.name,
  };

  const { data, error, status } = await supabase //
    .from("applications")
    .insert(_application)
    .select()
    .single();

  if (error && status !== 406) {
    console.warn(error);
  }

  return data as Applications["Row"];
}

export async function updateApplication(params: { application: Applications["Update"] }) {
  if (!params.application) {
    return console.warn("Unable to update application: Missing params");
  }

  const { data, error, status } = await supabase //
    .from("applications")
    .update(params.application)
    .eq("application_id", params.application.application_id)
    .select()
    .single();

  if (error && status !== 406) {
    console.warn(error);
  }

  return data as Applications["Row"];
}

export async function updateApplicationByApplicationId(params: {
  applicationId: Applications["Update"]["application_id"];
  application: Applications["Update"];
}) {
  if (!params.application) {
    return console.warn("[Application Service] Unable to update application: Missing params");
  }

  const { data, error, status } = await supabase //
    .from("applications")
    .update(params.application)
    .eq("application_id", params.applicationId)
    .select();

  if (error && status !== 406) {
    console.warn("[Application Service] Error while updating application by applicationId", error);
  }

  return data?.[0] as Applications["Row"];
}

export async function deleteApplication(params: { applicationId: Applications["Row"]["application_id"] }) {
  if (!params.applicationId) {
    return console.warn("Unable to delete application: Missing params");
  }

  const { data, error } = await supabase //
    .from("applications")
    .delete()
    .eq("application_id", params.applicationId);

  if (error) {
    console.warn(error);
  }

  return data;
}

export async function getUserCurrentApplicationCount(params: { userId: Profiles["Row"]["profile_id"] }) {
  if (!params.userId) {
    return console.warn("Unable to retrieve user application count: Missing params");
  }

  const { data: applicationCount, error } = await supabase //
    .rpc("get_user_current_application_count", { p_user_id: params.userId });

  if (error) {
    console.warn(error);
    return -1;
  }

  return applicationCount;
}

export async function updateApplicationStatus(params: { applicationId: number; status: ApplicationStatuses }) {
  const { data, error } = await supabase
    .from("applications")
    .update({ status: params.status })
    .eq("application_id", params.applicationId)
    .select();

  if (error) {
    console.error("[Application Service] error updating application status", error);
    throw error;
  }

  return data;
}

export async function getValidatedApplicationForProperty(params: { propertyId: string; ownerId: string }) {
  const { data, error } = await supabase.rpc("get_validated_application_for_property", {
    p_property_id: Number(params.propertyId),
    p_owner_id: params.ownerId,
  });

  let application = data[0] || null;

  if (error) {
    console.error(error);
  }

  return application;
}

export async function getLastValidatedApplicationForTenantFile(params: { tenantFileId: number }) {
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

export async function getPaymentsByApplicationIdByPeriod(params: { applicationId; startDate; endDate }) {
  console.log("getPaymentsByApplicationIdByPeriod -> params", params);

  const { data, error } = await supabase.rpc("get_payments_by_application_id_by_period", {
    p_application_id: params.applicationId,
    p_start_date: params.startDate,
    p_end_date: params.endDate,
  });

  console.log("getPaymentsByApplicationIdByPeriod -> data", data);

  if (error) {
    console.error(error);
  }

  return data;
}

export async function confirmedApplicationsByApplicationId(params: {
  applicationId?: Applications["Row"]["application_id"];
}) {
  if (!params.applicationId) {
    console.warn("[Application Service] Unable to cancel applications: Missing params");
    return;
  }

  const { data } = await supabase //
    .from("applications")
    .update({ status: ApplicationStatuses.CONFIRMED })
    .eq("application_id", params.applicationId)
    .select();

  await supabase
    .from("applications")
    .update({ status: ApplicationStatuses.CANCELED })
    .eq("property_id", data[0].property_id)
    .neq("application_id", params.applicationId);

  return data?.[0] as Applications["Row"];
}

export async function uploadLeaseDocument({
  tenantFileId,
  file,
}: {
  tenantFileId: TenantFiles["Row"]["tenant_file_id"];
  file: File;
}) {
  if (!tenantFileId || !file) {
    console.warn("[Application Service] uploadLeaseDocument(), unable to upload document: missing params");
    return;
  }

  const filePath = `${tenantFileId}/lease-document/${file.name} - ${new Date().toISOString()}`;

  const supabase = createClient();
  const { data, error } = await supabase.storage //
    .from("tenant-files")
    .upload(filePath, file);

  if (error) {
    console.warn("[Mandate Service] uploadMandateDocument() ERROR", error);
    return;
  }

  return data.path;
}

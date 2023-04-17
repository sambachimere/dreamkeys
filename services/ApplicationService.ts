import { Database } from "@/types/database/schema";
import { Profiles } from "./ProfileService";
import { supabase } from "@/utils/supabase";
import { TenantFiles } from "./TenantFilesService";
import { Properties } from "./PropertiesService";

export type Applications = Database["public"]["Tables"]["applications"];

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

  return data;
}

export async function getApplicationsByPropertyId(params: { propertyId: Properties["Row"]["property_id"] }) {
  // const { data, error } = await supabase //
  //   .from("applications")
  //   .select(`*, properties(*), tenant_files(*, profiles(*), tenants(*, guarantors(*)))`)
  //   .order("application_id", { ascending: true });

  // if (error) {
  //   console.warn("error", error);
  // }

  // return data;
}

export async function createApplication(params: { tenantFile: TenantFiles["Row"]; property: Properties["Row"] }) {
  if (!params.tenantFile || !params.property) {
    return console.warn("Unable to create application: Missing params");
  }

  const _application: Applications["Insert"] = {
    tenant_file_id: params.tenantFile.tenant_file_id,
    property_id: params.property.property_id,
    is_validated: null,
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

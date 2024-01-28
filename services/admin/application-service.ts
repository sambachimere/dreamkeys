import "server-only";

import { supabaseAdmin } from "@/lib/supabase/admin";
import { ApplicationWithAllRelations } from "@/services/client/application-service";

export async function getApplications() {
  const { data, error } = await supabaseAdmin //
    .from("applications")
    .select(`*, properties(*), tenant_files(*, profiles(*), tenants(*, guarantors(*)))`);

  if (error) {
    console.warn("error", error);
  }

  return data as ApplicationWithAllRelations[];
}

export async function getPropertiesWithApplications() {
  const { data, error } = await supabaseAdmin.rpc("get_properties_with_applications").order("created_at", { ascending: false });

  if (error) {
    throw error;
  }

  return data;
}

export async function getPropertiesWithApplicationsSummaries() {
  const { data, error } = await supabaseAdmin
    .rpc("get_properties_with_applications_summaries")
    .eq("published", true)
    .order("created_at", { ascending: false });

  if (error) {
    throw error;
  }

  return data;
}

export async function getApplicationsByProperty(params: { webpageSlug }) {
  console.log("getApplicationsByProperty params: ", params);
  const { data, error } = await supabaseAdmin.rpc("get_applications_by_property", {
    p_webpage_slug: params.webpageSlug,
  });

  if (error) {
    throw error;
  }

  return data;
}

export async function getApplicationById(params: { applicationId }) {
  console.log("getApplicationsByProperty params: ", params);
  const { data, error } = await supabaseAdmin
    .rpc("get_application_by_id", {
      p_application_id: params.applicationId,
    })
    .single();

  if (error) {
    throw error;
  }

  return data;
}

export async function showApplicationToOwner(params: { applicationId; updates }) {
  if (!params.applicationId || !params.updates) {
    return console.warn("Unable to show application to owner: Missing params");
  }

  const { data, error, status } = await supabaseAdmin //
    .from("applications")
    .update({ ...params.updates })
    .eq("application_id", params.applicationId)
    .select()
    .single();

  console.log("showApplicationToOwner", data);
  console.log("showApplicationToOwner error", error);

  if (error && status !== 406) {
    console.log("showApplicationToOwner error", error);
    throw error;
  }

  return data as ApplicationWithAllRelations;
}

export async function getValidatedApplicationForProperty(params: { propertyId; ownerId: string }) {
  const { data, error } = await supabaseAdmin.rpc("get_validated_application_for_property", {
    p_property_id: params.propertyId,
    p_owner_id: params.ownerId,
  });

  if (error) {
    throw error;
  }

  const validatedApplication = data[0];

  return validatedApplication;
}

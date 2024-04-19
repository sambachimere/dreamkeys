"use server";
import "server-only";

import { createClient } from "@/lib/supabase/server";
import { Database } from "@/types/database/schema";
import { Properties } from "@/services/server/properties-service";

export type Applications = Database["public"]["Tables"]["applications"];
export type ApplicationWithProperties = Applications["Row"] & { properties: Properties["Row"] };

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

  // console.log("getOwnerApplicationByProperty -> data", data);
  // console.log("getOwnerApplicationByProperty -> error", error);

  if (error) {
    throw error;
  }

  return data;
}

export async function updateApplicationStatus(params: { applicationId: string; status: string }) {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("applications")
    .update({ status: params.status })
    .eq("application_id", params.applicationId);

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

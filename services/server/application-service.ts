"use server";
import "server-only";

import { cookies } from "next/headers";

import { createClient } from "@/lib/supabase/server";
import { Database } from "@/types/database/schema";

export type Applications = Database["public"]["Tables"]["applications"];

export async function getOwnerPropertiesWithApplications(params: { ownerId: string }) {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase.rpc("get_owner_properties_with_applications", {
    owner_uuid: params.ownerId,
  });

  if (error) {
    throw error;
  }

  return data;
}

export async function getOwnerApplicationsByProperty(params: { webpageSlug; ownerId: string }) {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase.rpc("get_owner_applications_by_property", {
    p_webpage_slug: params.webpageSlug,
    p_owner_id: params.ownerId,
  });

  if (error) {
    throw error;
  }

  return data;
}

export async function updateApplicationStatus(params: { applicationId: string; status: string }) {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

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
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase.rpc("get_validated_application_for_property", {
    p_property_id: params.propertyId,
    p_owner_id: params.ownerId,
  });

  if (error) {
    console.error(error);
    // throw error;
  }

  return data;
}

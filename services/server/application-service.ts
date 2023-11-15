"use server";
import "server-only";

import { cookies } from "next/headers";

import { createClient } from "@/lib/supabase/server";
import { Database } from "@/types/database/schema";

export type Applications = Database["public"]["Tables"]["applications"];

export async function getOwnerPropertiesWithApplications(params: { ownerId: string }) {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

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
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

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

export async function getOwnerApplicationByProperty(params: { webpageSlug; ownerId; applicationId }) {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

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

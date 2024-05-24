import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";
import { Database } from "@/types/database/schema";
import { Properties } from "./properties-service";

export type Profiles = Database["public"]["Tables"]["profiles"];

export async function getProfileByUserId(params: { userId: string }) {
  const supabase = createClient();

  if (!params.userId) {
    console.warn("Unabled to retrieve user profile: Missing params");
    return;
  }

  const { data, error, status } = await supabase //
    .from("profiles")
    .select("*")
    .eq("profile_id", params.userId)
    .single();

  if (error && status !== 406) {
    console.warn("[getProfileByUserId] Error :", error);
    throw error;
  }

  return data as Profiles["Row"];
}

export async function updateUserProfileByUserId({
  userId,
  updateParams,
}: {
  userId: string;
  updateParams: Profiles["Update"];
}) {
  const supabase = createClient();

  const updates = {
    ...updateParams,
    updated_at: new Date().toISOString(),
  };

  // console.log("updates", updates);

  const { data, error, status } = await supabase //
    .from("profiles")
    .update(updates)
    .eq("profile_id", userId)
    .select();

  if (error && status !== 406) {
    throw error;
  }

  return data as Profiles["Row"][];
}

export async function getUserPublishedProperties({ userId }: { userId: string }) {
  const supabase = createClient();

  const { data, error, status } = await supabase //
    .from("properties")
    .select("*")
    .eq("owner_id", userId)
    .eq("published", true);

  if (error && status !== 406) {
    console.warn("[getUserPublishedProperties] Error :", error);
    throw error;
  }

  return data as Properties["Row"][];
}

export async function getUserPublishedPropertiesIds({ userId }: { userId: string }) {
  const supabase = createClient();

  const { data, error, status } = await supabase //
    .from("properties")
    .select("property_id")
    .eq("owner_id", userId)
    .eq("published", true);

  if (error && status !== 406) {
    console.warn("[getUserPublishedProperties] Error :", error);
    throw error;
  }

  return data as Properties["Row"][];
}

export async function getUserRentedPropertiesIds({ userId }: { userId: string }) {
  const supabase = createClient();

  const { data, error, status } = await supabase //
    .from("properties")
    .select("property_id")
    .eq("owner_id", userId)
    .eq("is_rented", true);

  if (error && status !== 406) {
    console.warn("[getUserRentedPropertiesIds] Error :", error);
    throw error;
  }

  return data as Properties["Row"][];
}

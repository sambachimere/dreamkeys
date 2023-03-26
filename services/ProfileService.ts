import { Database } from "@/types/database/schema";
import { supabase } from "@/utils/supabase";

export type Profiles = Database["public"]["Tables"]["profiles"];

export async function getCurrentProfile(params: { userId: string }) {
  if (!params.userId) {
    console.warn("Unabled to retrieve user profile: Missing params");
    return;
  }

  const { data, error, status } = await supabase //
    .rpc("get_user_profile", { p_user_id: params.userId })
    .single();

  if (error && status !== 406) {
    console.warn("[getCurrentProfile] Error :", error);
    throw error;
  }

  return data as Profiles["Row"];
}

export async function getProfileByUserId(params: { userId: string }) {
  if (!params.userId) {
    console.warn("Unabled to retrieve user profile: Missing params");
    return;
  }

  const { data, error, status } = await supabase //
    .from("profiles")
    .select(`first_name, last_name, type, avatar_url`)
    .eq("profile_id", params.userId)
    .single();

  if (error && status !== 406) {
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
  const updates = {
    profile_id: userId,
    first_name: updateParams.first_name,
    last_name: updateParams.last_name,
    type: updateParams.type,
    avatar_url: updateParams.avatar_url,
    updated_at: new Date().toISOString(),
  };

  const { error, status } = await supabase //
    .from("profiles")
    .upsert(updates);

  if (error && status !== 406) {
    throw error;
  }
}

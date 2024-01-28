import "server-only";

import { supabaseAdmin } from "@/lib/supabase/admin";
import { Profiles } from "@/services/client/profile-service";

export async function getProfileByUserId(params: { userId: string }) {
  if (!params.userId) {
    console.warn("Unabled to retrieve user profile: Missing params");
    return;
  }

  const { data, error, status } = await supabaseAdmin //
    .from("profiles")
    .select("*")
    .eq("profile_id", params.userId)
    .single();

  if (error && status !== 406) {
    throw error;
  }

  return data as Profiles["Row"];
}

import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";
import { Profiles } from "../client/ProfileService";

export async function getCurrentProfile(params: { userId: string }) {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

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
    console.warn("[getCurrentProfile] Error :", error);
    throw error;
  }

  return data as Profiles["Row"];
  // return data;
}

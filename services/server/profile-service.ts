import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";
import { Database } from "@/types/database/schema";

export type Profiles = Database["public"]["Tables"]["profiles"];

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

export async function updateUserProfileByUserId({ userId, updateParams }: { userId: string; updateParams: Profiles["Update"] }) {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

  const updates = {
    ...updateParams,
    updated_at: new Date().toISOString(),
  };

  // console.log("updates", updates);

  const { error, status } = await supabase //
    .from("profiles")
    .update(updates)
    .match({
      profile_id: userId,
    });

  if (error && status !== 406) {
    throw error;
  }
}

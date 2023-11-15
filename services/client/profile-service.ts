import { createClient } from "@/lib/supabase/client";

import { Database } from "@/types/database/schema";
import { redirect } from "next/navigation";
// import { supabase } from "@/utils/supabase";

export type Profiles = Database["public"]["Tables"]["profiles"];

const supabase = createClient();

export async function getCurrentProfile(params: { userId: string }) {
  if (!params.userId) {
    console.warn("Unabled to retrieve user profile: Missing params");
    return;
  }

  // const { data, error, status } = await supabase //
  //   .rpc("get_user_profile", { p_user_id: params.userId })
  //   .single();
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

export async function createUserProfile({ createParams }: { createParams: Profiles["Insert"] }) {
  const profile = {
    profile_id: createParams.profile_id,
    first_name: createParams.first_name,
    last_name: createParams.last_name,
    type: createParams.type,
    avatar_url: createParams.avatar_url,
  };

  const { error, status } = await supabase //
    .from("profiles")
    .insert(profile);

  if (error && status !== 406) {
    throw error;
  }
}

export async function updateUserProfileByUserId({ userId, updateParams }: { userId: string; updateParams: Profiles["Update"] }) {
  const updates = {
    ...updateParams,
    updated_at: new Date().toISOString(),
  };

  console.log("updateUserProfileByUserId -> userId", userId);
  console.log("updateUserProfileByUserId -> updateParams", updateParams);
  // console.log("updateUserProfileByUserId -> updates", updates);

  const { data, error, status } = await supabase //
    .from("profiles")
    .update(updates)
    .match({
      profile_id: userId,
    })
    .select("*")
    .single();

  // console.log("updateUserProfileByUserId -> data", data);
  // console.log("updateUserProfileByUserId -> error", error);

  if (error && status !== 406) {
    throw error;
  }

  return data as Profiles["Row"];
}

export async function verifyUserPassword(params: { password: string }) {
  const { data, error } = await supabase.rpc("verify_user_password", {
    password: params.password,
  });

  if (error) {
    throw error;
  }

  return data;
}

export async function handleSignOut() {
  try {
    const { error } = await supabase.auth.signOut();

    if (error) {
      throw error;
    }

    redirect("/");
  } catch (error) {
    console.error("Error:", error);
  }
}

// TODO: move to supabase-admin.ts: should be a server action? --start
export async function validateOnboarding(params: { userId: string }) {
  const { userId } = params;

  if (!userId) {
    console.warn("Unable to validate onboarding: missing params");
    return;
  }

  const updates = {
    onboarding_completed: true,
    updated_at: new Date().toISOString(),
  };

  console.log("validateOnboarding -> updates", updates);

  const { error, status } = await supabase //
    .from("profiles")
    .update(updates)
    .eq("profile_id", userId);

  console.log("validateOnboarding -> error", error);

  if (error && status !== 406) {
    throw error;
  }
}

// TODO: move to supabase-admin.ts: should be a server action? --end

import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

import { Database } from "@/types/database/schema";
import { getCurrentProfile, getProfileByUserId } from "./ProfileService";

export type Mandates = Database["public"]["Tables"]["mandates"];
export type Profiles = Database["public"]["Tables"]["profiles"];

const supabase = createClientComponentClient();

export async function createMandate(params: { profileId: string; mandate: Mandates["Insert"] }) {
  if (!params.profileId || !params.mandate) {
    console.warn("Unable to create mandates: Missing params");
    return;
  }

  const { data, error, status } = await supabase //
    .from("mandates")
    .insert({
      profile_id: params.profileId,
      ...params.mandate,
    })
    .select()
    .single();

  if (error && status !== 406) {
    console.warn(error);
    throw error;
  }

  return data as Mandates["Row"];
}

export async function getLastProfileMandate(params: {
  profileId: Profiles["Row"]["profile_id"];
  // lastProfileMandateId: Profiles["Update"]["last_mandate_id"];
}) {
  if (!params.profileId) {
    console.warn("Unable to retrieve mandate: missing params");
    return;
  }

  const userProfile = await getCurrentProfile({ userId: params.profileId });

  // console.log("getLastProfileMandate -> userProfile:  ", userProfile);

  if (!userProfile) {
    return console.warn("Unable to retrieve user properties by mandate id: missing user profile");
  }

  const { data, error, status } = await supabase //
    .from("mandates")
    .select("*")
    .eq("profile_id", params.profileId)
    .eq("id", userProfile.last_mandate_id)
    // .eq("id", params.lastProfileMandateId)
    .single();

  if (error && status !== 406) {
    console.warn(error);
  }

  return data as Mandates["Row"];
  // return data;
}

export async function updateMandate(params: {
  userId: string;
  lastProfileMandateId: Profiles["Update"]["last_mandate_id"];
  updateParams: Mandates["Update"];
  // mandate: Mandates["Update"];
}) {
  if (!params.userId || !params.updateParams || !params.lastProfileMandateId) {
    console.warn("Unable to update mandate: missing params");
    return;
  }

  const updates = {
    profile_id: params.userId,
    ...params.updateParams,
    updated_at: new Date().toISOString(),
  };

  // console.log("updateMandate -> updates:  ", updates);

  const { error, status } = await supabase //
    .from("mandates")
    .upsert(updates)
    .eq("profile_id", params.userId)
    .eq("id", params.lastProfileMandateId);

  if (error && status !== 406) {
    console.warn(error);
  }
}

import { createClient } from "@/lib/supabase/client";

import { Database } from "@/types/database/schema";
import { getProfileByUserId } from "./profile-service";
import { Properties } from "./properties-service";

export type Mandates = Database["public"]["Tables"]["mandates_legacy"];
export type Profiles = Database["public"]["Tables"]["profiles"];

const supabase = createClient();

export async function createMandate(params: { profileId: string; mandate: Mandates["Insert"] }) {
  if (!params.profileId || !params.mandate) {
    console.warn("Unable to create mandates: Missing params");
    return;
  }

  const { data, error, status } = await supabase //
    .from("mandates_legacy")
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

  const userProfile = await getProfileByUserId({ userId: params.profileId });

  // console.log("getLastProfileMandate -> userProfile:  ", userProfile);

  if (!userProfile) {
    return console.warn("Unable to retrieve user properties by mandate id: missing user profile");
  }

  const { data, error, status } = await supabase //
    .from("mandates_legacy")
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

export async function getProfileLastUnsignedMandate(params: {
  profileId: Profiles["Row"]["profile_id"];
  lastProfileMandateId: Profiles["Row"]["last_mandate_id"];
}) {
  if (!params.profileId || !params.lastProfileMandateId) {
    console.warn("Unable to retrieve mandate: missing params");
    return;
  }

  const { data, error, status } = await supabase //
    .from("mandates_legacy")
    .select("*")
    .match({ profile_id: params.profileId, id: params.lastProfileMandateId, signed: false });

  const lastProfileUnsignedMandate = data[0] ? data[0] : null;

  if (error && status !== 406) {
    console.warn(error);
  }

  // return data as Mandates["Row"][];
  return lastProfileUnsignedMandate as Mandates["Row"];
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
    .from("mandates_legacy")
    .update(updates)
    .eq("profile_id", params.userId)
    .eq("id", params.lastProfileMandateId);

  if (error && status !== 406) {
    console.warn(error);
  }
}

export async function updateUserMandate(params: {
  userId: string;
  mandateId: Properties["Row"]["mandate_id"];
  updates: Mandates["Update"];
}) {
  if (!params.userId || !params.updates || !params.mandateId) {
    console.warn("Unable to update mandate: missing params");
    return;
  }

  const updates = {
    ...params.updates,
    updated_at: new Date().toISOString(),
  };

  // console.log("updateMandate -> updates:  ", updates);

  const { error, status } = await supabase //
    .from("mandates_legacy")
    .update(updates)
    .eq("profile_id", params.userId)
    .eq("id", params.mandateId);

  if (error && status !== 406) {
    console.warn(error);
  }
}

// TODO: move to supabase-admin.ts: should be a server action? --end

export async function validateMandateSignature(params: {
  userId: string;
  lastProfileMandateId: Profiles["Update"]["last_mandate_id"];
}) {
  if (!params.userId || !params.lastProfileMandateId) {
    console.warn("Unable to validate mandate signature: missing params");
    return;
  }

  console.log("validateMandateSignature -> params:  ", params);

  const updates = {
    signed: true,
    updated_at: new Date().toISOString(),
  };

  // console.log("validateMandateSignature -> updates:  ", updates);

  const { error, status } = await supabase //
    .from("mandates_legacy")
    // .upsert(updates)
    .update(updates)
    .match({ profile_id: params.userId, id: params.lastProfileMandateId });

  if (error && status !== 406) {
    console.warn(error);
  }
}

// TODO: move to supabase-admin.ts: should be a server action? --end

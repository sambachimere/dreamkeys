import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";
import { Profiles } from "../client/profile-service";
import { Mandates } from "../client/mandates-service";

export async function getProfileLastMandate(params: {
  profileId: Profiles["Row"]["profile_id"];
  lastProfileMandateId: Profiles["Row"]["last_mandate_id"];
}) {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

  if (!params.profileId || !params.lastProfileMandateId) {
    console.warn("Unable to retrieve mandate: missing params");
    return;
  }

  const { data, error, status } = await supabase //
    .from("mandates")
    .select("*")
    .match({ profile_id: params.profileId, id: params.lastProfileMandateId })
    .single();

  if (error && status !== 406) {
    console.warn(error);
  }

  return data as Mandates["Row"];
}

export async function getProfileLastUnsignedMandate(params: {
  profileId: Profiles["Row"]["profile_id"];
  lastProfileMandateId: Profiles["Row"]["last_mandate_id"];
}) {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

  if (!params.profileId || !params.lastProfileMandateId) {
    console.warn("Unable to retrieve mandate: missing params");
    return;
  }

  const { data, error, status } = await supabase //
    .from("mandates")
    .select("*")
    .match({ profile_id: params.profileId, id: params.lastProfileMandateId, signed: false });

  const lastProfileUnsignedMandate = data[0] ? data[0] : null;

  if (error && status !== 406) {
    console.warn(error);
  }

  // return data as Mandates["Row"][];
  return lastProfileUnsignedMandate as Mandates["Row"];
}

export async function createMandate(params: { profileId: string }) {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

  if (!params.profileId) {
    console.warn("Unable to create mandates: Missing params");
    return;
  }

  const { data, error, status } = await supabase //
    .from("mandates")
    .insert({
      profile_id: params.profileId,
    })
    .select()
    .single();

  if (error && status !== 406) {
    console.warn(error);
    throw error;
  }

  return data as Mandates["Row"];
}

export async function getUserSignedMandatesWithProperties(params: { userId: string }) {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

  if (!params.userId) {
    console.warn("Unable to retrieve mandates: missing params");
    return;
  }

  const { data, error, status } = await supabase.rpc("get_signed_mandates_with_properties", {
    p_profile_id: params.userId,
  });
  // .order("created_at", { ascending: false });

  if (error && status !== 406) {
    console.warn(error);
  }

  return data as Mandates["Row"][];
}

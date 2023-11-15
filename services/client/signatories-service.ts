import { createClient } from "@/lib/supabase/client";

import { Database } from "@/types/database/schema";
import { getCurrentProfile, getProfileByUserId } from "./profile-service";

export type Mandates = Database["public"]["Tables"]["mandates"];
export type Signatories = Database["public"]["Tables"]["signatories"];
export type Profiles = Database["public"]["Tables"]["profiles"];

const supabase = createClient();

export async function createSignatories(params: { mandateId: Mandates["Row"]["id"]; signatory: Signatories["Insert"] }) {
  if (!params.mandateId || !params.signatory) {
    console.warn("Unable to create signatory: missing params");
    return;
  }

  const { data, error, status } = await supabase //
    .from("signatories")
    .insert({
      mandate_id: params.mandateId,
      ...params.signatory,
    })
    .select()
    .single();

  console.log("createSignatories -> data", data);
  console.log("createSignatories -> error", error);

  if (error && status !== 406) {
    console.warn(error);
    throw error;
  }

  return data as Signatories["Row"];
}

export async function getSignatoriesByMandateId(params: { userId: string }) {
  if (!params.userId) {
    return console.warn("Unable to retrieve signatories by mandate id: missing params");
  }

  const userProfile = await getCurrentProfile({ userId: params.userId });

  if (!userProfile) {
    return console.warn("Unable to retrieve signatories by mandate id: missing user profile");
  }

  const { data, error, status } = await supabase //
    .from("signatories")
    .select("*")
    .eq("mandate_id", userProfile.last_mandate_id)
    .order("created_at", { ascending: true });

  if (error && status !== 406) {
    throw error;
  }

  return data as Signatories["Row"][];
}

export async function updateSignatory(params: { mandateId: Mandates["Row"]["id"]; updateParams: Signatories["Update"] }) {
  if (!params.mandateId || !params.updateParams) {
    console.warn("Unable to update mandate: missing params");
    return;
  }

  const updates = {
    ...params.updateParams,
    updated_at: new Date().toISOString(),
  };

  // console.log("updateSignatory -> updates:  ", updates);

  const { error, status } = await supabase //
    .from("signatories")
    .upsert(updates)
    .eq("id", params.mandateId);

  if (error && status !== 406) {
    console.warn(error);
  }
}

export async function deleteSignatory(params: { signatoryId: Signatories["Row"]["id"] }) {
  if (!params.signatoryId) {
    console.warn("Unable to delete signatory: missing params");
    return;
  }

  const { error, status } = await supabase //
    .from("signatories")
    .delete()
    .eq("id", params.signatoryId);

  if (error && status !== 406) {
    console.warn(error);
    throw error;
  }
}

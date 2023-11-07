import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";
import { Profiles } from "../client/ProfileService";
import { Mandates } from "../client/MandatesService";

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

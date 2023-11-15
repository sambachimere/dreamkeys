import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";
import { Mandates, Signatories } from "../client/signatories-service";

export async function getSignatoriesByMandateId(params: { userId: string; mandateId }) {
  const cookiesStore = cookies();
  const supabase = createClient(cookiesStore);

  if (!params.userId) {
    return console.warn("Unable to retrieve signatories by mandate id: missing params");
  }

  const { data, error, status } = await supabase //
    .from("signatories")
    .select("*")
    .eq("mandate_id", params.mandateId)
    .order("created_at", { ascending: true });

  if (error && status !== 406) {
    throw error;
  }

  return data as Signatories["Row"][];
}

export async function createSignatories(params: { mandateId: Mandates["Row"]["id"]; signatory: Signatories["Insert"] }) {
  const cookiesStore = cookies();
  const supabase = createClient(cookiesStore);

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

  // console.log("createSignatories -> data", data);
  // console.log("createSignatories -> error", error);

  if (error && status !== 406) {
    console.warn(error);
    throw error;
  }

  return data as Signatories["Row"];
}

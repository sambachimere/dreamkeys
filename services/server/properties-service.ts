import { cookies } from "next/headers";
import { Properties } from "../client/PropertiesService";
import { createClient } from "@/lib/supabase/server";

export async function getUserPropertiesByMandateId(params: { userId: string; mandateId: number }) {
  const cookiesStore = cookies();
  const supabase = createClient(cookiesStore);

  if (!params.userId || !params.mandateId) {
    return console.warn("Unable to retrieve user properties by mandate id: missing params");
  }

  const { data, error, status } = await supabase //
    .from("properties")
    .select("*")
    .match({ owner_id: params.userId, mandate_id: params.mandateId })
    .order("created_at", { ascending: true });

  if (error && status !== 406) {
    throw error;
  }

  // console.log("getUserPropertiesByMandateId: ", data);

  return data as Properties["Row"][];
}

export async function createProperty(params: { userId: string; mandateId: number }) {
  const cookiesStore = cookies();
  const supabase = createClient(cookiesStore);
  if (!params.userId || !params.mandateId) {
    return console.warn("Unable to create property");
  }

  const { data, error, status } = await supabase //
    .from("properties")
    .insert({
      owner_id: params.userId,
      mandate_id: params.mandateId,
    })
    .select("*")
    .single();

  // console.log("createProperties -> data", data);
  // console.log("createProperties -> error", error);

  if (error && status !== 406) {
    throw error;
  }

  return data as Properties["Row"];
}

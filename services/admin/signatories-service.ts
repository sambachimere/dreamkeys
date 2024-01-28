import "server-only";

import { supabaseAdmin } from "@/lib/supabase/admin";
import { Signatories } from "@/services//client/signatories-service";

export async function getSignatoriesByMandateId(params: { mandateId: number }) {
  if (!params.mandateId) {
    console.warn("Unable to retrieve signatories: missing params");
    return;
  }

  const { data, error, status } = await supabaseAdmin //
    .from("signatories")
    .select("*")
    .eq("mandate_id", params.mandateId);

  if (error && status !== 406) {
    console.error(error);
    // throw error;
  }

  return data as Signatories["Row"][];
}

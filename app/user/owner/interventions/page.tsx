import { redirect } from "next/navigation";
import { ClientSideWrapper } from "@/components/utils/client-side-wrapper";
import { InterventionPage } from "./intervention-page";
import { getSession } from "@/services/server/auth-service";
import { createClient } from "@/lib/supabase/server";
import { InterventionWithAllRelations } from "@/services/client/intervention-service";

export default async function Page() {
  const session = await getSession();
  if (!session?.user?.id) {
    redirect("/sign-in");
  }

  const supabase = createClient();
  const { data } = await supabase
    .from("interventions")
    .select("*, properties!inner(*), tenant_files(*), payments(*)")
    .eq("properties.owner_id", session.user.id)
    .order("created_at", { ascending: false });

  return (
    <ClientSideWrapper>
      <InterventionPage
        session={session}
        initialInterventions={(data || []) as unknown as InterventionWithAllRelations[]}
      />
    </ClientSideWrapper>
  );
}

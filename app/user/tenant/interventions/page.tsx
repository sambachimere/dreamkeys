import { redirect } from "next/navigation";
import { TenantInterventionPage } from "./tenant-intervention-page";

import { getSession } from "@/services/server/auth-service";
import { getUserTenantFile } from "@/services/server/tenant-file-service";
import { createClient } from "@/lib/supabase/server";
import { InterventionWithAllRelations } from "@/services/client/intervention-service";

export default async function Page() {
  const session = await getSession();
  if (!session?.user?.id) {
    redirect("/sign-in");
  }

  const tenantFile = await getUserTenantFile({ userId: session.user.id });

  let interventions: InterventionWithAllRelations[] = [];
  if (tenantFile?.tenant_file_id) {
    const supabase = createClient();
    const { data } = await supabase
      .from("interventions")
      .select("*, properties(*), tenant_files(*), payments(*)")
      .eq("tenant_file_id", tenantFile.tenant_file_id)
      .order("created_at", { ascending: false });
    interventions = (data || []) as unknown as InterventionWithAllRelations[];
  }

  return (
    <TenantInterventionPage
      session={session}
      tenantFile={tenantFile}
      initialInterventions={interventions}
    />
  );
}

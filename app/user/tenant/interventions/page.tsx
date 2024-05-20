import { getUserTenantFile } from "@/services/server/tenant-file-service";
import { TenantInterventionPage } from "./tenant-intervention-page";
import { getSession } from "@/services/server/auth-service";
import { getInterventionsByTenantFileId } from "@/services/server/intervention-service";

export default async function Page() {
  const session = await getSession();

  const tenantFile = await getUserTenantFile({ userId: session.user.id });

  console.log("/user/tenant/interventions tenantFile: ", tenantFile);

  let interventions = null;
  if (tenantFile) {
    interventions = await getInterventionsByTenantFileId({
      tenantFileId: tenantFile.tenant_file_id,
    });
  }

  return <TenantInterventionPage session={session} userInterventions={interventions} />;
}

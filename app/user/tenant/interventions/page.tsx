import { ClientSideWrapper } from "@/components/utils/client-side-wrapper";
import { TenantInterventionPage } from "./tenant-intervention-page";

import { getSession } from "@/services/server/auth-service";
import { getInterventionsByTenantFileId } from "@/services/server/intervention-service";
import { getUserTenantFile } from "@/services/server/tenant-file-service";

export default async function Page() {
  const session = await getSession();
  console.log("Session: ", session?.user?.id);

  const tenantFile = await getUserTenantFile({ userId: session?.user?.id });
  console.log("/user/tenant/interventions tenantFile: ", tenantFile);

  // let interventions = null;
  // if (tenantFile) {
  //   interventions = await getInterventionsByTenantFileId({
  //     tenantFileId: tenantFile.tenant_file_id,
  //   });
  //   console.log("Interventions: ", interventions);
  // }

  return (
    <ClientSideWrapper>
      <TenantInterventionPage session={session} tenantFile={tenantFile} />
    </ClientSideWrapper>
  );
}

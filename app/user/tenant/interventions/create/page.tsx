import { getUserTenantFile } from "@/services/client/tenant-files-service";
import { TenantCreateInterventionPage } from "./tenant-create-intervention-page";
import { getSession } from "@/services/server/auth-service";
import { getCurrentConfirmedApplicationByTenantFile } from "@/services/server/application-service";

type Props = {};

export default async function Page({}: Props) {
  const session = await getSession();

  const tenantFile = await getUserTenantFile({ userId: session.user.id });

  let currentConfirmedApplication = null;
  if (tenantFile) {
    currentConfirmedApplication = await getCurrentConfirmedApplicationByTenantFile({
      tenantFileId: tenantFile?.tenant_file_id,
    });
    console.log("currentConfirmedApplication: ", currentConfirmedApplication);
  }

  return <TenantCreateInterventionPage session={session} currentConfirmedApplication={currentConfirmedApplication} />;
}

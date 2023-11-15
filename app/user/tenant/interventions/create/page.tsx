import { getUserTenantFile } from "@/services/client/tenant-files-service";
import { TenantCreateInterventionPage } from "./tenant-create-intervention-page";
import { getSession } from "@/services/server/auth-service";
import { getLastValidatedApplicationForTenantFile } from "@/services/client/application-service";

type Props = {};

export default async function Page({}: Props) {
  const session = await getSession();

  const tenantFile = await getUserTenantFile({ userId: session.user.id });

  let lastValidatedApplication = null;
  if (tenantFile) {
    lastValidatedApplication = await getLastValidatedApplicationForTenantFile({
      tenantFileId: tenantFile?.tenant_file_id,
    });
    lastValidatedApplication = lastValidatedApplication?.[0] || null;
  }

  return <TenantCreateInterventionPage session={session} lastValidatedApplication={lastValidatedApplication} />;
}

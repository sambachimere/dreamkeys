import { getSession } from "@/services/server/auth-service";
import { UserTenantApplicationsPage } from "./UserTenantApplicationsPage";
import { getUserTenantFile } from "@/services/client/tenant-files-service";
import { getApplicationsByTenantFileId, getLastValidatedApplicationForTenantFile } from "@/services/client/application-service";

export default async function Page() {
  const session = await getSession();

  const tenantFile = await getUserTenantFile({ userId: session.user.id });

  let applications = [];
  let lastValidatedApplication = null;
  if (tenantFile) {
    applications = (await getApplicationsByTenantFileId({ tenantFileId: tenantFile.tenant_file_id })) || [];

    lastValidatedApplication = await getLastValidatedApplicationForTenantFile({
      tenantFileId: tenantFile?.tenant_file_id,
    });
    lastValidatedApplication = lastValidatedApplication?.[0] || null;
  }

  // console.log("lastValidatedApplication: ", lastValidatedApplication);

  return (
    <UserTenantApplicationsPage
      tenantFile={tenantFile}
      applications={applications}
      lastValidatedApplication={lastValidatedApplication}
    />
  );
}

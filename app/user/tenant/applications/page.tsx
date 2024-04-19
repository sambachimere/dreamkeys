import { getSession } from "@/services/server/auth-service";
import { UserTenantApplicationsPage } from "./UserTenantApplicationsPage";
import { getUserTenantFile } from "@/services/client/tenant-files-service";
import {
  ApplicationWithProperties,
  getApplicationsByTenantFileId,
  getLastValidatedApplicationForTenantFile,
} from "@/services/client/application-service";
import { TenantFiles } from "@/services/server/tenantfile-service";

export default async function Page() {
  const session = await getSession();

  const tenantFile: TenantFiles["Row"] = await getUserTenantFile({ userId: session.user.id });

  let applications: ApplicationWithProperties[] = [];
  let lastValidatedApplication: ApplicationWithProperties = null;

  if (tenantFile) {
    applications = (await getApplicationsByTenantFileId({ tenantFileId: tenantFile.tenant_file_id })) || [];

    lastValidatedApplication = await getLastValidatedApplicationForTenantFile({
      tenantFileId: tenantFile?.tenant_file_id,
    })[0];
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

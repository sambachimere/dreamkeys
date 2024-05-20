import { getSession } from "@/services/server/auth-service";
import { UserTenantApplicationsPage } from "./user-tenant-applications-page";
import { getUserTenantFile } from "@/services/client/tenant-files-service";
import { TenantFiles } from "@/services/server/tenant-file-service";
import {
  ApplicationWithAllRelations,
  getApplicationsByTenantFileId,
  getLastValidatedApplicationForTenantFile,
} from "@/services/server/application-service";

export default async function Page() {
  const session = await getSession();

  const tenantFile: TenantFiles["Row"] = await getUserTenantFile({ userId: session.user.id });

  let applications: ApplicationWithAllRelations[] = [];
  let lastValidatedApplication: ApplicationWithAllRelations = null;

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

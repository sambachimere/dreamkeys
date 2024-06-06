import { getSession } from "@/services/server/auth-service";
import { getUserTenantFile } from "@/services/client/tenant-files-service";
import { TenantFiles } from "@/services/server/tenant-file-service";
import { applicationsServiceServer } from "@/services/supabase/applications/applications-service-server";
import { UserTenantApplicationsPage } from "@/app/user/tenant/applications/user-tenant-applications-page";
import { ApplicationWithAllRelations } from "@/services/supabase/applications/applications-service";

export default async function Page() {
  const session = await getSession();

  const tenantFile: TenantFiles["Row"] = await getUserTenantFile({ userId: session.user.id });

  let applications: ApplicationWithAllRelations[] = [];
  let ongoingApplication: ApplicationWithAllRelations = null;

  if (tenantFile) {
    [applications, ongoingApplication] = await Promise.all([
      applicationsServiceServer.getApplicationsByTenantFileId({ tenantFileId: tenantFile.tenant_file_id }) || [],
      applicationsServiceServer.getOngoingApplicationByTenantFileId({ tenantFileId: tenantFile.tenant_file_id }),
    ]);
  }

  return (
    <UserTenantApplicationsPage
      tenantFile={tenantFile}
      applications={applications}
      ongoingApplication={ongoingApplication}
    />
  );
}

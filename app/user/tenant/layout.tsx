import { redirect } from "next/navigation";

import { getSession } from "@/services/server/auth-service";
import { TenantDashboardLayout } from "./tenant-dashboard-layout";
import { getApplicationsByTenantFileId, getLastValidatedApplicationForTenantFile } from "@/services/client/application-service";
import { getUserTenantFile } from "@/services/client/tenant-files-service";

export default async function Layout({ children }) {
  const session = await getSession();

  const tenantFile = await getUserTenantFile({ userId: session?.user?.id });

  let applications = [];
  let lastValidatedApplication = null;
  if (tenantFile) {
    applications = (await getApplicationsByTenantFileId({ tenantFileId: tenantFile?.tenant_file_id })) || [];
    // console.log("Layout -> applications", applications);

    lastValidatedApplication = await getLastValidatedApplicationForTenantFile({
      tenantFileId: tenantFile?.tenant_file_id,
    });
    lastValidatedApplication = lastValidatedApplication?.[0] || null;

    // console.log("lastValidatedApplication: ", lastValidatedApplication);
  }

  if (!session) {
    redirect("/");
  }

  return (
    <TenantDashboardLayout session={session} applications={applications} lastValidatedApplication={lastValidatedApplication}>
      {children}
    </TenantDashboardLayout>
  );
}

import { redirect } from "next/navigation";

import { getSession } from "@/services/server/auth-service";
import { TenantDashboardLayout } from "./tenant-dashboard-layout";
import {
  getApplicationsByTenantFileId,
  getLastValidatedApplicationForTenantFile,
} from "@/services/client/application-service";
import { getUserTenantFile } from "@/services/client/tenant-files-service";
import { getProfileByUserId } from "@/services/server/profile-service";
import { UserTypes } from "@/types/database/user-types";
import { GodsonsType, sponsorshipService } from "@/services/client/sponsorship-service";
import { ApplicationStatuses } from "@/types/database/application-statuses";

export default async function Layout({ children }) {
  const session = await getSession();
  if (!session?.user?.id) {
    redirect("/sign-in");
  }

  const [user, tenantFile] = await Promise.all([
    getProfileByUserId({ userId: session?.user?.id }),
    getUserTenantFile({ userId: session?.user?.id }),
  ]);

  // if wrong user type, redirect to re-routing page
  if (user.type === UserTypes.OWNER) {
    return redirect("/user");
  }

  // TODO refactor this - avoid implicit "any" type, make it more readable and predictable
  let applications = [];
  let lastValidatedApplication = null;
  let confirmedApplication = null;

  if (tenantFile) {
    applications = (await getApplicationsByTenantFileId({ tenantFileId: tenantFile?.tenant_file_id })) || [];

    lastValidatedApplication = await getLastValidatedApplicationForTenantFile({
      tenantFileId: tenantFile?.tenant_file_id,
    });
    lastValidatedApplication = lastValidatedApplication?.[0] || null;

    confirmedApplication =
      applications.filter((application) => application.status === ApplicationStatuses.CONFIRMED)?.[0] || null;
    // console.log("app/user/tenant/layout.tsx -> confirmedApplication: ", confirmedApplication);
  }

  const godsons = (await sponsorshipService.getGodsons(session?.user?.id)) as GodsonsType[];
  console.log(godsons);

  return (
    <TenantDashboardLayout
      user={session.user}
      godsons={godsons}
      applications={applications}
      lastValidatedApplication={lastValidatedApplication}
      confirmedApplication={confirmedApplication}
    >
      {children}
    </TenantDashboardLayout>
  );
}

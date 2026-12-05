import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getUser } from "@/services/server/auth-service";
import { TenantDashboardLayout } from "./tenant-dashboard-layout";
import {
  getApplicationsByTenantFileId,
  getCurrentConfirmedApplicationByTenantFile,
} from "@/services/server/application-service";
import { getUserTenantFile } from "@/services/client/tenant-files-service";
import { getProfileByUserId } from "@/services/server/profile-service";
import { UserTypes } from "@/types/database/user-types";
import { GodsonsType, sponsorshipService } from "@/services/client/sponsorship-service";
import { usersAdminServiceAdmin } from "@/services/supabase/users-admin/users-admin-service-server";

import { getDemoRoleForEmail } from "@/lib/demo";
import { DemoRoleSwitcher } from "@/components/ui/custom/demo/demo-role-switcher";

export const metadata: Metadata = {
  title: "Espace Locataire | DreamKeys",
};

export default async function Layout({ children }) {
  const user = await getUser();
  if (!user?.id) {
    redirect("/sign-in");
  }

  const [profile, tenantFile, isAdmin] = await Promise.all([
    getProfileByUserId({ userId: user?.id }),
    getUserTenantFile({ userId: user?.id }),
    usersAdminServiceAdmin.getIsUserAdmin({ profileId: user?.id }),
  ]);

  // if wrong user type, redirect to re-routing page
  if (profile.type === UserTypes.OWNER) {
    return redirect("/user");
  }

  let applications = [];
  let currentConfirmedApplication = null;

  if (tenantFile) {
    applications = (await getApplicationsByTenantFileId({ tenantFileId: tenantFile?.tenant_file_id })) || [];

    currentConfirmedApplication = await getCurrentConfirmedApplicationByTenantFile({
      tenantFileId: tenantFile?.tenant_file_id,
    });
  }

  const godsons = (await sponsorshipService.getGodsons(user?.id)) as GodsonsType[];
  const demoRole = getDemoRoleForEmail(user.email || (profile as any)?.email);

  return (
    <>
      <TenantDashboardLayout
        user={user}
        profile={profile}
        godsons={godsons}
        applications={applications}
        currentConfirmedApplication={currentConfirmedApplication}
        isAdmin={isAdmin}
      >
        {children}
      </TenantDashboardLayout>
      {demoRole ? <DemoRoleSwitcher initialRole={demoRole} /> : null}
    </>
  );
}

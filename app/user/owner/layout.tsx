import type { Metadata } from "next";
import { redirect } from "next/navigation";

import OwnerDashboardLayout from "./owner-dashboard-layout";
import { getUser } from "@/services/server/auth-service";
import {
  getProfileByUserId,
  getUserPublishedPropertiesIds,
  getUserRentedPropertiesIds,
} from "@/services/server/profile-service";
import { UserTypes } from "@/types/database/user-types";
import { GodsonsType, sponsorshipService } from "@/services/client/sponsorship-service";
import { usersAdminServiceAdmin } from "@/services/supabase/users-admin/users-admin-service-server";

import { getDemoRoleForEmail } from "@/lib/demo";
import { DemoRoleSwitcher } from "@/components/ui/custom/demo/demo-role-switcher";

export const metadata: Metadata = {
  title: "Espace Propriétaire | DreamKeys",
};

export default async function Layout({ children }) {
  const user = await getUser();
  if (!user?.id) {
    redirect("/sign-in");
  }

  const [profile, isAdmin] = await Promise.all([
    getProfileByUserId({ userId: user?.id }),
    usersAdminServiceAdmin.getIsUserAdmin({ profileId: user?.id }),
  ]);

  // if wrong user type, redirect to re-routing page
  if (profile.type === UserTypes.TENANT) {
    return redirect("/user");
  }

  const [userPublishedPropertiesIds, userRentedPropertiesIds] = await Promise.all([
    getUserPublishedPropertiesIds({ userId: user?.id }),
    getUserRentedPropertiesIds({ userId: user?.id }),
  ]);

  const godsons = (await sponsorshipService.getGodsons(user?.id)) as GodsonsType[];
  const demoRole = getDemoRoleForEmail(user.email || (profile as any)?.email);

  return (
    <>
      <OwnerDashboardLayout
        user={user}
        profile={profile}
        godsons={godsons}
        userPublishedPropertiesIds={userPublishedPropertiesIds}
        userRentedPropertiesIds={userRentedPropertiesIds}
        isAdmin={isAdmin}
      >
        {children}
      </OwnerDashboardLayout>
      {demoRole ? <DemoRoleSwitcher initialRole={demoRole} /> : null}
    </>
  );
}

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

export default async function Layout({ children }) {
  const user = await getUser();
  if (!user?.id) {
    redirect("/sign-in");
  }

  const profile = await getProfileByUserId({ userId: user?.id });

  // if wrong user type, redirect to re-routing page
  if (profile.type === UserTypes.TENANT) {
    return redirect("/user");
  }

  const [userPublishedPropertiesIds, userRentedPropertiesIds] = await Promise.all([
    getUserPublishedPropertiesIds({ userId: user?.id }),
    getUserRentedPropertiesIds({ userId: user?.id }),
  ]);

  const godsons = (await sponsorshipService.getGodsons(user?.id)) as GodsonsType[];

  return (
    <OwnerDashboardLayout
      user={user}
      profile={profile}
      godsons={godsons}
      userPublishedPropertiesIds={userPublishedPropertiesIds}
      userRentedPropertiesIds={userRentedPropertiesIds}
    >
      {children}
    </OwnerDashboardLayout>
  );
}

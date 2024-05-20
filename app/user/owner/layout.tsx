import { redirect } from "next/navigation";

import OwnerDashboardLayout from "./owner-dashboard-layout";
import { getSession } from "@/services/server/auth-service";
import {
  getProfileByUserId,
  getUserPublishedPropertiesIds,
  getUserRentedPropertiesIds,
} from "@/services/server/profile-service";
import { UserTypes } from "@/types/database/user-types";

export default async function Layout({ children }) {
  const session = await getSession();
  if (!session?.user?.id) {
    redirect("/sign-in");
  }

  const profile = await getProfileByUserId({ userId: session?.user?.id });

  // if wrong user type, redirect to re-routing page
  if (profile.type === UserTypes.TENANT) {
    return redirect("/user");
  }

  const [userPublishedPropertiesIds, userRentedPropertiesIds] = await Promise.all([
    getUserPublishedPropertiesIds({ userId: session?.user?.id }),
    getUserRentedPropertiesIds({ userId: session?.user?.id }),
  ]);

  return (
    <OwnerDashboardLayout
      session={session}
      profile={profile}
      userPublishedPropertiesIds={userPublishedPropertiesIds}
      userRentedPropertiesIds={userRentedPropertiesIds}
    >
      {children}
    </OwnerDashboardLayout>
  );
}

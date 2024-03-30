import { redirect } from "next/navigation";

import OwnerDashboardLayout from "./owner-dashboard-layout";
import { getSession } from "@/services/server/auth-service";
import { getProfileByUserId, getUserPublishedPropertiesIds, getUserRentedPropertiesIds } from "@/services/server/profile-service";

export default async function Layout({ children }) {
  const session = await getSession();

  if (!session) {
    console.log("layout.tsx -> No session found");
    redirect("/");
  }

  const profile = await getProfileByUserId({ userId: session.user.id });
  // console.log("layout.tsx -> profile", profile);

  const userPublishedPropertiesIds = await getUserPublishedPropertiesIds({ userId: session.user.id });
  // console.log("layout.tsx -> userPublishedPropertiesIds", userPublishedPropertiesIds);

  const userRentedPropertiesIds = await getUserRentedPropertiesIds({ userId: session.user.id });
  // console.log("layout.tsx -> userRentedPropertiesIds", userRentedPropertiesIds);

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

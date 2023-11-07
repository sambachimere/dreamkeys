import { redirect } from "next/navigation";

import OwnerDashboardLayout from "./owner-dashboard-layout";
import { getSession } from "@/services/server/auth-service";
import { getCurrentProfile } from "@/services/server/profile-service";

export default async function Layout({ children }) {
  const session = await getSession();

  if (!session) {
    console.log("layout.tsx -> No session found");
    redirect("/");
  }

  const profile = await getCurrentProfile({ userId: session.user.id });
  // console.log("layout.tsx -> profile", profile);

  return (
    <OwnerDashboardLayout session={session} profile={profile}>
      {children}
    </OwnerDashboardLayout>
  );
}

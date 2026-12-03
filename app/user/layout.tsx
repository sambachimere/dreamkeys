import { NotificationsInitializer } from "@/components/providers/notifications-initializer";
import { getUser } from "@/services/server/auth-service";
import { getProfileByUserId } from "@/services/server/profile-service";
import { UserTypes } from "@/types/database/user-types";
import { redirect } from "next/navigation";

export type UserLayoutProps = {
  children?: React.ReactNode; // will be a page or nested layout
};
export default async function UserLayout({ children }: UserLayoutProps) {
  const user = await getUser();
  if (!user?.id) {
    return redirect("/sign-in");
  }

  const profile = await getProfileByUserId({ userId: user.id });

  // if user is not logged in, redirect to login page
  if (!profile) {
    return redirect("/sign-in");
  }

  // if is first login, redirect to onboarding page
  if (profile.first_connection || !profile.onboarding_completed) {
    if (!profile.type) {
      return redirect("/onboarding");
    }

    if (profile.type === UserTypes.OWNER) {
      return redirect("/onboarding/owner");
    } else if (profile.type === UserTypes.TENANT) {
      return redirect("/onboarding/tenant");
    }
  }

  // else let the user through
  return (
    <div className="user-layout">
      {children}
      <NotificationsInitializer user={user} />
    </div>
  );
}

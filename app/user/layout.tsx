import { NotificationsInitializer } from "@/components/providers/notifications-initializer";
import { createClient } from "@/lib/supabase/server";
import { getProfileByUserId } from "@/services/server/profile-service";
import { UserTypes } from "@/types/database/user-types";
import { redirect } from "next/navigation";

export type UserLayoutProps = {
  children?: React.ReactNode; // will be a page or nested layout
};
export default async function UserLayout({ children }: UserLayoutProps) {
  const supabase = createClient();
  const { data } = await supabase.auth.getUser();

  console.log("[UserLayout] getUser() data", data);

  const user = await getProfileByUserId({ userId: data.user?.id });

  // if user is not logged in, redirect to login page
  if (!user) {
    return redirect("/sign-in");
  }

  // if is first login, redirect to onboarding page
  if (user.first_connection || !user.onboarding_completed) {
    if (!user.type) {
      return redirect("/onboarding");
    }

    if (user.type === UserTypes.OWNER) {
      return redirect("/onboarding/owner");
    } else if (user.type === UserTypes.TENANT) {
      return redirect("/onboarding/tenant");
    }
  }

  // else let the user through
  return (
    <div className="user-layout">
      {children}
      <NotificationsInitializer user={data.user} />
    </div>
  );
}

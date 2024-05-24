import { createClient } from "@/lib/supabase/server";
import { getProfileByUserId } from "@/services/admin/profile-service";
import { usersAdminServiceAdmin } from "@/services/supabase/users-admin/users-admin-service-server";
import { UserTypes } from "@/types/database/user-types";
import { redirect } from "next/navigation";

export type AdminLayoutProps = {
  children?: React.ReactNode; // will be a page or nested layout
};
export default async function AdminLayout({ children }: AdminLayoutProps) {
  const supabase = createClient();
  const { data } = await supabase.auth.getUser();

  console.log("[Admin Layout] getUser() data", data);

  const user = await getProfileByUserId({ userId: data.user?.id });

  // if user is not logged in, redirect to login page
  if (!user) {
    return redirect("/sign-in");
  }

  const isAdmin = await usersAdminServiceAdmin.getIsUserAdmin({ profileId: user.profile_id });

  if (!isAdmin) {
    return redirect("/sign-in");
  }

  // if is first login, redirect to onboarding page
  if (user.first_connection) {
    if (user.type === UserTypes.OWNER) {
      return redirect("/onboarding/owner");
    } else if (user.type === UserTypes.TENANT) {
      return redirect("/onboarding/tenant");
    }
  }

  // else let the user through
  return <div className="admin-layout">{children}</div>;
}

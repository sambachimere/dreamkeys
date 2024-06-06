import { getProfileByUserId } from "@/services/admin/profile-service";
import { getUser } from "@/services/server/auth-service";
import { usersAdminServiceAdmin } from "@/services/supabase/users-admin/users-admin-service-server";
import { notFound } from "next/navigation";

export type AdminLayoutProps = {
  children?: React.ReactNode; // will be a page or nested layout
};
export default async function AdminLayout({ children }: AdminLayoutProps) {
  const user = await getUser();

  if (!user) {
    return notFound();
  }

  const profile = await getProfileByUserId({ userId: user?.id });

  // if user is not logged in, redirect to login page
  if (!profile) {
    return notFound();
  }

  const isAdmin = await usersAdminServiceAdmin.getIsUserAdmin({ profileId: profile.profile_id });

  if (!isAdmin) {
    return notFound();
  }

  // else let the user through
  return <div className="admin-layout">{children}</div>;
}

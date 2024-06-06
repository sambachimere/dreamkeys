import { createClient } from "@/lib/supabase/server";
import { getProfileByUserId } from "@/services/server/profile-service";
import { UserTypes } from "@/types/database/user-types";
import { redirect } from "next/navigation";

/**
 * * User page to handle user redirections based on user session and profile
 * * No actual content will be displayed here
 */
export default async function UserPage() {
  const supabase = createClient();
  const { data } = await supabase.auth.getUser();
  console.log("user", data.user);

  const user = await getProfileByUserId({ userId: data.user.id });

  // if user is not logged in, redirect to login page
  if (!user) {
    return redirect("/sign-in");
  }

  if (!user.type) {
    return redirect("/onboarding");
  }

  if (user.type === UserTypes.MANAGER) {
    return redirect("/admin");
  }

  // if is first login, redirect to onboarding page
  if (user.first_connection) {
    if (user.type === UserTypes.OWNER) {
      return redirect("/onboarding/owner");
    } else if (user.type === UserTypes.TENANT) {
      return redirect("/onboarding/tenant");
    }
  }

  // else redirect to correct dashboard depending on user type
  if (user.type === UserTypes.OWNER) {
    return redirect("/user/owner");
  }

  // in all other cases, redirect to tenant dashboard
  return redirect("/user/tenant");
}

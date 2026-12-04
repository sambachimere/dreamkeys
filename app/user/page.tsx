import { createClient } from "@/lib/supabase/server";
import { getProfileByUserId } from "@/services/server/profile-service";
import { UserTypes } from "@/types/database/user-types";
import { redirect } from "next/navigation";

export default async function UserPage() {
  const supabase = createClient();
  const { data } = await supabase.auth.getUser();

  if (!data?.user?.id) {
    return redirect("/sign-in");
  }

  const user = await getProfileByUserId({ userId: data.user.id });

  if (!user) {
    return redirect("/sign-in");
  }

  if (!user.type) {
    return redirect("/onboarding");
  }

  if (user.type === UserTypes.MANAGER) {
    return redirect("/admin/dashboard");
  }

  if (user.first_connection) {
    if (user.type === UserTypes.OWNER) {
      return redirect("/onboarding/owner");
    } else if (user.type === UserTypes.TENANT) {
      return redirect("/onboarding/tenant");
    }
  }

  if (user.type === UserTypes.OWNER) {
    return redirect("/user/owner");
  }

  return redirect("/user/tenant");
}

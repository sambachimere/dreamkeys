import { createClient } from "@/lib/supabase/server";
import { getProfileByUserId } from "@/services/server/profile-service";
import { UserTypes } from "@/types/database/user-types";
import { redirect } from "next/navigation";

export type OnboardingLayoutProps = {
  children?: React.ReactNode; // will be a page or nested layout
};
export default async function OnboardingLayout({ children }: OnboardingLayoutProps) {
  const supabase = createClient();
  const { data } = await supabase.auth.getUser();
  // console.log('session', data.session?.user); // DEBUG

  const user = await getProfileByUserId({ userId: data.user?.id });

  // if user is not logged in, redirect to login page
  if (!user) {
    return redirect("/sign-in");
  }

  // if is first login, redirect to onboarding page
  if (!user.first_connection || user.onboarding_completed) {
    if (user.type === UserTypes.OWNER) {
      return redirect("/user/owner");
    } else if (user.type === UserTypes.TENANT) {
      return redirect("/user/tenant");
    }
  }

  return <div className="onboarding-layout">{children}</div>;
}

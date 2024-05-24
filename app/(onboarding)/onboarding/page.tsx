import { createClient } from "@/lib/supabase/server";
import { getProfileByUserId } from "@/services/server/profile-service";
import { UserTypes } from "@/types/database/user-types";
import { redirect } from "next/navigation";

export type PageProps = {};
export default async function OnboardingPage({}: PageProps) {
  const supabase = createClient();
  const { data } = await supabase.auth.getUser();
  const user = await getProfileByUserId({ userId: data.user?.id });

  if (!user.type) {
    return redirect("/onboarding/choice");
  }

  if (user.type === UserTypes.OWNER) {
    console.log("YA");
    return redirect("/onboarding/owner");
  } else if (user.type === UserTypes.TENANT) {
    console.log("YI");
    return redirect("/onboarding/tenant");
  }

  return <div></div>;
}

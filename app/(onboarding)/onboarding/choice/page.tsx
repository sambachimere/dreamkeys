import { ChoicePage } from "@/app/(onboarding)/onboarding/choice/choice-page";
import { createClient } from "@/lib/supabase/server";
import { getProfileByUserId } from "@/services/server/profile-service";

export default async function Page() {
  const supabase = createClient();
  const { data } = await supabase.auth.getUser();
  const profile = await getProfileByUserId({ userId: data.user?.id });

  return <ChoicePage profile={profile} />;
}

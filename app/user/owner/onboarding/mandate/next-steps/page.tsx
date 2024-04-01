import { getProfileByUserId } from "@/services/server/profile-service";
import { OnboardingMandateNextStepsPage } from "./onboarding-mandate-next-steps-page";
import { getSession } from "@/services/server/auth-service";
import { getProfileLastMandate } from "@/services/server/mandate-legacy-service";
import { getUserPropertiesByMandateId } from "@/services/server/properties-service";

export default async function Page() {
  const session = await getSession();

  const profile = await getProfileByUserId({ userId: session.user.id });
  // console.log("/user/owner/onboarding/your-property -> profile", profile);

  const lastProfileMandate = await getProfileLastMandate({
    profileId: profile.profile_id,
    lastProfileMandateId: profile.last_mandate_id,
  });
  // console.log("/user/owner/onboarding/project -> lastProfileMandate", lastProfileMandate);

  const properties = await getUserPropertiesByMandateId({
    userId: session.user.id,
    mandateId: profile.last_mandate_id,
  });
  // console.log("/user/owner/onboarding/project -> properties", properties);

  return (
    <OnboardingMandateNextStepsPage
      session={session}
      profile={profile}
      lastProfileMandate={lastProfileMandate}
      properties={properties}
    />
  );
}

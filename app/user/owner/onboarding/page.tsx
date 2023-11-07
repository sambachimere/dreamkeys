import { getCurrentProfile } from "@/services/server/profile-service";
import { OnboardingPage } from "./onboarding-page";
import { getSession } from "@/services/server/auth-service";

export default async function Page() {
  const session = await getSession();

  const profile = await getCurrentProfile({ userId: session.user.id });

  return <OnboardingPage session={session} profile={profile} />;
}

import { OnboardingPage } from "./onboarding-page";
import { getSession } from "@/services/AuthService";

export default async function Page() {
  const session = await getSession();

  return <OnboardingPage session={session} />;
}

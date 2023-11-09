import { getSession } from "@/services/server/auth-service";
import { OnboardingLayout } from "./onboarding-layout";
import { getCurrentProfile } from "@/services/server/profile-service";

export default async function Layout({ children }: { children: React.ReactNode }) {
  const session = await getSession();

  const profile = await getCurrentProfile({ userId: session.user.id });

  // console.log("layout.tsx -> profile", profile);

  return <OnboardingLayout profile={profile}>{children}</OnboardingLayout>;
}

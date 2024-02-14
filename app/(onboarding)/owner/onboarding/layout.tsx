import { OnboardingOwnerNavbar } from "./onboarding-owner-navbar";
import { OnboardingOwnerFooter } from "./onboarding-owner-footer";

export default function OnboardingNavbarLayout({ children }: { children: React.ReactNode }) {
  return (
    <section className="pt-onboarding-header relative lg:min-h-screen lg:pt-0">
      <OnboardingOwnerNavbar />
      {children}
      <OnboardingOwnerFooter />
    </section>
  );
}

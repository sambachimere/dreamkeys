import { OnboardingTenantLayout } from "@/app/(onboarding)/onboarding/tenant/onboarding-tenant-layout";

export type OnboardingProps = {
  children?: React.ReactNode; // will be a page or nested layout
};
export default function OnboardingLayout({ children }: OnboardingProps) {
  return <OnboardingTenantLayout>{children}</OnboardingTenantLayout>;
}

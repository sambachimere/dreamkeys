import { OnboardingOwnerLayout } from '@/app/(onboarding)/onboarding/owner/onboarding-owner-layout';

export type OnboardingProps = {
  children?: React.ReactNode; // will be a page or nested layout
};
export default function OnboardingLayout({ children }: OnboardingProps) {
  return <OnboardingOwnerLayout>{children}</OnboardingOwnerLayout>;
}

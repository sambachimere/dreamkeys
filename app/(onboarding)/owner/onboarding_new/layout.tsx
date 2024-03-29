import { ClientSideWrapper } from '@/components/utils/client-side-wrapper';
import { OnboardingFooter } from '@/components/views/onboarding/onboarding-footer';
import { OnboardingHeader } from '@/components/views/onboarding/onboarding-header';

export type OnboardingProps = {
  children?: React.ReactNode; // will be a page or nested layout
};
export default function OnboardingLayout({ children }: OnboardingProps) {
  return (
    <div className="onboarding-layout relative flex h-[100svh] w-full flex-col items-center justify-center">
      <OnboardingHeader />

      <div className="flex h-full w-full flex-col items-center justify-center overflow-y-auto">
        <ClientSideWrapper>{children}</ClientSideWrapper>
      </div>

      <OnboardingFooter />
    </div>
  );
}

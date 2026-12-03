'use client';

import dynamic from 'next/dynamic';

const OwnerOnboardingYourPropertyTransferStepTwo = dynamic(
  () =>
    import('./owner-onboarding-your-property-transfer-step-two').then(
      (m) => m.OwnerOnboardingYourPropertyTransferStepTwo,
    ),
  { ssr: false },
);

export default function Page() {
  return <OwnerOnboardingYourPropertyTransferStepTwo />;
}

'use client';

import dynamic from 'next/dynamic';

const Step1 = dynamic(() => import('@/app/(onboarding)/onboarding/owner/your-property/step-1/step-1').then((m) => m.Step1), {
  ssr: false,
});

export default function Page() {
  return <Step1 />;
}

'use client';

import Image from 'next/image';
import WomanInBedWithTablet from '@/public/images/woman-in-bed-with-tablet.webp';
import { useOnboardingOwnerStore } from '@/stores/onboarding/onboarding-owner-store';
import { useEffect } from 'react';

export default function Page() {
  const { setIsValidForNextStep } = useOnboardingOwnerStore();

  useEffect(() => {
    setIsValidForNextStep(true);
  }, []);

  return (
    <div className="mx-auto flex h-full max-w-7xl flex-col items-center justify-start gap-5 px-5 py-5 text-blackDK sm:justify-center lg:flex-row lg:gap-10 lg:py-10 2xl:px-0">
      <div className="space-y-5 lg:space-y-10">
        <div className="space-y-5 font-semibold lg:space-y-10">
          <p className="text-2xl lg:text-3xl">Étape 2</p>
          <h1 className="text-4xl lg:text-5xl">
            Parlez nous de <br /> votre projet
          </h1>
        </div>
        <div className="text-md max-w-3xl space-y-5 text-justify md:text-lg lg:space-y-10 lg:text-xl">
          <p>
            Enfin, vous choisissez les offres qui vous conviennent le mieux. Vous pourrez ensuite définir votre
            tarification et publier votre annonce.
          </p>
        </div>
      </div>

      <Image
        src={WomanInBedWithTablet}
        alt="Woman in bed with tablet - Projet illustration - Onboarding owner - step 2"
        className="h-full object-contain"
      />
    </div>
  );
}

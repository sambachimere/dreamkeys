'use client';

import Image from 'next/image';
import OpenHouse from '@/public/images/open-house.png';
import { useOnboardingOwnerStore } from '@/stores/onboarding/onboarding-owner-store';
import { useEffect } from 'react';

export default function Page() {
  const { setIsValidForNextStep } = useOnboardingOwnerStore();

  useEffect(() => {
    setIsValidForNextStep(true);
  }, []);

  return (
    <div className="mx-auto flex h-full max-w-7xl flex-col items-center justify-start gap-5 px-5 text-blackDK sm:justify-center sm:py-10 md:px-24 lg:flex-row lg:gap-10 2xl:px-0">
      <div className="space-y-5 lg:space-y-10">
        <div className="space-y-2 font-semibold lg:space-y-10">
          <p className="text-xl lg:text-3xl">Étape 1</p>
          <h1 className="text-3xl lg:text-5xl">
            Parlez nous de votre logement
          </h1>
        </div>

        <div className="max-w-3xl space-y-2 text-justify text-base md:text-lg lg:space-y-10 lg:text-xl">
          <p>L'inscription ne prend que 5 minutes.</p>
          <p>
            Au cours de cette étape, nous allons vous demander quel type de logement vous proposez et si vous louez un
            bien meublé ou non. Nous vous demanderons ensuite d'indiquer son emplacement et sa capacité d'accueil.
          </p>
        </div>
      </div>

      <div className="flex h-full w-full items-center overflow-hidden">
        <Image
          className="h-full w-full object-contain"
          src={OpenHouse}
          alt="Home illustration - Onboarding owner - step 1"
        />
      </div>
    </div>
  );
}

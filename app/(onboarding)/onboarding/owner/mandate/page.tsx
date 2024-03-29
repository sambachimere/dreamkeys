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
    <div className="mx-auto flex h-full max-w-7xl flex-col items-center justify-start gap-5 px-5 py-5 text-blackDK sm:justify-center lg:flex-row lg:gap-10 lg:py-10 2xl:px-0">
      <div className="space-y-5 lg:space-y-10">
        <div className="space-y-5 font-semibold lg:space-y-10">
          <p className="text-2xl lg:text-3xl">Étape 3</p>
          <h1 className="text-4xl lg:text-5xl">Vous avez presque terminé.</h1>
        </div>
        <div className="text-md max-w-3xl space-y-5 text-justify md:text-lg lg:space-y-10 lg:text-xl">
          <p>
            Si vous décidez de signer votre mandat avec Dreamkeys à la prochaine étape nous allons générer un mandat que
            vous pourrez consulter et signer en ligne.
          </p>
          <p className="font-semibold">Vous ne payez rien avant l'emménagement de votre locataire.</p>
        </div>
      </div>
      <div className="flex h-full w-full items-center overflow-hidden">
        {/* <p className="text-xl text-[#FE474F] underline">Comment fonctionne DreamKeys ?</p> */}
        <Image
          className="h-full w-full object-contain"
          src={OpenHouse}
          alt="Home illustration - Onboarding owner - step 1"
        />
      </div>
    </div>
  );
}

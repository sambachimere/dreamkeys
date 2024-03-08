'use client';

import Image from 'next/image';

import TempMapPlaceholder from '@/public/images/temp-map-placeholder.webp';
import { Input } from '@/components/ui/input';

export function OwnerOnboardingYourPropertyTransferStepTwo() {
  return (
    <div className="text-blackDK mx-auto flex min-h-[calc(100vh-10rem)] max-w-[1300px] flex-col items-center justify-center gap-5 px-5 py-5 pb-10 lg:min-h-[calc(100vh-5rem)] lg:gap-10 lg:py-10 lg:pb-0 2xl:px-0">
      <div className="space-y-5 text-center md:space-y-10">
        <h1 className="text-4xl font-semibold lg:text-5xl">
          Quel est le nom de l'agence ?
        </h1>
        <p className="mx-auto max-w-3xl space-y-4 text-lg md:text-xl lg:text-2xl">
          Indiquez nous le nom de votre agence pour s'occuper du transfert de
          votre mandat.
        </p>
      </div>
      <div className="flex flex-col items-center gap-5 lg:flex-row lg:gap-10">
        <Image
          src={TempMapPlaceholder}
          alt="Map - Onboarding owner"
          className="lg:w-[1500px]"
        />
        <div className="w-full space-y-5">
          <Input
            placeholder="Nom de l'agence"
            type="text"
            className="text-md cxl:text-2xl h-16 w-full rounded-[12px] border-[1px] border-[#A8A8A8] p-5 font-light focus:border-[3px] focus:border-[#04A357] focus-visible:ring-[#04A357]/20 focus-visible:ring-offset-0 md:text-lg lg:text-xl"
            autoFocus
          />
          <Input
            placeholder="Adresse"
            type="text"
            className="text-md cxl:text-2xl h-16 w-full rounded-[12px] border-[1px] border-[#A8A8A8] p-5 font-light focus:border-[3px] focus:border-[#04A357] focus-visible:ring-[#04A357]/20 focus-visible:ring-offset-0 md:text-lg lg:text-xl"
          />
        </div>
      </div>
    </div>
  );
}

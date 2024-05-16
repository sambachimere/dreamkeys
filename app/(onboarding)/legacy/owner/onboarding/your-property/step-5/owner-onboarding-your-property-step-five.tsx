"use client";

import { Input } from "@/components/ui/input";

export function OwnerOnboardingYourPropertyStepFive() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-10rem)] max-w-7xl flex-col items-center justify-center gap-5 px-5 py-5 pb-10 text-blackDK sm:pb-0 lg:min-h-[calc(100vh-5rem)] lg:gap-10 lg:py-10 2xl:px-0">
      <h1 className="text-center text-4xl font-semibold lg:text-5xl">Maintenant, faisons connaissance</h1>

      <div className="mt-5 w-full max-w-[800px] space-y-5">
        <Input
          placeholder="Email ou numéro de téléphone "
          type="text"
          className="text-md cxl:text-2xl h-16 w-full rounded-[12px] border-[1px] border-[#A8A8A8] p-5 font-light focus:border-[3px] focus:border-[#04A357] focus-visible:ring-[#04A357]/20 focus-visible:ring-offset-0 md:text-lg lg:text-xl"
          autoFocus
        />
        <Input
          placeholder="Votre prénom"
          type="text"
          className="text-md cxl:text-2xl h-16 w-full rounded-[12px] border-[1px] border-[#A8A8A8] p-5 font-light focus:border-[3px] focus:border-[#04A357] focus-visible:ring-[#04A357]/20 focus-visible:ring-offset-0 md:text-lg lg:text-xl"
        />
        <Input
          placeholder="Votre nom"
          type="text"
          className="text-md cxl:text-2xl h-16 w-full rounded-[12px] border-[1px] border-[#A8A8A8] p-5 font-light focus:border-[3px] focus:border-[#04A357] focus-visible:ring-[#04A357]/20 focus-visible:ring-offset-0 md:text-lg lg:text-xl"
        />
      </div>
    </div>
  );
}

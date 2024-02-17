"use client";

import { Textarea } from "@/components/UI/textarea";

export function OwnerOnboardingProjectStepFive() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-10rem)] max-w-7xl flex-col items-center justify-center gap-5 px-5 py-5 pb-10 text-blackDK sm:pb-0 lg:min-h-[calc(100vh-5rem)] lg:gap-10 lg:py-10 2xl:px-0">
      <h1 className="text-center text-2xl font-semibold sm:text-3xl md:text-4xl lg:text-5xl">
        Souhaitez-vous donner des informations supplémentaires ?
      </h1>

      <div className="mt-5 w-full max-w-[800px] space-y-5">
        <Textarea
          placeholder="Exemple : Le logement est encore en travaux pour le moment. Vous pouvez le louer à partir du 5 juin. Etc"
          className="text-md min-h-52 h-52 w-full rounded-[12px] border-[1px] border-[#A8A8A8] p-5 font-light focus:border-[3px] focus:border-[#04A357] focus-visible:ring-[#04A357]/20 focus-visible:ring-offset-0 md:text-lg lg:text-xl"
        />
      </div>
    </div>
  );
}

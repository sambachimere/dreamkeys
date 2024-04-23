"use client";

import { Textarea } from "@/components/ui/textarea";
import { useOwnerCreatePropertyStore } from "@/stores/properties/create-properties-store";
import { useEffect } from "react";

export function OwnerOnboardingProjectStepFive() {
  const { currentProperty, setCurrentProperty, setIsValidForNextStep } = useOwnerCreatePropertyStore();

  useEffect(() => {
    setIsValidForNextStep(true);
  }, []);

  function handleCommentaryChange(commentary: string) {
    setCurrentProperty({
      ...currentProperty,
      owner_commentary: commentary,
    });
  }

  return (
    <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-5 px-5 py-5 pb-10 text-blackDK sm:pb-0 lg:gap-10 lg:py-10 2xl:px-0">
      <h1 className="text-center text-2xl font-semibold sm:text-3xl md:text-4xl lg:text-5xl">
        Souhaitez-vous donner des informations supplémentaires ?
      </h1>

      <div className="mt-5 w-full max-w-[800px] space-y-5">
        <Textarea
          placeholder="Exemple : Le logement est encore en travaux pour le moment. Vous pouvez le louer à partir du 5 juin. Etc"
          className="text-md h-52 min-h-52 w-full rounded-[12px] border-[1px] border-[#A8A8A8] p-5 font-light focus:border-[3px] focus:border-[#04A357] focus-visible:ring-[#04A357]/20 focus-visible:ring-offset-0 md:text-lg lg:text-xl"
          value={currentProperty.owner_commentary}
          onChange={(e) => handleCommentaryChange(e.target.value)}
        />
      </div>
    </div>
  );
}

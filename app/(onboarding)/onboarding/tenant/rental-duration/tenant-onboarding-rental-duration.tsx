"use client";

import { Label } from "@/components/ui/label";
import { PreferedRentalDurations } from "@/types/database/tenant-file/prefered-rental-durations";
import { useTranslation } from "react-i18next";
import { BlackRadioGroup, BlackRadioGroupItem } from "@/components/ui/custom/black-radio-group";
import { useOnboardingTenantStore } from "@/stores/onboarding/onboarding-tenant-store";
import { useEffect } from "react";

export function TenantOnboardingRentalDuration() {
  return (
    <div className="mx-auto flex h-full max-w-5xl flex-col items-center justify-center gap-10 px-5 py-10 text-blackDK lg:py-10 2xl:px-0">
      <div className="space-y-5 text-center md:space-y-10">
        <h1 className="text-3xl font-semibold lg:text-4xl">
          Combien de temps souhaitez-vous rester dans votre nouveau logement ?
        </h1>
        <p className="mx-auto max-w-3xl space-y-4 text-lg md:text-xl lg:text-2xl">
          Votre réponse ne constitue pas un engagement : cette estimation nous permet d’en savoir plus sur votre projet
          de vie et de location.
        </p>
      </div>
      <div className="space-y-5 text-center">
        <RadioGroupOwnerType />
      </div>
    </div>
  );
}

function RadioGroupOwnerType() {
  const { t } = useTranslation();
  const { currentTenantFile, setCurrentTenantFile, setIsValidForNextStep } = useOnboardingTenantStore();

  useEffect(() => {
    function validateStep() {
      if (currentTenantFile.prefered_rental_duration) {
        setIsValidForNextStep(true);
      } else {
        setIsValidForNextStep(false);
      }
    }
    validateStep();
  }, [currentTenantFile.prefered_rental_duration, setIsValidForNextStep]);


  return (
    <BlackRadioGroup
      value={currentTenantFile.prefered_rental_duration}
      onValueChange={(e: PreferedRentalDurations) =>
        setCurrentTenantFile({
          ...currentTenantFile,
          prefered_rental_duration: e,
        })
      }
    >
      {Object.keys(PreferedRentalDurations).map((key) => (
        <div key={key} className="flex items-center space-x-4">
          <BlackRadioGroupItem value={key} id={key} />
          <Label htmlFor={key} className="text-xl text-blackDK lg:text-2xl">
            {t(`_PreferedRentalDurations_${key}`)}
          </Label>
        </div>
      ))}
    </BlackRadioGroup>
  );
}

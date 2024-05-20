"use client";

import { MapPinIcon } from "@heroicons/react/24/solid";
import { GeoSearch } from "@/components/ui/custom/geo-search/geo-search";
import { Label } from "@/components/ui/label";
import { useAppartmentsMapStore } from "@/stores/appartements-map-store";
import { Lookup } from "@/types/lib/HERE/lookup";
import { OwnerStatus } from "@/types/database/profiles/owner-status";
import { useOnboardingOwnerStore } from "@/stores/onboarding/onboarding-owner-store";
import { BlackRadioGroup, BlackRadioGroupItem } from "@/components/ui/custom/black-radio-group";
import { useEffect } from "react";

export function OwnerOnboardingMandateStepOne() {
  const { currentProfile, setCurrentProfile, setIsValidForNextStep } = useOnboardingOwnerStore();
  // const [setLookupPosition] = useAppartmentsMapStore((state) => [state.setLookupPosition]);

  useEffect(() => {
    function validateStep() {
      if (currentProfile.owner_status !== undefined && currentProfile.postal_address) {
        setIsValidForNextStep(true);
      } else {
        setIsValidForNextStep(false);
      }
    }
    validateStep();
  }, [currentProfile.owner_status, currentProfile.postal_address]);

  function handleLookupResult(lookupResult: Lookup) {
    if (currentProfile.owner_status === OwnerStatus.SOCIETE) {
      setCurrentProfile({
        ...currentProfile,
        company_postal_address: lookupResult.address.label,
      });
    } else {
      setCurrentProfile({
        ...currentProfile,
        postal_address: lookupResult.address.label,
      });
    }
  }

  return (
    <div className="mx-auto flex h-full max-w-7xl flex-col items-center justify-start gap-10 px-5 py-5 pb-10 text-blackDK sm:justify-center sm:pb-0 lg:py-10 2xl:px-0">
      <div className="space-y-10 text-center">
        <h1 className="text-4xl font-semibold lg:text-5xl">Il reste une dernière étape !</h1>
        <p className="mx-auto max-w-3xl space-y-4 text-lg md:text-xl lg:text-2xl">
          Grâce à vos informations, nous générons un mandat que vous pourrez consulter et signer en ligne.
        </p>
      </div>
      <div className="space-y-5 text-center">
        <div className="text-lg font-semibold lg:text-xl">
          <p>Quel est votre statut ?</p>
        </div>
        <RadioGroupOwnerType />
      </div>
      <div className="relative w-full max-w-lg">
        <MapPinIcon className="absolute left-3 top-1/2 z-30 w-8 -translate-y-1/2 text-darkBlueDK" />
        <GeoSearch
          onLookupResult={handleLookupResult}
          className="h-14 sm:w-full"
          inputClassName="h-14 text-lg pl-12 sm:text-xl xl:text-2xl text-center placeholder:text-blackDK"
          placeholder="Saisissez votre adresse postale"
          direction="top"
        />
      </div>
    </div>
  );
}

function RadioGroupOwnerType() {
  const { currentProfile, setCurrentProfile } = useOnboardingOwnerStore();

  function handleOwnerTypeChange(ownerType: OwnerStatus) {
    setCurrentProfile({
      ...currentProfile,
      owner_status: ownerType,
    });
  }

  return (
    <BlackRadioGroup value={currentProfile.owner_status} onValueChange={(e: OwnerStatus) => handleOwnerTypeChange(e)}>
      <div className="flex items-center space-x-4">
        <BlackRadioGroupItem value={OwnerStatus.MONO_PROPRIETAIRE} id={OwnerStatus.MONO_PROPRIETAIRE} />
        <Label htmlFor={OwnerStatus.MONO_PROPRIETAIRE} className="text-xl text-blackDK lg:text-2xl">
          Mono-propriétaire
        </Label>
      </div>
      <div className="flex items-center space-x-4">
        <BlackRadioGroupItem value={OwnerStatus.SOCIETE} id={OwnerStatus.SOCIETE} />
        <Label htmlFor={OwnerStatus.SOCIETE} className="text-xl text-blackDK lg:text-2xl">
          Société
        </Label>
      </div>
      <div className="flex items-center space-x-4">
        <BlackRadioGroupItem value={OwnerStatus.INDIVISION} id={OwnerStatus.INDIVISION} />
        <Label htmlFor={OwnerStatus.INDIVISION} className="text-xl text-blackDK lg:text-2xl">
          Indivision
        </Label>
      </div>
    </BlackRadioGroup>
  );
}

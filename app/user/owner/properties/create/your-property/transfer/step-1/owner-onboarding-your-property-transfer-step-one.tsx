"use client";

import { Label } from "@/components/ui/label";
import { BlackRadioGroup, BlackRadioGroupItem } from "@/components/ui/custom/black-radio-group";
import { WhenToContactPreviousAgency } from "@/lib/property-management-transfer-utils";
import { useEffect } from "react";
import { useOwnerCreatePropertyStore } from "@/stores/properties/create-properties-store";

export function OwnerOnboardingYourPropertyTransferStepOne() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-10 px-5 py-5 pb-10 text-blackDK sm:pb-0 lg:py-10 2xl:px-0">
      <div className="space-y-10 text-center sm:space-y-10">
        <h1 className="max-w-5xl text-2xl font-semibold sm:text-3xl md:text-4xl lg:text-5xl">
          Souhaitez vous qu'on contacte votre agence pour le transfert de votre mandat ?
        </h1>
        <p className="mx-auto max-w-3xl space-y-4 text-lg md:text-xl lg:text-2xl">On vous offre cette prestation.</p>
      </div>

      <div className="space-y-5 text-center">
        <RadioGroupContactAgencyForOwner />
      </div>
    </div>
  );
}

function RadioGroupContactAgencyForOwner() {
  const { currentProperty, setCurrentProperty, setIsValidForNextStep } = useOwnerCreatePropertyStore();

  useEffect(() => {
    function validateStep() {
      if (currentProperty.when_to_contact_previous_agency) {
        setIsValidForNextStep(true);
      } else {
        setIsValidForNextStep(false);
      }
    }
    validateStep();
  }, [currentProperty.when_to_contact_previous_agency]);

  function handleSetWhenContactAgencyForOwner(whenToContactPreviousAgency: WhenToContactPreviousAgency) {
    setCurrentProperty({
      ...currentProperty,
      when_to_contact_previous_agency: whenToContactPreviousAgency,
    });
  }

  return (
    <BlackRadioGroup
      value={currentProperty.when_to_contact_previous_agency}
      onValueChange={(e: WhenToContactPreviousAgency) => handleSetWhenContactAgencyForOwner(e)}
    >
      <div className="flex items-center space-x-4">
        <div>
          <BlackRadioGroupItem value={WhenToContactPreviousAgency.NOW} id={WhenToContactPreviousAgency.NOW} />
        </div>
        <Label htmlFor={WhenToContactPreviousAgency.NOW} className="text-xl text-blackDK lg:text-2xl">
          Oui, occupez vous du transfert du mandat
        </Label>
      </div>

      <div className="flex items-center space-x-4">
        <div>
          <BlackRadioGroupItem value={WhenToContactPreviousAgency.NEVER} id={WhenToContactPreviousAgency.NEVER} />
        </div>
        <Label htmlFor={WhenToContactPreviousAgency.NEVER} className="text-xl text-blackDK lg:text-2xl">
          Non, je préfère gérer moi-même
        </Label>
      </div>
    </BlackRadioGroup>
  );
}

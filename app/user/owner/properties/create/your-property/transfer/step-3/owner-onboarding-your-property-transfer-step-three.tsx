"use client";

import { CheckCircle2, Loader, ThumbsUp } from "lucide-react";

import { SelectableCard } from "@/components/ui/custom/selectable-card";
import { BlackRadioGroup, BlackRadioGroupItem } from "@/components/ui/custom/black-radio-group";
import { Label } from "@/components/ui/label";

import { AgencyMandateCancellationSteps, WhenToTerminateCurrentMandate } from "@/lib/property-management-transfer-utils";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useOwnerCreatePropertyStore } from "@/stores/properties/create-properties-store";

const cancellationMandateStatus = [
  { id: AgencyMandateCancellationSteps.TODO, SVG: CheckCircle2 },
  { id: AgencyMandateCancellationSteps.IN_PROGRESS, SVG: Loader },
  { id: AgencyMandateCancellationSteps.DONE, SVG: ThumbsUp },
];

export function OwnerOnboardingYourPropertyTransferStepThree() {
  const { t } = useTranslation();
  const { currentProperty, setCurrentProperty, setIsValidForNextStep } = useOwnerCreatePropertyStore();

  useEffect(() => {
    function validateStep() {
      if (currentProperty.agency_mandate_cancellation_step && currentProperty.when_to_terminate_current_mandate) {
        setIsValidForNextStep(true);
      } else {
        setIsValidForNextStep(false);
      }
    }
    validateStep();
  }, [currentProperty.agency_mandate_cancellation_step, currentProperty.when_to_terminate_current_mandate]);

  return (
    <div className="mx-auto flex h-full max-w-[1300px] flex-col items-center justify-start gap-2 px-5 py-5 pb-20 text-blackDK sm:justify-center sm:gap-5 sm:pb-0 lg:gap-10 lg:py-10 2xl:px-0">
      <div className="space-y-5 text-center md:space-y-10">
        <h1 className="text-2xl font-semibold md:text-4xl lg:text-5xl">Avez-vous déjà résilié votre mandat ?</h1>
        <p className="mx-auto max-w-3xl space-y-4 text-lg md:text-xl lg:text-2xl">
          Avec l'agence{" "}
          <span className="font-medium text-[#04A357] underline">
            {currentProperty.agency_name} - {currentProperty.agency_address}
            {/* Laforet - 13 rue des abeille. 15304 Toulon */}
          </span>
        </p>
      </div>

      <div className="mt-5 grid w-full max-w-[1000px] gap-5 sm:grid-cols-3 sm:gap-10">
        {cancellationMandateStatus.map(({ id, SVG }) => (
          <SelectableCard
            key={id}
            onClick={() =>
              setCurrentProperty({
                ...currentProperty,
                agency_mandate_cancellation_step: id,
              })
            }
            name={t("_TRANSFER_CANCEL_STEP_" + id)}
            isSelected={currentProperty.agency_mandate_cancellation_step === id}
          >
            <SVG
              color={currentProperty.agency_mandate_cancellation_step === id ? "#222222" : "#636373"}
              width="100%"
              height="100%"
            />
          </SelectableCard>
        ))}
      </div>

      <div className="mt-4 flex flex-col items-center gap-2 text-center sm:mt-0 sm:gap-5">
        <div className="text-lg font-semibold lg:text-xl">
          <p>Quand souhaitez vous résilier votre mandat ?</p>
        </div>
        <RadioGroupMandateCancellationWhen />
      </div>
    </div>
  );
}

function RadioGroupMandateCancellationWhen() {
  const { currentProperty, setCurrentProperty } = useOwnerCreatePropertyStore();

  function handleWhenToTerminateCurrentMandate(value: WhenToTerminateCurrentMandate) {
    setCurrentProperty({
      ...currentProperty,
      when_to_terminate_current_mandate: value,
    });
  }

  return (
    <BlackRadioGroup
      value={currentProperty.when_to_terminate_current_mandate}
      onValueChange={(e: WhenToTerminateCurrentMandate) => handleWhenToTerminateCurrentMandate(e)}
    >
      <div className="flex items-center space-x-4">
        <BlackRadioGroupItem value={WhenToTerminateCurrentMandate.ASAP} id={WhenToTerminateCurrentMandate.ASAP} />
        <Label htmlFor={WhenToTerminateCurrentMandate.ASAP} className="text-xl text-blackDK lg:text-2xl">
          Tout de suite
        </Label>
      </div>
      <div className="flex items-center space-x-4">
        <BlackRadioGroupItem value={WhenToTerminateCurrentMandate.LATER} id={WhenToTerminateCurrentMandate.LATER} />
        <Label htmlFor={WhenToTerminateCurrentMandate.LATER} className="text-xl text-blackDK lg:text-2xl">
          Plus tard
        </Label>
      </div>
    </BlackRadioGroup>
  );
}

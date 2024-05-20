"use client";

import { CircleOff, User, Folders } from "lucide-react";
import { PropertyManagerTypes } from "@/lib/property-management-transfer-utils";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";
import { cn } from "@/lib/utils";
import { useOwnerCreatePropertyStore } from "@/stores/properties/create-properties-store";

const PROPERTY_MANAGERS = [
  { id: PropertyManagerTypes.NOBODY, SVG: CircleOff },
  { id: PropertyManagerTypes.AGENCY, SVG: Folders },
  { id: PropertyManagerTypes.PERSON, SVG: User },
];

export function StepThree() {
  const {
    currentProperty,
    setCurrentProperty,
    setOwnerCreatePropertyStepsWithTransfer,
    setOwnerCreatePropertyStepsWithoutTransfer,
    setIsValidForNextStep,
  } = useOwnerCreatePropertyStore();

  useEffect(() => {
    function validateStep() {
      if (currentProperty.property_manager_type) {
        setIsValidForNextStep(true);
      } else {
        setIsValidForNextStep(false);
      }
    }
    validateStep();
  }, [currentProperty.property_manager_type]);

  function handleHousingManagerSelection(propertyManagerType: PropertyManagerTypes) {
    if (propertyManagerType === PropertyManagerTypes.AGENCY) {
      setOwnerCreatePropertyStepsWithTransfer();
    } else {
      setOwnerCreatePropertyStepsWithoutTransfer();
    }

    setCurrentProperty({
      ...currentProperty,
      property_manager_type: propertyManagerType,
    });
  }

  return (
    <div className="mx-auto flex h-full max-w-7xl flex-col items-center justify-start gap-2 px-5 py-5 pb-20 text-blackDK sm:justify-center sm:pb-0 lg:gap-10 lg:py-10 2xl:px-0">
      <div className="space-y-5 text-center md:space-y-10">
        <h1 className="text-2xl font-semibold lg:text-5xl">Qui gère vos logements actuellement ?</h1>
        <p className="mx-auto max-w-3xl space-y-4 text-base md:text-xl lg:text-2xl">
          Si vous êtes chez une agence traditionnelle nous pouvons récupérer votre dossier locatif.
        </p>
      </div>

      <div className="mt-5 grid w-full max-w-[1000px] gap-5 sm:grid-cols-3 sm:gap-10">
        {PROPERTY_MANAGERS.map(({ id, SVG }) => (
          <SelectableCard
            key={id}
            onClick={() => handleHousingManagerSelection(id)}
            name={id}
            isSelected={currentProperty.property_manager_type === id}
          >
            <SVG
              color={currentProperty.property_manager_type === id ? "#222222" : "#636373"}
              width="100%"
              height="100%"
            />
          </SelectableCard>
        ))}
      </div>
    </div>
  );
}

function SelectableCard({ onClick, children, name, isSelected }) {
  const { t } = useTranslation();

  return (
    <div
      onClick={onClick}
      className={cn(
        "flex cursor-pointer items-center justify-between gap-3 rounded-[24px] p-5 text-center sm:flex-col",
        isSelected
          ? "border-[2px] border-blackDK bg-[#F7F7F7] text-blackDK"
          : "border-[2px] border-[#A8A8A8] text-[#A8A8A8]",
      )}
    >
      <div className="h-[40px] w-[40px] lg:h-[50px] lg:w-[50px]">{children}</div>
      <p className="text-lg font-semibold xl:text-xl">{t("_ONBOARDING_PROPERTY_MANAGER_TYPES_" + name)}</p>
    </div>
  );
}

"use client";

import { CalendarDaysIcon, ClockIcon, BellAlertIcon } from "@heroicons/react/24/outline";
import { HousingAvailability } from "@/types/database/owner-onboarding/housing-availability";
import { cn } from "@/lib/utils";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useOwnerCreatePropertyStore } from "@/stores/properties/create-properties-store";

const tenantSearch = [
  { id: HousingAvailability.NOW, SVG: CalendarDaysIcon },
  { id: HousingAvailability.LESS_THAN_A_MONTH, SVG: ClockIcon },
  { id: HousingAvailability.LATER, SVG: BellAlertIcon },
];

export function OwnerOnboardingProjectStepFour() {
  const { t } = useTranslation();
  const { currentProperty, setCurrentProperty, setIsValidForNextStep } = useOwnerCreatePropertyStore();

  useEffect(() => {
    function validateStep() {
      if (currentProperty.availability !== undefined) {
        setIsValidForNextStep(true);
      } else {
        setIsValidForNextStep(false);
      }
    }
    validateStep();
  }, [currentProperty.availability]);

  function handleSelectedHousingAvailability(housingAvailability: HousingAvailability) {
    setCurrentProperty({
      ...currentProperty,
      availability: housingAvailability,
    });
  }

  return (
    <div className="mx-auto flex h-full max-w-7xl flex-col items-center justify-start gap-5 px-5 py-5 pb-20 text-blackDK sm:justify-center sm:pb-0 lg:gap-10 lg:py-10 2xl:px-0">
      <h1 className="max-w-6xl text-center text-3xl font-semibold md:text-4xl lg:text-5xl ">
        À partir de quand votre logement est-il disponible ?
      </h1>

      <div className="mt-5 grid w-full max-w-[750px] grid-rows-2 gap-5 sm:gap-10">
        {tenantSearch.map(({ id, SVG }) => (
          <SelectableCard
            key={id}
            onClick={() => handleSelectedHousingAvailability(id)}
            name={t(id)}
            isSelected={currentProperty.availability === id}
          >
            <SVG color={currentProperty.availability === id ? "#222222" : "#636373"} width="100%" height="100%" />
          </SelectableCard>
        ))}
      </div>
    </div>
  );
}

function SelectableCard({ onClick, children, name, isSelected }) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "flex cursor-pointer items-center justify-between gap-3 rounded-[24px] p-5 text-center sm:flex-row sm:text-left",
        isSelected
          ? "border-[2px] border-blackDK bg-[#F7F7F7] text-blackDK"
          : "border-[2px] border-[#A8A8A8] text-[#A8A8A8]",
      )}
    >
      <p className="text-lg font-semibold md:text-xl xl:text-2xl">{name}</p>
      <div className="h-[40px] w-[40px] lg:h-[50px] lg:w-[50px]">{children}</div>
    </div>
  );
}

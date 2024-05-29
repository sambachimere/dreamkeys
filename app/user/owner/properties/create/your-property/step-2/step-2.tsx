"use client";

import { Armchair, CircleOff, HelpCircle, PlusIcon, MinusIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { PropertyStates } from "@/types/database/owner-onboarding/property-states";
import { ChangeEvent, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import { useOwnerCreatePropertyStore } from "@/stores/properties/create-properties-store";

const propertyStates = [
  { id: PropertyStates.FURNISHED, SVG: Armchair },
  { id: PropertyStates.NOT_FURNISHED, SVG: CircleOff },
  { id: PropertyStates.UNKNOWN, SVG: HelpCircle },
];

export function StepTwo() {
  const { t } = useTranslation();
  const { currentProperty, setCurrentProperty, setIsValidForNextStep } = useOwnerCreatePropertyStore();

  useEffect(() => {
    function validateStep() {
      if (currentProperty.furnished && currentProperty.room_count) {
        setIsValidForNextStep(true);
      } else {
        setIsValidForNextStep(false);
      }
    }
    validateStep();
  }, [currentProperty.furnished, currentProperty.room_count]);

  function handleSelectFurnished(propertyStates: PropertyStates) {
    setCurrentProperty({ ...currentProperty, furnished: propertyStates });
  }

  function handleRoomCountValueChange(e: ChangeEvent<HTMLInputElement>) {
    const _roomCount = Number(e.target.value);
    const _computedRoomCount = _roomCount >= 1 ? _roomCount : 1;
    setCurrentProperty({ ...currentProperty, room_count: _computedRoomCount });
  }

  function updateRoomCount(updatedRoomCount: number) {
    setCurrentProperty({ ...currentProperty, room_count: updatedRoomCount });
  }

  function handleSurfaceValueChange(e: ChangeEvent<HTMLInputElement>) {
    const _surface = Number(e.target.value);
    const _computedSurface = _surface >= 1 ? _surface : 1;
    setCurrentProperty({ ...currentProperty, surface: _computedSurface });
  }

  function updateSurface(updatedSurface: number) {
    setCurrentProperty({ ...currentProperty, surface: updatedSurface });
  }

  return (
    <div className="mx-auto flex h-full max-w-7xl flex-col items-center justify-start gap-5 px-5 py-5 pb-32 text-blackDK sm:justify-center sm:pb-0 lg:gap-10 lg:py-10 2xl:px-0">
      <h1 className="mx-auto max-w-4xl text-center text-2xl font-bold leading-tight sm:text-3xl md:text-4xl md:leading-tight lg:text-[3rem]">
        Donnez les informations principales concernant votre logement
      </h1>

      <div className="grid w-full max-w-[1000px] gap-5 sm:grid-cols-3 sm:gap-10">
        {propertyStates.map(({ id, SVG }) => (
          <SelectableCard
            key={id}
            name={t(id)}
            isSelected={currentProperty.furnished === id}
            onClick={() => handleSelectFurnished(id)}
          >
            <SVG color={currentProperty.furnished === id ? "#222222" : "#636373"} width="100%" height="100%" />
          </SelectableCard>
        ))}
      </div>

      <div className="flex w-full flex-col">
        <div className="flex w-full max-w-[1000px] flex-col items-center justify-between gap-5 border-t-[2px] border-[#C2C2C2] p-5 sm:flex-row sm:p-10">
          <p className="text-lg md:text-2xl">Nombre de pièces</p>
          <div className="flex items-center gap-3">
            <div
              className="cursor-pointer rounded-full border border-[#A8A8A8] p-4 hover:bg-[#F7F7F7]"
              onClick={() => updateRoomCount(currentProperty.room_count - 1)}
            >
              <MinusIcon />
            </div>
            <Input
              className="h-fit max-w-[100px] border-0 bg-transparent text-center text-3xl font-semibold md:text-4xl"
              type="number"
              value={currentProperty.room_count}
              onChange={handleRoomCountValueChange}
            />
            <div
              className="cursor-pointer rounded-full border border-[#A8A8A8] p-4 hover:bg-[#F7F7F7] sm:-ml-2"
              onClick={() => updateRoomCount(currentProperty.room_count + 1)}
            >
              <PlusIcon />
            </div>
          </div>
        </div>

        <div className="flex w-full max-w-[1000px] flex-col items-center justify-between gap-5 border-t-[2px] border-[#C2C2C2] p-5 sm:flex-row sm:p-10">
          <p className="text-lg md:text-2xl">Surface (m²)</p>
          <div className="flex items-center gap-3">
            <div
              className="cursor-pointer rounded-full border border-[#A8A8A8] p-4 hover:bg-[#F7F7F7]"
              onClick={() => updateSurface(currentProperty.surface - 1)}
            >
              <MinusIcon />
            </div>
            <Input
              className="h-fit max-w-[100px] border-0 bg-transparent text-center text-3xl font-semibold md:text-4xl"
              type="number"
              value={currentProperty.surface}
              onChange={handleSurfaceValueChange}
            />
            <div
              className="cursor-pointer rounded-full border border-[#A8A8A8] p-4 hover:bg-[#F7F7F7] sm:-ml-2"
              onClick={() => updateSurface(currentProperty.surface + 1)}
            >
              <PlusIcon />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SelectableCard({ onClick, children, name, isSelected }) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "flex cursor-pointer items-center justify-between gap-3 rounded-[24px] px-5 py-4 text-center sm:flex-col sm:p-5",
        isSelected
          ? "border-[2px] border-blackDK bg-[#F7F7F7] text-blackDK"
          : "border-[2px] border-[#A8A8A8] text-[#A8A8A8]",
      )}
    >
      <div className="h-8 w-8 lg:h-12 lg:w-12">{children}</div>
      <p className="text-base font-semibold xl:text-xl">{name}</p>
    </div>
  );
}

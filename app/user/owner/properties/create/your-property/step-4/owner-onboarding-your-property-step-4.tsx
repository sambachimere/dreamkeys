"use client";

import React, { useEffect, useState } from "react";
import * as SwitchPrimitives from "@radix-ui/react-switch";

import { Home } from "lucide-react";
import { UserCircleIcon } from "@heroicons/react/24/outline";

import { Label } from "@/components/ui/label";

import { TenantSearch } from "@/types/database/owner-onboarding/tenant-search";
import { cn } from "@/lib/utils";
import { useOwnerCreatePropertyStore } from "@/stores/properties/create-properties-store";

export function OwnerOnboardingYourPropertyStepFour() {
  const { currentProperty, setCurrentProperty, setIsValidForNextStep } = useOwnerCreatePropertyStore();
  const isSearchingForTenant = !currentProperty.is_rented;

  useEffect(() => {
    function validateStep() {
      if (currentProperty.is_rented !== undefined && currentProperty.pinel !== undefined) {
        setIsValidForNextStep(true);
      } else {
        setIsValidForNextStep(false);
      }
    }
    validateStep();
  }, [currentProperty.is_rented, currentProperty.pinel]);

  function handleSelectedIsRented(isRented: boolean) {
    setCurrentProperty({
      ...currentProperty,
      is_rented: isRented,
    });
  }

  function handlePinelChange(isPinel: boolean) {
    setCurrentProperty({
      ...currentProperty,
      pinel: isPinel,
    });
  }

  return (
    <div className="mx-auto flex h-full max-w-7xl flex-col items-center justify-start gap-5 px-5 py-5 pb-10 text-blackDK sm:justify-center sm:pb-0 lg:gap-10 lg:py-10 2xl:px-0">
      <h1 className="text-center text-2xl font-semibold lg:text-5xl">Recherchez-vous un nouveau locataire ?</h1>

      <div className="mt-5 grid w-full max-w-[750px] grid-rows-2 gap-4 sm:gap-10">
        <SelectableCard
          key={TenantSearch.RESEARCHED}
          name={TenantSearch.RESEARCHED}
          isSelected={isSearchingForTenant}
          onClick={() => handleSelectedIsRented(false)}
        >
          <Home color={isSearchingForTenant ? "#222222" : "#636373"} width="100%" height="100%" />
        </SelectableCard>

        <SelectableCard
          key={TenantSearch.NOT_RESEARCHED}
          name={TenantSearch.NOT_RESEARCHED}
          isSelected={!isSearchingForTenant}
          onClick={() => handleSelectedIsRented(true)}
        >
          <UserCircleIcon color={!isSearchingForTenant ? "#222222" : "#636373"} width="100%" height="100%" />
        </SelectableCard>
      </div>

      <div className="flex w-full max-w-[750px] items-center justify-between space-x-2">
        <Label htmlFor="pinel" className="text-lg font-semibold md:text-xl xl:text-2xl">
          Est-ce un logement Pinel ?
        </Label>
        <Switch id="pinel" className="h-[34px] w-[74px]" onCheckedChange={(checked) => handlePinelChange(checked)} />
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
      <p className="text-base font-semibold md:text-xl xl:text-2xl">{name}</p>
      <div className="h-[40px] w-[40px] lg:h-[50px] lg:w-[50px]">{children}</div>
    </div>
  );
}

const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root>
>(({ className, ...props }, ref) => (
  <SwitchPrimitives.Root
    className={cn(
      "peer inline-flex h-[24px] w-[44px] shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-[#00D54F] data-[state=unchecked]:bg-input",
      className,
    )}
    {...props}
    ref={ref}
  >
    <SwitchPrimitives.Thumb
      className={cn(
        "pointer-events-none block h-7 w-7 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-[2.6rem] data-[state=unchecked]:translate-x-0",
      )}
    />
  </SwitchPrimitives.Root>
));

"use client";

import React, { useState } from "react";
import { Circle } from "lucide-react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { MapPinIcon } from "@heroicons/react/24/solid";

import { GeoSearch } from "@/components/ui/custom/geo-search/geo-search";
import { Label } from "@/components/ui/label";

import { useAppartmentsMapStore } from "@/stores/AppartementsMapStore";
import { Lookup } from "@/types/lib/HERE/lookup";
import { cn } from "@/lib/utils";

export function OwnerOnboardingMandateStepOne() {
  const [setLookupPosition] = useAppartmentsMapStore((state) => [state.setLookupPosition]);

  function handleLookupResult(lookupResult: Lookup) {
    if (!lookupResult?.position) return;

    const { lat, lng } = lookupResult.position;
    setLookupPosition({ lat, lng });
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-10rem)] max-w-7xl flex-col items-center justify-center  gap-10 px-5 py-5 pb-10 text-blackDK sm:pb-0 lg:min-h-[calc(100vh-5rem)] lg:py-10 2xl:px-0">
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
        <MapPinIcon className="absolute left-3 top-1/2 z-30 w-8 -translate-y-1/2 text-darkBlueDK lg:left-14" />
        <GeoSearch
          onLookupResult={handleLookupResult}
          className="h-14 sm:w-full"
          inputClassName="h-14 text-lg sm:text-xl xl:text-2xl pl-10 text-center placeholder:text-blackDK"
          placeholder="Saisissez votre adresse postale"
        />
      </div>
    </div>
  );
}

function RadioGroupOwnerType() {
  return (
    <RadioGroup value="Mono-propriétaire">
      <div className="flex items-center space-x-4">
        <RadioGroupItem value="Mono-propriétaire" id="mono_propriétaire" />
        <Label htmlFor="mono_propriétaire" className="text-xl text-blackDK lg:text-2xl">
          Mono-propriétaire
        </Label>
      </div>
      <div className="flex items-center space-x-4">
        <RadioGroupItem value="Société" id="company" />
        <Label htmlFor="company" className="text-xl text-blackDK lg:text-2xl">
          Société
        </Label>
      </div>
      <div className="flex items-center space-x-4">
        <RadioGroupItem value="Indivision" id="indivision" />
        <Label htmlFor="indivision" className="text-xl text-blackDK lg:text-2xl">
          Indivision
        </Label>
      </div>
    </RadioGroup>
  );
}

const RadioGroup = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root>
>(({ className, ...props }, ref) => {
  return <RadioGroupPrimitive.Root className={cn("grid gap-2 lg:gap-4", className)} {...props} ref={ref} />;
});

const RadioGroupItem = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item>
>(({ className, children, ...props }, ref) => {
  return (
    <RadioGroupPrimitive.Item
      ref={ref}
      className={cn(
        "aspect-square h-6 w-6 rounded-full border border-blackDK text-white ring-offset-blackDK focus:bg-blackDK focus:outline-none focus-visible:bg-blackDK focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator className="flex items-center justify-center">
        <Circle className="h-2.5 w-2.5 fill-current text-current" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  );
});

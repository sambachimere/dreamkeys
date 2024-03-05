"use client";

import React from "react";
import { Circle } from "lucide-react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";

import { Label } from "@/components/UI/label";

import { cn } from "@/lib/utils";

export function TenantOnboardingRentalDuration() {
  return (
    <div className="text-blackDK mx-auto flex min-h-[calc(100vh-10rem)] max-w-5xl flex-col items-center justify-center gap-10 px-5 py-10 lg:min-h-[calc(100vh-5rem)] lg:py-10 2xl:px-0">
      <div className="space-y-5 text-center md:space-y-10">
        <h1 className="text-3xl font-semibold lg:text-4xl">
          Combien de temps souhaitez-vous rester dans votre nouveau logement ?
        </h1>
        <p className="mx-auto max-w-3xl space-y-4 text-lg md:text-xl lg:text-2xl">
          Votre réponse ne constitue pas un engagement : cette estimation nous permet d’en savoir plus sur votre projet de vie et
          de location.
        </p>
      </div>
      <div className="space-y-5 text-center">
        <RadioGroupOwnerType />
      </div>
    </div>
  );
}

function RadioGroupOwnerType() {
  return (
    <RadioGroup value="under_six_months">
      <div className="flex items-center space-x-4">
        <RadioGroupItem value="under_six_months" id="under_six_months" />
        <Label htmlFor="under_six_months" className="text-blackDK text-xl lg:text-2xl">
          Moins de 6 mois
        </Label>
      </div>
      <div className="flex items-center space-x-4">
        <RadioGroupItem value="six_to_twelve_months" id="six_to_twelve_months" />
        <Label htmlFor="six_to_twelve_months" className="text-blackDK text-xl lg:text-2xl">
          6 à 12 mois
        </Label>
      </div>
      <div className="flex items-center space-x-4">
        <RadioGroupItem value="twelve_to_thirty_six_months" id="twelve_to_thirty_six_months" />
        <Label htmlFor="twelve_to_thirty_six_months" className="text-blackDK text-xl lg:text-2xl">
          12 à 36 mois
        </Label>
      </div>
      <div className="flex items-center space-x-4">
        <RadioGroupItem value="over_three_years" id="over_three_years" />
        <Label htmlFor="over_three_years" className="text-blackDK text-xl lg:text-2xl">
          Plus de 3 ans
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
        "border-blackDK ring-offset-blackDK focus:bg-blackDK focus-visible:bg-blackDK focus-visible:ring-ring aspect-square h-6 w-6 rounded-full border text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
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

"use client";

import { Calendar as CalendarIcon } from "lucide-react";
import * as React from "react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Label } from "@/components/ui/label";

import { CheckboxRound } from "@/components/ui/checkbox";
import { useEffect } from "react";
import { useOwnerCreatePropertyStore } from "@/stores/properties/create-properties-store";

export function OwnerOnboardingYourPropertyTransferStepFour() {
  const { currentProperty, setCurrentProperty, setIsValidForNextStep } = useOwnerCreatePropertyStore();

  useEffect(() => {
    function validateStep() {
      if (currentProperty.mandate_signature_date || currentProperty.forget_mandate_signature_date) {
        setIsValidForNextStep(true);
      } else {
        setIsValidForNextStep(false);
      }
    }
    validateStep();
  }, [currentProperty.mandate_signature_date, currentProperty.forget_mandate_signature_date]);

  function handleForgetMandateSignatureDate(hasForgot: boolean) {
    setCurrentProperty({
      ...currentProperty,
      mandate_signature_date: null,
      forget_mandate_signature_date: hasForgot,
    });
  }

  return (
    <div className="mx-auto flex h-full max-w-7xl flex-col items-center justify-start gap-10 px-5 py-5 pb-20 text-blackDK sm:justify-center sm:pb-0 lg:gap-20 lg:py-10 2xl:px-0">
      <div className="space-y-5 text-center md:space-y-10">
        <h1 className="max-w-5xl text-3xl font-semibold md:text-4xl lg:text-5xl">
          Quel est la date de signature de votre mandat ?
        </h1>
      </div>

      <div className="flex flex-col items-center gap-5">
        <DatePicker />

        <div className="flex items-center space-x-2">
          <CheckboxRound
            id="forget_mandate_signature_date"
            className="border border-black data-[state=checked]:bg-black data-[state=checked]:text-primary-foreground"
            checked={currentProperty.forget_mandate_signature_date}
            onCheckedChange={handleForgetMandateSignatureDate}
          />
          <Label htmlFor="forget_mandate_signature_date" className="cursor-pointer text-lg text-blackDK lg:text-xl">
            Je ne sais pas
          </Label>
        </div>
      </div>

      <div className="rounded-md border border-[#848484] p-5 text-sm lg:text-base">
        <p>
          La loi Chatel permet de résilier votre mandat de gestion si votre agence ne vous a pas prévenu de sa tacite
          reconduction. <br /> Une fois la demande effectuée, la résiliation effective de votre contrat{" "}
          <span className="font-medium text-[#04A357]">peut prendre jusqu'à 2 mois.</span>
          <br /> Ce délais dépend en grande partie de votre agence actuelle.
          <br /> Bien entendu nous vous informerons de la date de transfert de votre gestion dès que votre agence
          actuelle nous aura transmit tous les documents.
        </p>
      </div>
    </div>
  );
}

function DatePicker() {
  const { currentProperty, setCurrentProperty } = useOwnerCreatePropertyStore();

  function handleSelectedMandateSignatureDate(newDate: Date) {
    setCurrentProperty({
      ...currentProperty,
      mandate_signature_date: newDate.toISOString(),
      forget_mandate_signature_date: false,
    });
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant={"outline"}
          className={cn(
            "h-12 w-[300px] justify-center bg-[#F7F7F7] py-4 text-left text-xl font-normal focus-visible:ring-primary",
            !currentProperty.mandate_signature_date ? "text-muted-foreground" : "border-2 border-primary text-primary",
          )}
          autoFocus
        >
          <CalendarIcon className="mr-4 h-6 w-6" />
          {currentProperty.mandate_signature_date ? (
            format(new Date(currentProperty.mandate_signature_date), "PPP", { locale: fr })
          ) : (
            <span>JJ / MM / AAAA</span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar
          mode="single"
          selected={new Date(currentProperty.mandate_signature_date)}
          onSelect={handleSelectedMandateSignatureDate}
          initialFocus
        />
      </PopoverContent>
    </Popover>
  );
}

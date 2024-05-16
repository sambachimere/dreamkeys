'use client';

import React from 'react';

import { Label } from '@/components/ui/label';

import {
  BlackRadioGroup,
  BlackRadioGroupItem,
} from '@/components/ui/custom/black-radio-group';
export function OwnerOnboardingYourPropertyTransferStepOne() {
  return (
    <div className="text-blackDK mx-auto flex min-h-[calc(100vh-10rem)] max-w-7xl flex-col items-center  justify-center gap-10 px-5 py-5 pb-10 sm:pb-0 lg:min-h-[calc(100vh-5rem)] lg:py-10 2xl:px-0">
      <div className="space-y-10 text-center">
        <h1 className="max-w-5xl text-2xl font-semibold sm:text-3xl md:text-4xl lg:text-5xl">
          Souhaitez vous qu'on contacte votre agence pour le transfert de votre
          mandat ?
        </h1>
        <p className="mx-auto max-w-3xl space-y-4 text-lg md:text-xl lg:text-2xl">
          On vous offre cette prestation.
        </p>
      </div>
      <div className="space-y-5 text-center">
        <RadioGroupContactAgencyForOwner />
      </div>
    </div>
  );
}

function RadioGroupContactAgencyForOwner() {
  return (
    <BlackRadioGroup value="yes-contact">
      <div className="flex items-center space-x-4">
        <BlackRadioGroupItem value="yes-contact" id="yes-contact" />
        <Label
          htmlFor="yes-contact"
          className="text-blackDK text-xl lg:text-2xl"
        >
          Oui, occupez vous du transfert du mandat
        </Label>
      </div>
      <div className="flex items-center space-x-4">
        <BlackRadioGroupItem value="no-contact" id="no-contact" />
        <Label
          htmlFor="no-contact"
          className="text-blackDK text-xl lg:text-2xl"
        >
          Non, je préfère gérer moi-même
        </Label>
      </div>
    </BlackRadioGroup>
  );
}

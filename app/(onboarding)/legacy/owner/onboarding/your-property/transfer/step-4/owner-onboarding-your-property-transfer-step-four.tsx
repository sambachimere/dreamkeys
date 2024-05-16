'use client';

import {
  CheckCircle2,
  Loader,
  ThumbsUp,
  Calendar as CalendarIcon,
} from 'lucide-react';
import * as React from 'react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  BlackRadioGroup,
  BlackRadioGroupItem,
} from '@/components/ui/custom/black-radio-group';
import { Label } from '@/components/ui/label';

import { useOwnerOnboardingStore } from '@/stores/owner-onboarding-store';
import { MandateSignatureDateWithOtherAgency } from '@/types/database/owner-onboarding/index';

export function OwnerOnboardingYourPropertyTransferStepFour() {
  const [
    ownerOnboardingPropertyTransferInfos,
    setOwnerOnboardingPropertyTransferInfos,
  ] = useOwnerOnboardingStore((state) => [
    state.ownerOnboardingPropertyTransferInfos,
    state.setOwnerOnboardingPropertyTransferInfos,
  ]);
  const unknownMandateSignatureDate =
    ownerOnboardingPropertyTransferInfos.mandate_signature_date ===
    MandateSignatureDateWithOtherAgency.UNKNOWN
      ? true
      : false;

  return (
    <div className="text-blackDK mx-auto flex min-h-[calc(100vh-10rem)] max-w-7xl flex-col items-center justify-center gap-10 px-5 py-5 pb-20 sm:pb-0 lg:min-h-[calc(100vh-5rem)] lg:gap-20 lg:py-10 2xl:px-0">
      <div className="space-y-5 text-center md:space-y-10">
        <h1 className="max-w-5xl text-3xl font-semibold md:text-4xl lg:text-5xl">
          Quel est la date de signature de votre mandat ?
        </h1>
      </div>

      <div className="flex flex-col items-center gap-5">
        <DatePicker />
        <BlackRadioGroup
          value="cancel-mandate-now"
          onValueChange={() =>
            setOwnerOnboardingPropertyTransferInfos({
              mandate_signature_date:
                MandateSignatureDateWithOtherAgency.UNKNOWN,
            })
          }
        >
          <div className="flex items-center space-x-4">
            <BlackRadioGroupItem
              value={MandateSignatureDateWithOtherAgency.UNKNOWN}
              id={MandateSignatureDateWithOtherAgency.UNKNOWN}
              checked={unknownMandateSignatureDate}
            />
            <Label
              htmlFor={MandateSignatureDateWithOtherAgency.UNKNOWN}
              className="text-blackDK text-xl lg:text-2xl"
            >
              Je ne sais pas
            </Label>
          </div>
        </BlackRadioGroup>
      </div>

      <div className="rounded-md border border-[#848484] p-5 text-sm lg:text-base">
        <p>
          La loi Chatel permet de résilier votre mandat de gestion si votre
          agence ne vous a pas prévenu de sa tacite reconduction. <br /> Une
          fois la demande effectuée, la résiliation effective de votre contrat{' '}
          <span className="font-medium text-[#04A357]">
            peut prendre jusqu'à 2 mois.
          </span>
          <br /> Ce délais dépend en grande partie de votre agence actuelle.
          <br /> Bien entendu nous vous informerons de la date de transfert de
          votre gestion dès que votre agence actuelle nous aura transmit tous
          les documents.
        </p>
      </div>
    </div>
  );
}

function DatePicker() {
  const [
    ownerOnboardingPropertyTransferInfos,
    setOwnerOnboardingPropertyTransferInfos,
  ] = useOwnerOnboardingStore((state) => [
    state.ownerOnboardingPropertyTransferInfos,
    state.setOwnerOnboardingPropertyTransferInfos,
  ]);
  const date =
    ownerOnboardingPropertyTransferInfos.mandate_signature_date ===
    MandateSignatureDateWithOtherAgency.UNKNOWN
      ? null
      : ownerOnboardingPropertyTransferInfos.mandate_signature_date;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant={'outline'}
          className={cn(
            'focus-visible:ring-primary h-12 w-[300px] justify-center bg-[#F7F7F7] py-4 text-left text-xl font-normal',
            !date
              ? 'text-muted-foreground'
              : 'border-primary text-primary border-2',
          )}
          autoFocus
        >
          <CalendarIcon className="mr-4 h-6 w-6" />
          {date ? (
            format(date, 'PPP', { locale: fr })
          ) : (
            <span>JJ / MM / AAAA</span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar
          mode="single"
          selected={ownerOnboardingPropertyTransferInfos.mandate_signature_date}
          onSelect={(newDate) =>
            setOwnerOnboardingPropertyTransferInfos({
              mandate_signature_date: newDate,
            })
          }
          initialFocus
        />
      </PopoverContent>
    </Popover>
  );
}

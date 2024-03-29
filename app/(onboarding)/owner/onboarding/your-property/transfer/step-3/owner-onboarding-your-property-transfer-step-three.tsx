'use client';

import { CheckCircle2, Loader, ThumbsUp } from 'lucide-react';

import { SelectableCard } from '@/components/ui/custom/selectable-card';
import {
  BlackRadioGroup,
  BlackRadioGroupItem,
} from '@/components/ui/custom/black-radio-group';
import { Label } from '@/components/ui/label';

import { useOwnerOnboardingStore } from '@/stores/owner-onboarding-store';
import { CancellationMandateStatus } from '@/types/database/owner-onboarding/cancellation-mandate-status';

export function OwnerOnboardingYourPropertyTransferStepThree() {
  const [
    ownerOnboardingPropertyTransferInfos,
    setOwnerOnboardingPropertyTransferInfos,
  ] = useOwnerOnboardingStore((state) => [
    state.ownerOnboardingPropertyTransferInfos,
    state.setOwnerOnboardingPropertyTransferInfos,
  ]);

  const cancellationMandateStatus = [
    { id: CancellationMandateStatus.TO_DO, SVG: CheckCircle2 },
    { id: CancellationMandateStatus.IN_PROGRESS, SVG: Loader },
    { id: CancellationMandateStatus.DONE, SVG: ThumbsUp },
  ];

  return (
    <div className="text-blackDK mx-auto flex min-h-[calc(100vh-10rem)] max-w-[1300px] flex-col items-center justify-center gap-5 px-5 py-5 pb-20 sm:pb-0 lg:min-h-[calc(100vh-5rem)] lg:gap-10 lg:py-10 2xl:px-0">
      <div className="space-y-5 text-center md:space-y-10">
        <h1 className="text-3xl font-semibold md:text-4xl lg:text-5xl">
          Avez-vous déjà résilié votre mandat ?
        </h1>
        <p className="mx-auto max-w-3xl space-y-4 text-lg md:text-xl lg:text-2xl">
          Avec l'agence{' '}
          <span className="font-medium text-[#04A357] underline">
            Laforet - 13 rue des abeille. 15304 Toulon
          </span>
        </p>
      </div>
      <div className="mt-5 grid w-full max-w-[1000px] gap-5 sm:grid-cols-3 sm:gap-10">
        {cancellationMandateStatus.map(({ id, SVG }) => (
          <SelectableCard
            key={id}
            onClick={() =>
              setOwnerOnboardingPropertyTransferInfos({
                agency_mandate_cancellation_step: id,
              })
            }
            name={id}
            isSelected={
              ownerOnboardingPropertyTransferInfos.agency_mandate_cancellation_step ===
              id
            }
          >
            <SVG
              color={
                ownerOnboardingPropertyTransferInfos.agency_mandate_cancellation_step ===
                id
                  ? '#222222'
                  : '#636373'
              }
              width="100%"
              height="100%"
            />
          </SelectableCard>
        ))}
      </div>
      <div className="flex flex-col items-center space-y-5 text-center">
        <div className="text-lg font-semibold lg:text-xl">
          <p>Quand souhaitez vous résilier votre mandat ?</p>
        </div>
        <RadioGroupMandateCancellationWhen />
      </div>
    </div>
  );
}

function RadioGroupMandateCancellationWhen() {
  return (
    <BlackRadioGroup value="cancel-mandate-now">
      <div className="flex items-center space-x-4">
        <BlackRadioGroupItem
          value="cancel-mandate-now"
          id="cancel-mandate-now"
        />
        <Label
          htmlFor="cancel-mandate-now"
          className="text-blackDK text-xl lg:text-2xl"
        >
          Tout de suite
        </Label>
      </div>
      <div className="flex items-center space-x-4">
        <BlackRadioGroupItem
          value="cancel-mandate-later"
          id="cancel-mandate-later"
        />
        <Label
          htmlFor="cancel-mandate-later"
          className="text-blackDK text-xl lg:text-2xl"
        >
          Plus tard
        </Label>
      </div>
    </BlackRadioGroup>
  );
}

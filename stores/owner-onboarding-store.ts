import { create } from 'zustand';

import { HomesManagers } from '@/types/database/owner-onboarding/home-managers';
import { CancellationMandateStatus } from '@/types/database/owner-onboarding/cancellation-mandate-status';
import { DreamKeysServicesStates } from '@/types/database/dreamkeys-services-types';
import { devtools } from 'zustand/middleware';

export type OwnerOnboardingState = {
  ownerOnboardingPropertyInfos: {
    housings_managers: string;
  };
  ownerOnboardingProjectInfos: {
    rental_offer: string;
  };
  ownerOnboardingPropertyTransferInfos: {
    agency_mandate_cancellation_step: string;
    mandate_signature_date: any;
  };
};

export type OwnerOnboardingActions = {
  setOwnerOnboardingPropertyInfos: (propertyInfos) => void;
  setOwnerOnboardingPropertyTransferInfos: (propertyTransferInfos) => void;
  toggleOffer: (offer, choice) => void;
};

export type OwnerOnboardingActionsStore = OwnerOnboardingState & OwnerOnboardingActions;

export const useOwnerOnboardingStore = create<OwnerOnboardingActionsStore>()(
  devtools(
    (set) => ({
      ownerOnboardingPropertyInfos: {
        housings_managers: HomesManagers.NOBODY,
      },
      ownerOnboardingProjectInfos: {
        rental_offer: DreamKeysServicesStates.STANDARD,
      },
      ownerOnboardingPropertyTransferInfos: {
        agency_mandate_cancellation_step: CancellationMandateStatus.TO_DO,
        mandate_signature_date: null,
      },
      setOwnerOnboardingPropertyInfos: (propertyInfos) =>
        set((state) => ({
          ownerOnboardingPropertyInfos: {
            ...state.ownerOnboardingPropertyInfos,
            ...propertyInfos,
          },
        })),
      setOwnerOnboardingPropertyTransferInfos: (propertyTransferInfos) =>
        set((state) => ({
          ownerOnboardingPropertyTransferInfos: {
            ...state.ownerOnboardingPropertyTransferInfos,
            ...propertyTransferInfos,
          },
        })),
      toggleOffer: (offer: string, choice: string) =>
        set((state) => ({
          ownerOnboardingProjectInfos: {
            ...state.ownerOnboardingProjectInfos,
            [offer]: state.ownerOnboardingProjectInfos[offer] === choice ? DreamKeysServicesStates.NOT_CHOSEN : choice,
          },
        })),
    }),
    {
      name: 'OwnerOnboardingStore',
      store: 'OwnerOnboardingStore',
    },
  ),
);

import {
  AgencyMandateCancellationSteps,
  PropertyManagerTypes,
  WhenToContactPreviousAgency,
  WhenToTerminateCurrentMandate,
} from '@/lib/PropertyManagementTransferUtils';
import { flattenOnboardingSteps } from '@/lib/onboarding/owner/owner-onboarding-utils';
import { Profiles } from '@/services/client/profile-service';
import { Properties } from '@/services/client/properties-service';
import { OnboardingStep } from '@/types/core/onboarding/onboarding-step';
import { DreamKeysOffers, DreamKeysServicesStates } from '@/types/database/dreamkeys-services-types';
import { MandateSignatureDateWithOtherAgency } from '@/types/database/owner-onboarding';
import { HomesManagers } from '@/types/database/owner-onboarding/home-managers';
import { PropertyStates } from '@/types/database/owner-onboarding/property-states';
import { CancellationMandateStatus } from '@/types/database/owner-onboarding/cancellation-mandate-status';
import { OwnerStatus } from '@/types/database/profiles/owner-status';
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { HousingAvailability } from '@/types/database/owner-onboarding/housing-availability';

export type OwnerOnboardingPropertyInfos = {
  housings_managers: HomesManagers;
};
export type OwnerOnboardingProjectInfos = {
  rental_offer: DreamKeysServicesStates;
};
export type OwnerOnboardingPropertyTransferInfos = {
  agency_mandate_cancellation_step?: CancellationMandateStatus;
  mandate_signature_date?: Date | MandateSignatureDateWithOtherAgency;
};

export const ONBOARDING_OWNER_STEPS: OnboardingStep[] = [
  {
    title: 'Bienvenue',
    path: '/owner/onboarding_new',
  },

  {
    title: 'Logement',
    path: '/owner/onboarding_new/your-property',
    children: [
      {
        title: 'your-property/step-1 (property location)',
        path: '/owner/onboarding_new/your-property/step-1',
      },
      {
        title: 'your-property/step-2 (property quick details)',
        path: '/owner/onboarding_new/your-property/step-2',
      },
      {
        title: 'your-property/step-3 (property manager)',
        path: '/owner/onboarding_new/your-property/step-3',
      },
      {
        title: 'your-property/step-4',
        path: '/owner/onboarding_new/your-property/step-4',
      },
      {
        title: 'your-property/step-5',
        path: '/owner/onboarding_new/your-property/step-5',
      },
    ],
  },

  {
    title: 'Project',
    path: '/owner/onboarding_new/project',
    children: [
      {
        title: 'project/step-1',
        path: '/owner/onboarding_new/project/step-1',
      },
      {
        title: 'project/step-2',
        path: '/owner/onboarding_new/project/step-2',
      },
      {
        title: 'project/step-3',
        path: '/owner/onboarding_new/project/step-3',
      },
      {
        title: 'project/step-4',
        path: '/owner/onboarding_new/project/step-4',
      },
      {
        title: 'project/step-5',
        path: '/owner/onboarding_new/project/step-5',
      },
    ],
  },

  {
    title: 'Mandat',
    path: '/owner/onboarding_new/mandate',
    children: [
      {
        title: 'mandate/step-1',
        path: '/owner/onboarding_new/mandate/step-1',
      },
      {
        title: 'mandate/step-2',
        path: '/owner/onboarding_new/mandate/step-2',
      },
    ],
  },

  {
    title: 'Félicitations',
    path: '/owner/onboarding_new/congratulations',
  },
];

export const ONBOARDING_OWNER_STEPS_WITH_TRANSFER: OnboardingStep[] = [
  {
    title: 'Bienvenue',
    path: '/owner/onboarding_new',
  },

  {
    title: 'Logement',
    path: '/owner/onboarding_new/your-property',
    children: [
      {
        title: 'your-property/step-1 (property location)',
        path: '/owner/onboarding_new/your-property/step-1',
      },
      {
        title: 'your-property/step-2 (property quick details)',
        path: '/owner/onboarding_new/your-property/step-2',
      },
      {
        title: 'your-property/step-3 (property manager)',
        path: '/owner/onboarding_new/your-property/step-3',
      },
      {
        title: 'your-property/transfer/step-1',
        path: '/owner/onboarding_new/your-property/transfer/step-1',
        children: [
          {
            title: 'your-property/transfer/step-2',
            path: '/owner/onboarding_new/your-property/transfer/step-2',
          },
          {
            title: 'your-property/transfer/step-3',
            path: '/owner/onboarding_new/your-property/transfer/step-3',
          },
          {
            title: 'your-property/transfer/step-4',
            path: '/owner/onboarding_new/your-property/transfer/step-4',
          },
        ],
      },
    ],
  },

  {
    title: 'Project',
    path: '/owner/onboarding_new/project',
    children: [
      {
        title: 'project/step-1',
        path: '/owner/onboarding_new/project/step-1',
      },
      {
        title: 'project/step-2',
        path: '/owner/onboarding_new/project/step-2',
      },
      {
        title: 'project/step-3',
        path: '/owner/onboarding_new/project/step-3',
      },
      {
        title: 'project/step-4',
        path: '/owner/onboarding_new/project/step-4',
      },
      {
        title: 'project/step-5',
        path: '/owner/onboarding_new/project/step-5',
      },
    ],
  },

  {
    title: 'Mandat',
    path: '/owner/onboarding_new/mandate',
    children: [
      {
        title: 'mandate/step-1',
        path: '/owner/onboarding_new/mandate/step-1',
      },
      {
        title: 'mandate/step-2',
        path: '/owner/onboarding_new/mandate/step-2',
      },
    ],
  },

  {
    title: 'Félicitations',
    path: '/owner/onboarding_new/congratulations',
  },
];

const ONBOARDING_OWNER_FLATTEN_STEPS = flattenOnboardingSteps(ONBOARDING_OWNER_STEPS);

export type OnboardOwnerState = {
  onboardingOwnerSteps: OnboardingStep[];
  onboardingOwnerFlattenSteps: OnboardingStep[];
  currentStep: OnboardingStep;
  isValidForNextStep: boolean;

  currentProperty: Properties['Insert'];
  currentProfile: Profiles['Insert'];

  ownerOnboardingPropertyInfos: OwnerOnboardingPropertyInfos; // TODO remove this
  ownerOnboardingProjectInfos: OwnerOnboardingProjectInfos; // TODO remove this
  ownerOnboardingPropertyTransferInfos: OwnerOnboardingPropertyTransferInfos; // TODO remove this
};
export type OnboardOwnerActions = {
  setOnboardingOwnerSteps: (steps: OnboardingStep[]) => void;
  setOnboardingOwnerFlattenSteps: (steps: OnboardingStep[]) => void;
  setCurrentStep: (step: OnboardingStep) => void;
  setIsValidForNextStep: (isValid: boolean) => void;

  setOnboardingOwnerStepsWithoutTransfer: () => void;
  setOnboardingOwnerStepsWithTransfer: () => void;

  setCurrentProperty: (property: Properties['Insert']) => void;
  setCurrentProfile: (profile: Profiles['Insert']) => void;

  setOwnerOnboardingPropertyInfos: (propertyInfos: OwnerOnboardingPropertyInfos) => void; // TODO remove this
  setOwnerOnboardingPropertyTransferInfos: (propertyTransferInfos: OwnerOnboardingPropertyTransferInfos) => void; // TODO remove this
};
export type OnboardOwnerActionsStore = OnboardOwnerState & OnboardOwnerActions;

export const useOnboardingOwnerStore = create<OnboardOwnerActionsStore>()(
  devtools(
    (set, get) => ({
      // state
      onboardingOwnerSteps: ONBOARDING_OWNER_STEPS,
      onboardingOwnerFlattenSteps: flattenOnboardingSteps(ONBOARDING_OWNER_STEPS),
      currentStep: ONBOARDING_OWNER_FLATTEN_STEPS[0],
      isValidForNextStep: false,

      currentProperty: {
        owner_id: null,
        reference: null,
        address: null,
        geo_coords: null,
        room_count: 1,
        surface: 15,
        number_of_rooms: null,
        furnished: PropertyStates.UNKNOWN,
        property_manager_type: PropertyManagerTypes.NOBODY, // should prevent the needs for `ownerOnboardingPropertyInfos.housings_managers`
        is_rented: false,
        pinel: false,

        // transfer
        when_to_contact_previous_agency: WhenToContactPreviousAgency.NOW,
        agency_name: null,
        agency_address: null,
        agency_mandate_cancellation_step: AgencyMandateCancellationSteps.TODO, // should prevent the needs for `ownerOnboardingPropertyTransferInfos.agency_mandate_cancellation_step`
        when_to_terminate_current_mandate: WhenToTerminateCurrentMandate.ASAP,
        mandate_signature_date: null, // should prevent the needs for `ownerOnboardingPropertyTransferInfos.mandate_signature_date`
        forget_mandate_signature_date: false, // should prevent the needs for `ownerOnboardingPropertyTransferInfos.mandate_signature_date`

        // project
        rent: 1000,
        dreamkeys_offer_id: 'RENTAL_ONLY_STANDARD', // should prevent the needs for `ownerOnboardingProjectInfos.rental_offer`
        has_insurance: true,
        availability: HousingAvailability.NOW,
      },

      currentProfile: {
        profile_id: null,
        email: null,
        phone_number: null,
        first_name: null,
        last_name: null,

        owner_status: OwnerStatus.MONO_PROPRIETAIRE,
        postal_address: null,
        company_postal_address: null,
      },

      // TODO remove this
      ownerOnboardingPropertyInfos: {
        housings_managers: HomesManagers.NOBODY,
      },
      // TODO remove this
      ownerOnboardingProjectInfos: {
        rental_offer: DreamKeysServicesStates.STANDARD,
      },
      // TODO remove this
      ownerOnboardingPropertyTransferInfos: {
        agency_mandate_cancellation_step: CancellationMandateStatus.TO_DO,
        mandate_signature_date: null,
      },

      // actions
      setOnboardingOwnerSteps: (steps) => set({ onboardingOwnerSteps: steps }),
      setOnboardingOwnerFlattenSteps: (steps) => set({ onboardingOwnerFlattenSteps: steps }),
      setCurrentStep: (step) => set({ currentStep: step }),
      setIsValidForNextStep: (isValid) => set({ isValidForNextStep: isValid }),

      setOnboardingOwnerStepsWithoutTransfer: () => {
        set({
          onboardingOwnerSteps: ONBOARDING_OWNER_STEPS, //
          onboardingOwnerFlattenSteps: flattenOnboardingSteps(ONBOARDING_OWNER_STEPS),
        });
      },
      setOnboardingOwnerStepsWithTransfer: () => {
        set({
          onboardingOwnerSteps: ONBOARDING_OWNER_STEPS_WITH_TRANSFER, //
          onboardingOwnerFlattenSteps: flattenOnboardingSteps(ONBOARDING_OWNER_STEPS_WITH_TRANSFER),
        });
      },

      setCurrentProperty: (property) => set({ currentProperty: property }),
      setCurrentProfile: (profile) => set({ currentProfile: profile }),

      // TODO remove this
      setOwnerOnboardingPropertyInfos: (propertyInfos) => {
        set((state) => ({
          ownerOnboardingPropertyInfos: {
            ...state.ownerOnboardingPropertyInfos,
            ...propertyInfos,
          },
        }));
      },
      // TODO remove this
      setOwnerOnboardingPropertyTransferInfos: (propertyTransferInfos) => {
        set((state) => ({
          ownerOnboardingPropertyTransferInfos: {
            ...state.ownerOnboardingPropertyTransferInfos,
            ...propertyTransferInfos,
          },
        }));
      },

      // effets
    }),
    {
      name: 'OnboardingOwnerStore',
      store: 'OnboardingOwnerStore',
    },
  ),
);

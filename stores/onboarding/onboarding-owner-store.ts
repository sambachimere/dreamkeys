import {
  AgencyMandateCancellationSteps,
  PropertyManagerTypes,
  WhenToContactPreviousAgency,
  WhenToTerminateCurrentMandate,
} from "@/lib/property-management-transfer-utils";
import { flattenOnboardingSteps } from "@/lib/onboarding/onboarding-utils";
import { Profiles, updateUserProfileByUserId } from "@/services/client/profile-service";
import { Properties } from "@/services/client/properties-service";
import { OnboardingStep } from "@/types/core/onboarding/onboarding-step";
import { PropertyStates } from "@/types/database/owner-onboarding/property-states";
import { OwnerStatus } from "@/types/database/profiles/owner-status";
import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { HousingAvailability } from "@/types/database/owner-onboarding/housing-availability";
import { Mandates } from "@/services/client/mandate-service";
import { MandateMetadata } from "@/types/database/profiles/mandata-metadata";
import { DreamKeysOffers } from "@/types/database/dreamkeys-services-types";

const ONBOARDING_OWNER_STEPS: OnboardingStep[] = [
  {
    title: "Bienvenue",
    path: "/onboarding/owner",
  },

  {
    title: "Logement",
    path: "/onboarding/owner/your-property",
    children: [
      {
        title: "your-property/step-1 (property location)",
        path: "/onboarding/owner/your-property/step-1",
      },
      {
        title: "your-property/step-2 (property quick details)",
        path: "/onboarding/owner/your-property/step-2",
      },
      {
        title: "your-property/step-3 (property manager)",
        path: "/onboarding/owner/your-property/step-3",
      },
      {
        title: "your-property/step-4",
        path: "/onboarding/owner/your-property/step-4",
      },
      {
        title: "your-property/step-5",
        path: "/onboarding/owner/your-property/step-5",
      },
    ],
  },

  {
    title: "Project",
    path: "/onboarding/owner/project",
    children: [
      {
        title: "project/step-1",
        path: "/onboarding/owner/project/step-1",
      },
      {
        title: "project/step-2",
        path: "/onboarding/owner/project/step-2",
      },
      {
        title: "project/step-3",
        path: "/onboarding/owner/project/step-3",
      },
      {
        title: "project/step-4",
        path: "/onboarding/owner/project/step-4",
      },
      {
        title: "project/step-5",
        path: "/onboarding/owner/project/step-5",
      },
    ],
  },

  {
    title: "Mandat",
    path: "/onboarding/owner/mandate",
    children: [
      {
        title: "mandate/step-1",
        path: "/onboarding/owner/mandate/step-1",
      },
      {
        title: "mandate/step-2",
        path: "/onboarding/owner/mandate/step-2",
      },
    ],
  },

  {
    title: "Félicitations",
    path: "/onboarding/owner/congratulations",
  },
];

const ONBOARDING_OWNER_STEPS_WITH_TRANSFER: OnboardingStep[] = [
  {
    title: "Bienvenue",
    path: "/onboarding/owner",
  },

  {
    title: "Logement",
    path: "/onboarding/owner/your-property",
    children: [
      {
        title: "your-property/step-1 (property location)",
        path: "/onboarding/owner/your-property/step-1",
      },
      {
        title: "your-property/step-2 (property quick details)",
        path: "/onboarding/owner/your-property/step-2",
      },
      {
        title: "your-property/step-3 (property manager)",
        path: "/onboarding/owner/your-property/step-3",
      },
      {
        title: "your-property/transfer/step-1",
        path: "/onboarding/owner/your-property/transfer/step-1",
        children: [
          {
            title: "your-property/transfer/step-2",
            path: "/onboarding/owner/your-property/transfer/step-2",
          },
          {
            title: "your-property/transfer/step-3",
            path: "/onboarding/owner/your-property/transfer/step-3",
          },
          {
            title: "your-property/transfer/step-4",
            path: "/onboarding/owner/your-property/transfer/step-4",
          },
        ],
      },
    ],
  },

  {
    title: "Project",
    path: "/onboarding/owner/project",
    children: [
      {
        title: "project/step-1",
        path: "/onboarding/owner/project/step-1",
      },
      {
        title: "project/step-2",
        path: "/onboarding/owner/project/step-2",
      },
      {
        title: "project/step-3",
        path: "/onboarding/owner/project/step-3",
      },
      {
        title: "project/step-4",
        path: "/onboarding/owner/project/step-4",
      },
      {
        title: "project/step-5",
        path: "/onboarding/owner/project/step-5",
      },
    ],
  },

  {
    title: "Mandat",
    path: "/onboarding/owner/mandate",
    children: [
      {
        title: "mandate/step-1",
        path: "/onboarding/owner/mandate/step-1",
      },
      {
        title: "mandate/step-2",
        path: "/onboarding/owner/mandate/step-2",
      },
    ],
  },

  {
    title: "Félicitations",
    path: "/onboarding/owner/congratulations",
  },
];

const ONBOARDING_OWNER_FLATTEN_STEPS = flattenOnboardingSteps(ONBOARDING_OWNER_STEPS);

type OnboardingOwnerState = {
  onboardingOwnerSteps: OnboardingStep[];
  onboardingOwnerFlattenSteps: OnboardingStep[];
  currentStep: OnboardingStep;
  nextStep: OnboardingStep;
  previousStep: OnboardingStep;
  isValidForNextStep: boolean;
  currentDreamkeysOfferTab: DreamKeysOffers;

  currentProperty: Properties["Insert"];
  currentProfile: Profiles["Insert"];
  currentMandate: Mandates["Insert"] & { mandate_metadata?: MandateMetadata };
};
type OnboardingOwnerActions = {
  setOnboardingOwnerSteps: (steps: OnboardingStep[]) => void;
  setOnboardingOwnerFlattenSteps: (steps: OnboardingStep[]) => void;
  setCurrentStep: (step: OnboardingStep) => void;
  setNextStep: (step: OnboardingStep) => void;
  setPreviousStep: (step: OnboardingStep) => void;
  setIsValidForNextStep: (isValid: boolean) => void;
  setCurrentDreamkeysOfferTab: (tab: DreamKeysOffers) => void;

  setOnboardingOwnerStepsWithoutTransfer: () => void;
  setOnboardingOwnerStepsWithTransfer: () => void;

  setCurrentProperty: (property: Properties["Insert"]) => void;
  setCurrentProfile: (profile: Profiles["Insert"]) => void;
  setCurrentMandate: (mandate: Mandates["Insert"] & { mandate_metadata?: MandateMetadata }) => void;

  saveOnboardingData: () => Promise<void>;
  resetStoreDefaultValues: () => void;
};
type OnboardingOwnerActionsStore = OnboardingOwnerState & OnboardingOwnerActions;

const ONBOARDING_OWNER_STORE_DEFAULT_VALUES: OnboardingOwnerState = {
  // state
  onboardingOwnerSteps: ONBOARDING_OWNER_STEPS,
  onboardingOwnerFlattenSteps: flattenOnboardingSteps(ONBOARDING_OWNER_STEPS),
  currentStep: ONBOARDING_OWNER_FLATTEN_STEPS[0],
  nextStep: ONBOARDING_OWNER_FLATTEN_STEPS[1],
  previousStep: null,
  isValidForNextStep: false,
  currentDreamkeysOfferTab: DreamKeysOffers.RENTAL_ONLY,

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
    availability: HousingAvailability.NOW,
    // dreamkeys_offer_id: "RENTAL_ONLY_STANDARD", // should prevent the needs for `ownerOnboardingProjectInfos.rental_offer`
    // has_insurance: true,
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

  currentMandate: {
    id: null,
    profile_id: null,
    property_id: null,
    mandate_metadata: {
      document_id: null,
      document_storage_path: null,
      is_document_signed: false,
    } as MandateMetadata,
    management_offer: null,
    rental_offer: null,
    has_insurance: true,
  },
};
export const useOnboardingOwnerStore = create<OnboardingOwnerActionsStore>()(
  devtools(
    (set, get) => ({
      // state
      ...ONBOARDING_OWNER_STORE_DEFAULT_VALUES,

      // actions
      setOnboardingOwnerSteps: (steps) => set({ onboardingOwnerSteps: steps }),
      setOnboardingOwnerFlattenSteps: (steps) => set({ onboardingOwnerFlattenSteps: steps }),
      setCurrentStep: (step) => set({ currentStep: step }),
      setNextStep: (step) => set({ nextStep: step }),
      setPreviousStep: (step) => set({ previousStep: step }),
      setIsValidForNextStep: (isValid) => set({ isValidForNextStep: isValid }),
      setCurrentDreamkeysOfferTab: (tab) => set({ currentDreamkeysOfferTab: tab }),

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
      setCurrentMandate: (mandate) => set({ currentMandate: mandate }),

      // effects
      saveOnboardingData: async () => {
        const currentProfile = get().currentProfile;
        const currentProperty = get().currentProperty;
        const currentMandate = get().currentMandate;

        console.log("[OnboardingOwnerHeader] saveOnboardingData()", {
          currentProfile,
          currentProperty,
          currentMandate,
        });

        await updateUserProfileByUserId({
          userId: currentProfile.profile_id,
          updateParams: {
            onboarding_metadata: {
              currentProfile,
              currentProperty,
              currentMandate,
            },
          },
        });
      },

      resetStoreDefaultValues: () => set(ONBOARDING_OWNER_STORE_DEFAULT_VALUES),
    }),
    {
      name: "OnboardingOwnerStore",
      store: "OnboardingOwnerStore",
    },
  ),
);

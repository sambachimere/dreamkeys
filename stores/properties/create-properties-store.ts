import { create } from "zustand";
import { devtools } from "zustand/middleware";

import {
  AgencyMandateCancellationSteps,
  PropertyManagerTypes,
  WhenToContactPreviousAgency,
  WhenToTerminateCurrentMandate,
} from "@/lib/property-management-transfer-utils";
import { flattenOwnerCreatePropertySteps } from "@/lib/properties/create-properties/create-properties-utils";
import { Profiles, updateUserProfileByUserId } from "@/services/client/profile-service";
import { Properties } from "@/services/client/properties-service";
import { CreatePropertyStep } from "@/types/core/properties/create-properties/create-properties-step";
import { PropertyStates } from "@/types/database/owner-onboarding/property-states";
import { OwnerStatus } from "@/types/database/profiles/owner-status";
import { HousingAvailability } from "@/types/database/owner-onboarding/housing-availability";
import { Mandates } from "@/services/client/mandate-service";
import { MandateMetadata } from "@/types/database/profiles/mandata-metadata";
import { DreamKeysOffers } from "@/types/database/dreamkeys-services-types";

const OWNER_CREATE_PROPERTY_STEPS: CreatePropertyStep[] = [
  {
    title: "Logement",
    children: [
      {
        title: "your-property/step-1 (property location)",
        path: "/user/owner/properties/create/your-property/step-1",
      },
      {
        title: "your-property/step-2 (property quick details)",
        path: "/user/owner/properties/create/your-property/step-2",
      },
      {
        title: "your-property/step-3 (property manager)",
        path: "/user/owner/properties/create/your-property/step-3",
      },
      {
        title: "your-property/step-4",
        path: "/user/owner/properties/create/your-property/step-4",
      },
      {
        title: "your-property/step-5",
        path: "/user/owner/properties/create/your-property/step-5",
      },
    ],
  },

  {
    title: "Project",
    children: [
      {
        title: "project/step-1",
        path: "/user/owner/properties/create/project/step-1",
      },
      {
        title: "project/step-2",
        path: "/user/owner/properties/create/project/step-2",
      },
      {
        title: "project/step-3",
        path: "/user/owner/properties/create/project/step-3",
      },
      {
        title: "project/step-4",
        path: "/user/owner/properties/create/project/step-4",
      },
      {
        title: "project/step-5",
        path: "/user/owner/properties/create/project/step-5",
      },
    ],
  },

  {
    title: "Mandat",
    children: [
      {
        title: "mandate/step-1",
        path: "/user/owner/properties/create/mandate/step-1",
      },
      {
        title: "mandate/step-2",
        path: "/user/owner/properties/create/mandate/step-2",
      },
    ],
  },

  {
    title: "Félicitations",
    path: "/user/owner/properties/create/congratulations",
  },
];

const OWNER_CREATE_PROPERTY_STEPS_WITH_TRANSFER: CreatePropertyStep[] = [
  {
    title: "Logement",
    children: [
      {
        title: "your-property/step-1 (property location)",
        path: "/user/owner/properties/create/your-property/step-1",
      },
      {
        title: "your-property/step-2 (property quick details)",
        path: "/user/owner/properties/create/your-property/step-2",
      },
      {
        title: "your-property/step-3 (property manager)",
        path: "/user/owner/properties/create/your-property/step-3",
      },
      {
        title: "your-property/transfer/step-1",
        path: "/user/owner/properties/create/your-property/transfer/step-1",
        children: [
          {
            title: "your-property/transfer/step-2",
            path: "/user/owner/properties/create/your-property/transfer/step-2",
          },
          {
            title: "your-property/transfer/step-3",
            path: "/user/owner/properties/create/your-property/transfer/step-3",
          },
          {
            title: "your-property/transfer/step-4",
            path: "/user/owner/properties/create/your-property/transfer/step-4",
          },
        ],
      },
    ],
  },
  {
    title: "Project",
    children: [
      {
        title: "project/step-1",
        path: "/user/owner/properties/create/project/step-1",
      },
      {
        title: "project/step-2",
        path: "/user/owner/properties/create/project/step-2",
      },
      {
        title: "project/step-3",
        path: "/user/owner/properties/create/project/step-3",
      },
      {
        title: "project/step-4",
        path: "/user/owner/properties/create/project/step-4",
      },
      {
        title: "project/step-5",
        path: "/user/owner/properties/create/project/step-5",
      },
    ],
  },

  {
    title: "Mandat",
    children: [
      {
        title: "mandate/step-1",
        path: "/user/owner/properties/create/mandate/step-1",
      },
      {
        title: "mandate/step-2",
        path: "/user/owner/properties/create/mandate/step-2",
      },
    ],
  },

  {
    title: "Félicitations",
    path: "/user/owner/properties/create/congratulations",
  },
];

const ONBOARDING_OWNER_FLATTEN_STEPS = flattenOwnerCreatePropertySteps(OWNER_CREATE_PROPERTY_STEPS);

type OwnerCreatePropertyState = {
  ownerCreatePropertySteps: CreatePropertyStep[];
  ownerCreatePropertyFlattenSteps: CreatePropertyStep[];
  currentStep: CreatePropertyStep;
  nextStep: CreatePropertyStep;
  previousStep: CreatePropertyStep;
  isValidForNextStep: boolean;
  currentDreamkeysOfferTab: DreamKeysOffers;

  currentProperty: Properties["Insert"];
  currentProfile: Profiles["Insert"];
  currentMandate: Mandates["Insert"] & { mandate_metadata?: MandateMetadata };
};
type OwnerCreatePropertyActions = {
  setOwnerCreatePropertySteps: (steps: CreatePropertyStep[]) => void;
  setOwnerCreatePropertyFlattenSteps: (steps: CreatePropertyStep[]) => void;
  setCurrentStep: (step: CreatePropertyStep) => void;
  setNextStep: (step: CreatePropertyStep) => void;
  setPreviousStep: (step: CreatePropertyStep) => void;
  setIsValidForNextStep: (isValid: boolean) => void;
  setCurrentDreamkeysOfferTab: (tab: DreamKeysOffers) => void;

  setOwnerCreatePropertyStepsWithoutTransfer: () => void;
  setOwnerCreatePropertyStepsWithTransfer: () => void;

  setCurrentProperty: (property: Properties["Insert"]) => void;
  setCurrentProfile: (profile: Profiles["Insert"]) => void;
  setCurrentMandate: (mandate: Mandates["Insert"] & { mandate_metadata?: MandateMetadata }) => void;

  saveOwnerCreatePropertyData: () => Promise<void>;
  resetStoreDefaultValues: () => void;
};
type OwnerCreatePropertyActionsStore = OwnerCreatePropertyState & OwnerCreatePropertyActions;

const OWNER_CREATE_PROPERTY_STORE_DEFAULT_VALUES: OwnerCreatePropertyState = {
  // state
  ownerCreatePropertySteps: OWNER_CREATE_PROPERTY_STEPS,
  ownerCreatePropertyFlattenSteps: flattenOwnerCreatePropertySteps(OWNER_CREATE_PROPERTY_STEPS),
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
    property_manager_type: PropertyManagerTypes.NOBODY, // should prevent the needs for `ownerOwnerCreatePropertyPropertyInfos.housings_managers`
    is_rented: false,
    pinel: false,

    // transfer
    when_to_contact_previous_agency: WhenToContactPreviousAgency.NOW,
    agency_name: null,
    agency_address: null,
    agency_mandate_cancellation_step: AgencyMandateCancellationSteps.TODO, // should prevent the needs for `ownerOwnerCreatePropertyPropertyTransferInfos.agency_mandate_cancellation_step`
    when_to_terminate_current_mandate: WhenToTerminateCurrentMandate.ASAP,
    mandate_signature_date: null, // should prevent the needs for `ownerOwnerCreatePropertyPropertyTransferInfos.mandate_signature_date`
    forget_mandate_signature_date: false, // should prevent the needs for `ownerOwnerCreatePropertyPropertyTransferInfos.mandate_signature_date`

    // project
    rent: 1000,
    availability: HousingAvailability.NOW,
    // dreamkeys_offer_id: "RENTAL_ONLY_STANDARD", // should prevent the needs for `ownerOwnerCreatePropertyProjectInfos.rental_offer`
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
export const useOwnerCreatePropertyStore = create<OwnerCreatePropertyActionsStore>()(
  devtools(
    (set, get) => ({
      // state
      ...OWNER_CREATE_PROPERTY_STORE_DEFAULT_VALUES,

      // actions
      setOwnerCreatePropertySteps: (steps) => set({ ownerCreatePropertySteps: steps }),
      setOwnerCreatePropertyFlattenSteps: (steps) => set({ ownerCreatePropertyFlattenSteps: steps }),
      setCurrentStep: (step) => set({ currentStep: step }),
      setNextStep: (step) => set({ nextStep: step }),
      setPreviousStep: (step) => set({ previousStep: step }),
      setIsValidForNextStep: (isValid) => set({ isValidForNextStep: isValid }),
      setCurrentDreamkeysOfferTab: (tab) => set({ currentDreamkeysOfferTab: tab }),

      setOwnerCreatePropertyStepsWithoutTransfer: () => {
        set({
          ownerCreatePropertySteps: OWNER_CREATE_PROPERTY_STEPS, //
          ownerCreatePropertyFlattenSteps: flattenOwnerCreatePropertySteps(OWNER_CREATE_PROPERTY_STEPS),
        });
      },
      setOwnerCreatePropertyStepsWithTransfer: () => {
        set({
          ownerCreatePropertySteps: OWNER_CREATE_PROPERTY_STEPS_WITH_TRANSFER, //
          ownerCreatePropertyFlattenSteps: flattenOwnerCreatePropertySteps(OWNER_CREATE_PROPERTY_STEPS_WITH_TRANSFER),
        });
      },

      setCurrentProperty: (property) => set({ currentProperty: property }),
      setCurrentProfile: (profile) => set({ currentProfile: profile }),
      setCurrentMandate: (mandate) => set({ currentMandate: mandate }),

      // effects
      saveOwnerCreatePropertyData: async () => {
        const currentProfile = get().currentProfile;
        const currentProperty = get().currentProperty;
        const currentMandate = get().currentMandate;

        console.log("[OwnerCreateProperty] saveOwnerCreatePropertyData()", {
          currentProfile,
          currentProperty,
          currentMandate,
        });

        // TODO?: await update...
      },
      resetStoreDefaultValues: () => set(OWNER_CREATE_PROPERTY_STORE_DEFAULT_VALUES),
    }),
    {
      name: "OwnerCreatePropertyStore",
      store: "OwnerCreatePropertyStore",
    },
  ),
);

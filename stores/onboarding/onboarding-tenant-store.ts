import { flattenOnboardingSteps } from "@/lib/onboarding/onboarding-utils";
import { Guarantors, createGuarantor } from "@/services/client/guarantor-service";
import { Profiles, updateUserProfileByUserId } from "@/services/client/profile-service";
import { TenantFiles, createUserTenantFile, deleteTenantFilesById } from "@/services/client/tenant-files-service";
import { Tenants, createTenant, deleteTenantById } from "@/services/client/tenant-service";
import { OnboardingStep } from "@/types/core/onboarding/onboarding-step";
import { GuarantorTypes } from "@/types/database/guarantor/guarantor-types";
import { PreferedMoveInTimescopes } from "@/types/database/tenant-file/prefered-move-in-timescopes";
import { PreferedRentalDurations } from "@/types/database/tenant-file/prefered-rental-durations";
import { PreviousLessor } from "@/types/database/tenant-file/previous-lessor";
import { RentalCompositions } from "@/types/database/tenant-file/rental-compositions";
import { TenantTypes } from "@/types/database/tenant/tenant-types";
import toast from "react-hot-toast";
import { create } from "zustand";
import { devtools } from "zustand/middleware";

export const GUARANTOR_TENANT_INDEX_TMP_ID_PREFIX = "GUARANTOR_TENANT_INDEX_TMP_ID_PREFIX_";

const ONBOARDING_TENANT_STEPS: OnboardingStep[] = [
  {
    title: "Votre profil",
    path: "/onboarding/tenant/occupant",
    children: [
      {
        title: "moving-in",
        path: "/onboarding/tenant/moving-in",
      },
      {
        title: "previous-city",
        path: "/onboarding/tenant/previous-city",
      },
      {
        title: "rental-duration",
        path: "/onboarding/tenant/rental-duration",
      },
      {
        title: "previous-lessor",
        path: "/onboarding/tenant/previous-lessor",
      },
    ],
  },

  {
    title: "Information locataires",
    path: "/onboarding/tenant/tenants-informations",
    children: [],
  },

  {
    title: "Garants",
    path: "/onboarding/tenant/guarantors-informations",
  },
];

const ONBOARDING_TENANT_FLATTEN_STEPS = flattenOnboardingSteps(ONBOARDING_TENANT_STEPS);

type OnboardingTenantState = {
  onboardingTenantSteps: OnboardingStep[];
  onboardingTenantFlattenSteps: OnboardingStep[];
  currentStep: OnboardingStep;
  nextStep: OnboardingStep;
  previousStep: OnboardingStep;
  isValidForNextStep: boolean;

  currentProfile: Profiles["Insert"];
  currentTenantFile: TenantFiles["Insert"];

  currentTenants: Tenants["Insert"][];
  selectedTenantIndex: number;
  showTenantList: boolean;

  currentGuarantors: Guarantors["Insert"][];
  selectedGuarantorIndex: number;
  showGuarantorList: boolean;
};
type OnboardingTenantActions = {
  setOnboardingTenantSteps: (steps: OnboardingStep[]) => void;
  setOnboardingTenantFlattenSteps: (steps: OnboardingStep[]) => void;
  setCurrentStep: (step: OnboardingStep) => void;
  setNextStep: (step: OnboardingStep) => void;
  setPreviousStep: (step: OnboardingStep) => void;
  setIsValidForNextStep: (isValid: boolean) => void;

  setOnboardingTenantStepsWithoutTransfer: () => void;

  setCurrentProfile: (profile: Profiles["Insert"]) => void;
  setCurrentTenantFile: (tenantFile: TenantFiles["Insert"]) => void;

  setCurrentTenants: (tenants: Tenants["Insert"][]) => void;
  setSelectedTenantIndex: (index: number) => void;
  setSelectedTenant: (tenant: Tenants["Insert"]) => void;
  setShowTenantList: (show: boolean) => void;

  setCurrentGuarantors: (guarantors: Guarantors["Insert"][]) => void;
  setSelectedGuarantorIndex: (index: number) => void;
  setSelectedGuarantor: (guarantor: Guarantors["Insert"]) => void;
  setShowGuarantorList: (show: boolean) => void;

  saveOnboardingData: () => Promise<void>;
  createTenantFileFromOnboardingData: () => Promise<void>;
  resetStoreDefaultValues: () => void;
};
type OnboardingTenantActionsStore = OnboardingTenantState & OnboardingTenantActions;

export const INITIAL_TENANT_FILE: TenantFiles["Insert"] = {
  user_id: "",
  rental_composition: RentalCompositions.SINGLE_TENANT,
  prefered_move_in_timescope: PreferedMoveInTimescopes.NOW,
  prefered_rental_duration: PreferedRentalDurations.UNDER_SIX_MONTHS,
  previous_lessor_type: PreviousLessor.RELATIVE,
  previous_city: "",
  previous_lessor_email: "",
  previous_lessor_fullname: "",
  previous_lessor_phone_number: "",
};

export const INITIAL_TENANT: Tenants["Insert"] = {
  tenant_file_id: null,
  tenant_type: TenantTypes.PERSON,
  firstname: "",
  lastname: "",
  email: "",
  phone_number: "",
  // professional_situation: null,
  job_start_date: null,
  salary: 0,
  job_title: "",
  company_name: "",
  additional_informations: "",
};

export const INITIAL_GUARANTOR: Guarantors["Insert"] = {
  tenant_id: null,
  guarantor_type: GuarantorTypes.PERSON,
  firstname: "",
  lastname: "",
  email: "",
  phone_number: "",
  // professional_situation: null,
  job_start_date: null,
  salary: 2000,
  job_title: "",
  company_name: "",
  additional_informations: "",
};

const ONBOARDING_TENANT_STORE_DEFAULT_VALUES: OnboardingTenantState = {
  // state
  onboardingTenantSteps: ONBOARDING_TENANT_STEPS,
  onboardingTenantFlattenSteps: flattenOnboardingSteps(ONBOARDING_TENANT_STEPS),
  currentStep: ONBOARDING_TENANT_FLATTEN_STEPS[0],
  nextStep: ONBOARDING_TENANT_FLATTEN_STEPS[1],
  previousStep: null,
  isValidForNextStep: false,

  currentProfile: {
    profile_id: null,
    onboarding_metadata: null,
  },

  currentTenantFile: {
    ...INITIAL_TENANT_FILE,
  },

  currentTenants: [
    {
      ...INITIAL_TENANT,
    },
  ],
  selectedTenantIndex: 0,
  showTenantList: false,

  currentGuarantors: [
    {
      ...INITIAL_GUARANTOR,
    },
  ],
  selectedGuarantorIndex: 0,
  showGuarantorList: false,
};
export const useOnboardingTenantStore = create<OnboardingTenantActionsStore>()(
  devtools(
    (set, get) => ({
      // state
      ...ONBOARDING_TENANT_STORE_DEFAULT_VALUES,

      // actions
      setOnboardingTenantSteps: (steps) => set({ onboardingTenantSteps: steps }),
      setOnboardingTenantFlattenSteps: (steps) => set({ onboardingTenantFlattenSteps: steps }),
      setCurrentStep: (step) => set({ currentStep: step }),
      setNextStep: (step) => set({ nextStep: step }),
      setPreviousStep: (step) => set({ previousStep: step }),
      setIsValidForNextStep: (isValid) => set({ isValidForNextStep: isValid }),

      setOnboardingTenantStepsWithoutTransfer: () => {
        set({
          onboardingTenantSteps: ONBOARDING_TENANT_STEPS, //
          onboardingTenantFlattenSteps: flattenOnboardingSteps(ONBOARDING_TENANT_STEPS),
        });
      },

      setCurrentProfile: (profile) => set({ currentProfile: profile }),
      setCurrentTenantFile: (tenantFile) => set({ currentTenantFile: tenantFile }),

      setCurrentTenants: (tenants) => set({ currentTenants: tenants }),
      setSelectedTenantIndex: (index) => set({ selectedTenantIndex: index }),
      setSelectedTenant: (tenant) => {
        const { currentTenants, selectedTenantIndex } = get();
        currentTenants[selectedTenantIndex] = tenant;
        set({ currentTenants });
      },
      setShowTenantList: (show) => set({ showTenantList: show }),

      setCurrentGuarantors: (guarantors) => set({ currentGuarantors: guarantors }),
      setSelectedGuarantorIndex: (index) => set({ selectedGuarantorIndex: index }),
      setSelectedGuarantor: (guarantor) => {
        const { currentGuarantors, selectedGuarantorIndex } = get();
        currentGuarantors[selectedGuarantorIndex] = guarantor;
        set({ currentGuarantors });
      },
      setShowGuarantorList: (show) => set({ showGuarantorList: show }),

      // effects
      saveOnboardingData: async () => {
        const currentProfile = get().currentProfile;
        const currentTenantFile = get().currentTenantFile;
        const currentTenants = get().currentTenants;
        const currentGuarantors = get().currentGuarantors;

        console.log("[OnboardingOwnerHeader] saveOnboardingData()", {
          currentProfile,
          currentTenantFile,
          currentTenants,
          currentGuarantors,
        });

        await updateUserProfileByUserId({
          userId: currentProfile.profile_id,
          updateParams: {
            onboarding_metadata: {
              currentProfile,
              currentTenantFile,
              currentTenants,
              currentGuarantors,
            },
          },
        });
      },

      createTenantFileFromOnboardingData: async () => {
        try {
          const currentProfile = get().currentProfile;
          const currentTenantFile = get().currentTenantFile;
          const currentTenants = get().currentTenants;
          const currentGuarantors = get().currentGuarantors;

          console.log("createTenantFileFromOnboardingData()", {
            currentProfile,
            currentTenantFile,
            currentTenants,
            currentGuarantors,
          });

          // * 1. Create tenant file
          const createdTenantFile = await createUserTenantFile({
            tenantFile: {
              ...currentTenantFile,
              user_id: currentProfile.profile_id,
            },
          });
          if (!createdTenantFile) {
            throw new Error("Error creating tenant file");
          }

          // * 2. Create tenant
          const createdTenants: {
            index: string;
            tenant: Tenants["Row"];
          }[] = await Promise.all(
            currentTenants.map(async (tenant, index) => {
              const _createdTenant = await createTenant({
                tenantFileId: createdTenantFile.tenant_file_id,
                tenant: {
                  ...tenant,
                  tenant_file_id: createdTenantFile.tenant_file_id,
                },
              }).catch((error) => {
                console.error("Error creating tenant", error);
                toast.error("Erreur lors de la sauvegarde d'un locataire, vous pourrez le modifier/ajouter plus tard.");
                return null;
              });

              return { index: `${GUARANTOR_TENANT_INDEX_TMP_ID_PREFIX}${index}`, tenant: _createdTenant };
            }),
          );

          const filteredCreatedTenants = createdTenants.filter(({ tenant }) => Boolean(tenant));

          if (!filteredCreatedTenants || filteredCreatedTenants.length === 0) {
            await deleteTenantFilesById({ tenantFileId: createdTenantFile.tenant_file_id });
            throw new Error("Error creating tenant");
          }

          // * 3. Create guarantor
          await Promise.all(
            currentGuarantors.map(async (guarantor, index) => {
              const matchingTenant = filteredCreatedTenants.find(
                (createdTenant) => createdTenant.index === guarantor.tenant_id,
              );

              if (!matchingTenant) {
                return null;
              }

              const createdGuarantor = await createGuarantor({
                guarantor: {
                  ...guarantor,
                  tenant_id: matchingTenant.tenant.tenant_id,
                },
              }).catch((error) => {
                console.error("Error creating guarantor", error);
                toast.error("Erreur lors de la sauvegarde d'un garant, vous pourrez le modifier/ajouter plus tard.");
                return null;
              });

              return createdGuarantor;
            }),
          );

          // * 4. Update user profile by cleaning onboarding data & set onboarding_completed to true & set first_connection to false
          await updateUserProfileByUserId({
            userId: currentProfile.profile_id,
            updateParams: {
              onboarding_metadata: null,
              onboarding_completed: true,
              first_connection: false,
            },
          });
        } catch (error) {
          throw error;
        }
      },

      resetStoreDefaultValues: () => set(ONBOARDING_TENANT_STORE_DEFAULT_VALUES),
    }),
    {
      name: "OnboardingTenantStore",
      store: "OnboardingTenantStore",
    },
  ),
);

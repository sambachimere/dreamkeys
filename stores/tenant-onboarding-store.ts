import { create } from "zustand";

import { RentalCompositions } from "@/types/database/TenantFile/RentalCompositions";
import { PreferedMoveInTimescopes } from "@/types/database/TenantFile/PreferedMoveInTimescopes";
import { PreviousLessorTypes } from "@/types/database/TenantFile/PreviousLessorTypes";

export type TenantOnboardingState = {
  tenantOnboardingInfos: {
    rental_composition: string;
    prefered_move_in_timescope: string;
    previous_lessor_type: string;
  };
};

export type TenantOnboardingActions = {
  setTenantOnboardingInfos: (infos) => void;
};

export type TenantOnboardingActionsStore = TenantOnboardingState & TenantOnboardingActions;

export const useTenantOnboardingStore = create<TenantOnboardingActionsStore>((set) => ({
  tenantOnboardingInfos: {
    rental_composition: RentalCompositions.SINGLE_TENANT,
    prefered_move_in_timescope: PreferedMoveInTimescopes.NOW,
    previous_lessor_type: PreviousLessorTypes.RELATIVE,
  },
  setTenantOnboardingInfos: (infos) =>
    set((state) => ({
      tenantOnboardingInfos: {
        ...state.tenantOnboardingInfos,
        ...infos,
      },
    })),
}));

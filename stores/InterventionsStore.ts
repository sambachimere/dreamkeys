import {
  Intervention,
  InterventionWithAllRelations,
  getInterventionById,
  getInterventionsByUserId,
} from "@/services/InterventionService";
import { Profiles } from "@/services/ProfileService";
import { create } from "zustand";
import { devtools } from "zustand/middleware";

export type InterventionsState = {
  userInterventions: InterventionWithAllRelations[];
  // temp-error-type-fix?
  // selectedIntervention: InterventionWithAllRelations;
  selectedIntervention: any;
  isUserInterventionsLoading: boolean;
  isSelectedInterventionLoading: boolean;
};

export type InterventionsActions = {
  setUserInterventionList: (userInterventions: InterventionWithAllRelations[]) => void;
  fetchUserInterventions: (params: { userId: Profiles["Row"]["profile_id"] }) => Promise<void>;
  fetchUserInterventionById: (params: {
    userId: Profiles["Row"]["profile_id"];
    interventionId: Intervention["Row"]["intervention_id"];
  }) => Promise<void>;
};

export type InterventionsStore = InterventionsState & InterventionsActions;

const initialInterventionsState: InterventionsState = {
  userInterventions: [],
  selectedIntervention: null,
  isUserInterventionsLoading: true,
  isSelectedInterventionLoading: true,
};

export const useInterventionsStore = create<InterventionsStore>()(
  devtools(
    (set) => ({
      // STATES/GETTERS - Use for generic get logic
      ...initialInterventionsState,

      // ACTIONS/SETTERS - Use for custom/specific set logic
      setUserInterventionList: (userInterventions: InterventionWithAllRelations[]) => {
        set({ userInterventions });
      },
      setSelectedIntervention: (selectedIntervention: InterventionWithAllRelations) => {
        set({ selectedIntervention });
      },

      // SIDE-EFFECTS - Use for async logic/logic while setting/altering state
      fetchUserInterventions: async (params: { userId: Profiles["Row"]["profile_id"] }) => {
        set({ isUserInterventionsLoading: true });

        const _interventions = await getInterventionsByUserId({ userId: params.userId }).catch(() => {
          set({ isUserInterventionsLoading: false });
          return [];
        });

        set({ userInterventions: _interventions, isUserInterventionsLoading: false });
      },
      fetchUserInterventionById: async (params: {
        userId: Profiles["Row"]["profile_id"];
        interventionId: Intervention["Row"]["intervention_id"];
      }) => {
        set({ isSelectedInterventionLoading: true });

        const _intervention = await getInterventionById(params).catch(() => {
          set({ isSelectedInterventionLoading: false });
          return null;
        });

        set({ selectedIntervention: _intervention, isSelectedInterventionLoading: false });
      },
    }),
    {
      name: "InterventionsStore",
    }
  )
);

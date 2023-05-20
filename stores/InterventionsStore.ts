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
  selectedIntervention: InterventionWithAllRelations;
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
        const _interventions = await getInterventionsByUserId({ userId: params.userId });
        set({ userInterventions: _interventions });
      },
      fetchSelectedIntervention: async (params: { interventionId: InterventionWithAllRelations["intervention_id"] }) => {
        const _intervention = await getInterventionById(params);
        set({ selectedIntervention: _intervention });
      },
      fetchUserInterventionById: async (params: {
        userId: Profiles["Row"]["profile_id"];
        interventionId: Intervention["Row"]["intervention_id"];
      }) => {
        const _intervention = await getInterventionById(params);
        set({ selectedIntervention: _intervention });
      },
    }),
    {
      name: "InterventionsStore",
    }
  )
);

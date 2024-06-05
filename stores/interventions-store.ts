import {
  Intervention,
  InterventionWithAllRelations,
  getInterventionById,
  getInterventionsByTenantFileId,
  getInterventionsByUserId,
} from "@/services/client/intervention-service";
import { Profiles } from "@/services/client/profile-service";
import { TenantFiles } from "@/services/client/tenant-files-service";
import { create } from "zustand";
import { devtools } from "zustand/middleware";

export type InterventionsState = {
  // userInterventions: InterventionWithAllRelations[];
  userInterventions: any[];
  // temp-error-type-fix?
  // selectedIntervention: InterventionWithAllRelations;
  selectedIntervention: any;
  isUserInterventionsLoading: boolean;
  isSelectedInterventionLoading: boolean;
};

export type InterventionsActions = {
  setUserInterventionList: (userInterventions: InterventionWithAllRelations[]) => void;
  fetchUserInterventions: (params: { userId: Profiles["Row"]["profile_id"] }) => Promise<void>;
  fetchInterventionsByTenantFileId: (params: { tenantFileId: TenantFiles["Row"]["tenant_file_id"] }) => Promise<void>;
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
      // setUserInterventionList: (userInterventions: InterventionWithAllRelations[]) => {
      setUserInterventionList: (userInterventions) => {
        set({ userInterventions });
      },
      setSelectedIntervention: (selectedIntervention: InterventionWithAllRelations) => {
        set({ selectedIntervention });
      },

      // SIDE-EFFECTS - Use for async logic/logic while setting/altering state
      fetchUserInterventions: async (params: { userId: Profiles["Row"]["profile_id"] }) => {
        set({ isUserInterventionsLoading: true });

        console.log("fetchUserInterventions -> params: ", params);

        const _interventions = await getInterventionsByUserId({ userId: params.userId }).catch(() => {
          set({ isUserInterventionsLoading: false });
          return [];
        });

        console.log(typeof _interventions);
        console.log("fetchUserInterventions -> _interventions: ", _interventions);

        set({ userInterventions: _interventions, isUserInterventionsLoading: false });
      },

      fetchInterventionsByTenantFileId: async (params: { tenantFileId: TenantFiles["Row"]["tenant_file_id"] }) => {
        set({ isUserInterventionsLoading: true });

        console.log("fetchInterventionsByTenantFileId -> params: ", params);

        const _interventions = await getInterventionsByTenantFileId({ tenantFileId: params.tenantFileId }).catch(() => {
          set({ isUserInterventionsLoading: false });
          return [];
        });

        console.log(typeof _interventions);
        console.log("fetchInterventionsByTenantFileId -> _interventions: ", _interventions);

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
      store: "InterventionsStore",
    },
  ),
);

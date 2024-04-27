import { ApplicationWithAllRelations, getApplicationsByPropertyIds } from "@/services/client/application-service";
import { create } from "zustand";
import { devtools } from "zustand/middleware";

type TenantSearchState = {
  currentApplications: ApplicationWithAllRelations[];
};
type TenantSearchActions = {
  setCurrentApplications: (applications: ApplicationWithAllRelations[]) => void;
  fetchCurrentApplications: (propertyId: number) => Promise<void>;
};
type TenantSearchActionsStore = TenantSearchState & TenantSearchActions;

const TENANT_SEARCH_STORE_DEFAULT_VALUES: TenantSearchState = {
  // state
  currentApplications: [],
};
export const useTenantSearchStore = create<TenantSearchActionsStore>()(
  devtools(
    (set, get) => ({
      // state
      ...TENANT_SEARCH_STORE_DEFAULT_VALUES,

      // actions
      setCurrentApplications: (applications) => {
        set({ currentApplications: applications });
      },

      // effects
      fetchCurrentApplications: async (propertyId: number) => {
        const applications = await getApplicationsByPropertyIds({ propertyIds: [propertyId] });
        set({ currentApplications: applications });
      },
    }),
    {
      name: "TenantSearchStore",
      store: "TenantSearchStore",
    },
  ),
);

import { ApplicationWithAllRelations } from "@/services/client/application-service";
import { create } from "zustand";
import { devtools } from "zustand/middleware";

type TenantApplicationsState = {
  currentApplications: ApplicationWithAllRelations[];
  currentLastValidatedApplication: ApplicationWithAllRelations;
};
type TenantApplicationsActions = {
  setCurrentApplications: (applications: ApplicationWithAllRelations[]) => void;
  setCurrentLastValidatedApplication: (application: ApplicationWithAllRelations) => void;
};
type TenantApplicationsActionsStore = TenantApplicationsState & TenantApplicationsActions;

const TENANT_APPLICATIONS_STORE_DEFAULT_VALUES: TenantApplicationsState = {
  // state
  currentApplications: [],
  currentLastValidatedApplication: null,
};
export const useTenantApplicationsStore = create<TenantApplicationsActionsStore>()(
  devtools(
    (set, get) => ({
      // state
      ...TENANT_APPLICATIONS_STORE_DEFAULT_VALUES,

      // actions
      setCurrentApplications: (applications) => {
        set({ currentApplications: applications });
      },
      setCurrentLastValidatedApplication: (application) => {
        set({ currentLastValidatedApplication: application });
      },
    }),
    {
      name: "TenantApplicationsStore",
      store: "TenantApplicationsStore",
    },
  ),
);

import { Profiles } from "@/services/client/profile-service";
import { TenantFilesWithAllRelations, getTenantFilesByUserId } from "@/services/client/tenant-files-service";
import { create } from "zustand";
import { devtools } from "zustand/middleware";

export type TenantFilesState = {
  userTenantFiles: TenantFilesWithAllRelations[];
};

export type TenantFilesActions = {
  setUserTenantFiles: (userTenantFiles: TenantFilesWithAllRelations[]) => void;
  fetchUserTenantFiles: (userId: Profiles["Row"]["profile_id"]) => Promise<void>;
};

export type TenantFilesStore = TenantFilesState & TenantFilesActions;

const initialTenantFilesState: TenantFilesState = {
  userTenantFiles: [],
};

export const useTenantFilesStore = create<TenantFilesStore>()(
  devtools(
    (set) => ({
      // STATES/GETTERS - Use for generic get logic
      ...initialTenantFilesState,

      // ACTIONS/SETTERS - Use for custom/specific set logic
      setUserTenantFiles: (userTenantFiles: TenantFilesWithAllRelations[]) => {
        set({ userTenantFiles });
      },

      // SIDE-EFFECTS - Use for async logic/logic while setting/altering state
      fetchUserTenantFiles: async (userId: Profiles["Row"]["profile_id"]) => {
        const tenantFiles = await getTenantFilesByUserId({ userId });
        set({ userTenantFiles: tenantFiles });
      },
    }),
    {
      name: "TenantFilesStore",
      store: "TenantFilesStore",
    },
  ),
);

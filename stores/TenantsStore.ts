// generate a zustand store
import { create } from "zustand";
import { devtools } from "zustand/middleware";

export type TenantStore = {};

const initialTenantState: TenantStore = {};

export const useTenantStore = create<TenantStore>()(
  devtools(
    (set) => ({
      // STATES/GETTERS - Use for generic get logic
      // ACTIONS/SETTERS - Use for custom/specific set logic
      // SIDE-EFFECTS - Use for async logic/logic while setting/altering state
    }),
    {
      name: "TenantStore",
      store: "TenantStore",
    },
  ),
);

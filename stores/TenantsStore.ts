// generate a zustand store
import { create } from "zustand";
import { devtools } from "zustand/middleware";

export type Store = {};

const initialTenantState: Store = {};

export const useStore = create<Store>()(
  devtools(
    (set) => ({
      // STATES/GETTERS - Use for generic get logic
      // ACTIONS/SETTERS - Use for custom/specific set logic
      // SIDE-EFFECTS - Use for async logic/logic while setting/altering state
    }),
    {
      name: "Store",
    }
  )
);

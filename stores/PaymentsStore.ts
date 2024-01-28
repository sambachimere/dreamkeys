import { create } from "zustand";
import { devtools } from "zustand/middleware";

import { GetUserMonthlyProfitByPeriod, getUserMonthlyProfitsByPeriod } from "@/services/client/payments-service";

export type PaymentsState = {
  userMonthlyProfitsByPeriod: GetUserMonthlyProfitByPeriod[];
};

export type PaymentsActions = {
  setUserMonthlyProfitsByPeriod: (userMonthlyProfitsByPeriod: GetUserMonthlyProfitByPeriod[]) => void;
  fetchUserMonthlyProfitsByPeriod: (params: { userId: string; startDate: any; endDate: any }) => Promise<void>;
};

export type PaymentsStore = PaymentsState & PaymentsActions;

const initialPaymentsState: PaymentsState = {
  userMonthlyProfitsByPeriod: [],
};

export const usePaymentsStore = create<PaymentsStore>()(
  devtools(
    (set) => ({
      // STATES/GETTERS - Use for generic get logic
      ...initialPaymentsState,

      // ACTIONS/SETTERS - Use for custom/specific set logic
      setUserMonthlyProfitsByPeriod: (userMonthlyProfitsByPeriod: GetUserMonthlyProfitByPeriod[]) => {
        set({ userMonthlyProfitsByPeriod });
      },

      // SIDE-EFFECTS - Use for async logic/logic while setting/altering state
      fetchUserMonthlyProfitsByPeriod: async (params: { userId: string; startDate: any; endDate: any }) => {
        const _userMonthlyProfitsByPeriod = await getUserMonthlyProfitsByPeriod({
          userId: params.userId,
          startDate: params.startDate,
          endDate: params.endDate,
        });

        if (!_userMonthlyProfitsByPeriod) {
          return console.warn("Unable to retrieve user monthly profits by period");
        }

        set({ userMonthlyProfitsByPeriod: _userMonthlyProfitsByPeriod });
      },
    }),
    {
      name: "PaymentsStore",
      store: "PaymentsStore",
    },
  ),
);

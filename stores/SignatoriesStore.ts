import { create } from "zustand";
import { devtools } from "zustand/middleware";

import { Profiles } from "@/services/client/profile-service";
import { Signatories, getSignatoriesByMandateId } from "@/services/client/signatories-service";

export type SignatoriesState = {
  isSignatoriesLoading: boolean;
  signatoriesByMandateId: Signatories["Row"][];
};

export type SignatoriesActions = {
  fetchSignatoriesByMandateId: (params: { userId: Profiles["Row"]["profile_id"] }) => Promise<void>;
};

export type SignatoriesStore = SignatoriesState & SignatoriesActions;

const initialSignatoriesState: SignatoriesState = {
  isSignatoriesLoading: false,
  signatoriesByMandateId: [],
};

export const useSignatoriesStore = create<SignatoriesStore>()(
  devtools(
    (set) => ({
      // STATES/GETTERS - Use for generic get logic
      ...initialSignatoriesState,

      // ACTIONS/SETTERS - Use for custom/specific set logic

      // SIDE-EFFECTS - Use for async logic/logic while setting/altering state
      fetchSignatoriesByMandateId: async (params: { userId: Profiles["Row"]["profile_id"] }) => {
        set({ isSignatoriesLoading: true });

        // console.log("fetchSignatoriesByMandateId -> params", params);

        if (!params.userId) {
          set({ isSignatoriesLoading: false });
          return console.warn("Unable to retrieve signatories by mandate id: missing params");
        }

        const _signatoriesByMandateId = await getSignatoriesByMandateId({
          userId: params.userId,
        }).catch(() => {
          set({ isSignatoriesLoading: false });
          return [];
        });

        if (!_signatoriesByMandateId || _signatoriesByMandateId.length === 0) {
          set({ isSignatoriesLoading: false, signatoriesByMandateId: [] });
          return console.warn("No signatories found for this mandate");
        }

        console.log("signatories by mandate id", _signatoriesByMandateId);

        set({ signatoriesByMandateId: _signatoriesByMandateId, isSignatoriesLoading: false });
      },
    }),
    {
      name: "SignatoriesStore",
      store: "SignatoriesStore",
    },
  ),
);

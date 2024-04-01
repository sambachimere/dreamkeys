import { create } from "zustand";
import { devtools } from "zustand/middleware";

import { Profiles } from "@/services/client/profile-service";
import { Mandates, getLastProfileMandate } from "@/services/client/mandates-legacy-service";
import { Mandate, INITIAL_MANDATE_FORM_DATA } from "@/lib/MandateUtils";

export type MandateState = {
  isMandateLoading: boolean;
  // mandate: Mandate;
  mandate: Mandates["Row"] | null;
};

export type MandateActions = {
  setMandate: (mandate: Mandates["Row"]) => void;
  fetchLastProfileMandate: (params: {
    profileId: Profiles["Row"]["profile_id"];
    // lastProfileMandateId: Profiles["Row"]["last_mandate_id"];
  }) => Promise<void>;
};

export type MandateStore = MandateState & MandateActions;

const initialMandateState: MandateState = {
  isMandateLoading: false,

  // mandate: {
  //   ...INITIAL_MANDATE_FORM_DATA,
  // },
  mandate: null,
};

export const useMandateStore = create<MandateStore>()(
  devtools(
    (set) => ({
      // STATES/GETTERS - Use for generic get logic
      ...initialMandateState,

      // ACTIONS/SETTERS - Use for custom/specific set logic
      setMandate: (mandate: Mandates["Row"]) => {
        set({ mandate });
      },

      // SIDE-EFFECTS - Use for async logic/logic while setting/altering state
      fetchLastProfileMandate: async (params: {
        profileId: Profiles["Row"]["profile_id"];
        // lastProfileMandateId: Profiles["Row"]["last_mandate_id"];
      }) => {
        set({ isMandateLoading: true });

        const _mandate = await getLastProfileMandate({
          profileId: params.profileId,
          // lastProfileMandateId: params.lastProfileMandateId,
        });

        // console.log("userProfile", _userProfile);

        if (!_mandate) {
          return console.warn("Unable to retrieve last profile mandate");
        }

        set({ mandate: _mandate, isMandateLoading: false });
      },
    }),
    {
      name: "MandateStore",
      store: "MandateStore",
    },
  ),
);

import { create } from "zustand";

import { Profiles, createUserProfile, getProfileByUserId } from "@/services/client/profile-service";
import { Profile, INITIAL_PROFILE_FORM_DATA } from "@/lib/profile-utils";
import { devtools } from "zustand/middleware";

export type ProfilesState = {
  isUserProfileLoading: boolean;
  userProfile: Profiles["Row"] | null;
};

export type ProfilesActions = {
  setUserProfile: (userProfile: Profiles["Row"]) => void;
  fetchUserProfile: (params: { userId: Profiles["Row"]["profile_id"] }) => Promise<void>;
};

export type ProfilesStore = ProfilesState & ProfilesActions;

const initialProfilesState: ProfilesState = {
  isUserProfileLoading: true,

  userProfile: null,
};

export const useProfilesStore = create<ProfilesStore>()(
  devtools(
    (set) => ({
      // STATES/GETTERS - Use for generic get logic
      ...initialProfilesState,

      // ACTIONS/SETTERS - Use for custom/specific set logic
      setUserProfile: (userProfile: Profiles["Row"]) => {
        set({ userProfile });
      },

      // SIDE-EFFECTS - Use for async logic/logic while setting/altering state
      fetchUserProfile: async (params: { userId: Profiles["Row"]["profile_id"] }) => {
        set({ isUserProfileLoading: true });

        const _userProfile = await getProfileByUserId({ userId: params.userId });

        // console.log("userProfile", _userProfile);

        if (!_userProfile) {
          return console.warn("Unable to retrieve current user profile");
        }

        set({ userProfile: _userProfile, isUserProfileLoading: false });
      },
    }),
    {
      name: "ProfilesStore",
      store: "ProfilesStore",
    },
  ),
);

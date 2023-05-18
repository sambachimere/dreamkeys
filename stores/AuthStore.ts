import { create } from "zustand";

export type AuthStore = {
  user: boolean;
  dashboard: string;
  signIn: any;
  signOut: any;
  switchDashboard: any;
};

const initialAuthenticationState = {
  user: null,
  dashboard: "owner",
};

const useAuthStore = create<AuthStore>((set) => ({
  ...initialAuthenticationState,
  signIn: () => {},
  signOut: () => {},
  switchDashboard: (dashboardName: string) => {
    set({ dashboard: dashboardName });
  },
}));

export default useAuthStore;

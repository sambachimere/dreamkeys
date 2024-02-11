import { create } from "zustand";

export enum LayoutSlideOverTabs {
  NOTIFICATIONS = "notifications",
  HELP = "help",
  PROFILE = "profile",
}

export type LayoutSlideOverState = {
  isOpen: boolean;
  tab: string | null;
};

export type LayoutSlideOverActions = {
  openSlideOver: (tab: string) => void;
  closeSlideOver: () => void;
  toggleTab: (tab: string) => void;
};

export type LayoutSlideOverStore = LayoutSlideOverState & LayoutSlideOverActions;

export const useLayoutSlideOverStore = create<LayoutSlideOverStore>((set) => ({
  isOpen: false,
  tab: null,
  openSlideOver: (tab: string) => set({ isOpen: true, tab }),
  closeSlideOver: () => set({ isOpen: false, tab: null }),
  toggleTab: (tab: string) =>
    set((state) => ({
      isOpen: state.tab === tab ? !state.isOpen : true,
      tab: state.tab === tab ? null : tab,
    })),
}));

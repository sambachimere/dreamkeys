import { create } from "zustand";

export enum LayoutSlideOverTabs {
  NOTIFICATIONS = "notifications",
  HELP = "help",
  PROFILE = "profile",
}
export enum LayoutSlideOverSections {
  SPONSORSHIP = "parrainage",
}

export type LayoutSlideOverState = {
  isOpen: boolean;
  tenantSlideOverIsOpen: boolean;
  tab: string | null;
  tenantTab: string | null;
  section: string | null;
  tenantSection: string | null;
};

export type LayoutSlideOverActions = {
  openSlideOver: (tab: string) => void;
  openTenantSlideOver: (tenantTab: string) => void;
  closeSlideOver: () => void;
  closeTenantSlideOver: () => void;
  toggleTab: (tab: string, section?: string) => void;
  toggleTenantTab: (tenantTab: string, tenantSection?: string) => void;
};

export type LayoutSlideOverStore = LayoutSlideOverState & LayoutSlideOverActions;

export const useLayoutSlideOverStore = create<LayoutSlideOverStore>((set) => ({
  isOpen: false,
  tenantSlideOverIsOpen: false,
  tab: null,
  tenantTab: null,
  section: null,
  tenantSection: null,
  openSlideOver: (tab: string) => set({ isOpen: true, tab }),
  openTenantSlideOver: (tenantTab: string) => set({ tenantSlideOverIsOpen: true, tenantTab }),
  closeSlideOver: () => set({ isOpen: false, tab: null }),
  closeTenantSlideOver: () => set({ tenantSlideOverIsOpen: false, tenantTab: null }),
  toggleTab: (tab: string, section?: string) =>
    set((state) => ({
      isOpen: state.tab === tab ? !state.isOpen : true,
      tab: state.tab === tab ? null : tab,
      section: section ?? null,
    })),
  toggleTenantTab: (tenantTab: string, tenantSection?: string) =>
    set((state) => ({
      tenantSlideOverIsOpen: state.tenantTab === tenantTab ? !state.tenantSlideOverIsOpen : true,
      tenantTab: state.tenantTab === tenantTab ? null : tenantTab,
      tenantSection: tenantSection ?? null,
    })),
}));

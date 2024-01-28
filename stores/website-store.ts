import { create } from "zustand";

export type WebsiteState = {
  premiumFormula: boolean;
};

export type WebsiteActions = {
  togglePremiumFormula: () => void;
};

export type WebsiteStore = WebsiteState & WebsiteActions;

export const useWebsiteStore = create<WebsiteStore>((set) => ({
  premiumFormula: true,
  togglePremiumFormula: () => set((state) => ({ premiumFormula: !state.premiumFormula })),
}));
